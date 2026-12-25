import sqlite3
import re

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
c.execute("SELECT id, asset_key FROM province_representations WHERE category='senjata'")
key_map = dict(c.fetchall())
conn.close()

ts_path = r"D:\Andya\Lomba\budayaHackathon\frontend\src\data\provinceRepresentations.ts"
with open(ts_path, 'r', encoding='utf-8') as f:
    content = f.read()

count = 0
for rep_id, asset_key in key_map.items():
    # Search for id: "rep_id" ... assetKey: "..."
    pattern = re.compile(r'(id:\s*[\'"]' + re.escape(rep_id) + r'[\'"].*?assetKey:\s*[\'"])([^\'"]+)([\'"])', re.DOTALL)
    m = pattern.search(content)
    if m and m.group(2) != asset_key:
        content = pattern.sub(r'\g<1>' + asset_key + r'\g<3>', content)
        count += 1

with open(ts_path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"Updated {count} representations in provinceRepresentations.ts")
