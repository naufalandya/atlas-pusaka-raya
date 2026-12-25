import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

print("--- SAMPLE PROVINCE PROFILES (5 rows) ---")
cursor.execute("SELECT id, name, island, bg_image FROM province_profiles LIMIT 5")
for r in cursor.fetchall():
    print(dict(r))

print("\n--- SAMPLE PROVINCE REPRESENTATIONS (15 rows) ---")
cursor.execute("SELECT id, province_name, category, title, image_url FROM province_representations LIMIT 15")
for r in cursor.fetchall():
    print(dict(r))

print("\n--- SAMPLE DIORAMAS & PHOTOS ---")
cursor.execute("SELECT id, title, era, artifact, source_url FROM dioramas LIMIT 5")
for r in cursor.fetchall():
    print(dict(r))

cursor.execute("SELECT id, diorama_id, image_url, title FROM diorama_photos LIMIT 5")
for r in cursor.fetchall():
    print(dict(r))

# Check domains of image_url in province_representations
cursor.execute("SELECT image_url FROM province_representations")
urls = [r[0] for r in cursor.fetchall()]
from urllib.parse import urlparse
from collections import Counter
domains = Counter([urlparse(u).netloc for u in urls if u])
print("\n--- DOMAINS IN PROVINCE REPRESENTATIONS ---")
for d, c in domains.most_common():
    print(f"{d}: {c}")

conn.close()
