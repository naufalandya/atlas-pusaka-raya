import sqlite3
import json

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

cursor.execute("SELECT category, count(*) FROM province_representations GROUP BY category")
print("Categories in province_representations:")
for r in cursor.fetchall():
    print(f"  {r[0]}: {r[1]}")

cursor.execute("SELECT province_name, count(*) FROM province_representations GROUP BY province_name")
provs = cursor.fetchall()
print(f"\nTotal provinces in representations: {len(provs)}")
for r in provs[:10]:
    print(f"  {r[0]}: {r[1]} items")

cursor.execute("SELECT count(DISTINCT province_name) FROM province_representations")
print(f"Distinct provinces: {cursor.fetchone()[0]}")

conn.close()
