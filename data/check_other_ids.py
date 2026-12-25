import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT count(*) FROM province_representations WHERE id LIKE 'REP-%'")
count_dash = c.fetchone()[0]

c.execute("SELECT count(*) FROM province_representations WHERE id NOT LIKE 'REP-%'")
count_not_dash = c.fetchone()[0]

print(f"IDs with REP-: {count_dash}")
print(f"IDs NOT with REP-: {count_not_dash}")

c.execute("SELECT id, province_name, title FROM province_representations WHERE id NOT LIKE 'REP-%' LIMIT 15")
for r in c.fetchall():
    print(r)

conn.close()
