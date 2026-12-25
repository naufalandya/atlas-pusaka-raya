import sqlite3
import re

print("=== CHECKING PROVINCE REPRESENTATIONS IN DB ===")
conn = sqlite3.connect(r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db")
c = conn.cursor()
c.execute("SELECT id, province_name, category, title, asset_key FROM province_representations WHERE category='senjata'")
rows = c.fetchall()
print(f"Total weapons in DB: {len(rows)}")
for r in rows:
    print(f"{r[0]} | {r[1]} | {r[3]} | asset_key: {r[4]}")

conn.close()
