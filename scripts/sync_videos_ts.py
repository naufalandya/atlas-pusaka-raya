import sqlite3
import re

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
c.execute("SELECT id, video_url, video_title FROM province_representations WHERE video_url IS NOT NULL AND video_url != ''")
video_map = {row[0]: (row[1], row[2].replace('"', '\\"')) for row in c.fetchall()}
conn.close()

print(f"Total videos to sync from DB: {len(video_map)}")

ts_path = r"D:\Andya\Lomba\budayaHackathon\frontend\src\data\provinceRepresentations.ts"
with open(ts_path, 'r', encoding='utf-8') as f:
    content = f.read()

count = 0
for rep_id, (vurl, vtitle) in video_map.items():
    # If videoUrl already in rep, replace it; else insert after imageUrl: "..."
    # Pattern to find id: "rep_id" block
    rep_pat = re.compile(r'(id:\s*[\'"]' + re.escape(rep_id) + r'[\'"].*?imageUrl:\s*[\'"][^\'"]+[\'"],?)', re.DOTALL)
    m = rep_pat.search(content)
    if m:
        # Check if videoUrl is already present in this block
        block_text = m.group(1)
        # We replace block_text to add videoUrl and videoTitle if not present
        if f'videoUrl: "{vurl}"' not in content:
            # Let's insert after imageUrl
            replacement = block_text + f'\n    videoUrl: "{vurl}",\n    videoTitle: "{vtitle}",'
            content = content.replace(block_text, replacement, 1)
            count += 1

with open(ts_path, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"Successfully synced {count} documentary videos into provinceRepresentations.ts!")
