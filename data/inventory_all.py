import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, secondary_title, emoji, description FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]

provinces = {}
for r in rows:
    p = r['province_name']
    if p not in provinces:
        provinces[p] = []
    provinces[p].append(r)

with open(r'd:\Andya\Lomba\budayaHackathon\data\inventory_all_utf8.txt', 'w', encoding='utf-8') as f:
    f.write(f"Total Provinces: {len(provinces)}\n")
    for p, items in provinces.items():
        f.write(f"\n=== {p} ({len(items)} items) ===\n")
        for it in items:
            f.write(f"  [{it['id']}] ({it['category']}) {it['title']} - {it['secondary_title']}\n")

conn.close()
