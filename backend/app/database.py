import os
import sqlite3
import hashlib
import json
from datetime import datetime
from typing import List, Dict, Any, Optional

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_DIR = os.path.join(BASE_DIR, "app", "data")
STORAGE_DIR = os.path.join(BASE_DIR, "app", "storage")
DB_PATH = os.path.join(DATA_DIR, "nusantara_pulse.db")

os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(os.path.join(STORAGE_DIR, "audio"), exist_ok=True)
os.makedirs(os.path.join(STORAGE_DIR, "images"), exist_ok=True)
os.makedirs(os.path.join(STORAGE_DIR, "uploads"), exist_ok=True)
os.makedirs(os.path.join(STORAGE_DIR, "models_3d"), exist_ok=True)

def get_db():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def hash_password(password: str, salt: str = "NusantaraBudaya2026") -> str:
    return hashlib.sha256((password + salt).encode('utf-8')).hexdigest()

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # 1. Admin Users Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS admin_users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            name TEXT NOT NULL,
            role TEXT DEFAULT 'admin',
            last_login TEXT,
            created_at TEXT NOT NULL
        )
    """)

    # 2. Proklamasi Settings Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS proklamasi_settings (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            orator TEXT NOT NULL,
            year TEXT NOT NULL,
            audio_url TEXT NOT NULL,
            transcript TEXT NOT NULL,
            is_active INTEGER DEFAULT 1,
            source_info TEXT,
            updated_at TEXT NOT NULL
        )
    """)

    # 3. Dioramas Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS dioramas (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            era TEXT NOT NULL,
            desc TEXT NOT NULL,
            artifact TEXT NOT NULL,
            source_url TEXT,
            pos_x REAL DEFAULT 0,
            pos_z REAL DEFAULT 0,
            display_order INTEGER DEFAULT 0,
            created_at TEXT NOT NULL
        )
    """)

    # 4. Diorama Photos Table (Multi-photo per diorama)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS diorama_photos (
            id TEXT PRIMARY KEY,
            diorama_id TEXT NOT NULL,
            image_url TEXT NOT NULL,
            title TEXT,
            caption TEXT,
            sort_order INTEGER DEFAULT 0,
            created_at TEXT NOT NULL,
            FOREIGN KEY (diorama_id) REFERENCES dioramas (id) ON DELETE CASCADE
        )
    """)

    # 5. Province Profiles Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS province_profiles (
            id TEXT PRIMARY KEY,
            name TEXT UNIQUE NOT NULL,
            island TEXT NOT NULL,
            bg_image TEXT,
            subtitle TEXT,
            cultural_motto TEXT,
            lat REAL,
            lng REAL,
            updated_at TEXT NOT NULL
        )
    """)

    # 6. Province Representations Table (senjata, alat_musik, baju, hewan, tempat)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS province_representations (
            id TEXT PRIMARY KEY,
            province_name TEXT NOT NULL,
            island TEXT NOT NULL,
            category TEXT NOT NULL,
            title TEXT NOT NULL,
            secondary_title TEXT,
            emoji TEXT,
            asset_key TEXT,
            min_zoom INTEGER DEFAULT 5,
            city_regency TEXT,
            description TEXT,
            badge_color TEXT,
            accent_color TEXT,
            image_url TEXT,
            model_3d_url TEXT,
            unesco_status TEXT,
            tags TEXT,
            is_popular INTEGER DEFAULT 0,
            lat REAL,
            lng REAL,
            updated_at TEXT NOT NULL
        )
    """)

    # 7. Storage Files Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS storage_files (
            id TEXT PRIMARY KEY,
            original_filename TEXT NOT NULL,
            stored_filename TEXT NOT NULL,
            file_path TEXT NOT NULL,
            public_url TEXT NOT NULL,
            file_size INTEGER NOT NULL,
            mime_type TEXT NOT NULL,
            category TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)

    conn.commit()

    # Seed Default Admin
    admin_email = "andyakuliah@gmail.com"
    admin_pw_plain = "Phoeblex25*"
    pw_hash = hash_password(admin_pw_plain)

    cursor.execute("SELECT id FROM admin_users WHERE email = ?", (admin_email,))
    existing_admin = cursor.fetchone()
    if not existing_admin:
        cursor.execute("""
            INSERT INTO admin_users (email, password_hash, name, role, created_at)
            VALUES (?, ?, ?, ?, ?)
        """, (admin_email, pw_hash, "Andya Administrator", "superadmin", datetime.now().isoformat()))
        conn.commit()

    # Seed Proklamasi Authentic Voice
    cursor.execute("SELECT id FROM proklamasi_settings WHERE id = 'proklamasi_1945'")
    existing_proklamasi = cursor.fetchone()
    if not existing_proklamasi:
        cursor.execute("""
            INSERT INTO proklamasi_settings (id, title, orator, year, audio_url, transcript, is_active, source_info, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "proklamasi_1945",
            "Pembacaan Teks Proklamasi Kemerdekaan Republik Indonesia 17 Agustus 1945",
            "Ir. Soekarno (Bung Karno)",
            "1945",
            "/storage/audio/proklamasi_sukarno_asli.ogg",
            "PROKLAMASI. Kami bangsa Indonesia dengan ini menjatakan Kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara seksama dan dalam tempo jang sesingkat-singkatnja. Djakarta, hari 17 boelan 8 tahoen 05. Atas nama bangsa Indonesia, Soekarno/Hatta.",
            1,
            "Rekaman Suara Asli Bung Karno - Arsip Nasional Republik Indonesia & Wikimedia Commons (Public Domain)",
            datetime.now().isoformat()
        ))
        conn.commit()

    # Seed Initial Dioramas with Multi-Photo Collections
    cursor.execute("SELECT COUNT(*) as cnt FROM dioramas")
    dio_count = cursor.fetchone()['cnt']
    if dio_count == 0:
        seed_dioramas(cursor)
        conn.commit()

    conn.close()

def seed_dioramas(cursor):
    diorama_seeds = [
        {
            "id": "sangiran",
            "title": "Manusia Purba Sangiran",
            "era": "1.8 Jt SM",
            "desc": "Awal kehidupan manusia purba Homo erectus di kubah Sangiran, lembah purba Bengawan Solo yang diakui UNESCO sebagai Warisan Dunia.",
            "artifact": "Fosil Rahang Sangiran 17",
            "source_url": "https://whc.unesco.org/en/list/593/",
            "pos_x": -58.0,
            "pos_z": -35.0,
            "display_order": 1,
            "photos": [
                {
                    "id": "sangiran_01",
                    "url": "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
                    "title": "Lansekap Lembah Purba Sangiran",
                    "caption": "Kubah stratigrafi geologi Sangiran berusia jutaan tahun."
                },
                {
                    "id": "sangiran_02",
                    "url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
                    "title": "Rekonstruksi Fosil Homo Erectus",
                    "caption": "Artefak tengkorak dan kapak genggam paleolitikum."
                },
                {
                    "id": "sangiran_03",
                    "url": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
                    "title": "Museum Prasejarah Sangiran Klaster Krikilan",
                    "caption": "Pusat ekskavasi dan laboratorium arkeologi dunia."
                }
            ]
        },
        {
            "id": "borobudur",
            "title": "Kejayaan Borobudur",
            "era": "Abad 8 - 9 M",
            "desc": "Mahakarya wangsa Syailendra dalam mendirikan monumen stupa Borobudur berpadu dengan maritim Sriwijaya.",
            "artifact": "Prasasti Talang Tuwo & Stupa Borobudur",
            "source_url": "https://id.wikipedia.org/wiki/Borobudur",
            "pos_x": -58.0,
            "pos_z": 0.0,
            "display_order": 2,
            "photos": [
                {
                    "id": "borobudur_01",
                    "url": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80",
                    "title": "Fajar Keemasan Candi Borobudur",
                    "caption": "Puncak Arupadhatu menghadap Gunung Merapi dan Menoreh."
                },
                {
                    "id": "borobudur_02",
                    "url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
                    "title": "Relief Lalitavistara & Kapal Samudera Raksa",
                    "caption": "Bukti kejayaan maritim bahari nusantara mengarungi samudra Hindia."
                },
                {
                    "id": "borobudur_03",
                    "url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=1200&q=80",
                    "title": "Stupa Berongga Sang Buddha",
                    "caption": "Simbol pencerahan tertinggi dalam kosmologi Buddha Mahayana."
                }
            ]
        },
        {
            "id": "majapahit",
            "title": "Kerajaan Majapahit",
            "era": "1293 M",
            "desc": "Kemaharajaan maritim Nusantara dengan Sumpah Palapa Patih Gajah Mada mempersatukan kepulauan dwipantara.",
            "artifact": "Surya Majapahit & Gapura Bajang Ratu",
            "source_url": "https://id.wikipedia.org/wiki/Majapahit",
            "pos_x": -58.0,
            "pos_z": 35.0,
            "display_order": 3,
            "photos": [
                {
                    "id": "majapahit_01",
                    "url": "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1200&q=80",
                    "title": "Gapura Bajang Ratu Trowulan",
                    "caption": "Gerbang paduraksa bata merah ikonik ibukota Wilwatikta Majapahit."
                },
                {
                    "id": "majapahit_02",
                    "url": "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80",
                    "title": "Candi Wringin Lawang",
                    "caption": "Gerbang bentar megah pintu masuk kota suci kraton Majapahit."
                },
                {
                    "id": "majapahit_03",
                    "url": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1200&q=80",
                    "title": "Keris & Pusaka Surya Majapahit",
                    "caption": "Lambang kenegaraan kemaharajaan penguasa jalur rempah dunia."
                }
            ]
        },
        {
            "id": "diponegoro",
            "title": "Perang Diponegoro",
            "era": "1825 - 1830 M",
            "desc": "Perjuangan rakyat Jawa melawan kolonial Belanda yang dipimpin Pangeran Diponegoro, diabadikan oleh Raden Saleh.",
            "artifact": "Keris Kyai Nogo Siluman",
            "source_url": "https://id.wikipedia.org/wiki/Penangkapan_Pangeran_Diponegoro",
            "pos_x": 58.0,
            "pos_z": -35.0,
            "display_order": 4,
            "photos": [
                {
                    "id": "diponegoro_01",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Raden_Saleh_-_Die_Gefangennahme_von_Prinz_Diponegoro.jpg/1024px-Raden_Saleh_-_Die_Gefangennahme_von_Prinz_Diponegoro.jpg",
                    "title": "Lukisan Masterpiece Raden Saleh (1857)",
                    "caption": "Detik penangkapan Pangeran Diponegoro di karesidenan Magelang."
                },
                {
                    "id": "diponegoro_02",
                    "url": "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
                    "title": "Pusaka Keris Kyai Nogo Siluman",
                    "caption": "Keris pusaka berluk berukir naga berselimut emas yang dikembalikan dari Belanda."
                },
                {
                    "id": "diponegoro_03",
                    "url": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80",
                    "title": "Jubah & Sorban Putih Perjuangan",
                    "caption": "Simbol perlawanan moral dan spiritual terhadap kolonialisme."
                }
            ]
        },
        {
            "id": "budi_utomo",
            "title": "Budi Utomo 1908",
            "era": "20 Mei 1908",
            "desc": "Kebangkitan nasional pertama dari perlawanan kedaerahan bersenjata menuju kesadaran berbangsa di gedung STOVIA Jakarta.",
            "artifact": "Ikrar Pemuda & Prangko STOVIA 1908",
            "source_url": "https://id.wikipedia.org/wiki/Budi_Utomo",
            "pos_x": 58.0,
            "pos_z": 0.0,
            "display_order": 5,
            "photos": [
                {
                    "id": "budi_utomo_01",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Gedung_STOVIA.jpg/800px-Gedung_STOVIA.jpg",
                    "title": "Gedung Sekolah Dokter Jawa STOVIA",
                    "caption": "Tempat dr. Soetomo dan para pemuda mencetuskan organisasi kebangsaan pertama."
                },
                {
                    "id": "budi_utomo_02",
                    "url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80",
                    "title": "Ruang Kelas & Laboratorium Bersejarah",
                    "caption": "Kini menjadi Museum Kebangkitan Nasional di Kwitang Jakarta Pusat."
                },
                {
                    "id": "budi_utomo_03",
                    "url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=1200&q=80",
                    "title": "Arsip Naskah Fajar Kebangsaan",
                    "caption": "Dokumentasi kebangkitan intelektual pemuda kepulauan nusantara."
                }
            ]
        },
        {
            "id": "proklamasi_dio",
            "title": "Detik-Detik Proklamasi",
            "era": "17 Agustus 1945",
            "desc": "Pembacaan naskah kemerdekaan oleh Bung Karno dan Bung Hatta di Pegangsaan Timur 56 Jakarta.",
            "artifact": "Naskah Klad Bung Karno & Mikrofon 1945",
            "source_url": "https://id.wikipedia.org/wiki/Proklamasi_Kemerdekaan_Indonesia",
            "pos_x": 58.0,
            "pos_z": 35.0,
            "display_order": 6,
            "photos": [
                {
                    "id": "proklamasi_dio_01",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Proclamation_of_Indonesian_Independence_17_August_1945.jpg/800px-Proclamation_of_Indonesian_Independence_17_August_1945.jpg",
                    "title": "Bung Karno Membacakan Naskah Proklamasi",
                    "caption": "Foto otentik karya Frans Mendur pada hari Jumat 17 Agustus 1945 jam 10.00 WIB."
                },
                {
                    "id": "proklamasi_dio_02",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Teks_Proklamasi_Klad.png/800px-Teks_Proklamasi_Klad.png",
                    "title": "Naskah Klad Tulisan Tangan Bung Karno",
                    "caption": "Draft asli proklamasi yang sempat dibuang lalu diselamatkan BM Diah."
                },
                {
                    "id": "proklamasi_dio_03",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Teks_Proklamasi_Otentik.png/800px-Teks_Proklamasi_Otentik.png",
                    "title": "Naskah Otentik Ketikan Sayuti Melik",
                    "caption": "Teks resmi bertandatangan Soekarno-Hatta atas nama bangsa Indonesia."
                }
            ]
        }
    ]

    now = datetime.now().isoformat()
    for d in diorama_seeds:
        cursor.execute("""
            INSERT OR REPLACE INTO dioramas (id, title, era, desc, artifact, source_url, pos_x, pos_z, display_order, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            d["id"], d["title"], d["era"], d["desc"], d["artifact"],
            d["source_url"], d["pos_x"], d["pos_z"], d["display_order"], now
        ))

        for idx, p in enumerate(d["photos"]):
            cursor.execute("""
                INSERT OR REPLACE INTO diorama_photos (id, diorama_id, image_url, title, caption, sort_order, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (
                p["id"], d["id"], p["url"], p.get("title", ""), p.get("caption", ""), idx + 1, now
            ))
