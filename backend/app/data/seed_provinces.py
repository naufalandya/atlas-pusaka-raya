import re
import json
import os
import sqlite3
from datetime import datetime

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
FRONTEND_DIR = os.path.join(os.path.dirname(BACKEND_DIR), "frontend")
DB_PATH = os.path.join(BACKEND_DIR, "app", "data", "nusantara_pulse.db")

REPRESENTATIONS_FILE = os.path.join(FRONTEND_DIR, "src", "data", "provinceRepresentations.ts")
PAGE_FILE = os.path.join(FRONTEND_DIR, "src", "components", "ProvinceCulturalPage.tsx")

def parse_and_seed_provinces():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().isoformat()

    print("[SEED] Reading Province Hero Assets from ProvinceCulturalPage.tsx...")
    with open(PAGE_FILE, "r", encoding="utf-8") as f:
        page_content = f.read()

    # Extract PROVINCE_HERO_ASSETS map
    hero_assets_match = re.search(r"const PROVINCE_HERO_ASSETS: Record<string, HeroAsset> = \{([\s\S]*?)\n\};", page_content)
    hero_map = {}
    if hero_assets_match:
        hero_block = hero_assets_match.group(1)
        # Parse blocks like: 'ProvName': { bgImage: '...', subtitle: '...', culturalMotto: '...' }
        entries = re.findall(r"'([^']+)':\s*\{\s*bgImage:\s*'([^']*)',\s*subtitle:\s*'([^']*)'(?:,\s*culturalMotto:\s*'([^']*)')?", hero_block)
        for name, bg, sub, motto in entries:
            hero_map[name] = {
                "bgImage": bg,
                "subtitle": sub,
                "culturalMotto": motto or ""
            }

    print(f"[SEED] Extracted {len(hero_map)} custom hero assets.")

    # 38 Indonesian Provinces with Island assignments
    PROVINCES_38 = [
        ("Aceh", "Sumatera", 4.6951, 96.7494),
        ("Sumatera Utara", "Sumatera", 2.1154, 99.5451),
        ("Sumatera Barat", "Sumatera", -0.7399, 100.8000),
        ("Riau", "Sumatera", 0.2933, 101.7068),
        ("Kepulauan Riau", "Sumatera", 3.9456, 108.1429),
        ("Jambi", "Sumatera", -1.4852, 102.4381),
        ("Sumatera Selatan", "Sumatera", -3.3194, 104.9147),
        ("Kepulauan Bangka Belitung", "Sumatera", -2.7411, 106.4406),
        ("Bengkulu", "Sumatera", -3.5778, 102.3464),
        ("Lampung", "Sumatera", -4.5586, 105.4068),
        ("DKI Jakarta", "Jawa", -6.2088, 106.8456),
        ("Jawa Barat", "Jawa", -6.9175, 107.6191),
        ("Banten", "Jawa", -6.4058, 106.0640),
        ("Jawa Tengah", "Jawa", -7.1510, 110.1403),
        ("DI Yogyakarta", "Jawa", -7.7956, 110.3695),
        ("Jawa Timur", "Jawa", -7.5361, 112.2384),
        ("Bali", "Bali & Nusa Tenggara", -8.3405, 115.0920),
        ("Nusa Tenggara Barat", "Bali & Nusa Tenggara", -8.6529, 117.3616),
        ("Nusa Tenggara Timur", "Bali & Nusa Tenggara", -8.6574, 121.0794),
        ("Kalimantan Barat", "Kalimantan", -0.0000, 109.3333),
        ("Kalimantan Tengah", "Kalimantan", -1.6815, 113.3824),
        ("Kalimantan Selatan", "Kalimantan", -3.0926, 115.2838),
        ("Kalimantan Timur", "Kalimantan", 0.5387, 116.4194),
        ("Kalimantan Utara", "Kalimantan", 3.0731, 116.0414),
        ("Sulawesi Utara", "Sulawesi", 0.6247, 123.9750),
        ("Gorontalo", "Sulawesi", 0.6999, 122.4467),
        ("Sulawesi Tengah", "Sulawesi", -1.4300, 121.4456),
        ("Sulawesi Barat", "Sulawesi", -2.8441, 119.2321),
        ("Sulawesi Selatan", "Sulawesi", -3.6687, 119.9741),
        ("Sulawesi Tenggara", "Sulawesi", -4.1449, 122.1746),
        ("Maluku", "Maluku", -3.2385, 130.1453),
        ("Maluku Utara", "Maluku", 1.5709, 127.8088),
        ("Papua", "Papua", -4.2699, 138.0804),
        ("Papua Barat", "Papua", -1.3361, 133.1747),
        ("Papua Selatan", "Papua", -7.0000, 139.5000),
        ("Papua Tengah", "Papua", -3.5000, 136.0000),
        ("Papua Pegunungan", "Papua", -4.1000, 139.0000),
        ("Papua Barat Daya", "Papua", -1.0000, 131.5000)
    ]

    for name, island, lat, lng in PROVINCES_38:
        hero = hero_map.get(name, {})
        bg = hero.get("bgImage") or "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85"
        subtitle = hero.get("subtitle") or f"Pusat kekayaan budaya, adat istiadat leluhur, pusaka adiluhung, dan pesona kearifan lokal provinsi {name}."
        motto = hero.get("culturalMotto") or "Bhinneka Tunggal Ika"

        cursor.execute("""
            INSERT OR REPLACE INTO province_profiles (id, name, island, bg_image, subtitle, cultural_motto, lat, lng, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            name.lower().replace(" ", "_"),
            name,
            island,
            bg,
            subtitle,
            motto,
            lat,
            lng,
            now
        ))

    conn.commit()
    print(f"[SEED] Successfully inserted/updated 38 Province Profiles in database!")

    # Parse and seed PROVINCE_REPRESENTATIONS
    print("[SEED] Reading Province Representations from provinceRepresentations.ts...")
    with open(REPRESENTATIONS_FILE, "r", encoding="utf-8") as f:
        rep_content = f.read()

    # Regex pattern to match each object in PROVINCE_REPRESENTATIONS array
    rep_blocks = re.findall(r"\{\s*id:\s*'([^']+)'[\s\S]*?isPopular:\s*(true|false)\s*\}", rep_content)
    print(f"[SEED] Found {len(rep_blocks)} representation blocks.")

    # More robust line-by-line block parser
    raw_objects = re.findall(r"\{[^{}]*?id:\s*'REP-[^{}]*?\}", rep_content)
    print(f"[SEED] Parsed {len(raw_objects)} raw cultural representation objects.")

    inserted_count = 0
    for block in raw_objects:
        def get_field(pattern, default=""):
            m = re.search(pattern, block)
            return m.group(1) if m else default

        rep_id = get_field(r"id:\s*'([^']+)'")
        if not rep_id: continue

        province_name = get_field(r"provinceName:\s*'([^']+)'")
        island = get_field(r"island:\s*'([^']+)'")
        lat = float(get_field(r"lat:\s*([-\d.]+)", "0"))
        lng = float(get_field(r"lng:\s*([-\d.]+)", "0"))
        category = get_field(r"category:\s*'([^']+)'", "senjata")
        title = get_field(r"title:\s*'([^']+)'", "Pusaka Adat")
        secondary_title = get_field(r"secondaryTitle:\s*'([^']*)'", "")
        emoji = get_field(r"emoji:\s*'([^']*)'", "🏛️")
        asset_key = get_field(r"assetKey:\s*'([^']*)'", "keris")
        min_zoom = int(get_field(r"minZoomLevel:\s*(\d+)", "5"))
        city_regency = get_field(r"cityOrRegency:\s*'([^']*)'", "")
        description = get_field(r"description:\s*'([^']*)'", "")
        badge_color = get_field(r"badgeColor:\s*'([^']*)'", "#F59E0B")
        accent_color = get_field(r"accentColor:\s*'([^']*)'", "#D97706")
        image_url = get_field(r"imageUrl:\s*'([^']*)'", "")
        unesco_status = get_field(r"unescoStatus:\s*'([^']*)'", "")
        is_pop = get_field(r"isPopular:\s*(true|false)", "false") == "true"

        tags_match = re.search(r"tags:\s*\[(.*?)\]", block)
        tags = []
        if tags_match:
            tags = [t.strip().strip("'\"") for t in tags_match.group(1).split(",") if t.strip()]

        cursor.execute("""
            INSERT OR REPLACE INTO province_representations (
                id, province_name, island, category, title, secondary_title, emoji, asset_key,
                min_zoom, city_regency, description, badge_color, accent_color, image_url,
                model_3d_url, unesco_status, tags, is_popular, lat, lng, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            rep_id, province_name, island, category, title, secondary_title, emoji, asset_key,
            min_zoom, city_regency, description, badge_color, accent_color, image_url,
            "", unesco_status, json.dumps(tags), 1 if is_pop else 0, lat, lng, now
        ))
        inserted_count += 1

    conn.commit()
    conn.close()
    print(f"[SEED] Successfully populated {inserted_count} cultural representations into SQLite database!")

if __name__ == "__main__":
    parse_and_seed_provinces()
