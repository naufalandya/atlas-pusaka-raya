import sqlite3

conn = sqlite3.connect(r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db')
cursor = conn.cursor()

cursor.execute("SELECT id, title, image_url FROM province_representations LIMIT 10")
for row in cursor.fetchall():
    print(row)

cursor.execute("SELECT count(*) FROM province_representations WHERE image_url != ''")
non_empty = cursor.fetchone()[0]
cursor.execute("SELECT count(*) FROM province_representations")
total = cursor.fetchone()[0]
print(f"Total: {total}, Non-empty imageUrl: {non_empty}")

conn.close()
