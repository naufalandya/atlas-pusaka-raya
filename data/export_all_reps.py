import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, province_name, category, title, secondary_title FROM province_representations ORDER BY province_name, category, title")
rows = [dict(r) for r in c.fetchall()]

with open(r'd:\Andya\Lomba\budayaHackathon\data\all_representations_current.json', 'w', encoding='utf-8') as f:
    json.dump(rows, f, indent=2, ensure_ascii=False)

print(f"Exported {len(rows)} representations to data/all_representations_current.json")
conn.close()
