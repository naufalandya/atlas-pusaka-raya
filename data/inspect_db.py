import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = [row[0] for row in cursor.fetchall()]
print('Tables in DB:', tables)

for t in tables:
    cursor.execute(f"SELECT count(*) FROM [{t}]")
    cnt = cursor.fetchone()[0]
    cursor.execute(f"PRAGMA table_info([{t}])")
    cols = [c[1] for c in cursor.fetchall()]
    print(f'Table {t} ({cnt} rows): {cols}')

conn.close()
