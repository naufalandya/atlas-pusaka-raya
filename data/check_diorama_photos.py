import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("SELECT * FROM diorama_photos")
rows = c.fetchall()
print(f"Total diorama photos: {len(rows)}")
for r in rows:
    print(dict(r))

conn.close()
