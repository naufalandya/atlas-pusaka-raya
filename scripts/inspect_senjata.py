import sqlite3
import json
import re

print("--- SQLITE PUSAKA / SENJATA ---")
conn = sqlite3.connect(r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db")
c = conn.cursor()
c.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = [row[0] for row in c.fetchall()]
print("Tables:", tables)

if "province_representations" in tables:
    c.execute("SELECT id, province_name, category, title, asset_key FROM province_representations WHERE category='senjata' OR title LIKE '%Keris%' OR title LIKE '%Rencong%' OR title LIKE '%Kujang%' OR title LIKE '%Mandau%' OR title LIKE '%Badik%' OR title LIKE '%Celurit%' OR title LIKE '%Golok%' OR title LIKE '%Parang%' OR title LIKE '%Tombak%' OR title LIKE '%Pusaka%'")
    rows = c.fetchall()
    print(f"Total matching items in DB: {len(rows)}")
    for r in rows:
        print(f"  {r[0]} | {r[1]} | {r[2]} | {r[3]} | asset_key: {r[4]}")

if "cultural_items" in tables:
    c.execute("SELECT id, title, category, asset_key FROM cultural_items WHERE category='senjata' OR title LIKE '%Keris%' OR title LIKE '%Rencong%' OR title LIKE '%Kujang%' OR title LIKE '%Mandau%' OR title LIKE '%Badik%' OR title LIKE '%Celurit%' OR title LIKE '%Golok%' OR title LIKE '%Parang%' OR title LIKE '%Tombak%' OR title LIKE '%Pusaka%'")
    rows = c.fetchall()
    print(f"Total matching cultural_items in DB: {len(rows)}")
    for r in rows[:15]:
        print(f"  {r[0]} | {r[1]} | {r[2]} | asset_key: {r[3]}")

conn.close()
