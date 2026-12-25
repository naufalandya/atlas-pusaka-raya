import sqlite3
import re

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
c.execute("SELECT id, province_name, category, title FROM province_representations")
db_items = c.fetchall()
conn.close()

print(f"Total items in DB: {len(db_items)}")

# Group by category
from collections import defaultdict
by_cat = defaultdict(list)
for item in db_items:
    by_cat[item[2]].append(item)

for cat, lst in by_cat.items():
    print(f"\n--- {cat.upper()} ({len(lst)} items) ---")
    for r in lst[:10]:
        print(f"  [{r[0]}] {r[1]} - {r[3]}")
    if len(lst) > 10:
        print(f"  ... and {len(lst) - 10} more")
