import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, tags FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]
conn.close()

from exact_cultural_map import EXACT_CULTURAL_MAP

matched = []
unmatched = []

for r in rows:
    title = r['title']
    tags = json.loads(r['tags']) if r.get('tags') else []
    
    found_url = None
    found_key = None
    
    # Try exact match against EXACT_CULTURAL_MAP keys
    for k, url in EXACT_CULTURAL_MAP.items():
        if k.lower() in title.lower() or any(k.lower() in t.lower() for t in tags):
            found_url = url
            found_key = k
            break
            
    if found_url:
        matched.append((r['id'], r['province_name'], r['title'], found_key))
    else:
        unmatched.append((r['id'], r['province_name'], r['title'], tags))

print(f"Matched: {len(matched)} / {len(rows)}")
print(f"Unmatched: {len(unmatched)}")

print("\n--- SAMPLE UNMATCHED (First 35) ---")
for u in unmatched[:35]:
    print(f"[{u[0]}] ({u[1]}) title='{u[2]}', tags={u[3]}")
