import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, tags FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]
conn.close()

from dioramas_and_profiles import PROVINCE_HERO_LANDMARKS, DIORAMA_PHOTOS_FIXED
from exact_cultural_map import EXACT_CULTURAL_MAP

print(f"Total rows in DB: {len(rows)}")
print(f"Exact cultural map items: {len(EXACT_CULTURAL_MAP)}")
print(f"Hero landmarks: {len(PROVINCE_HERO_LANDMARKS)}")
print(f"Diorama photos: {len(DIORAMA_PHOTOS_FIXED)}")
