import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT id, title, asset_key, tags FROM province_representations WHERE id LIKE 'REP\_%' ESCAPE '\\' LIMIT 20")
for r in c.fetchall():
    print(f"[{r['id']}] title='{r['title']}', asset_key='{r['asset_key']}', tags={r['tags']}")

conn.close()
