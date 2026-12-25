import sqlite3
import re

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()

c.execute("SELECT id, province_name, title, asset_key FROM province_representations WHERE category='senjata'")
rows = c.fetchall()

def determine_pusaka_key(title, province):
    t = title.lower()
    p = province.lower()
    if 'kujang' in t:
        return 'kujang_pajajaran'
    elif 'rencong' in t:
        return 'rencong_aceh'
    elif 'mandau' in t:
        return 'mandau_dayak'
    elif 'badik' in t or 'gayang' in t or 'gecong' in t:
        return 'badik_gecong'
    elif 'celurit' in t or 'sakera' in t:
        return 'celurit_madura'
    elif 'piso gaja' in t or 'gaja dompak' in t:
        return 'piso_gaja_dompak'
    elif 'salawaku' in t or 'parang' in t and ('maluku' in p or 'pattimura' in t):
        return 'parang_salawaku'
    elif 'trisula' in t:
        return 'trisula_palembang'
    elif 'ciomas' in t:
        return 'golok_ciomas'
    elif 'betawi' in t or 'gobang' in t:
        return 'golok_betawi'
    elif 'panah' in t or 'busur' in t:
        return 'busur_panah_papua'
    elif 'santi' in t or 'kabasaran' in t:
        return 'pedang_santi'
    elif 'jenawi' in t:
        return 'pedang_jenawi'
    elif 'karambit' in t or 'kurambiak' in t:
        return 'karambit_minang'
    elif 'sumpit' in t or 'sipet' in t or 'damek' in t:
        return 'sipet_sumpit'
    elif 'kasuari' in t or 'belati' in t:
        return 'belati_kasuari'
    elif 'kalawai' in t:
        return 'tombak_kalawai'
    elif 'sege' in t:
        return 'tombak_sege'
    elif 'tombak' in t:
        return 'tombak_kalawai'
    elif 'keris' in t:
        return 'keris_pusaka'
    elif 'pasatimpo' in t:
        return 'keris_pusaka'
    elif 'siwar' in t:
        return 'golok_jawara'
    elif 'wamilo' in t:
        return 'golok_jawara'
    elif 'sampari' in t:
        return 'keris_pusaka'
    elif 'kabeala' in t:
        return 'parang_salawaku'
    return 'keris_pusaka'

updates = []
for r in rows:
    rid, prov, title, old_key = r
    new_key = determine_pusaka_key(title, prov)
    if new_key != old_key:
        updates.append((new_key, rid, title, old_key))

print(f"Total weapons to patch in DB: {len(updates)}")
for new_key, rid, title, old_key in updates:
    print(f"  {rid} | {title} | {old_key} -> {new_key}")
    c.execute("UPDATE province_representations SET asset_key=? WHERE id=?", (new_key, rid))

conn.commit()
conn.close()
print("Database successfully patched!")
