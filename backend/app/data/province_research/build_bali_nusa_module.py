# -*- coding: utf-8 -*-
import os

BALI_NUSA_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "bali_nusa.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Bali & Nusa Tenggara (3 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

BALI_NUSA_PROVINCES = [
    # 17 BALI
    {
        "code": "17_bali",
        "name": "Bali",
        "capital": "Denpasar",
        "island": "Bali & Nusa Tenggara",
        "tribes": "Suku Bali (Bali Majapahit & Bali Aga Tenganan/Trunyan)",
        "languages": "Bahasa Bali (Tingkatan Alus Singgih, Alus Sor, Kapara)",
        "motto": "Bali Dwipa Jaya (Kemenangan dan Kejayaan Pulau Dewata)",
        "subtitle": "Pulau Dewata berhias ribuan pura suci, sistem lanskap persawahan Subak UNESCO, ritus api Tari Kecak tebing Uluwatu, kelezatan Ayam Betutu bumbu base genep, dan tenun langka Gringsing.",
        "bg_image": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.3405,
        "lng": 115.0920,
        "philosophical_values": """Falsafah peradaban Hindu Bali bertumpu pada 'Tri Hita Karana' (Tiga penyebab terciptanya kebahagiaan sejati): Parahyangan (hubungan harmonis dengan Ida Sang Hyang Widhi Wasa), Pawongan (hubungan kasih sayang antar sesama manusia), dan Palemahan (hubungan menjaga kelestarian alam semesta). Dikuatkan konsep 'Rwa Bhineda' (keseimbangan dua kutub kosmik kehidupan: siang-malam, suka-duka, baik-buruk) serta kearifan air persawahan 'Subak' berlandaskan Tri Hita Karana yang diakui UNESCO.""",
        "traditional_house": {
            "name": "Kompleks Karang Paumahan Adat Bali (Asta Kosala Kosali) & Gapura Candi Bentar",
            "structure": "Kompleks pemukiman tertutup berpagar tembok bata merah keliling dengan pintu gerbang Gapura Candi Bentar terbelah simetris dan Kori Agung bertingkat atap ijuk. Penataan ruang diukur menggunakan anatomi tubuh kepala keluarga (Asta Bumi dan Asta Kosala Kosali).",
            "zoning": "Mengikuti konsep Sanga Mandala (sembilan zona kosmis): Zona Kaja-Kangin (Utamaning Utama: Sanggah Kemulan tempat pura keluarga leluhur), Zona Tengah (Madyaning Madya: Bale Daja/Meten kamar tidur anak perawan dan pusaka keramat, Bale Dangin untuk upacara Manusa Yadnya, Bale Dauh ruang kerja), serta Zona Kelod-Kauh (Nistaning Nista: Dapur Paon, tempat sampah, dan kandang ternak di teba luar).",
            "ornaments": "Ukir pahat batu padas dan batu hitam candi bermotif Patra Punggel, Karang Boma (raksasa penjaga pintu gerbang tolak bala), Karang Sae, dan patung dwarapala bersenjata gada."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Pawiwahan Adat Bali (Memadik, Mepamit, Makala-kalaan, Natab)",
            "stages": [
                {"name": "Memadik & Nglahang", "desc": "Lamaran resmi keluarga pria datang ke kediaman wanita membawa seserahan banten sirih lekesan dan kue bantal ketan."},
                {"name": "Upacara Mepamit di Sanggah Kamulan", "desc": "Calon mempelai wanita berpamitan secara spiritual di hadapan para leluhur keluarganya karena akan berpindah status adat ke keluarga suami."},
                {"name": "Ritus Sakral Makala-kalaan", "desc": "Upacara pembersihan diri di pelataran rumah dipimpin Pemangku adat atau Ida Pedanda, meliputi ritual menyalakan api suci dupa tetimpug, merobek benang putih serpihan (lambang menyatukan dua jiwa), dan membeli bakul banten."},
                {"name": "Natab Banten & Duduk Bersanding Payas Agung", "desc": "Mempelai menyucikan sumpah perkawinan (pawiwahan) disaksikan para saksi adat dan banjar dinas, dilanjutkan duduk bersanding di pelaminan gebogan bunga."}
            ],
            "dowry": "Banten Upakara Yadnya lengkap, busana wastra tenun sutra Bali, perhiasan kencana emas murni, dan keris pusaka keluarga.",
            "attire": "Mempelai mengenakan busana Payas Agung teragung: Mempelai wanita mengenakan kain tenun songket Prada Bali motif teratai keemasan, kemben beludru prada penutup dada, mahkota tajuk emas megah bertingkat tinggi dengan puluhan kembang goyang melati dan bunga cempaka kuning hidup, riasan dahi Srinata melengkung anggun, anting subeng emas bertatah permata, dan kalung kelat bahu naga emas. Pengantin pria mengenakan kain songket tenun prada dodot kembar, baju beludru merah berenda emas, mahkota Destar kencana emas berhias bunga cempaka, dan sisipan Keris Bali berhulu gading ukir Batara Bayu di punggung."
        },
        "culinary": [
            {
                "name": "Ayam Betutu Gilimanuk Panggang Sekam Bumbu Base Genep",
                "desc": "Seekor ayam kampung utuh yang dibaluri bumbu rahasia Base Genep (15 rempah lengkap: kunyit bakar, lengkuas, kencur, jahe, bawang merah, bawang putih, cabai rawit pedas, kemiri, ketumbar, merica hitam, terasi bakar, cengkeh, dan pala) berpadu minyak kelapa murni lengis tandusan harum, dibungkus pelepah daun pinang dan daun pisang berlapis rapat, lalu dipanggang di bawah timbunan bara sekam padi membara selama 12 hingga 24 jam hingga bumbu meresap lumer sampai ke sumsum tulang.",
                "context": "Hidangan sakral para raja Bali kuno yang menjadi sajian wajib persembahan upacara Manusa Yadnya dan Odalan pura."
            },
            {
                "name": "Sate Lilit Ikan Tenggiri Batang Serai Wangi",
                "desc": "Daging ikan tenggiri segar cincang halus yang diuleni bersama santan kelapa tua kental gurih, kelapa parut sangrai, bumbu base genep, dan daun jeruk purut iris tipis, dililitkan memanjang pada batang serai wangi segar sebagai tusukannya, lalu dibakar di atas bara arang batok kelapa hingga wangi harum menggoda.",
                "context": "Kuliner wajib jamuan pesta banjar adat Bali yang melambangkan persatuan ikatan warga yang erat tak terpisahkan."
            },
            {
                "name": "Lawar Kacang Panjang Berkelapa Bakar",
                "desc": "Campuran kacang panjang iris halus yang direbus renyah bersama parutan kelapa bakar harum, daging ayam suwir empuk, bawang goreng, terasi bakar, perasan jeruk limau kasturi, dan bumbu base be pasih gurih pedas.",
                "context": "Hidangan olahan bersama kaum pria di wantilan banjar desa sehari menjelang hari raya Galungan dan Kuningan."
            },
            {
                "name": "Sambal Matah Bawang Serai Minyak Kelapa Tandusan",
                "desc": "Irisan mentah tipis bawang merah segar, batang serai bagian putih harum, cabai rawit merah pedas, daun jeruk purut, dan terasi bakar yang dibumbui garam laut kusamba dan perasan jeruk limau, lalu disiram minyak kelapa kelentik panas membara.",
                "context": "Ikon sambal pendamping seluruh kuliner Bali yang mendunia."
            }
        ],
        "arts": {
            "dance": "Tari Kecak Uluwatu (UNESCO berupa drama tari Ramayana berlatar matahari terbenam samudra yang diiringi paduan suara vokal akapela puluhan pria bertelanjang dada melingkari api obor suci bersahut-sahutan 'cak-cak-cak'), Tari Barong dan Rangda (laga abadi kebajikan Dharma melawan Batari Durga), Tari Pendet penyambut dewa, dan Tari Legong Keraton.",
            "music": "Gamelan Gong Kebyar (ensemble perunggu dengan permainan ceng-ceng kopyak, ugal, calung, kantil, reyong berirama meledak-ledak dinamis dan virtuosik), Gamelan Jegog bambu raksasa Jembrana, dan Rindik bambu sejuk.",
            "textile": "Tenun Gringsing Tenganan Pegringsingan (satu-satunya tenun ikat ganda di Indonesia dengan pewarnaan alami minyak kemiri dan akar mengkudu yang memakan waktu pembuatan 3 hingga 5 tahun berkhasiat tolak bala penyakit), Tenun Endek sutra, dan Wastra Songket Bali.",
            "weapon": "Keris Bali berbilah panjang gagah dengan pamor Lar Gangsir dan Beras Wutah berhulu ukiran patung dewa Batara Bayu atau raksasa bertatahkan batu mulia rubi zamrud."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Kecak Uluwatu Ramayana", "subtitle": "Vokal Akapela Kolosal Melingkari Api Obor Suci", "city": "Badung", "status": "Warisan Dunia UNESCO 2015"},
            {"no": 2, "cat": "arsitektur", "name": "Lanskap Budaya Subak Tri Hita Karana", "subtitle": "Sistem Irigasi Sawah Berjenjang Filosofi Air Pura", "city": "Tabanan", "status": "Warisan Dunia UNESCO 2012"},
            {"no": 3, "cat": "kuliner", "name": "Ayam Betutu Base Genep", "subtitle": "Panggang Bara Sekam 24 Jam Bungkus Daun Pinang", "city": "Jembrana", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Tenun Ikat Ganda Gringsing", "subtitle": "Satu-satunya Ikat Ganda Indonesia Tolak Bala Sakral", "city": "Karangasem", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Keris Bali Ukir Batara Bayu", "subtitle": "Pusaka Bilah Panjang Berhulu Permata Raksasa Dewa", "city": "Klungkung", "status": "Warisan Dunia UNESCO 2008"},
            {"no": 6, "cat": "baju", "name": "Busana Kebesaran Payas Agung", "subtitle": "Mahkota Kencana Emas & Songket Prada Murni", "city": "Denpasar", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_BALI_01", "category": "seni_pertunjukan", "title": "Tari Kecak Ramayana Uluwatu", "secondary_title": "Paduan Vokal Akapela Berlatar Api Obor Suci", "emoji": "🔥", "asset_key": "tari_kecak", "city_regency": "Badung", "description": "Drama tari kolosal kisah Ramayana diiringi sahutan irama vokal ritmis ratusan pria melingkar di atas tebing samudera Hindia berlatar matahari terbenam.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800", "unesco_status": "Warisan Dunia UNESCO 2015", "tags": ["UNESCO", "Tari Kecak", "Bali", "Uluwatu"], "is_popular": True},
            {"id": "REP_BALI_02", "category": "arsitektur", "title": "Lanskap Budaya Subak Bali", "secondary_title": "Sistem Irigasi Terasering Filosofi Tri Hita Karana", "emoji": "🌾", "asset_key": "subak_bali", "city_regency": "Tabanan", "description": "Sistem irigasi persawahan tradisional terasering berakar filosofi Tri Hita Karana yang memadukan spiritualitas pura air dengan pelestarian alam.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Subak", "Arsitektur", "Bali"], "is_popular": True},
            {"id": "REP_BALI_03", "category": "kuliner", "title": "Ayam Betutu Bumbu Base Genep", "secondary_title": "Ayam Panggang Bara Sekam 24 Jam Rempah Komplit", "emoji": "🍗", "asset_key": "ayam_betutu", "city_regency": "Jembrana", "description": "Olahan ayam kampung utuh berlumur bumbu lengkap 15 rempah base genep yang dipanggang lambat dalam sekam padi hingga daging lembut meresap.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Ayam Betutu", "Base Genep", "Bali"], "is_popular": True},
            {"id": "REP_BALI_04", "category": "wastra", "title": "Tenun Ikat Ganda Gringsing", "secondary_title": "Wastra Tenun Langka Pewarna Alami Tolak Bala", "emoji": "🧣", "asset_key": "tenun_gringsing", "city_regency": "Karangasem", "description": "Kain tenun sakral masyarakat Bali Aga desa Tenganan dengan teknik ikat ganda pakan dan lungsi langka yang dipercaya memiliki tuah penangkal bala.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Gringsing", "Tenganan"], "is_popular": False},
            {"id": "REP_BALI_05", "category": "baju", "title": "Busana Adat Payas Agung", "secondary_title": "Mahkota Emas Kencana & Kain Songket Prada", "emoji": "👑", "asset_key": "payas_agung", "city_regency": "Denpasar", "description": "Pakaian pengantin kebesaran bangsawan Bali dengan mahkota tajuk emas megah bertingkat bunga melati dan kain songket prada teratai kencana.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Payas Agung", "Busana"], "is_popular": False},
            {"id": "REP_BALI_06", "category": "senjata", "title": "Keris Bali Berhulu Batara Bayu", "secondary_title": "Bilah Pamor Lar Gangsir Hulu Gading Bertatah Permata", "emoji": "🗡️", "asset_key": "keris_bali", "city_regency": "Klungkung", "description": "Senjata tikam pusaka ksatria Bali berbilah panjang dengan pamor lar gangsir bertatahkan emas murni berhulu ukir dewa Batara Bayu perkasa.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Warisan Dunia UNESCO 2008", "tags": ["UNESCO", "Keris", "Senjata", "Bali"], "is_popular": False}
        ]
    },

    # 18 NUSA TENGGARA BARAT
    {
        "code": "18_nusa_tenggara_barat",
        "name": "Nusa Tenggara Barat",
        "capital": "Mataram",
        "island": "Bali & Nusa Tenggara",
        "tribes": "Suku Sasak (Lombok), Samawa (Sumbawa), Mbojo (Bima/Dompu)",
        "languages": "Bahasa Sasak, Samawa, Bima (Nggahi Mbojo)",
        "motto": "Bumi Gora (Bumi Gogo Rancah Nan Subur Makmur)",
        "subtitle": "Keagungan Kaldera Gunung Rinjani purba, arsitektur lumbung pangan Rumah Bale Tani Sade, ketangkasan petarung perisai rotan Peresean, kepedasan Ayam Taliwang, dan songket Sukarara.",
        "bg_image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.6529,
        "lng": 117.3616,
        "philosophical_values": """Falsafah luhur masyarakat Sasak Lombok berpegang pada 'Tindih' (keteguhan memegang kebenaran, kehormatan diri, dan membela keadilan) serta 'Maluq Ngalah, Solah Ngayah' (menjunjung rasa malu berbuat nista dan ikhlas mengabdi demi kemakmuran bersama). Di Sumbawa dan Bima, semangat 'Maja Labo Dahu' (memiliki rasa malu berbuat salah dan takut kepada azab Tuhan) menjadi kompas etika kepemimpinan.""",
        "traditional_house": {
            "name": "Rumah Bale Tani Sade & Lumbung Pangan Sasak",
            "structure": "Rumah panggung kayu beratap jerami ilalang kering melengkung rendah membungkuk hingga dekat tanah (memaksa setiap tamu menunduk hormat saat melangkah masuk). Lantai tanah liat padat dicampur kotoran kerbau kering yang digosok teratur sehingga mengkilap licin bersih tanpa bau, sejuk di kala panas terik, dan hangat di malam dingin pegunungan.",
            "zoning": "Terbagi atas Bale Luar (ruang depan untuk menerima tamu dan tidur anggota keluarga pria), Bale Dalem (ruang sakral bertingkat naik tiga anak tangga khusus untuk ibu melahirkan dan anak perempuan yang belum menikah), serta Lumbung Padi bertiang empat kayu dengan cincin piring kayu penahan hama tikus (jelepreng).",
            "ornaments": "Pintu kayu berukir motif Pucuk Rebung dan sulur kembang komak, dengan hiasan tanduk kerbau di pucuk bubungan atap pelindung rezeki padi."
        },
        "wedding_custom": {
            "name": "Tradisi Kawin Lari Merarik Adat Sasak & Arak-arakan Nyongkolan",
            "stages": [
                {"name": "Merarik (Melarikan Gadis)", "desc": "Gadis dilarikan secara sukarela pada malam hari atas persetujuan kedua pihak ke rumah kerabat calon mempelai pria untuk menghindari tawar-menawar harga diri keluarga di depan khalayak."},
                {"name": "Mesejati & Selabar", "desc": "Pemberitahuan resmi oleh utusan adat membawa selembar daun sirih pinang kepada orang tua wanita keesokan harinya bahwa putrinya berada di tempat aman."},
                {"name": "Bait Doras & Sorong Serah Aji Krame", "desc": "Sidang musyawarah pemangku adat menetapkan besaran mahar adat (aji krame/pisuka) dan penyelesaian denda adat."},
                {"name": "Pawai Nyongkolan Diiringi Gendang Beleq", "desc": "Puncak pesta adat berupa pawai perarakan kedua pengantin mengenakan busana kebesaran Sasak diiringi ratusan warga sekampung dan tabuhan megah musik Gendang Beleq keliling jalan desa."}
            ],
            "dowry": "Pisuka / Aji Krame berupa sejumlah uang adat, hewan ternak kerbau, kain tenun songket motif Subahnale, dan hasil bumi desa.",
            "attire": "Pengantin wanita mengenakan busana Baju Lambung (baju kurung hitam tanpa lengan berkerah huruf V berhias manik-manik), kain sarung songket Sukarara tenun benang emas motif Subahnale, selendang pelangi songket di bahu, dan mahkota bando bunga kamboja emas di rambut. Pengantin pria mengenakan jas Baju Pegon beludru hitam, kain songket samping sebatas lutut, bebat kepala Sapuk Sasak segitiga terbalik di dahi, dan selipan Keris Sampari Bima di pinggang."
        },
        "culinary": [
            {
                "name": "Ayam Taliwang Bakar Kampung Pedas Menusuk",
                "desc": "Ayam kampung muda berusia 3-4 bulan yang dibakar setengah matang di atas bara api, dipipihkan, lalu dibaluri lumuran pasta sambal cabai rawit merah pedas, bawang merah, terasi lengkare bakar khas Lombok yang harum gurih, kencur bakar, tomat merah, dan minyak kelapa, lalu dibakar kembali hingga bumbu meresap kecokelatan berkaramel pedas membakar lidah.",
                "context": "Kuliner legendaris asal Karang Taliwang yang menjadi jamuan perdamaian para prajurit kerajaan Selaparang abad ke-17."
            },
            {
                "name": "Plecing Kangkung Lombok Air Mengalir",
                "desc": "Kangkung air khas Lombok yang berbatang besar renyah dan berdaun segar yang direbus sekejap, disajikan bersama taoge, kacang tanah goreng renyah, dan siraman sambal plecing mentah berbahan cabai rawit, tomat segar, terasi lengkare bakar gurih, garam, dan perasan jeruk limau kasturi segar.",
                "context": "Pendamping setia penyejuk rasa pedas Ayam Taliwang."
            },
            {
                "name": "Ayam Rarang Pedas Kuah Cabai Kering",
                "desc": "Potongan ayam kampung goreng yang ditumis dalam kuah sambal pekat berbahan cabai merah kering Lombok yang diulek halus bersama terasi, kemiri, dan serai, menghasilkan sensasi pedas gurih menyengat berwarna merah menyala.",
                "context": "Kuliner khas desa Rarang Lombok Timur yang legendaris."
            },
            {
                "name": "Sate Bulayak Daging Sapi Lontong Aren Spiral",
                "desc": "Sate daging dan jeroan sapi empuk yang dilumuri bumbu kari santan kental kemiri pedas gurih, disajikan bersama bulayak (lontong ketan gurih yang dibungkus daun pohon aren secara spiral melilit memanjang).",
                "context": "Kuliner santap sore para pelancong di tepi pantai Narmada dan Suranadi."
            }
        ],
        "arts": {
            "dance": "Tarung Peresean (laga ketangkasan dua ksatria petarung Pepadu saling memukul menggunakan rotan penyalin bersenjatakan perisai kulit sapi tebal ende diiringi tabuhan gamelan pemacu adrenalin), Tari Gandrung Sasak, dan Tari Buja Kadanda perang Bima.",
            "music": "Gendang Beleq (ensemble perkusi kolosal dua penabuh gendang panjang raksasa setinggi pinggang yang menari lincah atraktif), Suling Dewa bambu panjang, dan Sarone tiup Bima.",
            "textile": "Tenun Songket Sukarara (kain tenun benang emas rumit motif Subahnale yang lahir dari zikir takjub penenun 'Subhanallah', motif Keker burung merak, dan motif Wayang), serta Tenun Bima Mbojo Tembe Nggoli.",
            "weapon": "Keris Sampari Bima (keris pusaka berbilah lurus tajam dengan sarung berukir perak bermotif naga laut peninggalan Kesultanan Bima), dan Klewang Sasak."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tarung Ketangkasan Peresean", "subtitle": "Laga Petarung Pepadu Rotan & Perisai Kulit Sapi", "city": "Lombok Barat", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Ayam Taliwang Bakar Terasi Lengkare", "subtitle": "Ayam Kampung Muda Bakar Bumbu Pedas Menusuk", "city": "Mataram", "status": "WBTb Nasional"},
            {"no": 3, "cat": "alat_musik", "name": "Gendang Beleq Kolosal Sasak", "subtitle": "Dua Perkusi Tabuh Raksasa Pengiring Tari Perang", "city": "Lombok Tengah", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Tenun Songket Sukarara Subahnale", "subtitle": "Wastra Tenun Benang Emas Zikir Takjub Penenun", "city": "Lombok Tengah", "status": "WBTb Nasional"},
            {"no": 5, "cat": "arsitektur", "name": "Rumah Bale Tani Desa Sade", "subtitle": "Lantai Tanah Liar Kotoran Kerbau Atap Membungkuk", "city": "Lombok Tengah", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Keris Sampari Pusaka Bima", "subtitle": "Bilah Baja Tajam Sarung Perak Kesultanan Mbojo", "city": "Bima", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_NTB_01", "category": "seni_pertunjukan", "title": "Tarung Tradisional Peresean", "secondary_title": "Laga Ketangkasan Ksatria Rotan & Perisai Kulit", "emoji": "🛡️", "asset_key": "peresean_sasak", "city_regency": "Lombok Barat", "description": "Laga adu ketangkasan bertarung dua ksatria Pepadu menggunakan tongkat rotan penyalin dan tameng pelindung kulit sapi ende pemohon hujan.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Peresean", "Kesenian", "Sasak", "NTB"], "is_popular": True},
            {"id": "REP_NTB_02", "category": "kuliner", "title": "Ayam Taliwang Bakar Pedas", "secondary_title": "Ayam Kampung Muda Sambal Terasi Lengkare", "emoji": "🍗", "asset_key": "ayam_taliwang", "city_regency": "Mataram", "description": "Olahan ayam kampung muda bakar berlumur bumbu sambal cabai rawit pedas menyengat dan terasi lengkare gurih khas suku Sasak Lombok.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Ayam Taliwang", "Lombok"], "is_popular": True},
            {"id": "REP_NTB_03", "category": "alat_musik", "title": "Gendang Beleq Kolosal Sasak", "secondary_title": "Perkusi Tabuh Panjang Raksasa Musik Prajurit", "emoji": "🥁", "asset_key": "gendang_beleq", "city_regency": "Lombok Tengah", "description": "Ensemble dua gendang kayu berukuran raksasa yang ditabuh secara bertenaga oleh para pemain sembari menari lincah atraktif.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Gendang Beleq", "Sasak"], "is_popular": False},
            {"id": "REP_NTB_04", "category": "wastra", "title": "Tenun Songket Sukarara Subahnale", "secondary_title": "Tenun Benang Emas Zikir Takjub Tradisional", "emoji": "🧣", "asset_key": "songket_sukarara", "city_regency": "Lombok Tengah", "description": "Kain tenun songket khas desa Sukarara bermotif geometris rumit Subahnale yang dikerjakan menggunakan alat tenun gedogan kayu tradisional.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Songket", "Sukarara"], "is_popular": False},
            {"id": "REP_NTB_05", "category": "arsitektur", "title": "Rumah Bale Tani Desa Sade", "secondary_title": "Arsitektur Lantai Tanah Padat Atap Membungkuk", "emoji": "🏛️", "asset_key": "bale_tani", "city_regency": "Lombok Tengah", "description": "Rumah adat berdinding anyaman bambu berlantai tanah liat kotoran kerbau alami dengan atap jerami alang-alang membungkuk lambang kesantunan tamu.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Bale Tani", "Sade"], "is_popular": False},
            {"id": "REP_NTB_06", "category": "senjata", "title": "Keris Sampari Pusaka Kesultanan Bima", "secondary_title": "Bilah Baja Lurus Bertakhta Warangka Perak", "emoji": "🗡️", "asset_key": "sampari_bima", "city_regency": "Bima", "description": "Senjata tikam pusaka para pangeran Kesultanan Bima berbilah besi pamor tajam dengan gagang bersalut ukiran perak bunga cempaka.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Sampari", "Bima"], "is_popular": False}
        ]
    },

    # 19 NUSA TENGGARA TIMUR
    {
        "code": "19_nusa_tenggara_timur",
        "name": "Nusa Tenggara Timur",
        "capital": "Kupang",
        "island": "Bali & Nusa Tenggara",
        "tribes": "Suku Manggarai, Rote, Sabu, Sumba (Marapu), Dawan (Timor), Ngada, Alor",
        "languages": "Bahasa Manggarai, Uab Meto (Dawan), Rote, Sabu, Sumba, Tetun",
        "motto": "Flobamorata (Flores, Sumba, Timor, Alor, Lembata, Rote, Sabu Bersatu)",
        "subtitle": "Kawasan purba habitat Naga Komodo, danau kawah triwarna Kelimutu, petikan dawai akustik Sasando daun lontar Rote, keagungan Mbaru Niang Wae Rebo UNESCO, dan kain Tenun Ikat Sumba.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -8.6574,
        "lng": 121.0794,
        "philosophical_values": """Falsafah peradaban Nusa Tenggara Timur berakar pada persaudaraan kosmis 'Tite Hena Lolon' (kita semua mendayung dalam satu perahu kehidupan yang sama). Di Sumba, penghormatan kepada arwah leluhur 'Marapu' mengajarkan menjaga kesucian tanah padang sabana dan kuda sandelwood. Di Manggarai, harmoni tata ruang 'Gendang One Lingko Peang' menyatukan rumah adat kendang dengan jaring laba-laba persawahan hijau abadi.""",
        "traditional_house": {
            "name": "Rumah Kerucut Mbaru Niang Wae Rebo & Uma Bokulu Sumba",
            "structure": "Rumah panggung kayu beratap kerucut kolosal setinggi 15 meter dari anyaman daun lontar atau ijuk hitam yang membentang dari puncak menjulang hingga menyentuh tanah pekarangan. Didukung tiang kayu worok kokoh bertingkat lima tanpa menggunakan paku besi.",
            "zoning": "Memiliki lima tingkatan lantai vertikal filosofis: Tingkat 1 (Lutung untuk tempat tinggal dan tidur keluarga), Tingkat 2 (Lobo untuk menyimpan cadangan makanan dan bahan pangan), Tingkat 3 (Lentar untuk menyimpan benih padi jagung huma), Tingkat 4 (Lempa Rae untuk menyimpan persediaan makanan jika terjadi musim kemarau panjang), dan Tingkat 5 teratas (Hekang Kode untuk tempat persembahan sesaji kepada leluhur).",
            "ornaments": "Puncak atap tanduk berhias ukiran kayu sepasang tanduk kerbau (Compang) dan anyaman motif geometris belah ketupat penjaga tolak bala."
        },
        "wedding_custom": {
            "name": "Upacara Adat Belis Mahar Gading Gajah & Kuda Pasola Sumba NTT",
            "stages": [
                {"name": "Ketuk Pintu & Bawa Sirih Pinang", "desc": "Utusan tetua pria membawa tempat sirih anyaman daun lontar untuk membuka pembicaraan jodoh secara santun."},
                {"name": "Sidang Musyawarah Adat Belis", "desc": "Sidang akbar dua keluarga besar menetapkan jumlah mahar adat (Belis) berupa gading gajah (di Flores Timur) atau puluhan ekor kuda pacu Sumba dan kerbau bertanduk panjang (di Sumba)."},
                {"name": "Penyerahan Belis & Pakaian Adat Tenun", "desc": "Rombongan pria mengantarkan hewan belis diiringi arak-arakan tarian perang, disusul balasan pihak wanita memberikan lembaran kain tenun ikat pusaka Sumba berpewarna alami."},
                {"name": "Pemberkatan Adat & Pesta Makan Bersama", "desc": "Pemberkatan nikah oleh tetua adat diiringi penyembelihan babi/kerbau kurban adat dan alunan petikan dawai merdu Sasando."}
            ],
            "dowry": "Belis adat berupa Gading Gajah utuh bernilai ratusan juta rupiah, puluhan ekor kuda sandelwood pacu jantan, kerbau bertanduk panjang, dan kain tenun ikat pusaka motif pahikung.",
            "attire": "Pengantin wanita mengenakan kain tenun ikat Lau Pahikung Sumba bertabur motif kuda dan ksatria kencana, mahkota kencana emas Marapu di dahi, kalung emas Mamuli berbentuk rahim perempuan, dan anting emas permata. Pengantin pria mengenakan kain tenun Hinggi ikat motif singa di pinggang, selempang tenun dada, penutup kepala Ti'i Langga anyaman daun lontar bertanduk khas Rote atau ikat kepala ksatria Sumba, serta sebilah parang katana Sumba bersarung kayu jati di tangan."
        },
        "culinary": [
            {
                "name": "Daging Asap Se'i Sapi Kayu Kosambi Kering",
                "desc": "Irisan memanjang daging sapi segar pilihan yang dimarinasi garam laut dan bumbu rempah tipis, lalu diasap perlahan di atas perapian kayu pohon kosambi (kesambi) kering beralaskan daun kosambi segar selama 9 jam tanpa terkena kobaran lidah api langsung, menghasilkan daging asap berwarna merah muda cerah yang empuk beraroma wangi asap eksotis yang sangat gurih harum.",
                "context": "Teknik pengawetan daging purba masyarakat Rote dan Timor yang telah menjadi kuliner nusantara paling diburu di Indonesia."
            },
            {
                "name": "Catemak Jagung Manis Labu Lilin Kacang Hijau",
                "desc": "Bubur gurih asin berbahan biji jagung manis pipil, labu lilin manis, biji kacang hijau, dan daun ubi jalar yang direbus empuk dengan kuah kaldu rempah bawang merah dan sedikit garam laut tanpa santan.",
                "context": "Makanan pokok bergizi tinggi masyarakat pedalaman Timor dan Flores di musim kemarau."
            },
            {
                "name": "Kolo Nasi Bakar Bambu Manggarai",
                "desc": "Beras merah atau beras putih pulen dicampur santan kelapa gurih dan rempah yang dimasukkan ke dalam ruas batang bambu muda beralas daun pisang, dibakar condong di samping api kayu bakar membara hingga tanak wangi berasap.",
                "context": "Sajian utama upacara syukuran tahun baru adat Penti di desa-desa Manggarai Flores."
            },
            {
                "name": "Sambal Lu'at Fermentasi Kulit Jeruk Purut",
                "desc": "Ulekan cabai rawit merah pedas membakar yang dicampur daun kemangi segar, garam kasar, perasan jeruk nipis, dan potongan kulit jeruk purut yang difermentasi selama beberapa hari di wadah kedap.",
                "context": "Sambal pendamping wajib irisan daging asap Se'i yang meledakkan rasa asam segar pedas."
            }
        ],
        "arts": {
            "dance": "Tari Perang Caci Manggarai (atraksi laga tanding ketangkasan dua petarung ksatria bertelanjang dada mengenakan topeng pelindung kambing memegang cambuk kulit kerbau dan perisai bundar nggalang diiringi nyanyian lalong caci), Tarian Likurai Timor penjemput pahlawan perang, dan Tari Gawi Ende Lio.",
            "music": "Sasando Rote (UNESCO alat musik petik dawai akustik bambu berbalut anyaman daun lontar membentuk setengah bola pelantang suara berirama dawai surgawi), Gong Wani Ngada, dan Foy Doa seruling ganda.",
            "textile": "Tenun Ikat Sumba & Rote (kain tenun ikat bernilai seni tinggi bermotif Kuda Kencana, Rusa, Tengkorak Ksatria, Naga) dengan pewarna alami akar pohon mengkudu merah dan daun tarum nila berusia ratusan tahun.",
            "weapon": "Parang Sumba (pedang panjang tajam ksatria berkuda Marapu bergagang ukir tanduk kerbau), Belati Surik Timor, dan Panah Berburu Alor."
        },
        "opk_table": [
            {"no": 1, "cat": "alat_musik", "name": "Sasando Akustik Daun Lontar Rote", "subtitle": "Instrumen Petik Dawai Bambu Berwadah Daun Lontar", "city": "Rote Ndao", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "arsitektur", "name": "Mbaru Niang Wae Rebo Kerucut", "subtitle": "Arsitektur Kerucut Lima Tingkat Wae Rebo Flores", "city": "Manggarai", "status": "Warisan Dunia UNESCO 2012"},
            {"no": 3, "cat": "kuliner", "name": "Daging Asap Se'i Kayu Kosambi", "subtitle": "Daging Asap 9 Jam Daun Kosambi Merah Muda Empuk", "city": "Kupang", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Tari Perang Caci Manggarai", "subtitle": "Laga Ketangkasan Cambuk Kulit Kerbau & Perisai", "city": "Manggarai Barat", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Tenun Ikat Sumba Akar Mengkudu", "subtitle": "Wastra Tenun Ikat Pusaka Kuda Ksatria Marapu", "city": "Sumba Timur", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Ritual Pasola Kuda Lembing Sumba", "subtitle": "Laga Lempar Lembing Berkuda Ksatria Penyubur Tanah", "city": "Sumba Barat", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_NTT_01", "category": "alat_musik", "title": "Sasando Daun Lontar Rote", "secondary_title": "Instrumen Musik Petik Dawai Akustik Eksotis", "emoji": "🪕", "asset_key": "sasando_rote", "city_regency": "Rote Ndao", "description": "Alat musik petik dawai bambu akustik dengan wadah resonansi lipatan daun pohon lontar yang melantunkan nada-nada harpa merdu khas pulau Rote.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Sasando", "Musik", "Rote"], "is_popular": True},
            {"id": "REP_NTT_02", "category": "arsitektur", "title": "Rumah Kerucut Mbaru Niang Wae Rebo", "secondary_title": "Arsitektur Rumah Adat Kerucut Lima Tingkat", "emoji": "🏛️", "asset_key": "mbaru_niang", "city_regency": "Manggarai", "description": "Rumah adat kayu beratap ijuk lontar kerucut lima tingkat peninggalan peradaban pegunungan Wae Rebo yang diakui UNESCO atas kelestarian arsitekturnya.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Mbaru Niang", "Arsitektur", "Flores"], "is_popular": True},
            {"id": "REP_NTT_03", "category": "kuliner", "title": "Daging Asap Se'i Kayu Kosambi", "secondary_title": "Daging Asap Tradisional Beraroma Daun Kosambi", "emoji": "🥩", "asset_key": "sei_sapi", "city_regency": "Kupang", "description": "Daging sapi pilihan yang diasap perlahan di atas perapian kayu dan daun pohon kosambi selama berjam-jam menghasilkan tekstur empuk beraroma gurih alami.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sei Sapi", "Kupang"], "is_popular": True},
            {"id": "REP_NTT_04", "category": "seni_pertunjukan", "title": "Tari Perang Caci Manggarai", "secondary_title": "Atraksi Beladiri Cambuk Kulit Kerbau & Perisai", "emoji": "🛡️", "asset_key": "tari_caci", "city_regency": "Manggarai Barat", "description": "Tarian laga ketangkasan saling mencambuk menggunakan pecut kulit kerbau dan perisai bundar yang menguji keberanian ksatria pemuda Manggarai.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Caci", "Manggarai"], "is_popular": False},
            {"id": "REP_NTT_05", "category": "wastra", "title": "Tenun Ikat Pusaka Sumba", "secondary_title": "Wastra Pewarna Akar Mengkudu Motif Kuda Marapu", "emoji": "🧣", "asset_key": "tenun_sumba", "city_regency": "Sumba Timur", "description": "Kain tenun ikat tradisional dengan motif simbolis kuda kencana dan ksatria bertengger berpewarna alami akar mengkudu yang bernilai adat sakral.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Sumba", "Marapu"], "is_popular": False},
            {"id": "REP_NTT_06", "category": "senjata", "title": "Parang Katana Ksatria Sumba", "secondary_title": "Senjata Baja Tempa Ksatria Berkuda Marapu", "emoji": "🗡️", "asset_key": "parang_sumba", "city_regency": "Sumba Barat", "description": "Pedang pusaka berbilah tajam gagah dengan hulu tanduk kerbau berukir yang selalu dibawa para ksatria berkuda saat festival perayaan Pasola.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Parang Sumba", "Pusaka"], "is_popular": False}
        ]
    }
]
'''

with open(BALI_NUSA_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {BALI_NUSA_FILE} with 3 provinces.")
