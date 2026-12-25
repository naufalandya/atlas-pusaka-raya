import sqlite3
import json

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()

print("=================================================================")
print("             AUDIT DATABASE NUSANTARA_PULSE.DB                   ")
print("=================================================================")

# 1. PROVINCE PROFILES
c.execute("SELECT count(*) FROM province_profiles")
prof_count = c.fetchone()[0]
print(f"1. PROVINCE PROFILES: {prof_count} provinsi terdaftar.")

# 2. PROVINCE REPRESENTATIONS
c.execute("SELECT count(*) FROM province_representations")
total_reps = c.fetchone()[0]
print(f"2. PROVINCE REPRESENTATIONS: {total_reps} total representasi budaya.")

# Check image_url
c.execute("SELECT count(*) FROM province_representations WHERE image_url IS NULL OR image_url = ''")
empty_images = c.fetchone()[0]
c.execute("SELECT count(*) FROM province_representations WHERE image_url LIKE '%unsplash.com/photo-1596402184320-417e7178b2cd%'")
template_images = c.fetchone()[0]
print(f"   - Gambar kosong: {empty_images}")
print(f"   - Gambar template/placeholder: {template_images}")

# Check video_url
c.execute("SELECT count(*) FROM province_representations WHERE video_url IS NOT NULL AND video_url != ''")
with_videos = c.fetchone()[0]
print(f"   - Video dokumenter terisi: {with_videos} / {total_reps} ({with_videos/total_reps*100:.1f}%)")

# Check asset_key
c.execute("SELECT count(*) FROM province_representations WHERE asset_key IS NOT NULL AND asset_key != ''")
with_asset_key = c.fetchone()[0]
print(f"   - Asset key 3D terisi: {with_asset_key} / {total_reps} ({with_asset_key/total_reps*100:.1f}%)")

# Check categories breakdown
c.execute("SELECT category, count(*) FROM province_representations GROUP BY category ORDER BY count(*) DESC")
cats = c.fetchall()
print("\n3. BREAKDOWN KATEGORI:")
for cat, cnt in cats:
    print(f"   - {cat:<20}: {cnt} objek")

# Check Senjata / Pusaka
c.execute("SELECT count(*) FROM province_representations WHERE category='senjata'")
senjata_count = c.fetchone()[0]
print(f"\n4. SENJATA PUSAKA:")
print(f"   - Total senjata pusaka: {senjata_count}")
c.execute("SELECT DISTINCT asset_key FROM province_representations WHERE category='senjata'")
senjata_keys = [r[0] for r in c.fetchall()]
print(f"   - Variasi asset_key senjata: {senjata_keys}")

# Check if any missing video_url
c.execute("SELECT id, province_name, title FROM province_representations WHERE video_url IS NULL OR video_url = ''")
missing_videos = c.fetchall()
if missing_videos:
    print(f"\n[PERINGATAN] Ada {len(missing_videos)} item tanpa video_url:")
    for mv in missing_videos[:5]:
        print(f"   * {mv[0]} | {mv[1]} - {mv[2]}")
else:
    print("\n   [VERIFIKASI SUKSES] 100% item memiliki video dokumenter!")

# Check if any missing images
c.execute("SELECT id, province_name, title FROM province_representations WHERE image_url IS NULL OR image_url = ''")
missing_imgs = c.fetchall()
if missing_imgs:
    print(f"\n[PERINGATAN] Ada {len(missing_imgs)} item tanpa gambar:")
    for mi in missing_imgs[:5]:
        print(f"   * {mi[0]} | {mi[1]} - {mi[2]}")
else:
    print("   [VERIFIKASI SUKSES] 100% item memiliki gambar terverifikasi!")

conn.close()
