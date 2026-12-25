import sqlite3

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT id FROM province_representations")
ids = [r[0] for r in c.fetchall()]
print(f"Total IDs: {len(ids)}")
id_types = {}
for i in ids:
    prefix = i.split('_')[0] if '_' in i else i.split('-')[0]
    id_types[prefix] = id_types.get(prefix, 0) + 1
print("ID prefixes:", id_types)

# Let's inspect some sample rows with REP_ vs REP-
c.execute("SELECT id, province_name, title, category FROM province_representations WHERE id LIKE 'REP-%' LIMIT 5")
print("\nSample REP-:")
for r in c.fetchall():
    print(r)

c.execute("SELECT id, province_name, title, category FROM province_representations WHERE id LIKE 'REP_%' LIMIT 5")
print("\nSample REP_:")
for r in c.fetchall():
    print(r)

conn.close()
