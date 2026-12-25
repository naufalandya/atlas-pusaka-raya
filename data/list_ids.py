import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT id, province_name, title, category FROM province_representations ORDER BY id LIMIT 30")
for r in c.fetchall():
    print(r)

conn.close()
