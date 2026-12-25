import sqlite3
import os
import re

print("=== CHECKING SQLITE DATABASE COLUMNS ===")
db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
for table in ['province_representations', 'province_profiles']:
    c.execute(f"PRAGMA table_info({table})")
    cols = c.fetchall()
    print(f"Columns for {table}: {[col[1] for col in cols]}")

c.execute("SELECT name FROM sqlite_master WHERE type='table'")
print("All tables:", [r[0] for r in c.fetchall()])

# Check if any video columns exist in tables
for tbl in [r[0] for r in c.fetchall()]:
    c.execute(f"PRAGMA table_info({tbl})")
    cols = [col[1] for col in c.fetchall()]
    video_cols = [col for col in cols if 'video' in col.lower() or 'youtube' in col.lower()]
    if video_cols:
        print(f"Table {tbl} has video cols: {video_cols}")

conn.close()

print("\n=== CHECKING FRONTEND TYPES FOR VIDEO ===")
frontend_dir = r"D:\Andya\Lomba\budayaHackathon\frontend\src"
for root, _, files in os.walk(frontend_dir):
    for f in files:
        if f.endswith(('.ts', '.tsx')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8', errors='ignore') as fl:
                cnt = fl.read()
                if 'video_url' in cnt or 'videoUrl' in cnt:
                    print(f"Found in {f}")
