import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT DISTINCT name FROM province_profiles ORDER BY name")
profiles = set([r[0] for r in c.fetchall()])

c.execute("SELECT DISTINCT province_name FROM province_representations ORDER BY province_name")
reps = set([r[0] for r in c.fetchall()])

print("Profiles count:", len(profiles))
print("Reps count:", len(reps))

print("\nIn reps but not profiles:", reps - profiles)
print("In profiles but not reps:", profiles - reps)

conn.close()
