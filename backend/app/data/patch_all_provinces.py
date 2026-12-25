import os
import re
import json
import sqlite3
from datetime import datetime

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DOCS_DIR = os.path.join(os.path.dirname(BACKEND_DIR), "docs", "patch_data_provinces")
DB_PATH = os.path.join(BACKEND_DIR, "app", "data", "nusantara_pulse.db")

def patch_provinces_from_markdown():
    if not os.path.exists(DOCS_DIR):
        print(f"[ERROR] Docs directory not found at: {DOCS_DIR}")
        return

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().isoformat()

    md_files = [f for f in sorted(os.listdir(DOCS_DIR)) if f.endswith(".md") and f != "README.md"]
    print(f"[PATCH] Found {len(md_files)} province markdown specification files to patch.")

    total_provinces_updated = 0
    total_representations_patched = 0

    for idx, filename in enumerate(md_files, 1):
        file_path = os.path.join(DOCS_DIR, filename)
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

        # 1. Parse Province Metadata from Markdown Header
        prov_match = re.search(r"# 🏛️ Data Budaya & Profil Wilayah:\s*(.+)", content)
        province_name = prov_match.group(1).strip() if prov_match else filename.replace(".md", "").split("_", 1)[-1].replace("_", " ").title()

        island_match = re.search(r">\s*\*\*Kelompok Pulau\*\*:\s*([^\n\r]+)", content)
        island = island_match.group(1).strip() if island_match else "Nusantara"

        motto_match = re.search(r">\s*\*\*Semboyan Adat\*\*:\s*\"?([^\n\r\"]+)\"?", content)
        cultural_motto = motto_match.group(1).strip() if motto_match else "Bhinneka Tunggal Ika"

        subtitle_match = re.search(r"\*\s*\*\*Subjudul / Narasi Kurasi\*\*:\s*[\r\n]+\s*_(.+?)_", content)
        subtitle = subtitle_match.group(1).strip() if subtitle_match else f"Pesona ragam budaya, tradisi adiluhung, dan mahakarya warisan provinsi {province_name}."

        bg_match = re.search(r"\*\s*\*\*Banner Lanskap\*\*:\s*`([^`]+)`", content)
        bg_image = bg_match.group(1).strip() if bg_match else "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85"

        coords_match = re.search(r"Lintang\s*`([-\d.]+)`,\s*Bujur\s*`([-\d.]+)`", content)
        if coords_match:
            lat = float(coords_match.group(1))
            lng = float(coords_match.group(2))
        else:
            lat, lng = -2.5, 118.0

        profile_id = province_name.lower().replace(" ", "_")

        # Update province_profiles table
        cursor.execute("""
            INSERT OR REPLACE INTO province_profiles (
                id, name, island, bg_image, subtitle, cultural_motto, lat, lng, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (profile_id, province_name, island, bg_image, subtitle, cultural_motto, lat, lng, now))
        total_provinces_updated += 1

        # 2. Extract Embedded JSON Data Patching Payload
        json_match = re.search(r"```json\s*([\s\S]*?)\s*```", content)
        if not json_match:
            print(f"  [WARN] No JSON payload found in {filename}")
            continue

        try:
            representations = json.loads(json_match.group(1))
        except Exception as e:
            print(f"  [ERROR] Failed to parse JSON in {filename}: {e}")
            continue

        for r_idx, rep in enumerate(representations):
            rep_id = rep.get("id") or f"REP_{profile_id.upper()[:3]}_{r_idx+1:02d}"
            category = rep.get("category", "senjata")
            title = rep.get("title", "Warisan Budaya")
            secondary_title = rep.get("secondary_title", "")
            emoji = rep.get("emoji", "🏛️")
            asset_key = rep.get("asset_key", "keris")
            min_zoom = rep.get("min_zoom", 5 if rep.get("is_popular", False) else 6)
            city_regency = rep.get("city_regency", "")
            description = rep.get("description", "")
            badge_color = rep.get("badge_color", "#F59E0B")
            accent_color = rep.get("accent_color", "#D97706")
            image_url = rep.get("image_url", "")
            model_3d_url = rep.get("model_3d_url", "")
            unesco_status = rep.get("unesco_status", "WBTb Nasional")
            tags = rep.get("tags", [])
            is_popular = 1 if rep.get("is_popular", False) else 0

            # Deterministic spread around province coordinate so pins don't overlap exactly
            offset_lat = ((r_idx % 3) - 1) * 0.12
            offset_lng = (((r_idx // 3) % 3) - 1) * 0.12
            rep_lat = rep.get("lat") or (lat + offset_lat)
            rep_lng = rep.get("lng") or (lng + offset_lng)

            cursor.execute("""
                INSERT OR REPLACE INTO province_representations (
                    id, province_name, island, category, title, secondary_title, emoji, asset_key,
                    min_zoom, city_regency, description, badge_color, accent_color, image_url,
                    model_3d_url, unesco_status, tags, is_popular, lat, lng, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                rep_id, province_name, island, category, title, secondary_title, emoji, asset_key,
                min_zoom, city_regency, description, badge_color, accent_color, image_url,
                model_3d_url, unesco_status, json.dumps(tags), is_popular, rep_lat, rep_lng, now
            ))
            total_representations_patched += 1

        print(f"[{idx:02d}/38] Patched {province_name} -> {len(representations)} cultural representations.")

    conn.commit()
    conn.close()

    print("\n" + "="*60)
    print(f"[SUCCESS] Patched {total_provinces_updated} Province Profiles!")
    print(f"[SUCCESS] Patched {total_representations_patched} Cultural Representations in DB!")
    print("="*60)

if __name__ == "__main__":
    patch_provinces_from_markdown()
