# -*- coding: utf-8 -*-
import os

KALIMANTAN_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "kalimantan.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Kalimantan (5 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

KALIMANTAN_PROVINCES = [
    # 20 KALIMANTAN BARAT
    {
        "code": "20_kalimantan_barat",
        "name": "Kalimantan Barat",
        "capital": "Pontianak",
        "island": "Kalimantan",
        "tribes": "Suku Dayak (Kanayatn, Iban, Bidayuh), Melayu Sambas/Pontianak, Tionghoa Hakka",
        "languages": "Bahasa Dayak Kanayatn, Melayu Pontianak, Hakka",
        "motto": "Akcaya (Tak Kunjung Padam Semangat Membangun Negeri)",
        "subtitle": "Khatulistiwa Bumi Tambun Bungai, arsitektur kolosal Rumah Betang Radakng Dayak terpanjang di Indonesia, kelezatan Bubur Pedas Sambas daun kesum, dan Pusaka Mandau Dayak.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -0.0000,
        "lng": 109.3333,
        "philosophical_values": """Falsafah adat Dayak Kanayatn berakar pada 'Adil Ka' Talino, Bacuramin Ka' Saruga, Basengat Ka' Jubata' (Bersikap adil kepada sesama manusia, bercermin pada kebaikan surga, dan bernapas atas kehendak Tuhan Yang Maha Esa). Harmoni multikultural tercermin dalam perayaan syukur panen raya padi 'Naik Dango' dan festival akulturasi budaya Tionghoa Cap Go Meh Singkawang.""",
        "traditional_house": {
            "name": "Rumah Radakng (Rumah Betang Panjang Dayak)",
            "structure": "Rumah panggung kayu belian (ulin) kolosal setinggi 5 hingga 7 meter di atas tanah, dengan panjang mencapai 180 meter menampung hingga 60 kepala keluarga dalam satu atap persaudaraan. Akses naik menggunakan Tangga Hejot (batang kayu bulat besar bertakik undakan anak tangga yang dapat dibalik saat malam tiba untuk keamanan).",
            "zoning": "Terbagi atas Samyak (serambi teras terbuka memanjang di bagian depan tempat menerima tamu, musyawarah adat, dan tempat perempuan menganyam tikar), Bilik Luar (tempat tidur para bujang dan prajurit penjaga), Bilik Dalam (kamar-kamar keluarga inti), serta Dapur/Sadau di bagian loteng tempat menyimpan gabah benih padi huma.",
            "ornaments": "Ukir pahat kayu belian bermotif Burung Enggang Gading suci, motif sulur pakis melingkar (kalalawit), dan patung kayu Blontang di halaman sebagai penjaga desa dari marabahaya."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Dayak Kanayatn & Melayu Sambas",
            "stages": [
                {"name": "Bapalas & Ngantat Peminangan", "desc": "Keluarga pria mengantarkan seserahan tempayan keramik kuno tajau, sirih pinang, dan babi/ayam adat tanda peresmian lamaran."},
                {"name": "Ritus Nyangahatn & Pembacaan Doa Jubata", "desc": "Imam adat membaca doa mantra suci Nyangahatn memohon restu keselamatan kepada Jubata di hadapan persembahan beras kuning mangkok adat."},
                {"name": "Pencucian Kaki Air Tempayan & Ikatan Benang Kuning", "desc": "Kedua mempelai membasuh kaki dengan air tempayan bertabur daun penawar sedingin dan pergelangan tangan diikat benang kuning adat sebagai simbol ikatan jiwa tak terpisahkan."},
                {"name": "Duduk Bersanding di Pelaminan Motif Enggang", "desc": "Pesta perayaan adat diiringi petikan merdu musik Sape dan tarian pergaulan menyambut kehadiran kedua mempelai."}
            ],
            "dowry": "Tempayan keramik antik (Tajau/Balanga), piring mangkok porselen kuno, hewan ternak adat, dan sebilah Mandau pusaka bertatah kuningan.",
            "attire": "Pengantin pria mengenakan Baju King Baba (rompi gagah dari olahan serat kulit kayu pohon kapuo atau ampuro bertabur manik-manik batu), celana cawat tenun, hiasan kepala ikat bulu burung enggang gading asli, dan selipan Mandau bertatah tembaga di pinggang. Pengantin wanita mengenakan Baju King Bibinge (busana kemben serat kayu dan kain tenun ikat Sambas benang emas, mahkota burung enggang berhias manik-manik batu karnelian, dan gelang kano perak di lengan). Mempelai Melayu mengenakan Baju Kurung Teluk Belanga sutra Sambas bermahkota kembang goyang emas."
        },
        "culinary": [
            {
                "name": "Bubur Pedas Sambas Daun Kesum Rempah Hutan",
                "desc": "Bubur beras pulen sangrai yang ditumbuk halus bersama parutan kelapa sangrai kecokelatan, dimasak dalam kuah kaldu rempah bersama 30 jenis sayuran hutan tropis segar (daun kesum wangi asam pedas, pakis hutan, pucuk kangkung, daun katuk, rebung manis, dan kacang panjang), disajikan panas bertabur kacang tanah goreng renyah dan ikan teri asin goreng garing.",
                "context": "Kuliner persembahan sakral para bangsawan Kesultanan Sambas yang kemudian menjadi menu berbuka puasa wajib masyarakat Kalimantan Barat."
            },
            {
                "name": "Pengkang Ketan Jepit Bambu Bakar Isi Ebi",
                "desc": "Beras ketan putih pulen gurih santan yang diisi olahan udang ebi kering pedas manis gurih, dibungkus daun kapah (daun palem hutan) berbentuk kerucut segitiga simetris, dijepit sepasang bilah bambu, lalu dipanggang di atas bara arang batok kelapa, dinikmati bersama sambal kerang kepah pedas.",
                "context": "Bekal makanan tahan berhari-hari para pengelana sungai dan pemburu hutan di Mempawah."
            },
            {
                "name": "Sotong Pangkong Sambal Asam Pedas Pontianak",
                "desc": "Cumi-cumi laut kering yang dipanggang di atas bara arang panas hingga empuk, lalu dipukul-pukul (dipangkong) menggunakan palu martil besi di atas landasan batu hingga serat dagingnya pipih lembut berserabut, dicocol ke dalam saus sambal kacang asam pedas berbumbu cuka aren dan cabai rawit.",
                "context": "Kuliner jalanan legendaris di sepanjang Jalan Veteran Pontianak setiap malam bulan Ramadhan."
            },
            {
                "name": "Kue Bingke Berendam Khas Pontianak",
                "desc": "Kue basah tradisional berbahan tepung terigu, telur bebek, santan kelapa kental, dan daun pandan suji wangi, dipanggang di atas loyang berbentuk kelopak bunga berkeluk enam, disajikan dengan kuah siraman gula cair legit meleleh di lidah.",
                "context": "Kue kebanggaan perjamuan hari raya Kesultanan Kadriah Pontianak sejak abad ke-18."
            }
        ],
        "arts": {
            "dance": "Tari Monong (tarian penyembuhan magis para dukun Dayak Manang mengelilingi orang sakit memohon kesembuhan kepada roh leluhur), Tari Pedang Mualang kelincahan pendekar, dan Tari Pinggan atraksi piring porselen.",
            "music": "Alat Musik Sape Dayak (instrumen petik kayu adau berdawai 4 dengan ukiran flora sulur meliuk melantunkan nada magis hutan Kalimantan), Gong Garantung, dan Tuma (gendang panjang satu membran).",
            "textile": "Kain Tenun Songket Sambas (Tenun Cual Lunggi berbenang emas motif Pucuk Rebung, Bunga Melati, dan Gigi Haruan) serta Tenun Ikat Dayak Iban pewarna alami akar kayu.",
            "weapon": "Mandau Dayak (senjata tebas pusaka suku Dayak berbilah tajam bertatah lubang tembaga kuningan berhulu tanduk rusa berukir kepala burung enggang bertatah rambut) dan Tameng Talawang kayu belian."
        },
        "opk_table": [
            {"no": 1, "cat": "senjata", "name": "Mandau Pusaka Dayak Belian", "subtitle": "Bilah Baja Bertatah Tembaga Berhulu Tanduk Rusa", "city": "Pontianak", "status": "WBTb Nasional"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Radakng Betang Panjang", "subtitle": "Rumah Panggung Kayu Belian 180 Meter Tangga Hejot", "city": "Pontianak", "status": "WBTb Nasional"},
            {"no": 3, "cat": "kuliner", "name": "Bubur Pedas Sambas Daun Kesum", "subtitle": "Beras Sangrai Halus 30 Jenis Sayuran Hutan Tropis", "city": "Sambas", "status": "WBTb Nasional"},
            {"no": 4, "cat": "alat_musik", "name": "Sape Dayak Petik Kayu Adau", "subtitle": "Instrumen Musik Petik Dawai Magis Hutan Hujan", "city": "Kapuas Hulu", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Tenun Songket Sambas Cual", "subtitle": "Wastra Sutra Benang Emas Kesultanan Sambas", "city": "Sambas", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Ritual Syukur Panen Naik Dango", "subtitle": "Ritus Persembahan Padi Huma Kepada Nek Jubata", "city": "Landak", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KALBAR_01", "category": "senjata", "title": "Mandau Pusaka Dayak Kalimantan", "secondary_title": "Senjata Pusaka Bertatah Tembaga Hulu Tanduk Rusa", "emoji": "🗡️", "asset_key": "mandau_dayak", "city_regency": "Pontianak", "description": "Senjata pusaka kehormatan suku Dayak berbilah baja tempa bertatah kuningan dengan hulu ukiran tanduk rusa pembawa perlindungan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Mandau", "Senjata", "Dayak", "Kalimantan"], "is_popular": True},
            {"id": "REP_KALBAR_02", "category": "arsitektur", "title": "Rumah Radakng Betang Panjang", "secondary_title": "Rumah Panggung Kayu Belian Terpanjang di Indonesia", "emoji": "🏛️", "asset_key": "rumah_radakng", "city_regency": "Pontianak", "description": "Rumah adat kolosal suku Dayak sepanjang 180 meter bertiang kayu ulin belian kokoh yang menampung puluhan keluarga dalam satu kerukunan atap.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Radakng", "Betang"], "is_popular": True},
            {"id": "REP_KALBAR_03", "category": "kuliner", "title": "Bubur Pedas Sambas Daun Kesum", "secondary_title": "Bubur Beras Sangrai Tumbuk 30 Daun Hutan Tropis", "emoji": "🍲", "asset_key": "bubur_pedas", "city_regency": "Sambas", "description": "Kuliner khas Sambas berbahan beras sangrai giling yang dimasak dengan puluhan dedaunan rempah hutan dan taburan teri kacang renyah.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Bubur Pedas", "Sambas"], "is_popular": False},
            {"id": "REP_KALBAR_04", "category": "alat_musik", "title": "Sape Dayak Petik Kayu Adau", "secondary_title": "Alat Musik Petik Akustik Ukir Melodi Magis Hutan", "emoji": "🪕", "asset_key": "sape_dayak", "city_regency": "Kapuas Hulu", "description": "Instrumen musik petik tradisional berbadan kayu adau berukir sulur flora dengan senar dawai akustik yang melantunkan melodi syahdu alam liar.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Sape", "Dayak"], "is_popular": False},
            {"id": "REP_KALBAR_05", "category": "wastra", "title": "Tenun Songket Sambas Cual", "secondary_title": "Wastra Tenun Sutra Benang Emas Kesultanan Sambas", "emoji": "🧣", "asset_key": "tenun_sambas", "city_regency": "Sambas", "description": "Kain tenun songket berbenang emas makao warisan peradaban istana Kesultanan Sambas dengan motif pucuk rebung dan bunga tanjung megah.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Songket Sambas", "Tenun"], "is_popular": False},
            {"id": "REP_KALBAR_06", "category": "upacara_adat", "title": "Ritual Syukur Panen Naik Dango", "secondary_title": "Ritus Persembahan Padi Huma Kepada Nek Jubata", "emoji": "🌾", "asset_key": "naik_dango", "city_regency": "Landak", "description": "Upacara syukuran adat suku Dayak Kanayatn menyimpan padi hasil panen ke dalam lumbung dango diiringi pembacaan doa syukur Nyangahatn.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Naik Dango", "Panen"], "is_popular": False}
        ]
    },

    # 21 KALIMANTAN TENGAH
    {
        "code": "21_kalimantan_tengah",
        "name": "Kalimantan Tengah",
        "capital": "Palangka Raya",
        "island": "Kalimantan",
        "tribes": "Suku Dayak Ngaju, Ot Danum, Ma'anyan, Lawangan",
        "languages": "Bahasa Dayak Ngaju, Ot Danum, Ma'anyan",
        "motto": "Isen Mulang (Pantang Menyerah Menghadapi Segala Rintangan)",
        "subtitle": "Jantung paru-paru bumi hutan gambut Sebangau, tradisi sakral pengantaran roh Tiwah Kaharingan, Rumah Betang Tumbang Malahoi, dan masakan Juhu Singkah umbut rotan muda.",
        "bg_image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.6815,
        "lng": 113.3824,
        "philosophical_values": """Falsafah peradaban Dayak Ngaju berakar pada kearifan 'Huma Betang' (filosofi Rumah Besar) yang menjunjung tinggi toleransi, kesetaraan derajat, dan musyawarah mufakat di bawah satu atap tanpa memandang perbedaan keyakinan. Berpadu dengan nilai kesantunan 'Belom Bahadat' (hidup beradab menghormati hukum adat leluhur) dan menjaga kesucian hutan larangan dari perusakan liar.""",
        "traditional_house": {
            "name": "Rumah Betang Tumbang Malahoi",
            "structure": "Rumah panggung kayu ulin raksasa sepanjang 50 meter dan lebar 15 meter yang berdiri kokoh di atas puluhan tiang pancang kayu bulat setinggi 3-5 meter di atas tanah tahan banjir luapan sungai Kahayan. Seluruh dinding, kasau, dan atap sirap dibuat dari kayu ulin besi anti-rayap berusia ratusan tahun.",
            "zoning": "Terbagi atas Los (aula serambi depan terbuka tempat upacara adat kematian Tiwah dan menyambut tetamu), Bilik-Bilik Keluarga berderet di sepanjang dinding belakang, serta Dapur di ujung samping. Di pelataran halaman berdiri Sapundu (tiang kayu belian berukir figur manusia tempat mengikat kerbau kurban Tiwah) dan Sandung (rumah miniatur kayu bertiang satu untuk menyimpan tulang leluhur).",
            "ornaments": "Ukir pahat kayu bermotif Batang Garing (Pohon Hayat Kehidupan semesta), motif Burung Tingang Enggang suci, dan motif naga air Tambun pelindung sungai."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Panganten Dayak Ngaju & Mampisik Tampung Tawar",
            "stages": [
                {"name": "Makatang / Hakumbang Borang", "desc": "Penjajakan adat dan pelamaran resmi dengan membawa surat adat dan sirih pinang dalam mangkok tembaga."},
                {"name": "Panggul & Penyerahan Guci Balanga", "desc": "Penyerahan tanda pertunangan berupa guci keramik pusaka kuno (Balanga), gong garantung, dan perhiasan emas murni."},
                {"name": "Ijab Adat Dihasapi Pisur Kaharingan", "desc": "Pengucapan ikrar sumpah setia pernikahan adat dipimpin oleh rohaniwan adat Pisur di hadapan persembahan beras kuning dan tempayan tuak beras."},
                {"name": "Ritus Mampisik Tampung Tawar & Mandi Adat", "desc": "Percikan air suci penawar sedingin daun sawang di dahi dan telapak tangan kedua mempelai diiringi tabuhan gandang garantung mendoakan keharmonisan rumah tangga."}
            ],
            "dowry": "Guci pusaka Balanga bernilai tinggi, kain tenun benang bintik, gong garantung perunggu, hewan babi/sapi adat, dan uang adat jereh hejan (pengganti air susu ibu).",
            "attire": "Mempelai mengenakan Busana Adat Sangkarut (baju rompi rompi kulit kayu pohon nyamu berhias tempelan lempengan kulit trenggiling kencana, manik-manik kaca purba, taring beruang madu, dan kalung cakar elang). Mahkota kepala terbuat dari anyaman rotan berhias bulu ekor panjang burung enggang gading (Tingang) asli yang melambangkan kesucian derajat bangsawan Dayak."
        },
        "culinary": [
            {
                "name": "Juhu Singkah Umbut Rotan Muda Ikan Baung",
                "desc": "Pucuk umbut rotan muda (singkah) yang dipotong-potong kecil, dimasak bersama potongan ikan air tawar sungai Baung atau patin dalam kuah santan kelapa encer berbumbu kunyit tumbuk, serai memar, bawang merah, cabai rawit pedas, dan terong asam hutan (asam rimbang) yang menghasilkan sensasi rasa gurih berpadu rasa pahit getir segar yang sangat adiktif.",
                "context": "Kuliner persembahan kehormatan bagi para tetua adat saat musyawarah besar di balai Huma Betang."
            },
            {
                "name": "Wadi Ikan Patin Fermentasi Beras Samu Sangrai",
                "desc": "Ikan patin atau jelawat segar yang dipotong-potong, dilumuri garam murni dan butiran beras ketan sangrai tumbuk kecokelatan (samu), lalu disimpan dalam toples tempayan kedap udara selama 7 hingga 14 hari hingga terjadi proses fermentasi alami, lalu digoreng garing bersama irisan bawang merah dan cabai rawit.",
                "context": "Teknik fermentasi purba nelayan sungai pedalaman untuk mengawetkan hasil panen ikan saat musim kemarau."
            },
            {
                "name": "Kalumpe Sayur Daun Singkong Tumbuk Terong Pipit",
                "desc": "Daun singkong muda yang ditumbuk halus di dalam lesung kayu bersama terong pipit (rimbang), dimasak kuah santan kental gurih berbumbu serai, lengkuas, kayu manis, dan bawang putih, disajikan hangat dengan taburan kacang tanah sangrai dan ikan asin goreng.",
                "context": "Lauk harian penambah energi para petani huma Dayak pedalaman."
            },
            {
                "name": "Kue Kering Gagatas Gula Aren",
                "desc": "Kue goreng tradisional berbahan tepung ketan putih dan kelapa parut muda gurih, dibentuk lonjong menyerupai telur, digoreng matang lalu dilapisi karamel gula aren leleh mengering renyah (magula).",
                "context": "Kue jamuan minum kopi petang di pelataran rumah betang."
            }
        ],
        "arts": {
            "dance": "Tari Mandau Dayak (tarian perang ksatria memainkan pedang mandau tajam berputar di sela-sela jemari tangan dan menggigit bilah mandau di atas tameng talawang), Tari Tambun dan Bungai kepahlawanan, dan Tari Balean Dadas ritual kesembuhan dukun wanita.",
            "music": "Alat Musik Kacapi Dayak berdawai dua petik berukir burung enggang, Gandang Garantung (ensemble gong perunggu beragam ukuran), dan suling tiup bambu Balawung.",
            "textile": "Batik Benang Bintik Dayak (motif Pohon Batang Garing, motif Pasir Telun, motif Guci Balanga, dan motif Tameng Talawang) dengan warna dasar hitam, merah, dan kuning.",
            "weapon": "Mandau Dayak Ngaju berbilah pamor damaskus bermata satu, Sipet (sumpit tiup bambu panjang mematikan berdamak racun getah pohon ipoh), dan Tameng Talawang kayu ulin berukir Kamang penolak bala."
        },
        "opk_table": [
            {"no": 1, "cat": "upacara_adat", "name": "Upacara Sakral Kematian Tiwah", "subtitle": "Ritus Pengantaran Roh Tulang Leluhur Menuju Lewu Tatau", "city": "Palangka Raya", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Juhu Singkah Umbut Rotan Muda", "subtitle": "Olahan Pucuk Rotan Gurih Pahit Ikan Baung Sungai", "city": "Katingan", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Betang Tumbang Malahoi", "subtitle": "Rumah Panggung Ulin Sandung Sapundu Tiwah", "city": "Gunung Mas", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Sipet Sumpit Racun & Mandau", "subtitle": "Senjata Tiup Berburu Presisi & Pedang Pusaka Belian", "city": "Kapuas", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Batik Benang Bintik Batang Garing", "subtitle": "Wastra Lukis Pohon Hayat Kosmologi Dayak Ngaju", "city": "Palangka Raya", "status": "WBTb Nasional"},
            {"no": 6, "cat": "seni_pertunjukan", "name": "Tari Ksatria Perang Mandau", "subtitle": "Atraksi Menggigit Bilah Mandau di Atas Talawang", "city": "Palangka Raya", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KALTENG_01", "category": "upacara_adat", "title": "Upacara Sakral Tiwah Dayak", "secondary_title": "Ritus Pemindahan Tulang Leluhur ke Sandung Suci", "emoji": "🗿", "asset_key": "tiwah_dayak", "city_regency": "Palangka Raya", "description": "Upacara kematian tingkat tertinggi penganut Kaharingan membersihkan tulang belulang leluhur untuk dihantarkan menuju surga Lewu Tatau.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Tiwah", "Kaharingan", "Dayak"], "is_popular": True},
            {"id": "REP_KALTENG_02", "category": "kuliner", "title": "Juhu Singkah Umbut Rotan", "secondary_title": "Kuliner Pucuk Rotan Muda Berkuah Ikan Baung", "emoji": "🍲", "asset_key": "juhu_singkah", "city_regency": "Katingan", "description": "Masakan khas Dayak berbahan pucuk rotan muda berpadu ikan baung sungai berkuah kunyit rempah yang memberikan sensasi rasa pahit gurih segar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Juhu Singkah", "Rotan", "Kalteng"], "is_popular": True},
            {"id": "REP_KALTENG_03", "category": "arsitektur", "title": "Rumah Betang Tumbang Malahoi", "secondary_title": "Rumah Panggung Ulin Berhalaman Sandung Sapundu", "emoji": "🏛️", "asset_key": "betang_malahoi", "city_regency": "Gunung Mas", "description": "Rumah adat komunal kayu ulin besi tahan ratusan tahun yang dilengkapi tiang pengikat kurban Sapundu dan lumbung tulang Sandung.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Betang", "Malahoi"], "is_popular": False},
            {"id": "REP_KALTENG_04", "category": "senjata", "title": "Sipet Sumpit Berburu & Mandau", "secondary_title": "Senjata Tiup Pemburu Damak Beracun Hutan Gambut", "emoji": "🏹", "asset_key": "sipet_sumpit", "city_regency": "Kapuas", "description": "Bilah kayu ulin berlubang laras presisi yang ditiupkan anak sumpit berdamak racun getah pohon mematikan berjarak hingga 50 meter.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Sipet", "Sumpit", "Dayak"], "is_popular": False},
            {"id": "REP_KALTENG_05", "category": "wastra", "title": "Batik Benang Bintik Batang Garing", "secondary_title": "Wastra Simbol Pohon Hayat Kosmologis Kaharingan", "emoji": "🧣", "asset_key": "benang_bintik", "city_regency": "Palangka Raya", "description": "Kain batik khas Dayak Ngaju bermotif pohon kehidupan Batang Garing yang melambangkan hubungan vertikal manusia dengan sang pencipta alam.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Benang Bintik", "Batik"], "is_popular": False},
            {"id": "REP_KALTENG_06", "category": "seni_pertunjukan", "title": "Tari Perang Ksatria Mandau", "secondary_title": "Tarian Ketangkasan Memutar Mandau & Tameng Talawang", "emoji": "🎭", "asset_key": "tari_mandau_kalteng", "city_regency": "Palangka Raya", "description": "Tarian laga ksatria Dayak yang menampilkan atraksi ketangkasan memutar dan menggigit bilah mandau tajam diiringi tabuhan gandang berirama cepat.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Kesenian", "Mandau"], "is_popular": False}
        ]
    },

    # 22 KALIMANTAN SELATAN
    {
        "code": "22_kalimantan_selatan",
        "name": "Kalimantan Selatan",
        "capital": "Banjarmasin",
        "island": "Kalimantan",
        "tribes": "Suku Banjar (Banjar Kuala, Banjar Hulu, Banjar Batang Banyu), Dayak Meratus",
        "languages": "Bahasa Banjar (Dialek Kuala & Dialek Hulu), Dayak Meratus",
        "motto": "Waja Sampai Kaputing (Baja Sampai ke Ujung, Berjuang Hingga Tuntas)",
        "subtitle": "Kota seribu sungai Barito dan Martapura, pasar terapung Lok Baintan perahu jukung, kemegahan Rumah Bubungan Tinggi Banjar, semangkuk hangat Soto Banjar, dan kain Sasirangan.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.0926,
        "lng": 115.2838,
        "philosophical_values": """Falsafah kepribadian urang Banjar berakar pada semboyan patriotik Pangeran Antasari: 'Haram Manyarah, Waja Sampai Kaputing' (pantang menyerah, berjuang membela kebenaran sampai titik darah penghabisan). Nilai religiusitas tinggi tercermin dalam ketaatan syariat 'Baiman, Bauntung, Batuah' (beriman teguh, beruntung nasib, dan bermanfaat membawa berkah bagi sesama) serta etos niaga jujur pasar terapung sungai.""",
        "traditional_house": {
            "name": "Rumah Bubungan Tinggi (Rumah Baanjung)",
            "structure": "Rumah panggung kayu ulin peninggalan Kesultanan Banjar dengan atap pelana sangat terjal menjulang tinggi 45 derajat (bubungan tinggi). Memiliki dua anjungan sayap yang menjorok keluar di sisi kiri (Anjung Kiwa) dan kanan (Anjung Kanan) berlantai panggung di atas rawa pasang surut.",
            "zoning": "Penataan hierarki ruang bertingkat: Palatar (teras depan penyambut tamu), Panampik Kacil (ruang duduk para pemuda), Panampik Tangah (ruang musyawarah orang tua), Panampik Basar/Palidangan (ruang tahta singgasana raja dan pelaminan perkawinan), serta Padu (dapur tempat memasak soto banjar dan kue bingka).",
            "ornaments": "Ujung atap bubungan dihiasi ukiran kayu ulin kembar Layang-Layang bermotif Naga Melingkar dan Burung Enggang kencana penolak bala serta ventilasi kisi-kisi angin bermotif sulur tanaman air."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Banjar Ba'arak Pacar & Mandi Badudus",
            "stages": [
                {"name": "Basasuluh & Ma'atur Siri", "desc": "Penjajakan adat dan pelamaran resmi dengan membawa seserahan sirih pinang dalam wadah tembaga berukir."},
                {"name": "Mandi Badudus (Penyucian Jiwa)", "desc": "Ritual siraman pengantin menggunakan air kelapa muda dan kembang tujuh rupa di bawah naungan kain sarung kuning berlapis tujuh."},
                {"name": "Malam Ba'arak Pacar", "desc": "Prosesi penempelan inai merah pacar kuku jemari diiringi lantunan rebana Hadrah dan shalawat nabi semalam suntuk."},
                {"name": "Batimbang Manten & Duduk di Pelaminan Baamar Galung", "desc": "Tradisi menimbang kedua pengantin di atas timbangan dacin kuno dengan pemberat kelapa gading dan gula aren tanda bekal nafkah, disusul bersanding di pelaminan gebyok emas."}
            ],
            "dowry": "Uang belanja adat (mahar jujuran), seperangkat kain tenun Sasirangan berajah doa, perhiasan intan Martapura, dan beras setempayan.",
            "attire": "Mempelai mengenakan busana pengantin termegah Baamar Galung Pancar Matahari: Pengantin wanita mengenakan kemben beludru merah kencang bertabur manik emas, mahkota Amar Galung berhias kepala merak emas berkilau intan permata Martapura, ronce melati Bogam menjuntai di dada, dan kain sarung motif naga balimbur. Pengantin pria bertelanjang dada mengenakan kalung kelat bahu naga emas, celana beludru bersulam emas, ikat pinggang pending emas, mahkota penutup kepala berhias bunga cempaka, dan sisipan Keris Banjar berhulu gading."
        },
        "culinary": [
            {
                "name": "Soto Banjar Ayam Kampung Kuah Susu Rempah Kapulaga",
                "desc": "Kuah kaldu ayam kampung bening kekuningan gurih wangi beraroma rempah kapulaga India, kayu manis, cengkeh, biji pala, dan bunga lawang yang diperkaya sedikit susu kental manis dan kuning telur kocok, disajikan bersama potongan ketupat lontong empuk, suwiran ayam kampung, perkedel kentang/singkong goreng bebek gurih, rebusan telur bebek, irisan seledri, dan taburan bawang merah goreng renyah serta perasan jeruk limau kuit.",
                "context": "Mahakarya kuliner sungai Banjar yang melegenda di seluruh Nusantara."
            },
            {
                "name": "Ketupat Kandangan Ikan Haruan Asap Bakar Kuah Santan",
                "desc": "Ketupat beras ketan yang disiram kuah santan kelapa kental gurih berbumbu kayu manis, cengkeh, dan kunyit, disajikan bersama potongan ikan gabus sungai liar (ikan haruan) yang diasap kering lalu dipanggang di atas bara arang, disantap menggunakan remasan jari tangan langsung.",
                "context": "Kuliner sarapan pusaka kebanggaan masyarakat Hulu Sungai Selatan di Kandangan."
            },
            {
                "name": "Kue Bingka Barandam Legit Kentang Telur Bebek",
                "desc": "Kue basah tradisional bertekstur sangat lembut legit meleleh di lidah berbahan kentang kukus lumat, telur bebek berlimpah, santan kental, dan gula pasir, disajikan berenang di dalam sirup gula aren pandan manis harum.",
                "context": "Kue bangsawan Kesultanan Banjar yang menjadi takjil paling diburu di pasar wadai Ramadhan."
            },
            {
                "name": "Ikan Patin Bakar Bumbu Asam Manis Mandai",
                "desc": "Ikan patin sungai segar berlemak gurih yang dibakar di atas bara arang batok kelapa beroleskan saus kecap pedas manis, disajikan bersama lauk Mandai (kulit buah cempedak yang difermentasi garam alami lalu digoreng garing pedas).",
                "context": "Lauk makan siang kegemaran masyarakat tepian Sungai Martapura."
            }
        ],
        "arts": {
            "dance": "Tari Baksa Kembang (tarian putri keraton yang anggun menyambut tamu agung dengan membawa untaian rangkaian bunga mawar dan melati bogam), Tari Radap Rahayu pemohon keselamatan, dan Tari Kuda Gepang.",
            "music": "Musik Panting (alat musik petik akustik berdawai mirip gambus kecil berbadan labu kayu berukir yang dimainkan bersahut-sahutan bersama suling bambu, babun gendang, dan gong perunggu).",
            "textile": "Kain Sasirangan (kain wastra sakral rintang jelujur jahit ikat celup khas suku Banjar bermotif Bayam Raja, Gigi Haruan, Naga Balimbur, Bintang Bahambur, dan Daun Jaruju berpewarna alami kunyit dan ulin yang dahulu digunakan sebagai kain penyembuh penyakit medis).",
            "weapon": "Parang Nabur (pedang lengkung pelaut Banjar berhulu pelindung tangan kuningan bergaya eropa), Beladau belati tikam pendek, dan Keris Banjar pamor wos wutah."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Soto Banjar Ayam Kampung", "subtitle": "Kuah Susu Rempah Kapulaga Perkedel Singkong Bebek", "city": "Banjarmasin", "status": "WBTb Nasional"},
            {"no": 2, "cat": "wastra", "name": "Kain Wastra Sasirangan", "subtitle": "Wastra Rintang Jelujur Ritus Pengobatan Adat Banjar", "city": "Banjarmasin", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Putri Keraton Baksa Kembang", "subtitle": "Tarian Anggun Persembahan Rangkaian Bunga Bogam", "city": "Banjarmasin", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Bubungan Tinggi Baanjung", "subtitle": "Istana Kayu Ulin Atap Terjal 45 Derajat Kesultanan", "city": "Martapura", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Musik Panting Akustik Banjar", "subtitle": "Instrumen Petik Berdawai Labu Kayu & Babun Gendang", "city": "Tapin", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Tradisi Pasar Terapung Lok Baintan", "subtitle": "Pusat Niaga Barter Perahu Jukung Sungai Martapura", "city": "Banjar", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KALSEL_01", "category": "kuliner", "title": "Soto Banjar Ayam Kampung Asli", "secondary_title": "Sup Ayam Berkuah Rempah Kapulaga & Susu", "emoji": "🍲", "asset_key": "soto_banjar", "city_regency": "Banjarmasin", "description": "Olahan soto berkuah kaldu ayam kampung harum rempah kapulaga, kayu manis, dan susu disajikan dengan ketupat dan perkedel singkong bebek.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Soto Banjar", "Banjarmasin"], "is_popular": True},
            {"id": "REP_KALSEL_02", "category": "wastra", "title": "Kain Wastra Sasirangan", "secondary_title": "Kain Rintang Jelujur Berajah Pengobatan Adat", "emoji": "🧣", "asset_key": "kain_sasirangan", "city_regency": "Banjarmasin", "description": "Wastra tradisional suku Banjar yang dibuat dengan teknik rintang jelujur jahit celup bermotif naga balimbur dan bayam raja pembawa berkah.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Sasirangan", "Banjar"], "is_popular": True},
            {"id": "REP_KALSEL_03", "category": "seni_pertunjukan", "title": "Tari Keraton Baksa Kembang", "secondary_title": "Tarian Menyambut Tamu Rangkaian Melati Bogam", "emoji": "💃", "asset_key": "baksa_kembang", "city_regency": "Banjarmasin", "description": "Tarian klasik istana Kesultanan Banjar yang dibawakan para putri anggun mempersembahkan kembang bogam mawar melati kepada para tamu agung.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Baksa Kembang", "Keraton"], "is_popular": False},
            {"id": "REP_KALSEL_04", "category": "alat_musik", "title": "Musik Panting Akustik Banjar", "secondary_title": "Instrumen Petik Berdawai Labu Kayu Berukir", "emoji": "🪕", "asset_key": "musik_panting", "city_regency": "Tapin", "description": "Alat musik petik mirip gambus berbadan labu kayu mungil yang dimainkan bersama suling bambu dan ketukan babun gendang mengiringi pantun jenaka.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Panting", "Banjar"], "is_popular": False},
            {"id": "REP_KALSEL_05", "category": "arsitektur", "title": "Rumah Bubungan Tinggi Baanjung", "secondary_title": "Istana Kayu Ulin Atap Terjal Kesultanan Banjar", "emoji": "🏛️", "asset_key": "bubungan_tinggi", "city_regency": "Martapura", "description": "Arsitektur istana panggung kayu ulin beratap bubungan terjal 45 derajat dengan dua anjungan sayap kembar penjaga martabat kedaulatan raja.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Bubungan Tinggi", "Banjar"], "is_popular": False},
            {"id": "REP_KALSEL_06", "category": "upacara_adat", "title": "Pasar Terapung Lok Baintan", "secondary_title": "Pusat Niaga Perahu Jukung Sungai Martapura", "emoji": "🛶", "asset_key": "pasar_terapung", "city_regency": "Banjar", "description": "Tradisi jual beli barter hasil bumi di atas perahu jukung kayu di aliran Sungai Martapura yang telah berlangsung sejak era Kesultanan Banjar.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Pasar Terapung", "Lok Baintan"], "is_popular": False}
        ]
    },

    # 23 KALIMANTAN TIMUR
    {
        "code": "23_kalimantan_timur",
        "name": "Kalimantan Timur",
        "capital": "Samarinda",
        "island": "Kalimantan",
        "tribes": "Suku Kutai Kartanegara, Dayak (Kenyah, Bahau, Benuaq), Banjar, Bugis",
        "languages": "Bahasa Kutai, Dayak Kenyah, Dayak Benuaq",
        "motto": "Ruhui Rahayu (Hidup Rukun Damai Makmur Sentosa Sepanjang Masa)",
        "subtitle": "Kejayaan Kerajaan Tertua Hindu Kutai Martadipura prasasti Yupa abad ke-4, arsitektur Rumah Lamin Dayak Kenyah berukir naga aso, alunan dawai mistis Sape, dan tenun Ulap Doyo.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.5387,
        "lng": 116.4194,
        "philosophical_values": """Falsafah kemakmuran Kalimantan Timur berakar pada peradaban tertua Nusantara Prasasti Mulawarman: kemakmuran bumi dibagi adil untuk kesejahteraan rakyat. Kerukunan masyarakat diikat dalam pepatah 'Etam Bepadu, Kaltim Maju' (kita semua bersatu padu) dan perayaan adat 'Erau' Kesultanan Kutai Kartanegara Ing Martadipura yang menyatukan masyarakat pesisir pantai dengan suku Dayak pedalaman hulu Mahakam.""",
        "traditional_house": {
            "name": "Rumah Lamin Adat Dayak Kenyah & Keraton Kutai Kartanegara",
            "structure": "Rumah panggung kayu ulin kolosal raksasa setinggi 3 meter dari permukaan tanah, panjang membentang mencapai 300 meter dan lebar 15 meter yang dihuni hingga 40 kepala keluarga atau ratusan jiwa secara rukun. Didukung tiang-tiang pancang kayu ulin raksasa berdiameter satu meter.",
            "zoning": "Terbagi atas serambi luar memanjang tempat musyawarah dan latihan tari Hudoq, deretan bilik-bilik kamar keluarga di sepanjang dinding belakang, dan ruang dapur di sayap samping. Halaman depan dilengkapi patung kayu ulin Blontang penolak roh jahat.",
            "ornaments": "Mural lukisan dinding luar dan tiang berukir motif Naga Aso (makhluk mitologis gabungan naga dan anjing penjaga hutan suci) serta motif topeng Hudoq dengan warna-warna sakral merah darah, hitam arang, dan kuning kunyit."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Kutai Mupus & Duduk di Pelaminan Kanuragan",
            "stages": [
                {"name": "Bepupur & Bapiduduk", "desc": "Penyerahan seserahan adat sirih pinang, beras kuning mangkok emas, dan ramuan bedak pupur dingin wangi bunga."},
                {"name": "Mandi Badudus Pengantin Kutai", "desc": "Ritual siraman menyucikan raga calon pengantin menggunakan air kembang tujuh rupa dan air kelapa muda kencana dipimpin sesepuh keraton."},
                {"name": "Ijab Kabul & Upacara Ketegonan", "desc": "Pengucapan akad nikah disusul pembacaan mantra adat ketegonan saling mengikat janji setia sehidup semati."},
                {"name": "Duduk Bersanding Busana Kustin", "desc": "Kedua pengantin bersanding di pelaminan Kanuragan berhias tabir sutra berenda sulaman emas diiringi alunan gamelan keraton Kutai."}
            ],
            "dowry": "Uang belanja adat (duit hantaran), perhiasan kencana permata emas murni, kain tenun serat daun Ulap Doyo, dan keris pusaka Kutai.",
            "attire": "Mempelai mengenakan Busana Pengantin Kustin Kutai teragung: baju beludru hitam berkerah tinggi bersulam benang emas tekat motif pucuk rebung, kain batik motif kuntum melati, mahkota kencana kembang goyang emas di rambut, dan kalung susun rantai emas. Pada adat Dayak Kenyah, pengantin mengenakan busana Ta'a dan Sapei Inoq bertabur untaian manik-manik kaca purba dan mahkota bulu burung enggang tingang."
        },
        "culinary": [
            {
                "name": "Nasi Bekepor Daging Sapi Masak Bumi Hangus Kutai",
                "desc": "Beras pulen gurih yang ditanak di dalam kendi kuali perunggu tebal bersama daun kemangi wangi, serai, potongan ikan asin gabus goreng garing, dan perasan air jeruk nipis, disajikan bersama daging sapi masak bumi hangus empuk berkuah kecap pekat kental gurih berempah pala lada, disiram sambal raja terong goreng asam pedas.",
                "context": "Hidangan pusaka para Sultan Kesultanan Kutai Kartanegara Ing Martadipura yang dinikmati bersama kerabat istana."
            },
            {
                "name": "Gangan Manange Asam Singkil Ikan Patin",
                "desc": "Olahan ikan patin sungai berlemak empuk yang dimasak dalam kuah bening kuning asam segar berbumbu daun singkil hutan, kunyit bakar, bawang merah, serai, dan cabai rawit pedas.",
                "context": "Masakan harian pelepas lelah para nelayan Sungai Mahakam."
            },
            {
                "name": "Rojak Singkawang Ikan Asap",
                "desc": "Irisan buah-buahan segar (mangga muda, kedondong, bengkuang) yang disiram saus petis udang asam pedas bertabur remah ikan asap kering gurih.",
                "context": "Kudapan segar perjumpaan petang warga tepi dermaga Samarinda."
            },
            {
                "name": "Roti Ganda Sarikaya Manis Gurih Samarinda",
                "desc": "Roti bantal panggang bertekstur empuk lembut yang dibelah tengah lalu diolesi selai sarikaya telur bebek manis legit dan mentega gurih melimpah.",
                "context": "Oleh-oleh pusaka legendaris sarapan para pelancong di kota Samarinda."
            }
        ],
        "arts": {
            "dance": "Tari Hudoq Dayak (UNESCO tarian ritual topeng kayu burung enggang dan babi hutan bertubuh dedaunan pisang hijau penolak hama tanaman padi dan permohonan kesuburan semesta), Tari Kancet Papatai perang ksatria mandau perisai, dan Tari Jepen Melayu Kutai.",
            "music": "Alat Musik Sape Dayak Kenyah petik kayu adau bernada pentatonis merdu mendayu-dayu, Gamelan Kutai, dan perkusi Jatung Utang kayu lempung.",
            "textile": "Tenun Serat Daun Ulap Doyo (wastra pusaka suku Dayak Benuaq dari pintalan serat daun tanaman liar Doyo yang ditenun dengan pewarna alami akar kayu menghasilkan kain kuat abadi berusia ratusan tahun).",
            "weapon": "Mandau Tumbang Telon pusaka perang bertatah kuningan emas, Keris Kutai luk sembilan, dan Tombak Bujak beracun."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Ritual Topeng Hudoq Dayak", "subtitle": "Tarian Sakral Topeng Burung Enggang Penolak Hama", "city": "Kutai Barat", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "wastra", "name": "Tenun Serat Daun Ulap Doyo", "subtitle": "Pintalan Serat Daun Liar Doyo Pewarna Alami Benuaq", "city": "Kutai Barat", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Lamin Adat Dayak Kenyah", "subtitle": "Rumah Panggung Kolosal 300 Meter Naga Aso", "city": "Kutai Kartanegara", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Nasi Bekepor Daging Masak Bumi Hangus", "subtitle": "Nasi Kuali Perunggu Ikan Asin Daging Kecap Rempah", "city": "Kutai Kartanegara", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Sape Dayak Kenyah Hulu Mahakam", "subtitle": "Instrumen Musik Petik Kayu Adau Suara Surgawi", "city": "Mahakam Ulu", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Festival Adat Erau Kesultanan Kutai", "subtitle": "Ritus Pembersihan Diri Sakral Belimbur Sungai Mahakam", "city": "Kutai Kartanegara", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KALTIM_01", "category": "seni_pertunjukan", "title": "Tari Ritual Topeng Hudoq Dayak", "secondary_title": "Tarian Sakral Penolak Hama Padi Burung Enggang", "emoji": "👺", "asset_key": "tari_hudoq", "city_regency": "Kutai Barat", "description": "Tarian ritual suku Dayak mengenakan topeng kayu bertaring berbusana daun pisang hijau memohon kesuburan panen padi kepada roh dewa alam.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Hudoq", "Tari", "Kaltim"], "is_popular": True},
            {"id": "REP_KALTIM_02", "category": "wastra", "title": "Tenun Serat Daun Ulap Doyo", "secondary_title": "Wastra Alami Tenunan Pintalan Serat Daun Doyo", "emoji": "🧣", "asset_key": "ulap_doyo", "city_regency": "Kutai Barat", "description": "Kain tenun langka suku Dayak Benuaq yang dipintal dari serat daun pohon doyo hutan dengan pewarna alami akar kayu yang bertahan ratusan tahun.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Ulap Doyo", "Tenun", "Dayak"], "is_popular": True},
            {"id": "REP_KALTIM_03", "category": "arsitektur", "title": "Rumah Lamin Adat Dayak Kenyah", "secondary_title": "Rumah Panggung Kolosal Kayu Ulin Naga Aso", "emoji": "🏛️", "asset_key": "rumah_lamin", "city_regency": "Kutai Kartanegara", "description": "Rumah komunal panggung kayu ulin raksasa sepanjang 300 meter berhias lukisan mural naga aso pelindung persaudaraan puluhan keluarga.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Lamin", "Kutai"], "is_popular": False},
            {"id": "REP_KALTIM_04", "category": "kuliner", "title": "Nasi Bekepor Daging Bumi Hangus", "secondary_title": "Nasi Kuali Perunggu Ikan Asin Daging Rempah Kutai", "emoji": "🍲", "asset_key": "nasi_bekepor", "city_regency": "Kutai Kartanegara", "description": "Nasi rempah gurih berpadu kemangi dan ikan asin yang ditanak dalam kuali perunggu disajikan dengan daging masak bumi hangus khas kesultanan.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Nasi Bekepor", "Kutai"], "is_popular": False},
            {"id": "REP_KALTIM_05", "category": "alat_musik", "title": "Sape Dayak Kenyah Mahakam", "secondary_title": "Instrumen Petik Kayu Adau Nada Surgawi Hutan", "emoji": "🪕", "asset_key": "sape_kaltim", "city_regency": "Mahakam Ulu", "description": "Alat musik petik tradisional berukir indah flora sulur Kalimantan yang melantunkan melodi dawai sakral pengiring tarian kancet dan hudoq.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Sape", "Kenyah"], "is_popular": False},
            {"id": "REP_KALTIM_06", "category": "upacara_adat", "title": "Festival Adat Erau Kesultanan Kutai", "secondary_title": "Ritus Sakral Pembersihan Diri Belimbur Air Mahakam", "emoji": "👑", "asset_key": "erau_kutai", "city_regency": "Kutai Kartanegara", "description": "Pesta perayaan adat tahunan peninggalan Sultan Kutai Kartanegara yang berpuncak pada ritual saling menyiramkan air suci belimbur simbol penyucian.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Erau", "Kutai"], "is_popular": False}
        ]
    },

    # 24 KALIMANTAN UTARA
    {
        "code": "24_kalimantan_utara",
        "name": "Kalimantan Utara",
        "capital": "Tanjung Selor",
        "island": "Kalimantan",
        "tribes": "Suku Tidung, Dayak (Kenyah, Kayan, Lundayeh, Tahol), Bulungan",
        "languages": "Bahasa Tidung, Dayak Kenyah, Lundayeh, Bulungan",
        "motto": "Benuanta (Negeri Kita Nan Indah Damai dan Sejahtera)",
        "subtitle": "Kawasan zamrud perbatasan rimba Kayan Mentarang, arsitektur Rumah Baloy Mayo Tidung berukir buaya suci, kepedasan Kepiting Soka Tarakan, dan pesona tarian bambu Lalatip.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": 3.0731,
        "lng": 116.0414,
        "philosophical_values": """Falsafah hidup masyarakat perbatasan Kalimantan Utara berpegang pada semboyan 'Benuanta' dan kearifan suku Tidung 'Upun Tana, Upun Benuo' (menjaga kedaulatan tanah tumpah darah dengan segenap kehormatan jiwa raga). Tradisi bahari tercermin dalam pesta adat tahunan Iraw Tengkayu di pantai Tarakan melarung Padaw Tuju Dulung (perahu tujuh haluan) persembahan rasa syukur rezeki laut.""",
        "traditional_house": {
            "name": "Rumah Baloy Mayo (Rumah Adat Tidung)",
            "structure": "Rumah panggung kayu ulin pesisir yang menghadap ke arah utara dengan pintu gerbang utama menghadap ke arah selatan. Konstruksi panggung kayu tahan rendaman pasang surut air laut didukung tiang pancang ulin berukir flora sulur laut.",
            "zoning": "Terbagi atas empat balai bertingkat fungsi: Alad Kait (tempat menerima tamu dan musyawarah keluarga), Barambang (ruang persidangan perkara adat dipimpin kepala suku), Lami Tibuan (ruang pagelaran pentas tarian dan seni musik adat), serta Ulad Kemuneng (kamar tidur sakral raja/kepala adat).",
            "ornaments": "Ukir pahat kayu ulin bermotif Buaya Suci (simbol penjaga perairan muara suku Tidung), motif Burung Enggang, dan ornamen perahu naga maritim."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Tidung & Busana Pengantin Sina Beranti",
            "stages": [
                {"name": "Ngalap / Melamar", "desc": "Keluarga pria mengantarkan tepak sirih bertudung songket kuning ke rumah wanita untuk memastikan kesiapan akad."},
                {"name": "Mandi Basiram Daun Mayang", "desc": "Ritual siraman menyucikan kedua calon pengantin menggunakan air perasan mayang kelapa wangi dipimpin tetua adat."},
                {"name": "Akad Nikah & Arak-arakan Hadrah Tidung", "desc": "Rombongan pengantin pria diarak keliling desa diiringi tabuhan rebana Hadrah dan lantunan syair puji-pujian."},
                {"name": "Duduk Bersanding Busana Sina Beranti", "desc": "Kedua mempelai bersanding di pelaminan bermahkota emas Jamang diiringi tarian sukacita dan pantun adat."}
            ],
            "dowry": "Uang hantaran adat (antat belanja), perhiasan emas murni, kain sarung tenun Tarakan, dan satu set perlengkapan alat perahu.",
            "attire": "Mempelai mengenakan Busana Pengantin Sina Beranti kebesaran suku Tidung: baju beludru kuning emas bersulam benang emas tekat motif pucuk rebung, mahkota Jamang emas bertingkat bulu enggang gading di kepala, kalung rantai dokoh sembilan susun, dan pending emas di pinggang. Mempelai pria mengenakan jubah beludru kuning, penutup kepala Destar emas bertanduk, dan selipan Mandau Tidung bersarung kayu belian."
        },
        "culinary": [
            {
                "name": "Kepiting Soka Saus Asam Manis Pedas Tarakan",
                "desc": "Kepiting cangkang lunak (soft-shell crab) segar budidaya mangrove Tarakan yang digoreng garing renyah dalam balutan tepung bumbu (seluruh bagian cangkang, kaki, dan capitnya dapat dimakan langsung renyah gurih), disiram saus kental merah asam manis pedas berbumbu cabai merah, tomat segar, bawang putih, dan nanas parut.",
                "context": "Mahakarya kuliner bahari kebanggaan perbatasan Indonesia-Malaysia di Kota Tarakan."
            },
            {
                "name": "Lawa Mentimun Kerang Kapah Santan Sangrai",
                "desc": "Daging kerang kapah laut segar yang direbus sekejap, dicampur serutan mentimun renyah, parutan kelapa sangrai kecokelatan gurih, cabai rawit pedas, dan perasan jeruk limau kasturi segar tanpa dimasak kembali.",
                "context": "Makanan pembuka segar perjamuan para bangsawan Kesultanan Bulungan."
            },
            {
                "name": "Nasi Subut Ubi Ungu Jagung Pipil Manis",
                "desc": "Nasi pulen yang dimasak bersama potongan ubi jalar ungu manis alami dan butiran jagung manis pipil yang telah direbus empuk, menghasilkan nasi gurih berwarna ungu cantik yang kaya serat alami.",
                "context": "Makanan pokok sehat tradisional suku Tidung perbatasan."
            },
            {
                "name": "Ikan Patin Bakar Bambu Lundayeh",
                "desc": "Potongan ikan patin liar sungai yang dibumbui pasta cabai rawit, serai, daun kesum, dan kunyit, dimasukkan ke dalam ruas batang bambu muda lalu dipanggang di atas bara api kayu bakar membara.",
                "context": "Bekal berburu ksatria Dayak Lundayeh di rimba Kayan Mentarang."
            }
        ],
        "arts": {
            "dance": "Tari Lalatip (UNESCO tarian ketangkasan akrobatik para pemuda dan pemudi yang melompat lincah di antara jepitan dua bilah batang bambu panjang yang dihentakkan secara cepat bersahut-sahutan), Tari Magunatip, dan Tari Kancet Ledo dara Kenyah.",
            "music": "Alat Musik Babun (gendang perkusi berbingkai kayu bulat membran kulit sapi khas suku Tidung), Sape Dayak petik dawai, dan Kulintang Bulungan.",
            "textile": "Batik Tarakan (motif Ikan Betutu, motif Kayu Bakau Mangrove, dan motif Pucuk Rebung Tidung) serta kerajinan manik-manik halus suku Dayak Lundayeh.",
            "weapon": "Mandau Dayak Tahol berbilah baja tempa dingin hulu tulang tanduk payau, Tameng Talawang kayu ulin, dan Pisau Belati Tidung bersarung perak."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Ketangkasan Bambu Lalatip", "subtitle": "Tarian Akrobatik Melompat Diantara Jepitan Bambu", "city": "Tarakan", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Kepiting Soka Cangkang Lunak", "subtitle": "Kepiting Renyah Goreng Tepung Saus Asam Manis", "city": "Tarakan", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Baloy Mayo Tidung", "subtitle": "Rumah Panggung Ulin Pesisir Berukir Buaya Suci", "city": "Tarakan", "status": "WBTb Nasional"},
            {"no": 4, "cat": "upacara_adat", "name": "Pesta Laut Iraw Tengkayu", "subtitle": "Pelarungan Perahu Padaw Tuju Dulung Pantai Amal", "city": "Tarakan", "status": "WBTb Nasional"},
            {"no": 5, "cat": "baju", "name": "Pakaian Pengantin Sina Beranti", "subtitle": "Busana Beludru Kuning Emas Mahkota Jamang Enggang", "city": "Tana Tidung", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Mandau Dayak Tahol Pedalaman", "subtitle": "Pusaka Bilah Baja Hulu Tulang Tanduk Payau", "city": "Malinau", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KALTARA_01", "category": "seni_pertunjukan", "title": "Tari Ketangkasan Bambu Lalatip", "secondary_title": "Tarian Akrobatik Melompat di Sela Jepitan Bambu", "emoji": "🎋", "asset_key": "tari_lalatip", "city_regency": "Tarakan", "description": "Tarian ketangkasan tradisi suku Dayak Tahol yang menguji kecepatan melompat lincah di sela-sela jepitan dua bilah bambu yang dihentakkan cepat.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Lalatip", "Bambu", "Kaltara"], "is_popular": True},
            {"id": "REP_KALTARA_02", "category": "kuliner", "title": "Kepiting Soka Saus Tarakan", "secondary_title": "Kepiting Cangkang Lunak Goreng Krispi Renyah", "emoji": "🦀", "asset_key": "kepiting_soka", "city_regency": "Tarakan", "description": "Kepiting bakau cangkang lunak yang digoreng garing renyah seluruh tubuhnya disiram saus kental asam manis pedas khas pesisir perbatasan Tarakan.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kepiting Soka", "Tarakan"], "is_popular": True},
            {"id": "REP_KALTARA_03", "category": "arsitektur", "title": "Rumah Baloy Mayo Tidung", "secondary_title": "Rumah Panggung Kayu Ulin Empat Balai Persidangan", "emoji": "🏛️", "asset_key": "baloy_mayo", "city_regency": "Tarakan", "description": "Rumah adat suku Tidung berbahan kayu ulin besi pesisir dengan empat tingkatan balai pertemuan berhias ukiran buaya suci penjaga perairan.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Baloy Mayo", "Tidung"], "is_popular": False},
            {"id": "REP_KALTARA_04", "category": "upacara_adat", "title": "Pesta Bahari Iraw Tengkayu", "secondary_title": "Pelarungan Perahu Padaw Tuju Dulung Pesisir", "emoji": "⛵", "asset_key": "iraw_tengkayu", "city_regency": "Tarakan", "description": "Ritus pesta laut dua tahunan suku Tidung melarungkan perahu hias berhaluan tujuh Padaw Tuju Dulung sebagai wujud rasa syukur atas berkah laut.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Iraw Tengkayu", "Bahari"], "is_popular": False},
            {"id": "REP_KALTARA_05", "category": "baju", "title": "Pakaian Pengantin Sina Beranti", "secondary_title": "Busana Beludru Kuning Emas Mahkota Jamang", "emoji": "👑", "asset_key": "sina_beranti", "city_regency": "Tana Tidung", "description": "Busana pengantin kebesaran suku Tidung berbalut kain beludru kuning emas bersulam benang emas tekat berhias mahkota Jamang bulu enggang.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Sina Beranti", "Busana"], "is_popular": False},
            {"id": "REP_KALTARA_06", "category": "senjata", "title": "Mandau Pusaka Dayak Tahol", "secondary_title": "Senjata Baja Tempa Berhulu Tulang Tanduk Rusa", "emoji": "🗡️", "asset_key": "mandau_tahol", "city_regency": "Malinau", "description": "Bilah pedang tebas mandau pusaka para ksatria suku Dayak pedalaman Malinau berhulu ukiran tulang tanduk payau berhias jalinan rotan sega.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Mandau", "Tahol"], "is_popular": False}
        ]
    }
]
'''

with open(KALIMANTAN_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {KALIMANTAN_FILE} with 5 provinces.")
