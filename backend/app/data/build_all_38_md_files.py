import os
import json

OUTPUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "docs", "patch_data_provinces"))
os.makedirs(OUTPUT_DIR, exist_ok=True)

PROVINCES_COMPLETE_DATA = [
    # SUMATERA (10)
    {
        "code": "01_aceh",
        "name": "Aceh",
        "capital": "Banda Aceh",
        "island": "Sumatera",
        "motto": "Pancacita (Lima Cita-Cita Menuju Kemakmuran)",
        "subtitle": "Serambi Mekkah dengan tradisi keislaman mendalam, keteguhan marwah Rencong Meucugek, dan ritme tepuk dada Tari Saman Gayo UNESCO.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": 4.6951,
        "lng": 96.7494,
        "representations": [
            {"id": "REP_ACEH_01", "category": "senjata", "title": "Rencong Meucugek", "secondary_title": "Bilah Tikam Berhulu Lengkung Karakter Bismillah", "emoji": "🗡️", "asset_key": "rencong_aceh", "city_regency": "Banda Aceh", "description": "Senjata pusaka tikam khas Aceh dengan gagang melengkung membentuk lafaz Bismillah. Simbol perlawanan suci melawan agresi kolonial.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Rencong", "Pusaka", "Aceh"], "is_popular": True},
            {"id": "REP_ACEH_02", "category": "seni_pertunjukan", "title": "Tari Saman Gayo", "secondary_title": "Tarian Seribu Tangan Bersaf Rapat", "emoji": "🎶", "asset_key": "tari_saman", "city_regency": "Gayo Lues", "description": "Tarian tepuk dada dan paha berkecepatan tinggi yang dilakukan berjajar rapat tanpa instrumen musik, diakui UNESCO atas keunikan ritme dan persaudaraannya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Warisan Dunia UNESCO 2011", "tags": ["UNESCO", "Tari Saman", "Gayo"], "is_popular": True},
            {"id": "REP_ACEH_03", "category": "arsitektur", "title": "Rumoh Aceh Krong Pade", "secondary_title": "Rumah Kayu Panggung Tahan Gempa", "emoji": "🏛️", "asset_key": "rumah_aceh", "city_regency": "Aceh Besar", "description": "Rumah panggung kayu pasak beratap rumbia dengan kolong penyimpan lumbung padi (krong pade), dirancang fleksibel meredam goncangan gempa bumi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumoh Aceh", "Tradisional"], "is_popular": False},
            {"id": "REP_ACEH_04", "category": "kuliner", "title": "Mie Aceh Rempah Kepiting", "secondary_title": "Mie Tebal Kuah Kari Kental Pesisir", "emoji": "🍲", "asset_key": "mie_aceh", "city_regency": "Pidie", "description": "Mie kuning tebal kenyal berkuah kari pekat bertabur kepiting bakau, kapulaga, jintan, dan cabai rawit pedas menyengat khas pesisir Selat Malaka.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Mie Aceh", "Rempah"], "is_popular": True},
            {"id": "REP_ACEH_05", "category": "alat_musik", "title": "Serune Kalee & Rapai", "secondary_title": "Aerofon Tiup & Perkusi Rebana Suci", "emoji": "🎺", "asset_key": "serune_kalee", "city_regency": "Aceh Utara", "description": "Instrumen tiup kayu berlidah ganda berpadu dengan tabuhan genderang rapai dalam upacara penyambutan tamu agung dan perayaan adat.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Serune Kalee", "Rapai"], "is_popular": False}
        ]
    },
    {
        "code": "02_sumatera_utara",
        "name": "Sumatera Utara",
        "capital": "Medan",
        "island": "Sumatera",
        "motto": "Marparbue Do Na Niula (Kerja Nyata Membuahkan Hasil Berlimpah)",
        "subtitle": "Kawasan kaldera Danau Toba purba, kemuliaan tenun Ulos Batak, ritus Tor-Tor Sigale-gale, dan hentakan Gordang Sambilan Mandailing.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": 2.1154,
        "lng": 99.5451,
        "representations": [
            {"id": "REP_SUMUT_01", "category": "baju", "title": "Tenun Ulos Ragidup Batak", "secondary_title": "Wastra Suci Tenun Pengikat Jiwa & Restu", "emoji": "🧣", "asset_key": "ulos_batak", "city_regency": "Toba Samosir", "description": "Wastra tenun sakral dengan pola geometris ragidup (simbol kehidupan) yang dihadiahkan orang tua sebagai restu kehangatan jiwa dan perlindungan ilahi.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Wastra", "Ulos", "Batak Toba"], "is_popular": True},
            {"id": "REP_SUMUT_02", "category": "seni_pertunjukan", "title": "Tari Tor-Tor & Sigale-Gale", "secondary_title": "Gerak Ritmis Persembahan Roh Leluhur", "emoji": "🎭", "asset_key": "tari_tortor", "city_regency": "Samosir", "description": "Tarian sakral diiringi tetabuhan gondang sabangunan dan patung kayu Sigale-gale yang dapat menari magis mengenang putra raja tercinta.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Tor-Tor", "Sigale-Gale"], "is_popular": True},
            {"id": "REP_SUMUT_03", "category": "arsitektur", "title": "Rumah Bolon Batak", "secondary_title": "Lengkung Atap Pelana Pelindung Kaum", "emoji": "🏛️", "asset_key": "rumah_bolon", "city_regency": "Simalungun", "description": "Arsitektur panggung kayu kolosal dengan ornamen ukiran Gorga tiga warna sakral (merah, putih, hitam) penjaga tolak bala.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Bolon", "Batak"], "is_popular": False},
            {"id": "REP_SUMUT_04", "category": "kuliner", "title": "Arsik Ikan Mas Andaliman", "secondary_title": "Olahan Ikan Berbumbu 'Merica Batak'", "emoji": "🐟", "asset_key": "arsik_ikan", "city_regency": "Balige", "description": "Ikan mas danau dimasak bumbu kuning kental asam gelugur, lokio, dan bulir andaliman liar yang memberi rasa getir kebas khas dataran tinggi.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Arsik", "Andaliman"], "is_popular": True},
            {"id": "REP_SUMUT_05", "category": "alat_musik", "title": "Gordang Sambilan Mandailing", "secondary_title": "Sembilan Genderang Dinamis Musik Kerajaan", "emoji": "🥁", "asset_key": "gordang_sambilan", "city_regency": "Mandailing Natal", "description": "Ensemble sembilan buah gendang kayu panjang bertingkat tangga nada yang ditabuh dalam ritme poliritmik upacara adat Horja Godang.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Gordang Sambilan"], "is_popular": False}
        ]
    },
    {
        "code": "03_sumatera_barat",
        "name": "Sumatera Barat",
        "capital": "Padang",
        "island": "Sumatera",
        "motto": "Tuah Sakato (Kesepakatan Musyawarah Membawa Tuah)",
        "subtitle": "Ranah Minangkabau berfilosofi Adat Basandi Syarak, seni marandang tradisi luhur UNESCO, dan arsitektur tonggak Rumah Gadang bergonjong.",
        "bg_image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1800&auto=format&fit=crop&q=85",
        "lat": -0.7399,
        "lng": 100.8000,
        "representations": [
            {"id": "REP_SUMBAR_01", "category": "kuliner", "title": "Rendang Daging Minangkabau", "secondary_title": "Kuliner Warisan Gastronomi Terlezat Dunia", "emoji": "🥩", "asset_key": "rendang_minang", "city_regency": "Payakumbuh", "description": "Daging sapi dimasak perlahan berjam-jam dalam santan kelapa dan belasan rempah alami hingga kering terkaramelisasi, memuat filosofi 4 unsur adat Minang.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO", "tags": ["Kuliner", "Rendang", "Minang"], "is_popular": True},
            {"id": "REP_SUMBAR_02", "category": "arsitektur", "title": "Rumah Gadang Gonjong Gajah Maharam", "secondary_title": "Arsitektur Tonggak Tanduk Kerbau Lentur Gempa", "emoji": "🏛️", "asset_key": "rumah_gadang", "city_regency": "Bukittinggi", "description": "Rumah adat matrilineal beratap ijuk melengkung runcing menyerupai tanduk kerbau kemenangan, ditopang tiang kayu miring fleksibel peredam gempa tektonik.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Gadang"], "is_popular": True},
            {"id": "REP_SUMBAR_03", "category": "seni_pertunjukan", "title": "Tari Piring (Tari Piriang)", "secondary_title": "Atraksi Ayunan Piring & Pijak Beling Kaca", "emoji": "🍽️", "asset_key": "tari_piring", "city_regency": "Solok", "description": "Tarian rasa syukur kemakmuran panen dengan mengayunkan piring porselen di kedua telapak tangan dengan cincin denting, diakhiri pijak beling kaca tajam tanpa luka.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Tari Piring", "Solok"], "is_popular": True},
            {"id": "REP_SUMBAR_04", "category": "senjata", "title": "Kurambiak (Karambit Minang)", "secondary_title": "Bilah Melengkung Cakar Harimau Silek", "emoji": "🗡️", "asset_key": "karambit_minang", "city_regency": "Agam", "description": "Senjata belati lengkung mematikan terinspirasi cakar harimau Sumatera (Inyiak Balang), digunakan pendekar Silek Harimau dalam pertarungan jarak rapat.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Karambit", "Silek"], "is_popular": False},
            {"id": "REP_SUMBAR_05", "category": "alat_musik", "title": "Talempong Pacik & Saluang Pauh", "secondary_title": "Gong Kuningan Poliritmik & Suling Mendayu", "emoji": "🎺", "asset_key": "talempong_minang", "city_regency": "Batusangkar", "description": "Gong logam kecil berpencon dipegang tangan berirama interlocking cepat mengiringi alunan hembusan saluang bambu bertiup terus menerus (circular breathing).", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Talempong", "Saluang"], "is_popular": False}
        ]
    },
    {
        "code": "04_riau",
        "name": "Riau",
        "capital": "Pekanbaru",
        "island": "Sumatera",
        "motto": "Bumi Bertuah Negeri Beradat",
        "subtitle": "Pusat tamadun Melayu Siak Sri Indrapura, alunan petikan gambus Zapin pesisir, dan kemegahan Tenun Siak songket benang emas.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.5071,
        "lng": 101.4478,
        "representations": [
            {"id": "REP_RIAU_01", "category": "baju", "title": "Tenun Songket Siak Benang Emas", "secondary_title": "Wastra Istana Berpucuk Rebung Diraja", "emoji": "👘", "asset_key": "tenun_siak", "city_regency": "Siak Sri Indrapura", "description": "Tenunan sutra mewah bersulam benang emas dengan motif pucuk rebung, tampuk manggis, dan awan larat yang dahulunya dikenakan sultan dan pembesar istana.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Siak", "Melayu"], "is_popular": True},
            {"id": "REP_RIAU_02", "category": "seni_pertunjukan", "title": "Tari Zapin Siak Melayu", "secondary_title": "Langkah Menjunjung Budi Beriring Gambus", "emoji": "💃", "asset_key": "tari_zapin", "city_regency": "Bengkalis", "description": "Tarian pergaulan Melayu bernafaskan syair puji-pujian yang memadukan langkah kaki lincah bersatu alunan petikan gambus Arab-Melayu dan marwas.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari Zapin", "Melayu", "Riau"], "is_popular": True},
            {"id": "REP_RIAU_03", "category": "senjata", "title": "Pedang Jenawi & Tumbuk Lada", "secondary_title": "Bilah Dua Tangan Pendekar Panglima Melayu", "emoji": "🗡️", "asset_key": "pedang_jenawi", "city_regency": "Kampar", "description": "Pedang bermata lurus ramping sepanjang 1 meter yang digunakan panglima perang maritim Melayu untuk pertempuran pedang dua tangan di geladak kapal.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Pedang Jenawi"], "is_popular": False},
            {"id": "REP_RIAU_04", "category": "kuliner", "title": "Gulai Ikan Patin Asam Pedas", "secondary_title": "Ikan Sungai Segar Kuah Belimbing Asam", "emoji": "🍲", "asset_key": "gulai_patin", "city_regency": "Pekanbaru", "description": "Daging ikan patin sungai Siak lembut gurih dimasak kuah merah cerah asam pedas berbumbu asam kandis, daun kesum, dan cabai giling segar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gulai Patin", "Asam Pedas"], "is_popular": True}
        ]
    },
    {
        "code": "05_kepulauan_riau",
        "name": "Kepulauan Riau",
        "capital": "Tanjungpinang",
        "island": "Sumatera",
        "motto": "Berpancang Amanah Bersauh Marwah",
        "subtitle": "Bumi lahirnya bahasa Indonesia di Pulau Penyengat, Gurindam 12 Raja Ali Haji, warisan Pantun Melayu UNESCO, dan bahari Selat Malaka.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": 3.9456,
        "lng": 108.1428,
        "representations": [
            {"id": "REP_KEPRI_01", "category": "gaya_hidup", "title": "Pantun Melayu Kepulauan Riau", "secondary_title": "Untaian Rima Kearifan Bahasa Nasional", "emoji": "📜", "asset_key": "pantun_melayu", "city_regency": "Pulau Penyengat", "description": "Bentuk puisi lisan empat baris bersajak a-b-a-b yang sarat petuah moral, diplomasi adat, dan tata krama, diakui UNESCO sebagai warisan dunia lisan.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2020", "tags": ["UNESCO", "Pantun", "Bahasa Indonesia", "Penyengat"], "is_popular": True},
            {"id": "REP_KEPRI_02", "category": "kuliner", "title": "Gonggong Rebus Sambal Belacan", "secondary_title": "Siput Laut Pesisir Ikonik Gurih Kenyal", "emoji": "🐚", "asset_key": "kuliner_gonggong", "city_regency": "Batam & Bintan", "description": "Siput laut endemik perairan Kepri yang direbus bersama jahe serai, dinikmati dengan mencungkil dagingnya menggunakan tusuk lalu dicelup sambal terasi asam limau.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gonggong", "Bintan"], "is_popular": True},
            {"id": "REP_KEPRI_03", "category": "baju", "title": "Busana Kurung Teluk Belanga & Kebaya Labuh", "secondary_title": "Pakaian Kesantunan Bangsawan Pesisir", "emoji": "👘", "asset_key": "baju_kurung", "city_regency": "Tanjungpinang", "description": "Pakaian adat sutra bersahaja dengan potongan longgar berpadu kain songket samping dan kopiah songkok hitam, menjunjung adab sopan santun Melayu.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Busana", "Teluk Belanga", "Kebaya Labuh"], "is_popular": False}
        ]
    },
    {
        "code": "06_jambi",
        "name": "Jambi",
        "capital": "Jambi",
        "island": "Sumatera",
        "motto": "Sepucuk Jambi Sembilan Lurah",
        "subtitle": "Kawasan percandian bata merah terluas Candi Muaro Jambi, pusaka Keris Siginjai Kesultanan, dan keanggunan Tari Sekapur Sirih.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.6101,
        "lng": 103.6131,
        "representations": [
            {"id": "REP_JAMBI_01", "category": "senjata", "title": "Keris Siginjai Kesultanan Jambi", "secondary_title": "Pusaka Tahta Emas Mahkota Kerajaan", "emoji": "🗡️", "asset_key": "keris_siginjai", "city_regency": "Kota Jambi", "description": "Keris pusaka kerajaan berluk lima dengan bilah bertatahkan emas murni dan permata intan pada gagangnya, simbol kedaulatan Orang Kayo Hitam.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris Siginjai", "Jambi"], "is_popular": True},
            {"id": "REP_JAMBI_02", "category": "tempat", "title": "Kompleks Candi Muaro Jambi", "secondary_title": "Situs Universitas Buddha Bata Merah Terluas", "emoji": "🛕", "asset_key": "candi_muarojambi", "city_regency": "Muaro Jambi", "description": "Kawasan purbakala seluas 3.988 hektar di tepi Sungai Batanghari yang pernah menjadi pusat studi keilmuan Buddha terkemuka di Asia pada abad ke-7 hingga 12 Masehi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Cagar Budaya", "Muaro Jambi"], "is_popular": True},
            {"id": "REP_JAMBI_03", "category": "kuliner", "title": "Gulai Tepek Ikan Batanghari", "secondary_title": "Kudapan Ikan Pipih Kenyal Berkuah Nanas", "emoji": "🍲", "asset_key": "tepek_ikan", "city_regency": "Kota Jambi", "description": "Olahan daging ikan gabus sungai yang dipadatkan (ditepek), dipotong dadu kenyal, lalu dimasak dalam kuah kari rempah santan asam segar berbuah nanas.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Tepek Ikan", "Jambi"], "is_popular": False}
        ]
    },
    {
        "code": "07_sumatera_selatan",
        "name": "Sumatera Selatan",
        "capital": "Palembang",
        "island": "Sumatera",
        "motto": "Bersatu Teguh Menuju Sriwijaya Jaya",
        "subtitle": "Napas kejayaan Kemaharajaan Maritim Sriwijaya, Songket Palembang benang emas 'Ratu Segala Kain', dan cita rasa gurih Pempek Musi.",
        "bg_image": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.3194,
        "lng": 104.9147,
        "representations": [
            {"id": "REP_SUMSEL_01", "category": "kuliner", "title": "Pempek Kapal Selam & Cuko Palembang", "secondary_title": "Legenda Ikan Belida Berkuah Asam Pedas Gula Batok", "emoji": "🥟", "asset_key": "pempek_palembang", "city_regency": "Palembang", "description": "Penganan daging ikan kenyal berisi telur bebek gurih, digoreng garing renyah lalu disiram kuah cuko kental pedas asam berbahan gula batok Linggau.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Pempek", "Palembang"], "is_popular": True},
            {"id": "REP_SUMSEL_02", "category": "baju", "title": "Songket Palembang Lepus Berlapis Emas", "secondary_title": "Ratu Segala Kain Tenun Nusantara", "emoji": "👘", "asset_key": "songket_palembang", "city_regency": "Palembang", "description": "Kain tenun sutra bersulam benang emas murni peninggalan busana kebesaran permaisuri Sriwijaya dengan ragam hias motif naga bertarung dan bunga mawar.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional (Kandidat UNESCO)", "tags": ["Wastra", "Songket Palembang"], "is_popular": True},
            {"id": "REP_SUMSEL_03", "category": "seni_pertunjukan", "title": "Tari Gending Sriwijaya", "secondary_title": "Keagungan Penyambutan Tamu Kemaharajaan Bahari", "emoji": "👑", "asset_key": "tari_gending", "city_regency": "Palembang", "description": "Tarian seremonial sembilan penari berkuku tanggai lentik emas menjunjung tepak sirih persembahan, melambangkan keramahan bandar niaga internasional.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Gending Sriwijaya"], "is_popular": False}
        ]
    },
    {
        "code": "08_bangka_belitung",
        "name": "Kepulauan Bangka Belitung",
        "capital": "Pangkalpinang",
        "island": "Sumatera",
        "motto": "Serumpun Sebalai (Persatuan dalam Semangat Kekeluargaan)",
        "subtitle": "Negeri Laskar Pelangi berhiaskan batu granit raksasa purba, kearifan adat Nganggung, dan keindahan wastra Tenun Cual Bangka.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -2.7411,
        "lng": 106.4406,
        "representations": [
            {"id": "REP_BABEL_01", "category": "gaya_hidup", "title": "Tradisi Nganggung Sepintu Sedulang", "secondary_title": "Membawa Dulang Bersama Menjaga Gotong Royong", "emoji": "🍲", "asset_key": "tradisi_nganggung", "city_regency": "Bangka", "description": "Tradisi membawa dulang kuningan berisi makanan bertudung saji merah bermotif ke masjid atau balai desa untuk dinikmati bersama lintas generasi.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Nganggung", "Bangka"], "is_popular": True},
            {"id": "REP_BABEL_02", "category": "kuliner", "title": "Lempah Kuning Ikan Tenggiri Nanas", "secondary_title": "Kuah Kunyit Asam Segar Cita Rasa Pesisir", "emoji": "🐟", "asset_key": "lempah_kuning", "city_regency": "Belitung", "description": "Masakan ikan tenggiri berdaging tebal dimasak kuah kuning berbumbu kunyit, terasi toboali, cabai rawit, dan potongan buah nanas asam manis menyegarkan.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Lempah Kuning"], "is_popular": True},
            {"id": "REP_BABEL_03", "category": "baju", "title": "Tenun Cual Bangka Kuno", "secondary_title": "Kain Tenun Ikat Sungailiat Berbenang Emas", "emoji": "👘", "asset_key": "tenun_cual", "city_regency": "Muntok", "description": "Wastra perpaduan tenun ikat dan songket berhias motif bunga cengkeh dan burung hong dengan teknik celup rumit berusia ratusan tahun.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Cual"], "is_popular": False}
        ]
    },
    {
        "code": "09_bengkulu",
        "name": "Bengkulu",
        "capital": "Bengkulu",
        "island": "Sumatera",
        "motto": "Bumi Sehasen (Negeri Indah, Sejuk, Aman, dan Nyaman)",
        "subtitle": "Habitat puspa langka raksasa Rafflesia arnoldii, peringatan budaya agung Tabot Bengkulu, dan keelokan motif kaligrafi Batik Besurek.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.7928,
        "lng": 102.2608,
        "representations": [
            {"id": "REP_BKL_01", "category": "hewan", "title": "Bunga Raksasa Rafflesia arnoldii", "secondary_title": "Puspa Langka Raksasa Endemik Hutan Hujan", "emoji": "🌺", "asset_key": "bunga_rafflesia", "city_regency": "Bengkulu Tengah", "description": "Bunga parasit terbesar di dunia tanpa daun, batang, maupun akar sejati yang mekar megah berdiameter hingga 1 meter di pedalaman hutan Bukit Barisan.", "badge_color": "#EC4899", "accent_color": "#BE185D", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Puspa Langka Nasional RI", "tags": ["Flora", "Rafflesia", "Puspa Langka"], "is_popular": True},
            {"id": "REP_BKL_02", "category": "seni_pertunjukan", "title": "Ritual Adat Festival Tabot", "secondary_title": "Prosesi Budaya Menara Keramat 10 Muharram", "emoji": "🎪", "asset_key": "ritual_tabot", "city_regency": "Kota Bengkulu", "description": "Upacara perayaan sepuluh hari dengan arak-arakan menara bambu bertingkat Tabot berhias kertas warna-warni diiringi dentuman genderang dol bergemuruh.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Ritual", "Tabot", "Bengkulu"], "is_popular": True},
            {"id": "REP_BKL_03", "category": "baju", "title": "Batik Besurek Kaligrafi Arab", "secondary_title": "Kain Batik Bertuliskan Huruf Kaligrafi Gundul", "emoji": "👘", "asset_key": "batik_besurek", "city_regency": "Kota Bengkulu", "description": "Kain batik khas Bengkulu berhias paduan motif kaligrafi huruf Arab tak bermakna harfiah (besurek = bersurat) berpadu flora bunga rafflesia.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Batik", "Besurek"], "is_popular": False}
        ]
    },
    {
        "code": "10_lampung",
        "name": "Lampung",
        "capital": "Bandar Lampung",
        "island": "Sumatera",
        "motto": "Sang Bumi Ruwa Jurai (Satu Bumi Dua Jurai Adat Saibatin & Pepadun)",
        "subtitle": "Pintu gerbang selatan Sumatera, keagungan mahkota Siger emas, kemewahan Kain Tapis bersulam benang emas, dan habitat Gajah Way Kambas.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.5586,
        "lng": 105.4068,
        "representations": [
            {"id": "REP_LPG_01", "category": "baju", "title": "Kain Tapis Inuh Bersulam Benang Emas", "secondary_title": "Wastra Tenun Tangan Berlambang Pohon Hayat", "emoji": "👘", "asset_key": "kain_tapis", "city_regency": "Lampung Tengah", "description": "Kain tenun katun bergaris bersulam benang emas tebal bermotif kapal laut (kapal arwah), gajah, dan pohon hayat (kalpataru) yang melambangkan status ningrat.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tapis", "Lampung"], "is_popular": True},
            {"id": "REP_LPG_02", "category": "baju", "title": "Mahkota Siger Emas Saibatin & Pepadun", "secondary_title": "Lambang Kehormatan & Derajat Tertinggi Wanita", "emoji": "👑", "asset_key": "siger_lampung", "city_regency": "Bandar Lampung", "description": "Mahkota keemasan bertakuk sembilan atau tujuh lekukan yang anggun dikenakan pengantin wanita, melambangkan sembilan sungai besar atau marga adat kepemimpinan.", "badge_color": "#F59E0B", "accent_color": "#D97706", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Ikon Budaya Resmi Lampung", "tags": ["Mahkota", "Siger", "Adat"], "is_popular": True},
            {"id": "REP_LPG_03", "category": "kuliner", "title": "Seruit Ikan Baung Tempoyak", "secondary_title": "Makan Bersama Ikan Bakar Sambal Durian", "emoji": "🐟", "asset_key": "seruit_lampung", "city_regency": "Tulang Bawang", "description": "Tradisi makan bersama 'nyeruit' menyantap ikan sungai bakar disiram sambal terasi mentah bercampur fermentasi durian (tempoyak) dan aneka lalapan segar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Seruit", "Tempoyak"], "is_popular": False}
        ]
    },

    # JAWA (6)
    {
        "code": "11_banten",
        "name": "Banten",
        "capital": "Serang",
        "island": "Jawa",
        "motto": "Iman Taqwa (Kukuh Berpegang pada Nilai Spiritual & Kemandirian)",
        "subtitle": "Bumi Kesultanan Bahari Banten Girang, kearifan pikukuh suci Urang Kanekes Baduy, kesaktian Debus, dan ketajaman Golok Ciomas pusaka.",
        "bg_image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.4058,
        "lng": 106.0640,
        "representations": [
            {"id": "REP_BTN_01", "category": "gaya_hidup", "title": "Kearifan Pikukuh Adat Baduy Kanekes", "secondary_title": "Harmoni Menjaga Alam Tanpa Merusak Bumi", "emoji": "🍃", "asset_key": "kearifan_baduy", "city_regency": "Lebak", "description": "Falsafah hidup 'Lojor henteu beunang dipotong, pondok henteu beunang disambung' menjaga kemurnian hutan titipan leluhur tanpa polusi teknologi modern.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "WBTb Nasional", "tags": ["Masyarakat Adat", "Baduy", "Lebak"], "is_popular": True},
            {"id": "REP_BTN_02", "category": "senjata", "title": "Golok Ciomas & Debus Banten", "secondary_title": "Bilah Tempaan Besi Sakral & Seni Ketangkasan", "emoji": "🗡️", "asset_key": "golok_ciomas", "city_regency": "Serang", "description": "Senjata pusaka berdaya tahan baja tempaan mistik dari Ciomas yang digunakan jawara Banten dalam seni bela diri dan pertunjukan kekebalan raga Debus.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Golok Ciomas", "Debus"], "is_popular": True},
            {"id": "REP_BTN_03", "category": "kuliner", "title": "Sate Bandeng Tanpa Duri Serang", "secondary_title": "Kuliner Istana Sultan Berdaging Lembut", "emoji": "🍢", "asset_key": "sate_bandeng", "city_regency": "Serang", "description": "Ikan bandeng segar yang dikeluarkan tulangnya, dagingnya dicincang bersama santan rempah lalu dimasukkan kembali ke kulitnya dan dibakar jepit bambu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sate Bandeng"], "is_popular": False}
        ]
    },
    {
        "code": "12_dki_jakarta",
        "name": "DKI Jakarta",
        "capital": "Jakarta",
        "island": "Jawa",
        "motto": "Jaya Raya (Kemenangan dan Kejayaan)",
        "subtitle": "Muara peradaban kosmopolitan Sunda Kelapa dan Batavia, ikon Monas merdeka, Ondel-ondel Betawi, dan dinamika budaya bandar nusantara.",
        "bg_image": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.2088,
        "lng": 106.8456,
        "representations": [
            {"id": "REP_JKT_01", "category": "kuliner", "title": "Kerak Telor Bang Udin", "secondary_title": "Kudapan Beras Ketan & Serundeng Tanpa Minyak", "emoji": "🍳", "asset_key": "kerak_telor", "city_regency": "Jakarta Pusat", "description": "Kuliner legendaris berbahan beras ketan putih, telur bebek gurih, ebi Cirebon sangrai, serta taburan serundeng kelapa yang dibalik langsung ke atas bara anglo arang batok.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kerak Telor", "Betawi"], "is_popular": True},
            {"id": "REP_JKT_02", "category": "seni_pertunjukan", "title": "Ondel-Ondel Raksasa Betawi", "secondary_title": "Boneka Anyaman Penjaga Tolak Bala", "emoji": "🎭", "asset_key": "ondel_ondel", "city_regency": "Jakarta Timur", "description": "Sepasang boneka raksasa anyaman bambu setinggi 2.5 meter dengan topeng merah (putra) dan putih (putri) berhias mahkota kembang kelapa penolak marabahaya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kesenian", "Ondel-Ondel", "Betawi"], "is_popular": True},
            {"id": "REP_JKT_03", "category": "arsitektur", "title": "Rumah Kebaya Bapang Betawi", "secondary_title": "Rumah Beranda Luas Berpagar Ornamen Gigi Balang", "emoji": "🏛️", "asset_key": "rumah_kebaya", "city_regency": "Jakarta Selatan", "description": "Rumah adat berdinding kayu beratap pelana melipat mirip lipatan kain kebaya, memiliki teras serambi lapang melambangkan keterbukaan warga Betawi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Kebaya"], "is_popular": False},
            {"id": "REP_JKT_04", "category": "senjata", "title": "Golok Gobang & Baju Sadariah", "secondary_title": "Senjata Pendekar Silat Beksi Betawi", "emoji": "🗡️", "asset_key": "golok_betawi", "city_regency": "Jakarta Barat", "description": "Golok tebas berujung melengkung tajam diselipkan di pinggang stagen hijau, melengkapi baju sadariah berpeci hitam sang jawara penjaga keadilan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Golok Betawi", "Silat"], "is_popular": False}
        ]
    },
    {
        "code": "13_jawa_barat",
        "name": "Jawa Barat",
        "capital": "Bandung",
        "island": "Jawa",
        "motto": "Gemah Ripah Repeh Rapih (Subur Makmur Rukun Tentram)",
        "subtitle": "Tatar Pasundan nan asri berfilosofi silih asah, asih, asuh, gema bambu Angklung UNESCO, dan pusaka Kujang Pajajaran.",
        "bg_image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.9175,
        "lng": 107.6191,
        "representations": [
            {"id": "REP_JBR_01", "category": "alat_musik", "title": "Angklung Bambu Saung Udjo", "secondary_title": "Harmoni Getaran Tabung Bambu Nusantara", "emoji": "🎋", "asset_key": "angklung_bambu", "city_regency": "Bandung", "description": "Instrumen musik bambu bernada pentatonik maupun diatonik yang digetarkan serempak menghasilkan paduan suara harmoni, diakui UNESCO warisan dunia kemanusiaan.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2010", "tags": ["UNESCO", "Angklung", "Musik Bambu"], "is_popular": True},
            {"id": "REP_JBR_02", "category": "senjata", "title": "Kujang Pusaka Ciung Wanara Pajajaran", "secondary_title": "Bilah Keramat Lambang Keberanian Prabu Siliwangi", "emoji": "🗡️", "asset_key": "kujang_sunda", "city_regency": "Bogor & Ciamis", "description": "Senjata belati lengkung berkontur khas berlubang pamor tiga, melambangkan tri tangtu di bumi (tata nilai spiritual, kepemimpinan, dan kesuburan tani).", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Kujang", "Pajajaran"], "is_popular": True},
            {"id": "REP_JBR_03", "category": "seni_pertunjukan", "title": "Wayang Golek Cepot Purwa", "secondary_title": "Teater Boneka Kayu Jenaka Sarat Nasihat", "emoji": "🎭", "asset_key": "wayang_golek", "city_regency": "Sumedang & Karawang", "description": "Seni boneka kayu berkepala putar yang dimainkan dalang dengan tokoh punakawan Si Cepot yang jenaka, kritis, dan sarat nasihat kebajikan hidup.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kesenian", "Wayang Golek", "Cepot"], "is_popular": True}
        ]
    },
    {
        "code": "14_jawa_tengah",
        "name": "Jawa Tengah",
        "capital": "Semarang",
        "island": "Jawa",
        "motto": "Prasetya Ulah Sakti Bhakti Praja (Janji Berkarya Mengabdi pada Negara)",
        "subtitle": "Pusat peradaban adiluhung Mataram Kuno, relief agung Candi Borobudur UNESCO, seni tempa Keris empu keraton, dan tradisi Jamu warisan dunia.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.1510,
        "lng": 110.1403,
        "representations": [
            {"id": "REP_JTG_01", "category": "tempat", "title": "Mahakarya Candi Borobudur", "secondary_title": "Monumen Stupa Buddha Terbesar di Dunia", "emoji": "🛕", "asset_key": "stupa_candi", "city_regency": "Magelang", "description": "Monumen piramida bertingkat stupa batu andesit abad ke-8 peninggalan Dinasti Syailendra berhiaskan 2.672 panel relief naratif kosmologi Kamadhatu hingga Arupadhatu.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800", "unesco_status": "Warisan Dunia UNESCO 1991", "tags": ["UNESCO", "Borobudur", "Candi"], "is_popular": True},
            {"id": "REP_JTG_02", "category": "senjata", "title": "Keris Jawa Luk 7 Nagasasra", "secondary_title": "Bilah Tempaan Pamor Meteorit Para Empu", "emoji": "🗡️", "asset_key": "keris_pusaka", "city_regency": "Surakarta", "description": "Bilah berlekuk tujuh berhiaskan ornamen naga berselimut emas, ditempa beribu lipatan besi, baja, dan batu meteorit pembawa kewibawaan spiritual.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2008", "tags": ["UNESCO", "Keris", "Surakarta"], "is_popular": True},
            {"id": "REP_JTG_03", "category": "gaya_hidup", "title": "Jamu Tradisional Gendong", "secondary_title": "Kearifan Ramuan Herbal Alami Nusantara", "emoji": "🌿", "asset_key": "kendil_jamu", "city_regency": "Sukoharjo", "description": "Racikan herbal kunyit asam, beras kencur, dan temulawak yang digendong bakul ramah, diakui UNESCO sebagai warisan budaya sehat warisan leluhur.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2023", "tags": ["UNESCO", "Jamu", "Kesehatan"], "is_popular": True}
        ]
    },
    {
        "code": "15_di_yogyakarta",
        "name": "DI Yogyakarta",
        "capital": "Yogyakarta",
        "island": "Jawa",
        "motto": "Hamemayu Hayuning Bawana (Memperindah dan Menjaga Keselarasan Alam Semesta)",
        "subtitle": "Nagari Ngayogyakarta Hadiningrat, episentrum filosofi Sumbu Filosofi UNESCO, Batik Parang Barong, dan denyut seni Gamelan sakral.",
        "bg_image": "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.7956,
        "lng": 110.3695,
        "representations": [
            {"id": "REP_DIY_01", "category": "baju", "title": "Batik Tulis Parang Barong", "secondary_title": "Pola Ombak Dinamis Hak Cipta Raja Mataram", "emoji": "👘", "asset_key": "batik_parang", "city_regency": "Kraton Yogyakarta", "description": "Motif batik larangan tertua berbentuk huruf 'S' jalin-menjalin menyerupai deburan ombak laut selatan, melambangkan keteguhan jiwa ksatria pantang menyerah.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2009", "tags": ["UNESCO", "Batik", "Yogyakarta"], "is_popular": True},
            {"id": "REP_DIY_02", "category": "alat_musik", "title": "Gamelan Jawa Ageng Slendro Pelog", "secondary_title": "Ansambel Perunggu Genta Kosmologi Semesta", "emoji": "🔔", "asset_key": "gamelan_jawa", "city_regency": "Yogyakarta", "description": "Gong ageng, bonang, saron, dan gender berbahan perunggu terbaik berlaras pelog dan slendro, menghasilkan gelombang suara meditatif penenteram kalbu.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2021", "tags": ["UNESCO", "Gamelan", "Musik Tradisional"], "is_popular": True},
            {"id": "REP_DIY_03", "category": "kuliner", "title": "Gudeg Yu Djum Kendil Tanah Liat", "secondary_title": "Nangka Muda Masak Areh Manis Gurih", "emoji": "🍲", "asset_key": "gudeg_jogja", "city_regency": "Wijilan", "description": "Nangka muda (gori) dimasak berjam-jam bersama daun jati, santan kelapa, ketumbar, dan gula aren, disajikan lengkap bersama krecek pedas dan telur bebek bacem.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gudeg", "Wijilan"], "is_popular": True}
        ]
    },
    {
        "code": "16_jawa_timur",
        "name": "Jawa Timur",
        "capital": "Surabaya",
        "island": "Jawa",
        "motto": "Jer Basuki Mawa Beya (Keberhasilan Menuntut Pengorbanan dan Usaha Keras)",
        "subtitle": "Bumi kejayaan Kemaharajaan Majapahit Trowulan, kemegahan tari Reog Ponorogo, dan kesakralan suku Tengger di lereng Gunung Bromo.",
        "bg_image": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.5360,
        "lng": 112.2384,
        "representations": [
            {"id": "REP_JTM_01", "category": "seni_pertunjukan", "title": "Reog Ponorogo Singo Barong", "secondary_title": "Topeng Kepala Singa Raksasa Bulu Merak 50 Kg", "emoji": "🦁", "asset_key": "reog_barong", "city_regency": "Ponorogo", "description": "Topeng raksasa mahkota bulu merak megah seberat 50 kilogram yang diangkat penari hanya menggunakan gigitan kekuatan rahang gigi, simbol keberanian adidaya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Kandidat Prioritas Warisan Dunia UNESCO", "tags": ["Kesenian", "Reog", "Ponorogo"], "is_popular": True},
            {"id": "REP_JTM_02", "category": "kuliner", "title": "Rawon Daging Hitam Keluak Jawa Timur", "secondary_title": "Sup Daging Sapi Kuah Hitam Rempah Eksotis", "emoji": "🍲", "asset_key": "rawon_jawa", "city_regency": "Surabaya", "description": "Sup daging sapi berkuah pekat hitam alami dari fermentasi buah keluak (kluwek) hutan, disajikan panas bertabur tauge pendek, sambal terasi, dan telur asin.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "Sup Terlezat di Dunia versi TasteAtlas", "tags": ["Kuliner", "Rawon", "Keluak"], "is_popular": True},
            {"id": "REP_JTM_03", "category": "senjata", "title": "Keris Surya Majapahit & Celurit Madura", "secondary_title": "Bilah Surya Kencana & Senjata Lengkung Pendekar", "emoji": "🗡️", "asset_key": "keris_majapahit", "city_regency": "Mojokerto & Madura", "description": "Lambang kenegaraan kemaharajaan penguasa kepulauan dwipantara berpadu ketajaman bilah celurit lengkung lambang harga diri ksatria Madura.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Majapahit", "Celurit"], "is_popular": False}
        ]
    },

    # BALI & NUSA TENGGARA (3)
    {
        "code": "17_bali",
        "name": "Bali",
        "capital": "Denpasar",
        "island": "Bali & Nusa Tenggara",
        "motto": "Maha Mertha Ghora (Kemuliaan Air Sumber Kehidupan Semesta)",
        "subtitle": "Pulau Dewata berlandaskan filosofi Tri Hita Karana, ritus tarian sakral Kecak Uluwatu, dan tata kelola irigasi sawah Subak UNESCO.",
        "bg_image": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.4095,
        "lng": 115.1889,
        "representations": [
            {"id": "REP_BALI_01", "category": "seni_pertunjukan", "title": "Tari Kecak Uluwatu di Tubir Karang", "secondary_title": "Paduan Suara Poliritmik 70 Pria 'Cak-Cak-Cak'", "emoji": "🔥", "asset_key": "tari_kecak", "city_regency": "Badung", "description": "Pertunjukan drama epik Ramayana tanpa alat musik melodis, hanya diiringi seruan vokal melingkar puluhan penari pria bertelanjang dada di tepi tebing samudera saat matahari terbenam.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO", "tags": ["UNESCO", "Tari Kecak", "Uluwatu"], "is_popular": True},
            {"id": "REP_BALI_02", "category": "tempat", "title": "Lanskap Budaya Subak Jatiluwih", "secondary_title": "Sistem Irigasi Sawah Berteras Berkeadilan Tri Hita Karana", "emoji": "🌾", "asset_key": "subak_bali", "city_regency": "Tabanan", "description": "Sistem irigasi pertanian demokratis sejak abad ke-11 yang memadukan spiritualitas Pura Ulun Danu, keharmonisan sosial sesama petani, dan kelestarian ekosistem sawah terasering.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Subak", "Jatiluwih"], "is_popular": True},
            {"id": "REP_BALI_03", "category": "seni_pertunjukan", "title": "Topeng Barong Ket & Rangda", "secondary_title": "Pertarungan Abadi Kebaikan Melawan Angkara", "emoji": "👹", "asset_key": "topeng_barong", "city_regency": "Gianyar", "description": "Topeng singa sakral berlapis cermin kaca dan kulit emas berbulu lebat, melambangkan pelindung dharma (kebajikan) melawan kejahatan sihir Rangda.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO", "tags": ["UNESCO", "Barong", "Bali"], "is_popular": True}
        ]
    },
    {
        "code": "18_nusa_tenggara_barat",
        "name": "Nusa Tenggara Barat",
        "capital": "Mataram",
        "island": "Bali & Nusa Tenggara",
        "motto": "Bumi Gora (Bumi Gogo Rancah Menghasilkan Beras dan Kemakmuran)",
        "subtitle": "Bumi Gunung Rinjani agung, kemahiran tenun ikat Sasak Sukarara, kelezatan pedas Ayam Taliwang, dan arsitektur lumbung Uma Lengge Bima.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.6529,
        "lng": 117.3616,
        "representations": [
            {"id": "REP_NTB_01", "category": "kuliner", "title": "Ayam Taliwang Bakar Pedas Madu", "secondary_title": "Ayam Kampung Muda Berbumbu Cabai Rawit & Terasi Lengkare", "emoji": "🍗", "asset_key": "ayam_taliwang", "city_regency": "Mataram & Lombok Barat", "description": "Ayam kampung muda dibakar oles bumbu cabai rawit merah, bawang putih, terasi udang lengkare, dan jeruk limau menghasilkan rasa pedas membakar yang nikmat.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Ayam Taliwang", "Lombok"], "is_popular": True},
            {"id": "REP_NTB_02", "category": "baju", "title": "Tenun Songket Sasak Sukarara", "secondary_title": "Wastra Tradisi Syarat Kedewasaan Gadis Desa", "emoji": "👘", "asset_key": "tenun_sukarara", "city_regency": "Lombok Tengah", "description": "Kain tenun tangan bertekstur tebal kaya motif kembang subahnale dan paku ate yang ditenun secara tradisional sebagai syarat adat sebelum menikah.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Sasak", "Sukarara"], "is_popular": True},
            {"id": "REP_NTB_03", "category": "arsitektur", "title": "Uma Lengge Lumbung Bima", "secondary_title": "Lumbung Kayu Runcing Anti Tikus & Rayap", "emoji": "🏛️", "asset_key": "uma_lengge", "city_regency": "Bima", "description": "Bangunan panggung beratap kerucut tinggi menjulang dengan lantai panggung khusus penyimpanan gabah tahan hama tikus warisan leluhur suku Bima Mbojo.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Uma Lengge", "Bima"], "is_popular": False}
        ]
    },
    {
        "code": "19_nusa_tenggara_timur",
        "name": "Nusa Tenggara Timur",
        "capital": "Kupang",
        "island": "Bali & Nusa Tenggara",
        "motto": "Flobamora (Flores, Sumba, Timor, Alor, Lembata, Rote Membangun Bersama)",
        "subtitle": "Petikan dawai Sasando Daun Lontar Rote, ketangkasan ksatria berkuda Pasola Sumba, desa Wae Rebo di atas awan, dan habitat Komodo.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.6573,
        "lng": 121.0794,
        "representations": [
            {"id": "REP_NTT_01", "category": "alat_musik", "title": "Sasando Daun Lontar Rote", "secondary_title": "Petikan Harpa Tabung Bambu Berselubung Daun Palem", "emoji": "🪕", "asset_key": "sasando_rote", "city_regency": "Rote Ndao", "description": "Alat musik petik berdawai bambu yang dibungkus anyaman melingkar daun lontar kering sebagai resonator akustik alami bernada jernih merdu bagai harpa.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional (Kandidat UNESCO)", "tags": ["Alat Musik", "Sasando", "Rote"], "is_popular": True},
            {"id": "REP_NTT_02", "category": "seni_pertunjukan", "title": "Tradisi Pasola Kuda Lempar Lembing", "secondary_title": "Ketangkasan Ksatria Menunggang Kuda Adat Marapu", "emoji": "🐎", "asset_key": "pasola_sumba", "city_regency": "Sumba Barat", "description": "Ritus pertempuran ketangkasan menunggang kuda tanpa pelana sambil saling melempar lembing kayu tumpul, menyambut tibanya musim cacing laut nyale pembawa kesuburan.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Pasola", "Sumba"], "is_popular": True},
            {"id": "REP_NTT_03", "category": "arsitektur", "title": "Mbaru Niang Wae Rebo", "secondary_title": "Tujuh Rumah Kerucut Adat Manggarai di Atas Awan", "emoji": "🛖", "asset_key": "wae_rebo", "city_regency": "Manggarai", "description": "Tujuh rumah kerucut bertingkat lima terbuat dari kayu worok dan atap ijuk lontar di ketinggian 1.200 mdpl yang meraih penghargaan tertinggi UNESCO Top Heritage Award.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Penghargaan Tertinggi UNESCO Asia-Pasifik", "tags": ["Arsitektur", "Wae Rebo", "Manggarai"], "is_popular": True}
        ]
    },

    # KALIMANTAN (5)
    {
        "code": "20_kalimantan_barat",
        "name": "Kalimantan Barat",
        "capital": "Pontianak",
        "island": "Kalimantan",
        "motto": "Akcaya (Tak Kunjung Padam Menjaga Kedaulatan)",
        "subtitle": "Bumi Khatulistiwa bersemayam burung Enggang Gading luhur, Mandau pusaka Dayak Iban, dan wastra tenun ikat Sintang.",
        "bg_image": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1800&auto=format&fit=crop&q=85",
        "lat": -0.0263,
        "lng": 109.3425,
        "representations": [
            {"id": "REP_KALBAR_01", "category": "senjata", "title": "Mandau Dayak Iban & Perisai Talawang", "secondary_title": "Bilah Baja Bertatah Kuningan Bertuah", "emoji": "🗡️", "asset_key": "mandau_kalbar", "city_regency": "Kapuas Hulu", "description": "Pedang tradisional suku Dayak bertatahkan lubang kuningan dengan hulu ukiran tanduk rusa dan helai bulu burung enggang lambang ksatria rimba.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Mandau", "Dayak Iban"], "is_popular": True},
            {"id": "REP_KALBAR_02", "category": "baju", "title": "Tenun Ikat Dayak Sintang Pewarna Alami", "secondary_title": "Anyaman Benang Katun Corak Akar Rimba", "emoji": "👘", "asset_key": "tenun_sintang", "city_regency": "Sintang", "description": "Kain tenun ikat tradisional yang dipintal dan diwarnai dari getah akar kayu hutan hujan tropis dengan motif mitologis naga dan burung enggang.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Sintang"], "is_popular": True},
            {"id": "REP_KALBAR_03", "category": "arsitektur", "title": "Rumah Radakng Dayak Panjang", "secondary_title": "Rumah Panggung Kayu Ulin Terpanjang di Indonesia", "emoji": "🏛️", "asset_key": "rumah_radakng", "city_regency": "Pontianak", "description": "Rumah panggung komunal kayu ulin sepanjang 138 meter setinggi 7 meter yang menampung puluhan kepala keluarga dalam semangat kekeluargaan adat.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Radakng", "Pontianak"], "is_popular": False}
        ]
    },
    {
        "code": "21_kalimantan_tengah",
        "name": "Kalimantan Tengah",
        "capital": "Palangka Raya",
        "island": "Kalimantan",
        "motto": "Isen Mulang (Pantang Mundur Menjaga Martabat Leluhur)",
        "subtitle": "Bumi Tambun Bungai dengan kearifan adat Dayak Ngaju, filosofi kerukunan Huma Betang, dan pusaka sakral Sumpit Damek Belanga.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.6815,
        "lng": 113.3824,
        "representations": [
            {"id": "REP_KALTENG_01", "category": "arsitektur", "title": "Falsafah Rumah Adat Huma Betang", "secondary_title": "Fondasi Hidup Harmoni Belasan Keluarga", "emoji": "🏛️", "asset_key": "huma_betang", "city_regency": "Gunung Mas", "description": "Rumah panjang tradisional tempat berhimpunnya puluhan keluarga dari berbagai latar keyakinan dalam prinsip persaudaraan 'Belom Bahadat' (hidup beradab).", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Huma Betang", "Dayak Ngaju"], "is_popular": True},
            {"id": "REP_KALTENG_02", "category": "senjata", "title": "Sipet (Sumpit Dayak) & Damek Racun", "secondary_title": "Senjata Berburu Akurasi Tinggi Kayu Ulin", "emoji": "🎯", "asset_key": "sipet_kalteng", "city_regency": "Katingan", "description": "Pipa tiup kayu ulin berlubang presisi sepanjang 2 meter yang melontarkan anak sumpit (damek) berlumur racun getah pohon upas dengan ketepatan tinggi tanpa suara.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Sumpit", "Sipet"], "is_popular": True},
            {"id": "REP_KALTENG_03", "category": "hewan", "title": "Orangutan Tanjung Puting (Pongo pygmaeus)", "secondary_title": "Kera Besar Endemik Penjaga Regenerasi Hutan Gambut", "emoji": "🦧", "asset_key": "orangutan_tanjungputing", "city_regency": "Kotawaringin Barat", "description": "Primata cerdas penyebar biji pohon rimba yang dilindungi di Taman Nasional Tanjung Puting, suaka konservasi orangutan liar terbesar di dunia.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Cagar Biosfer Dunia UNESCO", "tags": ["Fauna", "Orangutan", "Konservasi"], "is_popular": False}
        ]
    },
    {
        "code": "22_kalimantan_selatan",
        "name": "Kalimantan Selatan",
        "capital": "Banjarmasin",
        "island": "Kalimantan",
        "motto": "Waja Sampai Kaputing (Kukuh Berjuang Pantang Padam Hingga Titik Akhir)",
        "subtitle": "Bumi Lambung Mangkurat, denyut tradisi Pasar Terapung Lok Baintan, kain Sasirangan pusaka, dan fauna Bekantan rawa.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.0926,
        "lng": 115.2838,
        "representations": [
            {"id": "REP_KALSEL_01", "category": "tempat", "title": "Pasar Terapung Lok Baintan Sungai Martapura", "secondary_title": "Denyut Niaga Jual-Beli di Atas Perahu Jukung", "emoji": "🛶", "asset_key": "pasar_terapung", "city_regency": "Banjar", "description": "Tradisi ratusan tahun perdagangan hasil bumi dan buah-buahan di atas perahu dayung jukung kayu oleh para ibu berhias topi caping tanggui bambu.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Pasar Terapung", "Martapura"], "is_popular": True},
            {"id": "REP_KALSEL_02", "category": "baju", "title": "Kain Sasirangan Jelujur Intan", "secondary_title": "Wastra Tradisi Pengobatan Berwarna Cerah Alami", "emoji": "👘", "asset_key": "kain_sasirangan", "city_regency": "Banjarmasin", "description": "Kain tradisional suku Banjar dengan teknik jahitan jelujur dan celup rintang benang, dipercaya sejak era Kerajaan Dipa sebagai kain penyembuh tolak bala.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Sasirangan", "Banjar"], "is_popular": True},
            {"id": "REP_KALSEL_03", "category": "kuliner", "title": "Soto Banjar Kuah Susu & Limau Kuit", "secondary_title": "Sup Ayam Harum Kayu Manis & Perkedel Singkong", "emoji": "🍲", "asset_key": "soto_banjar", "city_regency": "Banjarmasin", "description": "Soto khas berkuah keruh gurih beraroma cengkeh dan kayu manis, disajikan bersama suwiran ayam, ketupat, perkedel kentang/singkong, dan perasan jeruk limau kuit.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Soto Banjar"], "is_popular": True}
        ]
    },
    {
        "code": "23_kalimantan_timur",
        "name": "Kalimantan Timur",
        "capital": "Samarinda",
        "island": "Kalimantan",
        "motto": "Ruhui Rahayu (Harmoni, Kesejahteraan, dan Keberkahan Hidup)",
        "subtitle": "Jantung peradaban Kerajaan Kutai Martapura tertua, alunan petikan Sampe Dayak Kenyah, dan lanskap sungai Mahakam.",
        "bg_image": "https://images.unsplash.com/photo-1618245318763-a15156d6b23c?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.5387,
        "lng": 116.4194,
        "representations": [
            {"id": "REP_KALTIM_01", "category": "alat_musik", "title": "Alat Musik Petik Sampe (Sampek)", "secondary_title": "Melodi Petikan Kayu Marak Bernada Lembut Hati", "emoji": "🪕", "asset_key": "sampe_dayak", "city_regency": "Kutai Barat", "description": "Alat musik petik bertangkai kayu meranti berukir motif naga sulur dengan tiga hingga empat senar dawai, menghasilkan melodi meditatif pengungkap isi hati.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Sampe", "Dayak Kenyah"], "is_popular": True},
            {"id": "REP_KALTIM_02", "category": "seni_pertunjukan", "title": "Tari Perang Kancet Papatai", "secondary_title": "Keberanian Mempertahankan Wilayah Rimba", "emoji": "⚔️", "asset_key": "tari_kancet", "city_regency": "Kutai Kartanegara", "description": "Tarian bela diri ksatria Dayak bersenjatakan mandau dan perisai talawang berhias gerak melompat lincah dan pekikan semangat prajurit sejati.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari Perang", "Kancet Papatai"], "is_popular": True},
            {"id": "REP_KALTIM_03", "category": "hewan", "title": "Pesut Mahakam Lumba-Lumba Air Tawar", "secondary_title": "Mamalia Air Tawar Sakral Sungai Mahakam", "emoji": "🐬", "asset_key": "pesut_mahakam", "city_regency": "Kutai Kartanegara", "description": "Lumba-lumba air tawar langka endemik Sungai Mahakam yang dilindungi ketat, disakralkan dalam cerita rakyat sebagai titisan manusia yang menjaga sungai.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "Spesies Kritis Dilindungi RI", "tags": ["Fauna", "Pesut Mahakam"], "is_popular": False}
        ]
    },
    {
        "code": "24_kalimantan_utara",
        "name": "Kalimantan Utara",
        "capital": "Tanjung Selor",
        "island": "Kalimantan",
        "motto": "Benuanta (Kekayaan dan Kebersamaan Tanah Air Kita)",
        "subtitle": "Serambi utara perbatasan nusantara, bilah Mandau Lundayeh, dan seni ukir anyaman rotan suku Dayak Sa'ban.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": 3.0731,
        "lng": 116.0414,
        "representations": [
            {"id": "REP_KALTARA_01", "category": "seni_pertunjukan", "title": "Tari Magunatip Melompati Batang Bambu", "secondary_title": "Ketangkasan Melompat Dentuman Jepit Bambu", "emoji": "🎋", "asset_key": "tari_magunatip", "city_regency": "Nunukan & Malinau", "description": "Tarian ketangkasan tradisi suku Dayak Tahol dan Murut dengan melompat di sela jepitan sepasang batang bambu berdetak cepat tanpa terjepit.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari Tradisional", "Magunatip", "Bambu"], "is_popular": True},
            {"id": "REP_KALTARA_02", "category": "senjata", "title": "Mandau Pusaka Dayak Lundayeh", "secondary_title": "Bilah Tempaan Kuno Bersarung Kayu Jelutung", "emoji": "🗡️", "asset_key": "mandau_lundayeh", "city_regency": "Krayan", "description": "Senjata pusaka berbilah tajam satu sisi dengan ukiran khas burung enggang dan rajutan anyaman rotan halus pembungkus sarung kayu jelutung.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Mandau", "Lundayeh"], "is_popular": False},
            {"id": "REP_KALTARA_03", "category": "kuliner", "title": "Lawa Ikan Mentah Berkelapa Sangrai", "secondary_title": "Kudapan Ikan Pesisir Berbumbu Mentimun Asam", "emoji": "🐟", "asset_key": "lawa_ikan", "city_regency": "Tarakan", "description": "Ikan bandeng segar atau kepiting tanpa duri yang dimatangkan dalam perasan asam cuka kelapa, dicampur parutan kelapa sangrai dan irisan mentimun renyah.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Lawa Ikan", "Tarakan"], "is_popular": True}
        ]
    },

    # SULAWESI (6)
    {
        "code": "25_sulawesi_utara",
        "name": "Sulawesi Utara",
        "capital": "Manado",
        "island": "Sulawesi",
        "motto": "Si Tou Timou Tumou Tou (Manusia Baru Bermakna Jika Memanusiakan Sesama)",
        "subtitle": "Kearifan luhur Minahasa, lantunan getaran kayu Kolintang, tarian perang Kabasaran berani, dan surga bawah laut Bunaken.",
        "bg_image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85",
        "lat": 1.4748,
        "lng": 124.8428,
        "representations": [
            {"id": "REP_SULUT_01", "category": "alat_musik", "title": "Musik Kolintang Kayu Minahasa", "secondary_title": "Ansambel Bilah Kayu Bernada Diatonis Merdu", "emoji": "🪵", "asset_key": "kolintang_minahasa", "city_regency": "Minahasa", "description": "Alat musik perkusi susunan bilah kayu cempaka atau telur yang dimainkan dalam formasi orkestra harmonis nada bas, melodi, dan ritme pengiring.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Alat Musik", "Kolintang", "Minahasa"], "is_popular": True},
            {"id": "REP_SULUT_02", "category": "seni_pertunjukan", "title": "Tari Perang Kabasaran Cakalele", "secondary_title": "Prajurit Ksatria Berpakaian Merah Gagah", "emoji": "⚔️", "asset_key": "tari_kabasaran", "city_regency": "Tomohon", "description": "Tarian perang ksatria berpakaian merah menyala dengan topi bulu ayam hutan, bersenjatakan pedang santi dan tameng perisai kayu dengan tatapan mata garang menggetarkan nyali musuh.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari Perang", "Kabasaran"], "is_popular": True},
            {"id": "REP_SULUT_03", "category": "kuliner", "title": "Bubur Manado Tinutuan Sehat", "secondary_title": "Bubur Beras Labu Kuning & Sayuran Segar", "emoji": "🥣", "asset_key": "tinutuan_manado", "city_regency": "Manado", "description": "Bubur sehat berwarna kuning dari labu kuning dan ubi jalar yang dimasak bersama bayam, kangkung, kemangi wangi, serta jagung manis, disajikan bersama sambal roa asap.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Tinutuan", "Manado"], "is_popular": True}
        ]
    },
    {
        "code": "26_gorontalo",
        "name": "Gorontalo",
        "capital": "Gorontalo",
        "island": "Sulawesi",
        "motto": "Duluwo Limo Lo Pohala'a (Lima Kerajaan Bersaudara dalam Satu Ikatan)",
        "subtitle": "Serambi Madinah Sulawesi berfilosofi Adat Bersendi Syarak, kehalusan sulaman Kerawang Karawo, dan sup jagung Binte Biluhuta.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.5435,
        "lng": 123.0568,
        "representations": [
            {"id": "REP_GTO_01", "category": "baju", "title": "Sulaman Kerawang Karawo Gorontalo", "secondary_title": "Seni Cabut Benang Halus Berketelitian Tinggi", "emoji": "🧵", "asset_key": "sulaman_karawo", "city_regency": "Bone Bolango", "description": "Seni tekstil unik dengan mencabut helai benang kain tenun satu demi satu secara teliti lalu menyulamnya kembali menjadi ragam motif geometris dan floral yang elok.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional (Kandidat UNESCO)", "tags": ["Wastra", "Karawo", "Sulaman"], "is_popular": True},
            {"id": "REP_GTO_02", "category": "kuliner", "title": "Binte Biluhuta (Milu Siram Jagung)", "secondary_title": "Sup Jagung Manis Udang Ikan Cakalang Asam", "emoji": "🌽", "asset_key": "binte_biluhuta", "city_regency": "Kota Gorontalo", "description": "Sup jagung manis pipil berpadu suwiran ikan cakalang asap, udang segar, kelapa parut, daun kemangi wangi, serta kucuran jeruk nipis asam menyegarkan lidah.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Binte Biluhuta", "Jagung"], "is_popular": True},
            {"id": "REP_GTO_03", "category": "seni_pertunjukan", "title": "Tari Dana-Dana Pergaulan Remaja", "secondary_title": "Gerak Lincah Rebana Bernafaskan Syiar Islam", "emoji": "💃", "asset_key": "tari_danadana", "city_regency": "Gorontalo", "description": "Tarian pergaulan pemuda dengan gerakan kaki melompat dinamis mengikuti tabuhan rebana marwas, menyampaikan pantun persahabatan dan nasihat kebajikan.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Dana-Dana"], "is_popular": False}
        ]
    },
    {
        "code": "27_sulawesi_tengah",
        "name": "Sulawesi Tengah",
        "capital": "Palu",
        "island": "Sulawesi",
        "motto": "Nosarara Nosabatutu (Bersama Kita Kuat, Bersatu Kita Maju)",
        "subtitle": "Kawasan patung megalitikum misterius Lembah Bada, kain kulit kayu Fuya tertua di dunia, dan kuah asam Kaledo Palu.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.4300,
        "lng": 121.4456,
        "representations": [
            {"id": "REP_SULTENG_01", "category": "tempat", "title": "Patung Megalitikum Lembah Bada", "secondary_title": "Arca Batu Monolit Purba Berusia 5.000 Tahun", "emoji": "🗿", "asset_key": "megalit_bada", "city_regency": "Poso", "description": "Ratusan patung batu monolit manusia raksasa dengan mata bulat melingkar peninggalan peradaban prasejarah Asia Tenggara di Taman Nasional Lore Lindu.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Cagar Budaya", "Megalitikum", "Lembah Bada"], "is_popular": True},
            {"id": "REP_SULTENG_02", "category": "baju", "title": "Kain Kulit Kayu Fuya Tradisional", "secondary_title": "Pakaian Ramah Lingkungan Dipukul Batu Ikua", "emoji": "📜", "asset_key": "kain_fuya", "city_regency": "Sigi", "description": "Kain ramah lingkungan yang dibuat dari serat kulit pohon beringin atau nunu yang ditempa berulang menggunakan batu ike hingga halus lentur menjadi lembaran pakaian.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional (Kandidat UNESCO)", "tags": ["Wastra", "Kain Kulit Kayu", "Fuya"], "is_popular": True},
            {"id": "REP_SULTENG_03", "category": "kuliner", "title": "Kaledo (Kaki Lembu Donggala)", "secondary_title": "Sup Sumsum Tulang Sapi Berkuah Asam Asam Jawa", "emoji": "🍖", "asset_key": "kaledo_palu", "city_regency": "Donggala & Palu", "description": "Tulang kaki sapi bermuatan sumsum gurih dimasak dalam kuah bening pedas asam berbumbu asam jawa muda dan cabai rawit hijau, dinikmati memakai sedotan bambu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kaledo", "Donggala"], "is_popular": True}
        ]
    },
    {
        "code": "28_sulawesi_barat",
        "name": "Sulawesi Barat",
        "capital": "Mamuju",
        "island": "Sulawesi",
        "motto": "Mellete Di Ada' Mambangun Tana (Menjunjung Adat Membangun Negeri)",
        "subtitle": "Kekaguman bahari perahu layar tercepat Sandeq Mandar, keanggunan tenun Sutra Mandar Saqbe, dan ketangguhan Rumah Boyang.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -2.8441,
        "lng": 119.2321,
        "representations": [
            {"id": "REP_SULBAR_01", "category": "tempat", "title": "Perahu Sandeq Layar Segitiga Mandar", "secondary_title": "Perahu Cadik Tradisional Tercepat Mengarungi Laut", "emoji": "⛵", "asset_key": "perahu_sandeq", "city_regency": "Polewali Mandar", "description": "Perahu bercadik ganda kayu ringan dengan layar segitiga putih yang mampu melesat hingga 30 knot mengandalkan keahlian pelaut Mandar menunggangi hembusan angin laut.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Bahari", "Perahu Sandeq", "Mandar"], "is_popular": True},
            {"id": "REP_SULBAR_02", "category": "baju", "title": "Tenun Sutra Saqbe Mandar", "secondary_title": "Sarung Sutra Motif Kotak Bergaris Emas", "emoji": "👘", "asset_key": "sutra_mandar", "city_regency": "Majene", "description": "Sarung sutra tenun tangan dengan warna cerah mencolok bermotif kotak geometris sure' dan corak panah emas yang menjadi simbol kehormatan bangsawan Mandar.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Sutra Mandar", "Saqbe"], "is_popular": True},
            {"id": "REP_SULBAR_03", "category": "kuliner", "title": "Jepa Sagu Bakar & Ikan Bau Peapi", "secondary_title": "Roti Pipih Sagu Kelapa Berpadu Ikan Kuah Kuning", "emoji": "🫓", "asset_key": "jepa_mandar", "city_regency": "Mamuju", "description": "Makanan pokok sagu bercampur parutan kelapa yang dipanggang pipih di atas piring tanah liat (panjepangan), disandingkan dengan kuah ikan tongkol masak asam mangga peapi.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Jepa", "Sagu"], "is_popular": False}
        ]
    },
    {
        "code": "29_sulawesi_selatan",
        "name": "Sulawesi Selatan",
        "capital": "Makassar",
        "island": "Sulawesi",
        "motto": "Toddo Puli (Teguh Pendirian dalam Kebenaran)",
        "subtitle": "Karya pelaut tangguh suku Bugis-Makassar pembuat kapal Phinisi UNESCO, badik pusaka, dan arsitektur rumah Tongkonan Toraja.",
        "bg_image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.6687,
        "lng": 119.9740,
        "representations": [
            {"id": "REP_SULSEL_01", "category": "tempat", "title": "Seni Pembuatan Kapal Pinisi Bulukumba", "secondary_title": "Kapal Layar Kayu Tangguh Penakluk Samudra Raya", "emoji": "⛵", "asset_key": "perahu_phinisi", "city_regency": "Bulukumba", "description": "Tradisi perakitan kapal layar sekunar dua tiang berbahan kayu besi ulin tanpa bantuan paku dan sketsa modern, diakui UNESCO sebagai mahakarya maritim dunia.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2017", "tags": ["UNESCO", "Kapal Pinisi", "Bulukumba"], "is_popular": True},
            {"id": "REP_SULSEL_02", "category": "arsitektur", "title": "Tongkonan & Rambu Solo' Toraja", "secondary_title": "Rumah Perahu Langit & Ritus Penghormatan Leluhur", "emoji": "🏛️", "asset_key": "rumah_tongkonan", "city_regency": "Tana Toraja", "description": "Rumah adat bertanduk kerbau tersusun tinggi menghadap utara berhias ukiran pa'ssura, menjadi pusat upacara sakral pemakaman tebing batu Rambu Solo'.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Arsitektur", "Tongkonan", "Toraja"], "is_popular": True},
            {"id": "REP_SULSEL_03", "category": "kuliner", "title": "Coto Makassar Daging Sapi & Ketupat Daun Kelapa", "secondary_title": "Sup Daging Sapi Kuah Kacang Tanah Pekat Rempah", "emoji": "🍲", "asset_key": "coto_makassar", "city_regency": "Makassar", "description": "Sup daging dan jeroan sapi berkuah keruh gurih berbumbu kacang tanah giling, serai, lengkuas, dan ketumbar sangrai disajikan bersama sambal taoco dan ketupat pandan.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Coto Makassar"], "is_popular": True}
        ]
    },
    {
        "code": "30_sulawesi_tenggara",
        "name": "Sulawesi Tenggara",
        "capital": "Kendari",
        "island": "Sulawesi",
        "motto": "Bolimo Karo Somanamo Lipu (Rela Berkorban Demi Kejayaan Negeri)",
        "subtitle": "Benteng Keraton Buton terluas di dunia, kelembutan tenun Buton Masalili, dan tradisi kuliner Sinonggi suku Tolaki.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.1449,
        "lng": 122.1746,
        "representations": [
            {"id": "REP_SULTRA_01", "category": "tempat", "title": "Benteng Keraton Buton Wolio", "secondary_title": "Benteng Batu Kapur Kerajaan Terluas di Dunia", "emoji": "🏰", "asset_key": "benteng_buton", "city_regency": "Baubau", "description": "Benteng batu kapur peninggalan Kesultanan Buton seluas 23.3 hektar yang mengelilingi bukit puncak kota Baubau, tercatat Guinness World Record sebagai benteng terluas di dunia.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Cagar Budaya", "Benteng Buton", "Baubau"], "is_popular": True},
            {"id": "REP_SULTRA_02", "category": "kuliner", "title": "Sinonggi Sagu Khas Suku Tolaki", "secondary_title": "Santapan Sagu Kenyal Kuah Ikan Laut Kuning", "emoji": "🥣", "asset_key": "sinonggi_tolaki", "city_regency": "Kendari & Konawe", "description": "Pati sagu segar diseduh air mendidih lalu diputar cepat menggunakan sumpit kayu ose hingga kenyal lengket, disantap bersama kuah ikan kakap masak kuning bening.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sinonggi", "Sagu"], "is_popular": True},
            {"id": "REP_SULTRA_03", "category": "baju", "title": "Tenun Buton Masalili Berbenang Perak", "secondary_title": "Wastra Tenun Halus Geometris Bermakna Strata Sosial", "emoji": "👘", "asset_key": "tenun_buton", "city_regency": "Muna & Buton", "description": "Tenun tradisional bersulam benang perak bermotif delima dan pagar melambangkan ketahanan moral dan derajat keningratan masyarakat Buton.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Buton"], "is_popular": False}
        ]
    },

    # MALUKU (2)
    {
        "code": "31_maluku",
        "name": "Maluku",
        "capital": "Ambon",
        "island": "Maluku",
        "motto": "Siwalima (Bersatu dalam Keberagaman Demi Kemakmuran)",
        "subtitle": "Kepulauan Rempah Pala dan Cengkeh dunia, alunan musik Tifa Totobuang, tarian Cakalele, dan persaudaraan sejati Pela Gandong.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.2385,
        "lng": 130.1453,
        "representations": [
            {"id": "REP_MALUKU_01", "category": "alat_musik", "title": "Musik Tifa Totobuang & Hawaiian Ambon", "secondary_title": "Tabuhan Perkusi Berpadu Melodi Gamelan Gong Kuningan", "emoji": "🥁", "asset_key": "tifa_maluku", "city_regency": "Ambon", "description": "Ensemble gong-gong kecil berpencon tertata nada dipadu tabuhan tifa kayu kulit rusa mengiringi nyanyian sukacita Ambon Kota Musik Dunia versi UNESCO.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Kota Kreatif Musik UNESCO (Ambon)", "tags": ["UNESCO", "Musik", "Tifa", "Ambon"], "is_popular": True},
            {"id": "REP_MALUKU_02", "category": "senjata", "title": "Parang Salawaku Maluku", "secondary_title": "Pedang Baja & Perisai Ramping Berhiaskan Kulit Bia", "emoji": "⚔️", "asset_key": "parang_salawaku", "city_regency": "Saparua", "description": "Sepasang senjata perang berupa parang besi tempa dan perisai ramping kayu bertatahkan ornamen kulit kerang bia pembawa wibawa Kapitan Pattimura.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Parang Salawaku", "Pattimura"], "is_popular": True},
            {"id": "REP_MALUKU_03", "category": "kuliner", "title": "Papeda & Ikan Kuah Kuning Kenari", "secondary_title": "Bubur Sagu Bening Segar Kuah Kuning Rempah Banda", "emoji": "🥣", "asset_key": "papeda_maluku", "city_regency": "Maluku Tengah", "description": "Sagu murni kenyal disiram kuah ikan cakalang bumbu kunyit kenari gurih asam belimbing, diseruput hangat bersama sayur tumis kangkung bunga pepaya.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Papeda", "Sagu"], "is_popular": True}
        ]
    },
    {
        "code": "32_maluku_utara",
        "name": "Maluku Utara",
        "capital": "Sofifi",
        "island": "Maluku",
        "motto": "Marimoi Ngone Futuru (Bersatu Kita Teguh dan Kokoh)",
        "subtitle": "Kawasan empat kesultanan Moloku Kie Raha (Ternate, Tidore, Jailolo, Bacan), tarian patriotik Soya-Soya, dan Rumah Adat Sasadu.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.7361,
        "lng": 127.5588,
        "representations": [
            {"id": "REP_MALUT_01", "category": "seni_pertunjukan", "title": "Tari Soya-Soya Pembebasan Benteng", "secondary_title": "Tarian Ksatria Perisai Menjemput Sultan Babullah", "emoji": "🛡️", "asset_key": "tari_soyasoya", "city_regency": "Ternate", "description": "Tarian heroik mengenang kemenangan Sultan Babullah mengusir penjajah Portugis dari Benteng Kastela tahun 1575, dibawakan puluhan pemuda membawa pedang dan perisai.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Soya-Soya", "Ternate"], "is_popular": True},
            {"id": "REP_MALUT_02", "category": "arsitektur", "title": "Rumah Adat Sasadu Suku Sahu", "secondary_title": "Rumah Terbuka Musyawarah Tanpa Pintu & Dinding", "emoji": "🏛️", "asset_key": "rumah_sasadu", "city_regency": "Halmahera Barat", "description": "Balai pertemuan adat kayu beratap daun sagu tanpa dinding pembatas, melambangkan keterbukaan musyawarah mufakat dan kesetaraan derajat sesama warga.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Sasadu", "Halmahera"], "is_popular": False},
            {"id": "REP_MALUT_03", "category": "kuliner", "title": "Ikan Cakalang Fufu Asap Saloi", "secondary_title": "Ikan Asap Jepit Bambu Bertahan Berbulan-bulan", "emoji": "🐟", "asset_key": "ikan_fufu", "city_regency": "Tidore", "description": "Ikan cakalang segar dibelah jepit bambu lalu diasapi di atas bara batok kelapa selama empat jam hingga berwarna kemerahan kering beraroma sedap.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Cakalang Fufu", "Tidore"], "is_popular": True}
        ]
    },

    # PAPUA (6)
    {
        "code": "33_papua",
        "name": "Papua",
        "capital": "Jayapura",
        "island": "Papua",
        "motto": "Karya Swabhakti (Bekerja Mengabdi Demi Kemakmuran Tanah Leluhur)",
        "subtitle": "Bumi Cendrawasih penjaga kearifan hutan sagu, tas noken rajut tradisi UNESCO, dan tetabuhan tifa sakral di tepian Danau Sentani.",
        "bg_image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.2699,
        "lng": 138.0804,
        "representations": [
            {"id": "REP_PAPUA_01", "category": "baju", "title": "Noken Tas Anyaman Tradisional Papua", "secondary_title": "Kantong Hayat Simbol Kesuburan & Keibuan", "emoji": "👜", "asset_key": "noken_papua", "city_regency": "Jayapura", "description": "Tas rajutan serat kulit kayu anggrek hutan yang digantung di kepala, melambangkan rahim keibuan penyimpan berkah panen dan perdamaian antarsuku.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO 2012", "tags": ["UNESCO", "Noken", "Tas Tradisional"], "is_popular": True},
            {"id": "REP_PAPUA_02", "category": "alat_musik", "title": "Tifa Totobuang Papua Kulit Biawak", "secondary_title": "Genderang Kayu Bersuara Bas Denyut Jiwa", "emoji": "🥁", "asset_key": "tifa_papua", "city_regency": "Danau Sentani", "description": "Gendang kayu bulat bertatah ukiran totem leluhur dengan membran penutup dari kulit biawak atau rusa, menghasilkan detak irama pemersatu tarian pesta adat.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Tifa", "Sentani"], "is_popular": True},
            {"id": "REP_PAPUA_03", "category": "seni_pertunjukan", "title": "Tari Yospan (Yosim Pancar) Persahabatan", "secondary_title": "Tarian Langkah Dinamis Pemuda Pemudi Papua", "emoji": "💃", "asset_key": "tari_yospan", "city_regency": "Biak & Jayapura", "description": "Tarian pergaulan sukacita dengan gerak hentakan kaki ritmis mengikuti petikan ukulele dan bas kencang senar ganda pembawa kegembiraan bersama.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Yospan", "Biak"], "is_popular": True}
        ]
    },
    {
        "code": "34_papua_barat",
        "name": "Papua Barat",
        "capital": "Manokwari",
        "island": "Papua",
        "motto": "Cintaku Negeriku (Menjaga Kemurnian Tanah Papua)",
        "subtitle": "Kota bersejarah Manokwari di kaki Pegunungan Arfak, rumah panggung Mod Aki Aksa Kaki Seribu, dan tarian Magis Musyoh.",
        "bg_image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.3361,
        "lng": 133.1747,
        "representations": [
            {"id": "REP_PABAR_01", "category": "arsitektur", "title": "Rumah Kaki Seribu (Mod Aki Aksa)", "secondary_title": "Arsitektur Tonggak Ratusan Kayu Tahan Angin Dingin", "emoji": "🛖", "asset_key": "rumah_kakiseribu", "city_regency": "Pegunungan Arfak", "description": "Rumah adat suku Arfak bertiang ratusan kayu kecil rapat di sekelilingnya, melindungi keluarga dari terpaan angin badai dingin pegunungan tinggi dan binatang buas.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Kaki Seribu", "Arfak"], "is_popular": True},
            {"id": "REP_PABAR_02", "category": "senjata", "title": "Busur Panah Kayu Besi & Belati Kasuari", "secondary_title": "Alat Berburu Tangguh Tulang Kaki Burung Kasuari", "emoji": "🏹", "asset_key": "busur_kasuari", "city_regency": "Manokwari", "description": "Senjata tradisi berburu berbahan kayu besi lentur bertenaga tinggi, dipadu belati tajam berukir yang dibuat dari tulang keras kaki burung kasuari.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Busur Panah", "Kasuari"], "is_popular": False},
            {"id": "REP_PABAR_03", "category": "kuliner", "title": "Ikan Bakar Bumbu Manokwari", "secondary_title": "Ikan Laut Segar Sambal Rawit Hijau Tumbuk Kasar", "emoji": "🐟", "asset_key": "ikan_manokwari", "city_regency": "Manokwari", "description": "Ikan tongkol atau kuwe karang segar dibakar arang lalu disiram lumuran sambal mentah tumbuk cabai rawit hijau, bawang merah, dan garam gurih.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Ikan Manokwari"], "is_popular": True}
        ]
    },
    {
        "code": "35_papua_selatan",
        "name": "Papua Selatan",
        "capital": "Merauke",
        "island": "Papua",
        "motto": "Izakod Bekai Izakod Kai (Satu Hati Satu Tujuan)",
        "subtitle": "Kawasan perbatasan Merauke hingga hulu sungai Asmat, kemasyhuran ukiran kayu tiang Mbis Asmat UNESCO, dan kearifan suku Marind.",
        "bg_image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.4912,
        "lng": 139.4017,
        "representations": [
            {"id": "REP_PASEL_01", "category": "seni_pertunjukan", "title": "Seni Ukir Kayu Tiang Mbis Suku Asmat", "secondary_title": "Mahakarya Seni Pahat Penghormatan Arwah Leluhur", "emoji": "🗿", "asset_key": "ukir_asmat", "city_regency": "Asmat", "description": "Pahatan tiang kayu bakau dan besi utuh menggambarkan sosok leluhur bertumpuk dengan pola sulur rumit, diakui UNESCO sebagai mahakarya seni patung dunia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Warisan Budaya Takbenda Dunia UNESCO", "tags": ["UNESCO", "Ukiran Asmat", "Seni Pahat"], "is_popular": True},
            {"id": "REP_PASEL_02", "category": "arsitektur", "title": "Rumah Bujang Adat Jew Asmat", "secondary_title": "Rumah Panjang Musyawarah Kaum Pria Adat", "emoji": "🏛️", "asset_key": "rumah_jew", "city_regency": "Agats", "description": "Rumah panggung kayu kolosal sepanjang 50 meter dengan puluhan tungku perapian tempat para tetua adat merancang strategi dan melatih pemuda mengukir.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Jew", "Asmat"], "is_popular": False},
            {"id": "REP_PASEL_03", "category": "kuliner", "title": "Sagu Sep Bakar Daging Rusa Merauke", "secondary_title": "Kudapan Sagu Daun Pisang Isi Daging Padang Savana", "emoji": "🥩", "asset_key": "sagu_sep", "city_regency": "Merauke", "description": "Campuran sagu basah dan kelapa parut dengan isian potongan daging rusa padang savana Merauke, dibungkus daun pisang lalu dibakar di atas bara batu panas.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sagu Sep", "Merauke"], "is_popular": True}
        ]
    },
    {
        "code": "36_papua_tengah",
        "name": "Papua Tengah",
        "capital": "Nabire",
        "island": "Papua",
        "motto": "Noken Kesejahteraan Membangun Masa Depan",
        "subtitle": "Kawasan puncak salju abadi Cartenz Pyramid, kemegahan Noken Anggrek Nabire, dan tradisi pesta Bakar Batu Barapen suku Mee dan Dani.",
        "bg_image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.5350,
        "lng": 135.5340,
        "representations": [
            {"id": "REP_PATENG_01", "category": "gaya_hidup", "title": "Pesta Tradisi Bakar Batu (Barapen)", "secondary_title": "Ritus Memasak Komunal & Perdamaian Antarsuku", "emoji": "🔥", "asset_key": "bakar_batu", "city_regency": "Paniai & Nabire", "description": "Batu sungai dipanaskan membara lalu ditata bersusun bersama daun pakis, ubi jalar, sayur hipere, dan daging dalam lubang tanah, simbol persaudaraan tulus.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1544717305-2782549b5136?w=800", "unesco_status": "WBTb Nasional", "tags": ["Ritual", "Bakar Batu", "Barapen"], "is_popular": True},
            {"id": "REP_PATENG_02", "category": "baju", "title": "Noken Serat Anggrek Emas Nabire", "secondary_title": "Anyaman Mewah Serat Batang Anggrek Hutan", "emoji": "👜", "asset_key": "noken_anggrek", "city_regency": "Nabire", "description": "Tas noken paling langka dan bernilai tinggi yang dianyam dari serat batang anggrek hutan berwarna kuning keemasan alami, dikenakan para tetua kepala suku.", "badge_color": "#F59E0B", "accent_color": "#D97706", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Noken Anggrek", "Nabire"], "is_popular": True},
            {"id": "REP_PATENG_03", "category": "hewan", "title": "Hiu Paus Teluk Cenderawasih (Rhincodon typus)", "secondary_title": "Raksasa Jinak Laut Samudra Pasifik", "emoji": "🦈", "asset_key": "hiu_paus", "city_regency": "Kwatisore Nabire", "description": "Ikan terbesar di dunia yang hidup damai berinteraksi dengan nelayan bagan tradisional di perairan Taman Nasional Teluk Cenderawasih.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "Fauna Dilindungi UNESCO", "tags": ["Fauna", "Hiu Paus", "Cenderawasih"], "is_popular": False}
        ]
    },
    {
        "code": "37_papua_pegunungan",
        "name": "Papua Pegunungan",
        "capital": "Wamena",
        "island": "Papua",
        "motto": "Kitorang Kuat di Atas Puncak Salju Lembah",
        "subtitle": "Lembah Baliem nan spektakuler, mumi bersejarah Jiwika Kurulu, arsitektur Honai bundar jerami, dan Festival Budaya Lembah Baliem.",
        "bg_image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.0950,
        "lng": 138.9440,
        "representations": [
            {"id": "REP_PAPEG_01", "category": "arsitektur", "title": "Rumah Honai Bundar Beratap Jerami", "secondary_title": "Rumah Kayu Panggung Tanpa Jendela Penahan Hawa Dingin", "emoji": "🛖", "asset_key": "honai_papua", "city_regency": "Jayawijaya (Wamena)", "description": "Rumah tradisional berbentuk lingkaran bertiang kayu dan beratap jerami tebal kubah tanpa jendela dengan perapian di tengahnya untuk menahan suhu beku pegunungan.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Honai", "Lembah Baliem"], "is_popular": True},
            {"id": "REP_PAPEG_02", "category": "tempat", "title": "Mumi Leluhur Jiwika Suku Dani (Mumi Wimontok Mabel)", "secondary_title": "Pengawetan Alami Asap Ratusan Tahun Sang Panglima", "emoji": "🏺", "asset_key": "mumi_jiwika", "city_regency": "Kurulu Wamena", "description": "Mumi panglima perang suku Dani berusia lebih dari 300 tahun yang diawetkan secara alami menggunakan pengasapan lemak babi dan ramuan daun herba rahasia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Cagar Budaya Sakral Nasional", "tags": ["Sejarah", "Mumi Jiwika", "Wamena"], "is_popular": True},
            {"id": "REP_PAPEG_03", "category": "kuliner", "title": "Udang Selingkuh Danau Habema", "secondary_title": "Udang Air Tawar Bertubuh Lobster Bercapit Kepiting", "emoji": "🦞", "asset_key": "udang_selingkuh", "city_regency": "Jayawijaya", "description": "Udang air tawar endemik perairan pegunungan dingin dengan capit besar menyerupai kepiting berdaging manis gurih, dimasak saus mentega atau bakar madu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "Kuliner Khas Pegunungan Papua", "tags": ["Kuliner", "Udang Selingkuh"], "is_popular": False}
        ]
    },
    {
        "code": "38_papua_barat_daya",
        "name": "Papua Barat Daya",
        "capital": "Sorong",
        "island": "Papua",
        "motto": "Kekuatan Pesisir Bahari dan Rempah Mutiara",
        "subtitle": "Jantung Segitiga Terumbu Karang Dunia Raja Ampat, Geopark Global UNESCO, tarian penyambutan Mansorandak, dan kearifan suku Maybrat.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -0.8762,
        "lng": 131.2558,
        "representations": [
            {"id": "REP_PABADA_01", "category": "tempat", "title": "Gugusan Karang Geopark Global Raja Ampat", "secondary_title": "Pusat Keanekaragaman Hayati Laut Terkaya di Planet Bumi", "emoji": "🏝️", "asset_key": "raja_ampat", "city_regency": "Raja Ampat", "description": "Gugusan pulau karang karst zamrud berisikan 75% spesies karang keras dunia dan 1.500 jenis ikan laut tropis yang diakui UNESCO Global Geopark.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "UNESCO Global Geopark 2023", "tags": ["UNESCO", "Raja Ampat", "Geopark"], "is_popular": True},
            {"id": "REP_PABADA_02", "category": "seni_pertunjukan", "title": "Tari Mansorandak Injak Piring Biak-Raja Ampat", "secondary_title": "Upacara Penyambutan Saudara yang Pulang Merantau", "emoji": "🍽️", "asset_key": "tari_mansorandak", "city_regency": "Sorong & Misool", "description": "Tarian pembersihan diri ritual menginjak piring keramik Tiongkok antik sebagai doa syukur keselamatan sanak saudara yang kembali dari perantauan samudra.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Ritual", "Mansorandak", "Raja Ampat"], "is_popular": True},
            {"id": "REP_PABADA_03", "category": "baju", "title": "Kain Tenun Timur Kain Timor Maybrat", "secondary_title": "Kain Tenun Pertukaran Adat & Maskawin Bersejarah", "emoji": "👘", "asset_key": "kain_timor", "city_regency": "Maybrat", "description": "Kain tenun sakral bersejarah jalur perdagangan sutra laut yang digunakan sebagai mas kawin dan alat pembayaran denda damai adat tertinggi suku Maybrat.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Kain Timor", "Maybrat"], "is_popular": False}
        ]
    }
]

def generate_markdown(prov):
    md = f"""# 🏛️ Data Budaya & Profil Wilayah: {prov['name']}
> **Kelompok Pulau**: {prov['island']}  
> **Ibukota Wilayah**: {prov['capital']}  
> **Semboyan Adat**: "{prov['motto']}"  
> **Status Dokumen**: Siap Injeksi Basis Data (Dapobud RI & WBTb)

---

## 📌 1. Profil & Filosofi Wilayah
* **Subjudul / Narasi Kurasi**:  
  _{prov['subtitle']}_
* **Banner Lanskap**: `{prov['bg_image']}`
* **Koordinat Geografis**: Lintang `{prov['lat']}`, Bujur `{prov['lng']}`

---

## 🎭 2. Daftar Warisan Budaya & Objek Pemajuan Kebudayaan (OPK)
Total representasi budaya terverifikasi: **{len(prov['representations'])} Objek**.

| No | Kategori | Nama Objek Budaya | Sebutan Lokal / Subtitle | Asal Kab/Kota | Status UNESCO / WBTb |
| :---: | :--- | :--- | :--- | :--- | :--- |
"""
    for idx, item in enumerate(prov['representations'], 1):
        md += f"| {idx} | `{item['category']}` | **{item['title']}** | {item['secondary_title']} | {item['city_regency']} | {item['unesco_status']} |\n"

    md += f"""
---

## 📋 3. Rincian Deskripsi Filosofis Artefak

"""
    for idx, item in enumerate(prov['representations'], 1):
        md += f"### {idx}. {item['emoji']} {item['title']} ({item['secondary_title']})\n"
        md += f"- **Kategori**: `{item['category']}` | **Asal Daerah**: {item['city_regency']}\n"
        md += f"- **Status Budaya**: {item['unesco_status']}\n"
        md += f"- **Deskripsi Filosofis**: {item['description']}\n"
        md += f"- **Tag Pencarian**: `{'`, `'.join(item['tags'])}`\n\n"

    md += f"""---

## 💡 4. JSON Data Patching Payload
Kode JSON terstruktur di bawah siap diparsing otomatis oleh skrip seeder database:

```json
{json.dumps(prov['representations'], indent=2, ensure_ascii=False)}
```
"""
    return md

count = 0
for prov in PROVINCES_COMPLETE_DATA:
    filename = f"{prov['code']}.md"
    filepath = os.path.join(OUTPUT_DIR, filename)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(generate_markdown(prov))
    count += 1
    print(f"Generated [{count}/38]: {filename} -> {prov['name']}")

# Also create master index
index_md = """# 📚 INDEKS DATA PATCHING 38 PROVINSI NUSANTARA
## Basis Data Kebudayaan Digital Kemenbud RI & Platform BudayaGo

Seluruh 38 provinsi di bawah telah diriset secara mendalam dan memiliki dokumen spesifikasi data patching tersendiri:

### 🏝️ Sumatera (10 Provinsi)
1. [Aceh](01_aceh.md)
2. [Sumatera Utara](02_sumatera_utara.md)
3. [Sumatera Barat](03_sumatera_barat.md)
4. [Riau](04_riau.md)
5. [Kepulauan Riau](05_kepulauan_riau.md)
6. [Jambi](06_jambi.md)
7. [Sumatera Selatan](07_sumatera_selatan.md)
8. [Kepulauan Bangka Belitung](08_bangka_belitung.md)
9. [Bengkulu](09_bengkulu.md)
10. [Lampung](10_lampung.md)

### 🌾 Jawa (6 Provinsi)
11. [Banten](11_banten.md)
12. [DKI Jakarta](12_dki_jakarta.md)
13. [Jawa Barat](13_jawa_barat.md)
14. [Jawa Tengah](14_jawa_tengah.md)
15. [DI Yogyakarta](15_di_yogyakarta.md)
16. [Jawa Timur](16_jawa_timur.md)

### 🌺 Bali & Nusa Tenggara (3 Provinsi)
17. [Bali](17_bali.md)
18. [Nusa Tenggara Barat](18_nusa_tenggara_barat.md)
19. [Nusa Tenggara Timur](19_nusa_tenggara_timur.md)

### 🌿 Kalimantan (5 Provinsi)
20. [Kalimantan Barat](20_kalimantan_barat.md)
21. [Kalimantan Tengah](21_kalimantan_tengah.md)
22. [Kalimantan Selatan](22_kalimantan_selatan.md)
23. [Kalimantan Timur](23_kalimantan_timur.md)
24. [Kalimantan Utara](24_kalimantan_utara.md)

### ⛵ Sulawesi (6 Provinsi)
25. [Sulawesi Utara](25_sulawesi_utara.md)
26. [Gorontalo](26_gorontalo.md)
27. [Sulawesi Tengah](27_sulawesi_tengah.md)
28. [Sulawesi Barat](28_sulawesi_barat.md)
29. [Sulawesi Selatan](29_sulawesi_selatan.md)
30. [Sulawesi Tenggara](30_sulawesi_tenggara.md)

### 🪕 Maluku (2 Provinsi)
31. [Maluku](31_maluku.md)
32. [Maluku Utara](32_maluku_utara.md)

### 🦚 Papua (6 Provinsi)
33. [Papua](33_papua.md)
34. [Papua Barat](34_papua_barat.md)
35. [Papua Selatan](35_papua_selatan.md)
36. [Papua Tengah](36_papua_tengah.md)
37. [Papua Pegunungan](37_papua_pegunungan.md)
38. [Papua Barat Daya](38_papua_barat_daya.md)
"""

with open(os.path.join(OUTPUT_DIR, "README.md"), "w", encoding="utf-8") as f:
    f.write(index_md)

print("Master index docs/patch_data_provinces/README.md successfully created!")
