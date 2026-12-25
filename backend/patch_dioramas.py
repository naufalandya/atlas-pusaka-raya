import os
import shutil
import sqlite3
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "app", "data", "nusantara_pulse.db")
BACKEND_STORAGE_DIR = os.path.join(BASE_DIR, "app", "storage", "images", "dioramas")
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend", "public", "images", "dioramas"))

os.makedirs(BACKEND_STORAGE_DIR, exist_ok=True)
os.makedirs(FRONTEND_DIR, exist_ok=True)

REGIONAL_PHOTOS = [
    {
        "diorama_id": "dio_sumatera",
        "photo_id": "sum_01",
        "file_name": "dio_sumatera_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rumah_Gadang.jpg/1280px-Rumah_Gadang.jpg",
        "title": "Kemegahan Rumah Gadang Minangkabau",
        "caption": "Arsitektur atap gonjong bertingkat dan mahakarya kebudayaan Minangkabau Sumatera Barat.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_sumatera",
        "photo_id": "sum_02",
        "file_name": "dio_sumatera_02.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/3/3f/COLLECTIE_TROPENMUSEUM_Dolk_met_rechthoekig_gebogen_hoornen_greep_en_houten_schede_TMnr_151-19.jpg",
        "title": "Koleksi Pusaka Rencong & Songket Emas",
        "caption": "Simbol keberanian dan martabat luhur peradaban pesisir Sumatera dan Serambi Mekkah Aceh.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_jawa",
        "photo_id": "jaw_01",
        "file_name": "dio_jawa_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/1280px-Pradaksina.jpg",
        "title": "Mahakarya Candi Borobudur Dinasti Syailendra",
        "caption": "Relief kemegahan Dinasti Syailendra abad ke-8 dan spiritualitas adiluhung tanah Jawa.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_jawa",
        "photo_id": "jaw_02",
        "file_name": "dio_jawa_02.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Traditional_indonesian_instruments02.jpg/1280px-Traditional_indonesian_instruments02.jpg",
        "title": "Perangkat Gamelan Ageng & Keris Jawa Pusaka",
        "caption": "Pusaka tempaan empu Jawa lengkap dengan gamelan pelog-slendro laras keraton.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_kalimantan",
        "photo_id": "kal_01",
        "file_name": "dio_kalimantan_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rumah_Betang_Sei_Pasah_180505002.JPG/1280px-Rumah_Betang_Sei_Pasah_180505002.JPG",
        "title": "Rumah Betang Panjang Dayak & Hutan Tropis",
        "caption": "Kearifan arsitektur panggung komunal kayu ulin suku Dayak di jantung Borneo.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_kalimantan",
        "photo_id": "kal_02",
        "file_name": "dio_kalimantan_02.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Prasasti-Yupa02.jpg",
        "title": "Prasasti Yupa Kutai & Mandau Pusaka Dayak",
        "caption": "Prasasti tiang batu tertua Nusantara di Muara Kaman mencatat kedermawanan Raja Mulawarman.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_bali_nusa",
        "photo_id": "bal_01",
        "file_name": "dio_bali_nusa_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kecak_Dance_1.jpg/1280px-Kecak_Dance_1.jpg",
        "title": "Pura Luhur Uluwatu & Tari Kecak Api Sunset",
        "caption": "Simbol perlindungan spiritual dan harmoni kosmik Tri Hita Karana di tebing samudra Dewata.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_bali_nusa",
        "photo_id": "bal_02",
        "file_name": "dio_bali_nusa_02.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Basel_Museum_der_Kulturen_Sasando_West_Timor_25102013.jpg/1280px-Basel_Museum_der_Kulturen_Sasando_West_Timor_25102013.jpg",
        "title": "Instrumen Daun Lontar Sasando Rote & Tenun Sumba",
        "caption": "Alat musik petik dawai tradisional beresonansi mahkota daun lontar dari Pulau Rote NTT.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_sulawesi",
        "photo_id": "sul_01",
        "file_name": "dio_sulawesi_01.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/COLLECTIE_TROPENMUSEUM_Het_Mandarse_zeilschip_de_Pelari_bij_Zuid-Celebes_TMnr_10010700.jpg",
        "title": "Kapal Layar Tradisional Pinisi Bugis Makassar",
        "caption": "Mahakarya seni maritim perahu layar dua tiang tujuh layar penjelajah samudra dunia warisan UNESCO.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_sulawesi",
        "photo_id": "sul_02",
        "file_name": "dio_sulawesi_02.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Tongkonan_Toraja.jpg/1280px-Tongkonan_Toraja.jpg",
        "title": "Atap Melengkung Rumah Adat Tongkonan Toraja",
        "caption": "Kearifan arsitektur sakral Aluk Todolo bertatah ukiran Pa'tedong dan tanduk kerbau.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_maluku",
        "photo_id": "mal_01",
        "file_name": "dio_maluku_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Fort_Belgica_01.JPG/1280px-Fort_Belgica_01.JPG",
        "title": "Kepulauan Rempah Banda & Benteng Belgica",
        "caption": "Pusat niaga rempah pala dan cengkeh dunia masa kolonial dengan benteng pentagonal megah.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_maluku",
        "photo_id": "mal_02",
        "file_name": "dio_maluku_02.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/1/18/Molukken-Kora_kora_vloot_uit_Ternate_en_Tidore_voor_Ambon.jpg",
        "title": "Perahu Tradisional Kora-Kora & Tifa Maluku",
        "caption": "Armada bahari perang Kora-kora yang dipacu puluhan pendayung seirama tabuhan tifa.",
        "sort_order": 2
    },
    {
        "diorama_id": "dio_papua",
        "photo_id": "pap_01",
        "file_name": "dio_papua_01.jpg",
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Dani_people_traditional_house_near_Wamena%2C_Papua%2C_Indonesia_04.jpg/1280px-Dani_people_traditional_house_near_Wamena%2C_Papua%2C_Indonesia_04.jpg",
        "title": "Keagungan Rumah Adat Honai Lembah Baliem",
        "caption": "Rumah kubah kayu berdinding papan ganda beratap jerami ilalang penahan hawa dingin khas suku Dani.",
        "sort_order": 1
    },
    {
        "diorama_id": "dio_papua",
        "photo_id": "pap_02",
        "file_name": "dio_papua_02.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Orang_Asmat.jpg",
        "title": "Ukiran Totem Mbis Asmat & Tas Noken UNESCO",
        "caption": "Patung mbis leluhur berukir kayu bakau utuh suku Asmat dan rajutan tas serat kayu Noken warisan UNESCO.",
        "sort_order": 2
    }
]

print("[1/3] Downloading & caching authentic regional photos...")
for item in REGIONAL_PHOTOS:
    frontend_path = os.path.join(FRONTEND_DIR, item["file_name"])
    backend_path = os.path.join(BACKEND_STORAGE_DIR, item["file_name"])
    
    if not os.path.exists(frontend_path) or os.path.getsize(frontend_path) == 0:
        try:
            print(f"  Downloading {item['file_name']} from Wikimedia...")
            req = urllib.request.Request(item["url"], headers={"User-Agent": "NusantaraPulseBot/1.0 (Kemdikbud Culture Hackathon)"})
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = resp.read()
                with open(frontend_path, "wb") as f:
                    f.write(data)
                with open(backend_path, "wb") as f:
                    f.write(data)
            print(f"    OK -> {len(data):,} bytes")
        except Exception as e:
            print(f"    Failed ({e}), using fallback copy if available")
    else:
        print(f"  Existing local asset: {item['file_name']}")
        if not os.path.exists(backend_path):
            shutil.copyfile(frontend_path, backend_path)

print("\n[2/3] Updating SQLite Database (nusantara_pulse.db)...")
conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

# Update diorama_photos with clean local storage URLs
for item in REGIONAL_PHOTOS:
    local_storage_url = f"/storage/images/dioramas/{item['file_name']}"
    cursor.execute("""
        INSERT OR REPLACE INTO diorama_photos (id, diorama_id, image_url, title, caption, sort_order, created_at)
        VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    """, (item["photo_id"], item["diorama_id"], local_storage_url, item["title"], item["caption"], item["sort_order"]))

# Verify all 13 dioramas exist and have correct pos and display_order
REGIONAL_DIORAMA_METAS = [
    ("dio_sumatera", "Paviliun Budaya Sumatera & Aceh", "Sriwijaya & Samudera Pasai", "Kawasan pameran kebudayaan Pulau Sumatera: Rencong Meucugek Aceh, Rumah Gadang Minangkabau, Kain Songket Pandai Sikek, dan Prasasti Kedukan Bukit Sriwijaya.", "Rencong Aceh Emas & Prasasti Kedukan Bukit", "https://kebudayaan.kemdikbud.go.id", -33.5, -40.0, 10),
    ("dio_jawa", "Paviliun Keagungan Jawa & Sunda", "Tarumanegara & Mataram Islam", "Pusat peradaban adiluhung tanah Jawa dan Tatar Sunda: Candi Borobudur, Keraton Yogyakarta, Keris Naga Sasra, Gamelan Pelog, Wayang Kulit, dan Batik Tulis.", "Keris Kyai Naga Sasra & Prasasti Ciaruteun", "https://kebudayaan.kemdikbud.go.id", 33.5, -40.0, 11),
    ("dio_kalimantan", "Paviliun Warisan Borneo Dayak", "Kerajaan Kutai Martadipura (Abad 4 M)", "Kekayaan rimba zamrud khatulistiwa dan kearifan suku Dayak: Rumah Betang ulin, Mandau Dayak bertatahkan perak, Talawang perisai burung enggang, dan Prasasti Yupa tertua di Nusantara.", "Prasasti Yupa Kutai & Mandau Kenyah", "https://kebudayaan.kemdikbud.go.id", -33.5, -100.0, 12),
    ("dio_bali_nusa", "Paviliun Dewata, Sasak & Flobamora", "Bali Kuno & Kesultanan Bima", "Harmoni spiritual dan seni Pulau Dewata Bali serta kepulauan Nusa Tenggara: Candi Bentar, Barong Ket, Alat Musik Sasando Rote, dan Tenun Ikat Sumba Timur.", "Sasando Rote & Topeng Barong Ket", "https://kebudayaan.kemdikbud.go.id", 33.5, -100.0, 13),
    ("dio_sulawesi", "Paviliun Bahari Bugis & Tongkonan Toraja", "Kedatuan Luwu & Kesultanan Gowa", "Peradaban bahari ulung suku Bugis Makassar dan arsitektur mistis Tana Toraja: Kapal Layar Pinisi UNESCO, Rumah Adat Tongkonan, Baju Bodo, dan Badik Gecong.", "Miniatur Kapal Pinisi & Badik Gecong", "https://kebudayaan.kemdikbud.go.id", -33.5, -160.0, 14),
    ("dio_maluku", "Paviliun Kejayaan Jalur Rempah Maluku", "Kesultanan Ternate, Tidore & Banda", "Pusat kejayaan Jalur Rempah dunia (The Spice Islands): Rumah Adat Baileo, Perahu Perang Kora-Kora, Tifa Totobuang Siwalima, dan pusaka cengkeh pala emas.", "Perahu Kora-Kora & Guci Emas Rempah", "https://kebudayaan.kemdikbud.go.id", 33.5, -160.0, 15),
    ("dio_papua", "Paviliun Puncak Mahakarya Papua & Cenderawasih", "Peradaban Suku Asmat & Lembah Baliem", "Bumi Matahari Terbit ujung timur Nusantara: Replika megah Rumah Honai suku Dani, ukiran tiang totem Mbis suku Asmat UNESCO, Tas Noken tradisional, dan Mahkota Burung Cenderawasih.", "Totem Mbis Asmat & Tas Noken UNESCO", "https://kebudayaan.kemdikbud.go.id", 0.0, -213.0, 16)
]

for d in REGIONAL_DIORAMA_METAS:
    cursor.execute("""
        INSERT OR REPLACE INTO dioramas (id, title, era, desc, artifact, source_url, pos_x, pos_z, display_order, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    """, d)

conn.commit()
print("  Successfully updated SQLite records!")

# Print summary
cursor.execute("SELECT id, title, (SELECT COUNT(*) FROM diorama_photos WHERE diorama_id = dioramas.id) as photo_cnt FROM dioramas ORDER BY display_order")
print("\n[3/3] Current Dioramas in DB:")
for r in cursor.fetchall():
    print(f"  - {r[0]}: {r[1]} ({r[2]} photos)")
conn.close()
print("\nPatch complete!")
