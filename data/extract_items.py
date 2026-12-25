import json
import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, secondary_title, description FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]

print(f"Total rows: {len(rows)}")

# Print unique titles sample
for r in rows[:20]:
    print(f"[{r['category']}] {r['province_name']} - {r['title']}")

conn.close()
