import sqlite3

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
c.execute("PRAGMA table_info(province_representations)")
cols = [col[1] for col in c.fetchall()]

if "video_url" not in cols:
    c.execute("ALTER TABLE province_representations ADD COLUMN video_url TEXT DEFAULT ''")
    print("Added video_url column")
else:
    print("video_url already exists")

if "video_title" not in cols:
    c.execute("ALTER TABLE province_representations ADD COLUMN video_title TEXT DEFAULT ''")
    print("Added video_title column")
else:
    print("video_title already exists")

conn.commit()
conn.close()
print("Database schema checked/updated.")
