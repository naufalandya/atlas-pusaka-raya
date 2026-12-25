import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, tags, description FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]
conn.close()

from exact_cultural_map import EXACT_CULTURAL_MAP

# Smart keyword matcher
def find_match(title, tags):
    title_lower = title.lower()
    tag_lowers = [t.lower() for t in tags]
    
    for k, url in EXACT_CULTURAL_MAP.items():
        k_lower = k.lower()
        # Direct substring
        if k_lower in title_lower or any(k_lower in t for t in tag_lowers):
            return k, url
        # Token match for significant words (length >= 5)
        k_words = [w for w in k_lower.split() if len(w) >= 5]
        if k_words and all(w in title_lower or any(w in t for t in tag_lowers) for w in k_words):
            return k, url
    return None, None

unmatched = []
for r in rows:
    tags = json.loads(r['tags']) if r.get('tags') else []
    k, url = find_match(r['title'], tags)
    if not k:
        unmatched.append((r['id'], r['province_name'], r['category'], r['title'], tags))

print(f"Remaining unmatched with smart token matcher: {len(unmatched)} / {len(rows)}")

# Output all remaining unmatched to json
with open(r'd:\Andya\Lomba\budayaHackathon\data\remaining_unmatched.json', 'w', encoding='utf-8') as f:
    json.dump([{'id': u[0], 'prov': u[1], 'cat': u[2], 'title': u[3], 'tags': u[4]} for u in unmatched], f, indent=2, ensure_ascii=False)

print("Saved remaining unmatched to data/remaining_unmatched.json")
