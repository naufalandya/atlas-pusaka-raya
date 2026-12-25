# -*- coding: utf-8 -*-
"""
Database & Frontend Patching Script
Kementerian Kebudayaan RI - Hackathon BudayaGo
Patches SQLite Database & Synchronizes Frontend provinceRepresentations.ts
"""

import sqlite3
import json
import os
import sys
from datetime import datetime

sys.stdout.reconfigure(encoding='utf-8')

DATA_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(DATA_DIR)
DB_PATH = os.path.join(PROJECT_DIR, "backend", "app", "data", "nusantara_pulse.db")
FRONTEND_TS_PATH = os.path.join(PROJECT_DIR, "frontend", "src", "data", "provinceRepresentations.ts")
DATASET_PATH = os.path.join(DATA_DIR, "verified_cultural_dataset.json")

def patch_all():
    if not os.path.exists(DATASET_PATH):
        print(f"[ERROR] Verified dataset not found at {DATASET_PATH}")
        return

    with open(DATASET_PATH, 'r', encoding='utf-8') as f:
        dataset = json.load(f)

    profiles = dataset.get("province_profiles", [])
    dioramas = dataset.get("diorama_photos", [])
    representations = dataset.get("representations", [])

    print(f"[PATCH] Loaded verified dataset:")
    print(f"        - {len(profiles)} Province Profiles")
    print(f"        - {len(dioramas)} Diorama Photos")
    print(f"        - {len(representations)} Cultural Representations")

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().isoformat()

    # 1. Patch province_profiles
    print("\n[PATCH 1/3] Patching province_profiles...")
    profiles_patched = 0
    for p in profiles:
        cursor.execute("""
            UPDATE province_profiles 
            SET bg_image = ?, updated_at = ?
            WHERE lower(name) = lower(?) OR lower(id) = lower(?)
        """, (p['bg_image'], now, p['name'], p['id']))
        if cursor.rowcount > 0:
            profiles_patched += 1

    print(f"  -> Successfully patched {profiles_patched} Province Profiles in DB!")

    # 2. Patch diorama_photos
    print("\n[PATCH 2/3] Patching diorama_photos...")
    dioramas_patched = 0
    for dio in dioramas:
        cursor.execute("""
            INSERT OR REPLACE INTO diorama_photos (id, diorama_id, image_url, title, caption, sort_order, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (dio['id'], dio['diorama_id'], dio['image_url'], dio['title'], dio['caption'], dio['sort_order'], now))
        dioramas_patched += 1

    print(f"  -> Successfully patched {dioramas_patched} Diorama Photos in DB!")

    # 3. Patch province_representations
    print("\n[PATCH 3/3] Patching province_representations...")
    reps_patched = 0
    for rep in representations:
        # Normalize province name for Bangka Belitung
        p_name = rep['province_name']
        if p_name == 'Bangka Belitung':
            p_name = 'Kepulauan Bangka Belitung'

        tags_str = json.dumps(rep['tags']) if isinstance(rep.get('tags'), list) else rep.get('tags', '[]')
        is_pop = 1 if rep.get('is_popular') else 0

        cursor.execute("""
            INSERT OR REPLACE INTO province_representations (
                id, province_name, island, category, title, secondary_title, emoji, asset_key,
                min_zoom, city_regency, description, badge_color, accent_color, image_url,
                model_3d_url, unesco_status, tags, is_popular, lat, lng, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            rep['id'], p_name, rep['island'], rep['category'], rep['title'],
            rep.get('secondary_title', ''), rep.get('emoji', '🏛️'), rep.get('asset_key', 'keris'),
            rep.get('min_zoom', 5), rep.get('city_regency', ''), rep.get('description', ''),
            rep.get('badge_color', '#F59E0B'), rep.get('accent_color', '#D97706'), rep['image_url'],
            rep.get('model_3d_url', ''), rep.get('unesco_status', ''), tags_str, is_pop,
            rep.get('lat', 0.0), rep.get('lng', 0.0), now
        ))
        reps_patched += 1

    # Cleanup any old Bangka Belitung duplicate profile if present
    cursor.execute("DELETE FROM province_representations WHERE province_name = 'Bangka Belitung'")

    conn.commit()
    conn.close()
    print(f"  -> Successfully patched {reps_patched} Cultural Representations in DB!")

    # 4. Synchronize frontend provinceRepresentations.ts
    print("\n[SYNC] Synchronizing frontend provinceRepresentations.ts...")
    sync_frontend(representations)

    # 5. Database Health Audit Query
    print("\n[VERIFY] Running Database Health Verification Queries...")
    verify_database()

def sync_frontend(representations):
    ts_content = """export type RepresentationCategory = 
  | 'populer' 
  | 'hewan' 
  | 'senjata' 
  | 'alat_musik' 
  | 'tempat' 
  | 'baju'
  | 'kuliner'
  | 'arsitektur'
  | 'seni_pertunjukan'
  | 'wastra'
  | 'upacara_adat'
  | 'gaya_hidup';

export interface ProvinceRepresentation {
  id: string;
  provinceName: string;
  island: string;
  lat: number;
  lng: number;
  category: RepresentationCategory;
  title: string;
  secondaryTitle?: string;
  emoji: string;
  assetKey: string;
  minZoomLevel: number;
  cityOrRegency?: string;
  description: string;
  badgeColor: string;
  accentColor: string;
  imageUrl: string;
  unescoStatus?: string;
  tags: string[];
  isPopular?: boolean;
}

export const PROVINCE_REPRESENTATIONS: ProvinceRepresentation[] = [
"""
    # Group representations by province
    by_prov = {}
    for r in representations:
        p = r['province_name']
        if p not in by_prov:
            by_prov[p] = []
        by_prov[p].append(r)

    idx_prov = 1
    for prov_name, items in by_prov.items():
        ts_content += f"  // ==========================================\n"
        ts_content += f"  // {idx_prov}. {prov_name.upper()}\n"
        ts_content += f"  // ==========================================\n"
        for item in items:
            tags_list = item.get('tags', [])
            if isinstance(tags_list, str):
                try: tags_list = json.loads(tags_list)
                except: tags_list = []
            tags_str = ", ".join([f"'{t}'" for t in tags_list])

            ts_content += "  {\n"
            ts_content += f"    id: {json.dumps(item['id'])},\n"
            ts_content += f"    provinceName: {json.dumps(item['province_name'])},\n"
            ts_content += f"    island: {json.dumps(item['island'])},\n"
            ts_content += f"    lat: {item.get('lat', 0.0)},\n"
            ts_content += f"    lng: {item.get('lng', 0.0)},\n"
            ts_content += f"    category: {json.dumps(item['category'])} as RepresentationCategory,\n"
            ts_content += f"    title: {json.dumps(item['title'])},\n"
            if item.get('secondary_title'):
                ts_content += f"    secondaryTitle: {json.dumps(item['secondary_title'])},\n"
            ts_content += f"    emoji: {json.dumps(item.get('emoji', '🏛️'))},\n"
            ts_content += f"    assetKey: {json.dumps(item.get('asset_key', 'keris'))},\n"
            ts_content += f"    minZoomLevel: {item.get('min_zoom', 5)},\n"
            if item.get('city_regency'):
                ts_content += f"    cityOrRegency: {json.dumps(item['city_regency'])},\n"
            ts_content += f"    description: {json.dumps(item.get('description', ''))},\n"
            ts_content += f"    badgeColor: {json.dumps(item.get('badge_color', '#F59E0B'))},\n"
            ts_content += f"    accentColor: {json.dumps(item.get('accent_color', '#D97706'))},\n"
            ts_content += f"    imageUrl: {json.dumps(item['image_url'])},\n"
            if item.get('unesco_status'):
                ts_content += f"    unescoStatus: {json.dumps(item['unesco_status'])},\n"
            ts_content += f"    tags: [{tags_str}],\n"
            ts_content += f"    isPopular: {str(bool(item.get('is_popular'))).lower()}\n"
            ts_content += "  },\n"
        idx_prov += 1

    ts_content += "];\n"

    with open(FRONTEND_TS_PATH, 'w', encoding='utf-8') as f:
        f.write(ts_content)

    print(f"  -> Frontend synchronized at: {FRONTEND_TS_PATH}")

def verify_database():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()

    c.execute("SELECT count(*) FROM province_profiles")
    total_prof = c.fetchone()[0]
    c.execute("SELECT count(*) FROM province_profiles WHERE bg_image IS NOT NULL AND bg_image != ''")
    valid_prof_img = c.fetchone()[0]

    c.execute("SELECT count(*) FROM diorama_photos")
    total_dio = c.fetchone()[0]
    c.execute("SELECT count(*) FROM diorama_photos WHERE image_url IS NOT NULL AND image_url != ''")
    valid_dio_img = c.fetchone()[0]

    c.execute("SELECT count(*) FROM province_representations")
    total_rep = c.fetchone()[0]
    c.execute("SELECT count(*) FROM province_representations WHERE image_url IS NOT NULL AND image_url != ''")
    valid_rep_img = c.fetchone()[0]
    c.execute("SELECT count(DISTINCT province_name) FROM province_representations")
    distinct_provs = c.fetchone()[0]

    print(f"  [AUDIT] province_profiles: {valid_prof_img}/{total_prof} with valid live images")
    print(f"  [AUDIT] diorama_photos: {valid_dio_img}/{total_dio} with valid live images")
    print(f"  [AUDIT] province_representations: {valid_rep_img}/{total_rep} with valid live images")
    print(f"  [AUDIT] distinct provinces in representations: {distinct_provs} (Target: 38)")

    conn.close()

if __name__ == "__main__":
    patch_all()
