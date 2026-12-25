# -*- coding: utf-8 -*-
import os

JAWA_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "jawa.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Jawa (6 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

JAWA_PROVINCES = [
    # 11 BANTEN
    {
        "code": "11_banten",
        "name": "Banten",
        "capital": "Serang",
        "island": "Jawa",
        "tribes": "Suku Baduy (Kanekes Dalam & Luar), Banten, Sunda Banten",
        "languages": "Bahasa Sunda Banten, Baduy, Jawa Serang (Jaseng)",
        "motto": "Iman Taqwa (Ketaatan Spiritual & Martabat Luhur)",
        "subtitle": "Kearifan murni Baduy Urang Kanekes, keperkasaan spiritual seni beladiri Debus, arsitektur Rumah Sulah Nyanda tanpa paku, Sate Bandeng pusaka Sultan Hasanuddin, dan Golok Ciomas.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.4058,
        "lng": 106.0640,
        "philosophical_values": """Falsafah sakral Urang Kanekes (Baduy) terpatri dalam pikukuh adat: 'Lojor henteu beunang dipotong, pondok henteu beunang disambung' (Panjang tak boleh dipotong, pendek tak boleh disambung), yang mengajarkan hidup bersahaja menerima alam apa adanya tanpa merusak keseimbangan bumi. Di pesisir, peradaban Kesultanan Banten melahirkan nilai kepahlawanan patriotik 'Urang Banten Pantang Tunduk' yang religius dan toleran.""",
        "traditional_house": {
            "name": "Rumah Sulah Nyanda (Baduy) & Rumah Panggung Kasepuhan",
            "structure": "Rumah panggung kayu pasak dan bambu bertingkat yang dibangun mengikuti kontur kemiringan tanah asli tanpa meratakan lereng bukit. Pondasi tiang kayu bertumpu pada umpak batu kali alam tanpa semen dan tanpa sebatang paku besi pun, menggunakan ikatan tali ijuk dan pasak rotan lentur anti-gempa.",
            "zoning": "Terbagi atas tiga ruangan: Sosoro (serambi depan terbuka tempat menerima tamu dan menenun kain), Tepas (ruang tengah luas tempat tidur keluarga dan pertemuan adat), serta Ipuk/Dapur (tempat memasak nasi dan menyimpan benih padi huma di loteng atas). Arah hadap rumah wajib menghadap Utara atau Selatan menghadap kiblat kosmis.",
            "ornaments": "Bilik dinding terbuat dari anyaman bambu motif kepang pelipit (sasak) dan atap ijuk rumbia atau daun kelapa kering bersusun rapat berhias tanduk bubungan atap cagak gunting."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Baduy Kanekes & Pengantin Kesultanan Banten",
            "stages": [
                {"name": "Bobosan & Ngalamar", "desc": "Penjajakan adat oleh orang tua calon pria kepada Pu'un (pemimpin spiritual tertinggi Baduy) untuk mendapatkan restu perjodohan sesuai garis trah klan."},
                {"name": "Seserahan Seureuh Pinang", "desc": "Penyerahan hantaran sirih pinang, beras huma, kain tenun putih Baduy, dan golok kerja sebagai simbol kesiapan menafkahi keluarga."},
                {"name": "Ijab Kabul Akad Adat", "desc": "Pengucapan sumpah setia di hadapan Pu'un dan disaksikan para kokolot adat tanpa pesta mewah hura-hura."},
                {"name": "Siraman Kembang Tujuh Rupa Penganten Banten", "desc": "Pada tradisi Banten pesisir, mempelai menjalani mandi kembang tujuh rupa dan dirias dengan busana pengantin kebesaran Kesultanan Banten berhias siger emas melati."}
            ],
            "dowry": "Beras huma panen perdana, kain tenun tenunan tangan wanita, alat pertanian cangkul/golok, serta mas kawin perak atau emas murni pada masyarakat kota.",
            "attire": "Mempelai Baduy mengenakan busana tenun kapas putih polos alami (Baduy Dalam) atau tenun biru tua garis hitam (Baduy Luar) berikat kepala Telekung putih bersih. Pengantin Kesultanan Banten mengenakan busana beludru hijau zamrud atau merah hati bersulam benang emas tekat, kain samping batik Banten motif Mandalikan, mahkota Siger Mahkota Banten berhias untaian melati, dan keris Ciomas berhulu perak."
        },
        "culinary": [
            {
                "name": "Sate Bandeng Tanpa Duri Kesultanan",
                "desc": "Ikan bandeng segar laut Banten yang dikeluarkan daging dan seluruh duri halusnya secara utuh dari dalam kulit tanpa merusak kulit ikan, lalu dagingnya dicincang halus bersama santan kelapa kental, telur, bawang merah, ketumbar sangrai, dan gula aren, dimasukkan kembali ke dalam kantong kulit ikan, dijepit bilah bambu, lalu dibakar di atas bara arang batok kelapa hingga harum gurih keemasan.",
                "context": "Mahakarya kuliner persembahan juru masak istana Kesultanan Banten abad ke-16 untuk menjamu para tamu agung kerajaan agar dapat menikmati gurihnya ikan bandeng tanpa khawatir tertusuk duri."
            },
            {
                "name": "Rabeg Kambing Bumbu Rempah",
                "desc": "Olahan daging dan jeroan kambing empuk yang dimasak dalam kuah pekat beraroma kayu manis, lada putih, pala bubuk, cengkeh, dan jahe dengan kecap manis dan cabai rawit pedas.",
                "context": "Masakan pusaka peninggalan Sultan Maulana Hasanuddin yang terinspirasi dari hidangan kota pelabuhan Rabigh di Laut Merah saat beliau menunaikan ibadah haji."
            },
            {
                "name": "Angeun Lada Ikan Sungai / Sapi",
                "desc": "Sayur berkuah santan encer kuning kemerahan yang dimasak bersama daun walang sangit wangi, babat sapi atau ikan sungai, cabai merah, dan lengkuas yang memberikan aroma khas menyengat dan rasa pedas gurih segar.",
                "context": "Sajian wajib perayaan hari raya masyarakat Sunda Banten di Pandeglang dan Lebak."
            },
            {
                "name": "Kue Pasung Merah Gula Aren",
                "desc": "Kue basah tradisional berbentuk kerucut spiral berbalut daun pisang, dibuat dari dua lapisan adonan: lapisan bawah dari tepung beras dan gula aren legit kenyal, dan lapisan atas dari tepung sagu dan santan kelapa gurih lembut.",
                "context": "Kue jamuan sakral saat perhelatan khitanan anak dan kenduri panen padi."
            }
        ],
        "arts": {
            "dance": "Tari Rampak Bedug Banten (atraksi perkusi bedug massal berpadu tarian akrobatik energik memukau), Tari Dangiang, dan Tari Cokek pesisir.",
            "music": "Alat Musik Bedug Banten berlaras ganda, Terompet Sunda tiup meliuk, Gendang Rampak, dan Angklung Buhun purba Baduy.",
            "textile": "Batik Banten (motif Mandalikan, Datulaya, Sabakingking, Kapurban) berkarakter warna pastel abu-abu perak dan biru laut yang diambil dari artefak gerabah Kesultanan Banten, serta Tenun Koja Baduy.",
            "weapon": "Golok Ciomas (golok pusaka bertuah peninggalan Sultan Hasanuddin yang hanya ditempa pada bulan Maulid diiringi doa sakral) dan Golok Sulangkar berbisa."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Sate Bandeng Tanpa Duri", "subtitle": "Mahakarya Daging Cincang Rempah Kulit Bandeng", "city": "Serang", "status": "WBTb Nasional"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Debus & Rampak Bedug Banten", "subtitle": "Atraksi Kanuragan Spiritual & Perkusi Bedug Massal", "city": "Pandeglang", "status": "WBTb Nasional"},
            {"no": 3, "cat": "senjata", "name": "Golok Ciomas Sakral", "subtitle": "Pusaka Baja Tempa Maulid Kesultanan Banten", "city": "Serang", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Tenun Baduy & Batik Banten", "subtitle": "Tenun Kapas Huma Alami & Ragam Hias Artefak Istana", "city": "Lebak", "status": "WBTb Nasional"},
            {"no": 5, "cat": "arsitektur", "name": "Rumah Sulah Nyanda Baduy", "subtitle": "Arsitektur Pasak Lentur Mengikuti Kontur Lereng", "city": "Lebak", "status": "WBTb Nasional"},
            {"no": 6, "cat": "kuliner", "name": "Rabeg Kambing Sultan", "subtitle": "Olahan Rempah Pala Kayu Manis Pelabuhan Rabigh", "city": "Cilegon", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_BANTEN_01", "category": "kuliner", "title": "Sate Bandeng Tanpa Duri", "secondary_title": "Kuliner Ikan Bandeng Duri Halus Cabut Kesultanan", "emoji": "🐟", "asset_key": "sate_bandeng", "city_regency": "Serang", "description": "Daging ikan bandeng segar tanpa duri yang dihaluskan bersama bumbu rempah dan santan lalu dibakar keemasan di bilah bambu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sate Bandeng", "Banten"], "is_popular": True},
            {"id": "REP_BANTEN_02", "category": "seni_pertunjukan", "title": "Debus & Rampak Bedug Banten", "secondary_title": "Atraksi Seni Kanuragan & Tabuhan Bedug Kolosal", "emoji": "🥁", "asset_key": "debus_banten", "city_regency": "Pandeglang", "description": "Seni ketangkasan beladiri spiritual kebal senjata tajam yang dipadukan dengan ritme perkusi energik tabuhan bedug massal.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kesenian", "Debus", "Rampak Bedug"], "is_popular": True},
            {"id": "REP_BANTEN_03", "category": "senjata", "title": "Golok Ciomas Pusaka", "secondary_title": "Senjata Tempa Sakral Bertuah Warisan Jawara", "emoji": "🗡️", "asset_key": "golok_ciomas", "city_regency": "Serang", "description": "Senjata pusaka khas Banten yang ditempa secara sakral pada bulan Maulid dengan pamor besi kuno pembawa keselamatan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Golok Ciomas", "Pusaka"], "is_popular": False},
            {"id": "REP_BANTEN_04", "category": "wastra", "title": "Batik Banten Motif Mandalikan", "secondary_title": "Wastra Batik Filosofi Artefak Keraton Kaibon", "emoji": "🧣", "asset_key": "batik_banten", "city_regency": "Serang", "description": "Kain batik khas Banten dengan ragam hias motif tatanan ruang kerajaan dan artefak gerabah kuno berpalet warna pastel abu-abu perak.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Batik Banten", "Mandalikan"], "is_popular": False},
            {"id": "REP_BANTEN_05", "category": "arsitektur", "title": "Rumah Sulah Nyanda Baduy", "secondary_title": "Arsitektur Ramah Lingkungan Pasak Kayu Alam", "emoji": "🏛️", "asset_key": "rumah_baduy", "city_regency": "Lebak", "description": "Rumah panggung kayu beratap ijuk masyarakat Baduy yang dibangun selaras dengan kemiringan lereng alam tanpa paku besi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Baduy", "Tradisional"], "is_popular": False},
            {"id": "REP_BANTEN_06", "category": "kuliner", "title": "Rabeg Kambing Bumbu Rempah", "secondary_title": "Gulai Kambing Harum Kayu Manis Peninggalan Sultan", "emoji": "🍲", "asset_key": "rabeg_banten", "city_regency": "Cilegon", "description": "Olahan daging kambing empuk berkuah gurih manis pekat rempah kayu manis, lada, pala, dan kecap warisan Sultan Banten.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Rabeg", "Banten"], "is_popular": False}
        ]
    },

    # 12 DKI JAKARTA
    {
        "code": "12_dki_jakarta",
        "name": "DKI Jakarta",
        "capital": "Jakarta",
        "island": "Jawa",
        "tribes": "Suku Betawi (Betawi Tengah/Kota, Betawi Ora/Pinggir, Betawi Udik)",
        "languages": "Bahasa Betawi (Dialek Me & Dialek Ora), Bahasa Indonesia",
        "motto": "Jaya Raya (Kemenangan dan Kejayaan Sepanjang Masa)",
        "subtitle": "Muara peradaban kosmopolitan Sunda Kelapa dan Batavia, ikon Monumen Nasional merdeka, arak-arakan Ondel-Ondel raksasa, tradisi adu pantun Palang Pintu, dan kegurihan Kerak Telor.",
        "bg_image": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.2088,
        "lng": 106.8456,
        "philosophical_values": """Karakteristik masyarakat Betawi bertumpu pada sifat egaliter, terbuka, humoris, dan religius: 'Lempeng aje, jujur nomor satu, hormat ama orang tua, kudu bisa sholat ama maen pukul (silat)'. Tradisi persaudaraan tercermin dalam gotong royong 'Sambatan' dan keterbukaan menerima perpaduan budaya Melayu, Sunda, Jawa, Tionghoa, Arab, dan Portugis secara rukun dan dinamis.""",
        "traditional_house": {
            "name": "Rumah Kebaya (Rumah Bapang) & Rumah Gudang",
            "structure": "Rumah adat berdinding papan kayu nangka atau cempaka dengan bentuk atap pelana melipat menyerupai lipatan kain kebaya wanita Betawi. Memiliki teras serambi depan yang sangat luas (langgar) dengan pagar kayu pembatas rendah berukiran indah.",
            "zoning": "Terbagi atas Teras Depan Luas (tempat duduk santai bale-bale menyambut tetangga tanpa rasa canggung), Ruang Tengah (Pantei/Pangkeng untuk musyawarah keluarga dan kamar tidur anak gadis), serta Dapur/Srondoyan di bagian belakang (tempat menanak nasi uduk dan membuat kerak telor).",
            "ornaments": "Papan lisplang kayu berukir motif Gigi Balang (segitiga lancip berderet simbol kejujuran, keteguhan, dan keuletan hidup) serta jendela jalusi kisi-kisi angin bertirai renda."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Tradisi Palang Pintu & Buka Tabir Betawi",
            "stages": [
                {"name": "Nglamar & Bawa Bawaan Sirih Nanas", "desc": "Keluarga pria mengantarkan seserahan Roti Buaya sepasang, sirih nanas buaya, dan pisang raja seikat tanda kesetiaan abadi."},
                {"name": "Tradisi Palang Pintu (Silek & Pantun)", "desc": "Rombongan pengantin pria dihadang jawara pendekar kampung mempelai wanita. Terjadi adu balas pantun jenaka dan pertarungan silat Beksi sengit di depan pintu gerbang sebelum tamu diizinkan masuk setelah jagoan pria menang dan membacakan lantunan sike (shalawat ayat Al-Qur'an)."},
                {"name": "Akad Nikah & Buka Tabir Penganten", "desc": "Pengucapan ijab kabul disusul prosesi membuka tirai cadar wajah pengantin wanita oleh mempelai pria."},
                {"name": "Duduk Bersanding di Puade Pelaminan", "desc": "Kedua pengantin bersanding di pelaminan Puade berhias tabir sutra berenda emas diiringi alunan meriah orkes Gambang Kromong dan Tanjidor."}
            ],
            "dowry": "Uang sembelih kerbau, perhiasan emas murni, sepasang Roti Buaya beranak simbol kesetiaan sehidup semati, dan miniatur Rumah Kebaya isi kue basah.",
            "attire": "Pengantin pria mengenakan Dandanan Care Haji (jubah beludru merah berhias manik-manik emas, celana panjang pantalon, selempang sutra, dan penutup kepala Alpie/Sorban haji berhias melati melingkar). Pengantin wanita mengenakan busana Dandanan Care None Penganten Ali (baju kurung satin sutra merah cerah berhias renda emas, rok kain songket Betawi motif pucuk rebung, serta mahkota cadar wajah tirai manik-manik burung hong bernama Siangko Bercadar seberat 2 kg diiringi kembang goyang melati)."
        },
        "culinary": [
            {
                "name": "Kerak Telor Bang Udin Anglo Batok Kelapa",
                "desc": "Kuliner legendaris berbahan dasar beras ketan putih yang dimasak bersama telur bebek gurih atau telur ayam di atas wajan cekung kecil tanpa minyak goreng, dibumbui ebi Cirebon sangrai giling, jahe, merica, dan garam, lalu wajan dibalik langsung menelungkup ke atas bara anglo arang batok kelapa membara hingga kerak mengering harum renyah, disajikan dengan taburan serundeng kelapa sangrai manis gurih dan bawang goreng.",
                "context": "Kuliner festival rakyat yang selalu meramaikan Pekan Raya Jakarta (PRJ) dan perayaan Hari Ulang Tahun Kota Jakarta sejak abad ke-19."
            },
            {
                "name": "Soto Betawi Kuah Susu & Minyak Samin",
                "desc": "Potongan daging sapi empuk, paru goreng renyah, dan babat yang disiram kuah kaldu santan gurih berpadu susu sapi murni dan minyak samin harum rempah cengkeh kapulaga, disajikan bersama irisan tomat merah segar, kentang goreng iris, emping melinjo renyah, daun bawang, dan sambal cabai rawit pedas.",
                "context": "Kuliner sarapan dan santap siang ikonik di warung-warung tenda legendaris Jakarta."
            },
            {
                "name": "Asinan Betawi Sayur Bumbu Kacang Cuka",
                "desc": "Campuran sayuran segar mentah (sawi asin fermentasi, kol iris, tauge segar, selada, dan mentimun) berpadu potongan tahu kuning kukus, disiram kuah saus kacang tanah halus asam pedas gurih beraroma cuka aren dan ebi, ditaburi kacang tanah goreng dan kerupuk mie kuning raksasa serta kerupuk merah jambu.",
                "context": "Kudapan penyegar dahaga di tengah teriknya cuaca pesisir Sunda Kelapa."
            },
            {
                "name": "Kue Roti Buaya Sepasang",
                "desc": "Roti manis berbentuk buaya jantan dan betina dengan anak buaya kecil di atas punggungnya, bertekstur empuk harum aroma mentega dan vanila.",
                "context": "Hantaran adat wajib pernikahan Betawi yang menyimbolkan bahwa buaya adalah hewan paling setia di dunia yang hanya kawin satu kali seumur hidupnya."
            }
        ],
        "arts": {
            "dance": "Tari Yapong (tarian gembira kreasi Bagong Kussudiardja memperingati HUT Jakarta dengan gerak lincah dinamis), Tari Topeng Betawi, dan Tari Sirih Kuning penyambut pengantin.",
            "music": "Orkes Gambang Kromong (akulturasi alat musik Tionghoa kongahyan, tehyan, sukong berpadu gamelan gambang kayu dan kromong perunggu), serta korps tiup kuningan Tanjidor Belanda.",
            "textile": "Batik Betawi (motif Tumpal Pucuk Rebung, Monas, Ondel-Ondel, Burung Hong, Kali Ciliwung) dengan warna-warna cerah menyala merah, oranye, dan kuning.",
            "weapon": "Golok Gobang (golok panjang berujung melengkung pendekar silat Beksi), Golok Betok (golok saku pendek), dan Pisau Raut beladiri."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Kerak Telor Bang Udin", "subtitle": "Kudapan Beras Ketan & Serundeng Tanpa Minyak", "city": "Jakarta Pusat", "status": "WBTb Nasional"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Ondel-Ondel Raksasa Betawi", "subtitle": "Sepasang Boneka Anyaman Bambu Penjaga Tolak Bala", "city": "Jakarta Timur", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Kebaya Bapang Betawi", "subtitle": "Rumah Beranda Luas Berpagar Ornamen Gigi Balang", "city": "Jakarta Selatan", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Golok Gobang & Silat Beksi", "subtitle": "Senjata Pendekar Jawara Penjaga Keadilan Rakyat", "city": "Jakarta Barat", "status": "WBTb Nasional"},
            {"no": 5, "cat": "upacara_adat", "name": "Tradisi Palang Pintu Perkawinan", "subtitle": "Adu Pantun Jenaka & Laga Silat Membuka Gerbang", "city": "Jakarta Selatan", "status": "WBTb Nasional"},
            {"no": 6, "cat": "alat_musik", "name": "Gambang Kromong & Tanjidor", "subtitle": "Orkes Akulturasi Tionghoa Melayu Tiup Kuningan", "city": "Jakarta Utara", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_JKT_01", "category": "kuliner", "title": "Kerak Telor Bang Udin", "secondary_title": "Kudapan Beras Ketan & Serundeng Tanpa Minyak", "emoji": "🍳", "asset_key": "kerak_telor", "city_regency": "Jakarta Pusat", "description": "Kuliner legendaris berbahan beras ketan putih, telur bebek gurih, ebi Cirebon sangrai, serta taburan serundeng kelapa yang dibalik langsung ke atas bara anglo arang batok.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kerak Telor", "Betawi"], "is_popular": True},
            {"id": "REP_JKT_02", "category": "seni_pertunjukan", "title": "Ondel-Ondel Raksasa Betawi", "secondary_title": "Boneka Anyaman Penjaga Tolak Bala", "emoji": "🎭", "asset_key": "ondel_ondel", "city_regency": "Jakarta Timur", "description": "Sepasang boneka raksasa anyaman bambu setinggi 2.5 meter dengan topeng merah (putra) dan putih (putri) berhias mahkota kembang kelapa penolak marabahaya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kesenian", "Ondel-Ondel", "Betawi"], "is_popular": True},
            {"id": "REP_JKT_03", "category": "arsitektur", "title": "Rumah Kebaya Bapang Betawi", "secondary_title": "Rumah Beranda Luas Berpagar Ornamen Gigi Balang", "emoji": "🏛️", "asset_key": "rumah_kebaya", "city_regency": "Jakarta Selatan", "description": "Rumah adat berdinding kayu beratap pelana melipat mirip lipatan kain kebaya, memiliki teras serambi lapang melambangkan keterbukaan warga Betawi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Kebaya", "Betawi"], "is_popular": False},
            {"id": "REP_JKT_04", "category": "senjata", "title": "Golok Gobang & Baju Sadariah", "secondary_title": "Senjata Pendekar Silat Beksi Betawi", "emoji": "🗡️", "asset_key": "golok_betawi", "city_regency": "Jakarta Barat", "description": "Golok tebas berujung melengkung tajam diselipkan di pinggang stagen hijau, melengkapi baju sadariah berpeci hitam sang jawara penjaga keadilan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Golok Betawi", "Silat"], "is_popular": False},
            {"id": "REP_JKT_05", "category": "upacara_adat", "title": "Tradisi Palang Pintu & Roti Buaya", "secondary_title": "Adu Silat Berbalas Pantun Pintu Pengantin", "emoji": "💍", "asset_key": "palang_pintu", "city_regency": "Jakarta Selatan", "description": "Ritus laga silat dan berbalas pantun jenaka antara pendekar pria dan wanita sebelum pintu dibuka, diiringi seserahan roti buaya lambang kesetiaan abadi.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Palang Pintu", "Roti Buaya"], "is_popular": False},
            {"id": "REP_JKT_06", "category": "alat_musik", "title": "Orkes Gambang Kromong & Tanjidor", "secondary_title": "Ansambel Gesek Tionghoa & Tiup Kuningan Belanda", "emoji": "🎺", "asset_key": "gambang_kromong", "city_regency": "Jakarta Utara", "description": "Perpaduan alat musik gesek tehyan dan gambang kayu berpadu korps tiup terompet kuningan tanjidor yang mengiringi nyanyian humor Betawi.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Gambang Kromong", "Tanjidor"], "is_popular": False}
        ]
    },

    # 13 JAWA BARAT
    {
        "code": "13_jawa_barat",
        "name": "Jawa Barat",
        "capital": "Bandung",
        "island": "Jawa",
        "tribes": "Suku Sunda (Priangan, Cirebon, Banten Kidul)",
        "languages": "Bahasa Sunda, Bahasa Cirebon",
        "motto": "Gemah Ripah Repeh Rapih (Makmur Subur Rukun Damai Sentosa)",
        "subtitle": "Tanah Pasundan Parahyangan nan permai, getaran getar bambu Angklung Udjo UNESCO, keceriaan wayang golek Si Cepot, keanggunan tari Jaipongan, dan pusaka sakral Kujang Pajajaran.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": -6.9175,
        "lng": 107.6191,
        "philosophical_values": """Falsafah luhur masyarakat Sunda terangkum dalam trilogi moral budi pekerti: 'Silih Asih (saling mengasihi sesama insan), Silih Asah (saling mencerdaskan dan berbagi ilmu), dan Silih Asuh (saling membimbing dan mengayomi dalam kebaikan)'. Menghargai alam Parahyangan yang diciptakan saat Tuhan tersenyum, masyarakat Sunda menjunjung tinggi adab kesantunan basa hormat dan kerendahan hati.""",
        "traditional_house": {
            "name": "Rumah Julang Ngapak & Badak Heuay",
            "structure": "Rumah panggung kayu pasak dan bambu setinggi 0.5 hingga 1 meter di atas tanah bertumpu pada umpak batu cadas (tatapakan) agar kayu tidak cepat lapuk. Atap berbentuk sayap burung yang sedang mengepakkan sayapnya (julang ngapak) atau mulut badak menganga (badak heuay) bertutup ijuk hitam tebal atau alang-alang.",
            "zoning": "Terbagi atas Teras Depan/Golodog (tempat duduk santai dan membersihkan kaki di gentong air), Ruang Tengah/Tepas (tempat berkumpul keluarga dan menggelar tikar selamatan), Pangkeng (bilik kamar tidur keluarga), serta Pawon/Dapur di belakang (berisi Hawu tungku perapian tanah liat dan Padaringan lumbung beras pusaka ibu).",
            "ornaments": "Ujung bumbungan atap berhias Cagak Gunting berbentuk huruf X (capit gunting) penolak petir dan angin ribut, dengan bilik anyaman bambu motif Sasag dan Kepang."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Sunda (Ngeuyeuk Seureuh, Sawer Panganten, Nincak Endog)",
            "stages": [
                {"name": "Neundeun Omong & Narosan", "desc": "Penjajakan niat baik dan lamaran resmi dengan membawa daun sirih pinang hantaran pelengkap adat."},
                {"name": "Ngeuyeuk Seureuh (Malam Wejangan Rumah Tangga)", "desc": "Malam menjelang akad di mana kedua calon mempelai dibimbing Pangeuyeuk menyusun 25 macam perlengkapan adat (daun sirih, pinang, beras, benang kanteh) sembari diberi wejangan rahasia keharmonisan rumah tangga."},
                {"name": "Akad Nikah & Sawer Panganten", "desc": "Pelaksanaan ijab kabul dilanjutkan upacara menaburkan beras kuning, uang koin logam, permen manis, dan kunyit iris diiringi tembang tembang sawer pituah Sunda."},
                {"name": "Nincak Endog & Huap Lingkung", "desc": "Pengantin pria menginjak telur mentah dan kendi air di atas papan batu lalu kakinya dibasuh oleh pengantin wanita sebagai simbol pengabdian, disusul saling menyuapi nasi ketan kuning bakar dan menarik ayam panggang (bakakak hayam)."}
            ],
            "dowry": "Seperangkat perhiasan emas murni, uang belanja hantaran adat, kain batik garutan motif lereng, dan kelapa gading bertunas lambang penerus trah.",
            "attire": "Pengantin wanita mengenakan Kebaya Sunda brokat putih panjang bertabur kristal permata, kain batik tulis motif Lereng Kujang, mahkota kepala Siger Sunda kencana berhias 5 kembang goyang emas di sanggul puspa mekar, serta untaian ronce melati Kolong Keris. Pengantin pria mengenakan jas Jas Buka Prangwedana berkalung melati, lilitan kain batik samping, bendo blangkon Sunda berhias bros permata, dan selipan Kujang di pinggang belakang."
        },
        "culinary": [
            {
                "name": "Nasi Timbel Komplit Ayam Bakakak & Sambal Terasi Dadak",
                "desc": "Beras pulen harum yang ditanak dan dibungkus daun pisang kepok selagi panas membara hingga aroma daun pisang meresap ke dalam nasi, disajikan bersama seekor ayam kampung panggang utuh (bakakak hayam) berbumbu manis gurih, tahu goreng Sumedang, tempe mendoan, lalapan mentah segar (daun selada air, terong bulat hijau, leunca, pucuk kemangi), dan ulegkan sambal terasi terasi dadak cabai rawit pedas berminyak jeruk limau.",
                "context": "Santap siang istimewa para petani dan bangsawan Sunda di tengah hamparan sawah bertingkat Parahyangan."
            },
            {
                "name": "Karedok Leunca Mentah Rujak Honje",
                "desc": "Butiran buah leunca segar mentah yang diulek kasar bersama cabai rawit hijau, kencur bakar harum, terasi panggang, gula aren kelapa, garam, dan irisan bunga honje kecombrang wangi yang memberikan ledakan rasa renyah pedas getir segar di mulut.",
                "context": "Lalapan pusaka penambah nafsu makan masyarakat Sunda pedalaman."
            },
            {
                "name": "Batagor Bandung Ikan Tenggiri Kuah Kacang Kental",
                "desc": "Adonan daging ikan tenggiri giling dan tepung tapioka kenyal yang dibungkus kulit pangsit dan tahu putih, digoreng garing renyah dalam minyak panas, dipotong-potong dan disiram saus sambal kacang tanah sangrai kental manis gurih beraroma bawang putih, kecap manis kental, dan perasan jeruk limau segar.",
                "context": "Mahakarya jajanan jalanan legendaris Kota Kembang Bandung yang digemari dari generasi ke generasi."
            },
            {
                "name": "Peuyeum Ketan Hitam Daun Katuk",
                "desc": "Beras ketan hitam atau singkong putih mentega yang difermentasi ragi tape tradisional selama beberapa hari hingga mengeluarkan sari cairan manis legit beralkohol alami rendah yang menghangatkan tubuh di daerah dingin pegunungan.",
                "context": "Oleh-oleh pusaka khas Bandung dan Kuningan pelengkap sajian kenduri adat."
            }
        ],
        "arts": {
            "dance": "Tari Jaipongan (tarian rakyat kreasi Gugum Gumbira berirama dinamis dengan goyang ketuk tilu penuh energi kelenturan tubuh), Tari Merak anggun berbulu sayap permata, dan Tari Topeng Cirebon lima karakter.",
            "music": "Angklung Bambu Udjo (UNESCO 2010 berupa instrumen musik bambu getar multitonal yang dimainkan secara orkestra massal), Suling Sunda tiup lubang enam berlaras salendro madenda, Calung, Kacapi Suling, dan Gamelan Degung Sunda.",
            "textile": "Batik Cirebon Mega Mendung (awan bertingkat bergradasi tujuh lapis warna biru langit), Batik Garutan motif Merak Ngibing, dan Tenun Sutra ATBM Majalaya.",
            "weapon": "Kujang Pusaka Pajajaran (senjata pusaka tajam melengkung berlubang tiga atau lima menyerupai pulau Jawa dengan pamor Ciung dan Kuntul), Pedang Siliwangi, dan Balincong."
        },
        "opk_table": [
            {"no": 1, "cat": "alat_musik", "name": "Angklung Bambu Orkestra", "subtitle": "Instrumen Musik Bambu Multitonal Kebanggaan Dunia", "city": "Bandung", "status": "Warisan Dunia UNESCO 2010"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Wayang Golek Cepot & Jaipong", "subtitle": "Teater Boneka Kayu Punokawan & Tari Ketuk Tilu", "city": "Bandung", "status": "WBTb Nasional"},
            {"no": 3, "cat": "senjata", "name": "Kujang Sakral Pajajaran", "subtitle": "Senjata Pusaka Prabu Siliwangi Berbilah Tiga Lubang", "city": "Bogor", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Batik Mega Mendung Cirebon", "subtitle": "Motif Awan Bergradasi Tujuh Lapis Akulturasi Tiongkok", "city": "Cirebon", "status": "WBTb Nasional"},
            {"no": 5, "cat": "kuliner", "name": "Nasi Timbel Komplit Hayam Bakakak", "subtitle": "Beras Bungkus Daun Pisang Panas Sambal Terasi Dadak", "city": "Cianjur", "status": "WBTb Nasional"},
            {"no": 6, "cat": "arsitektur", "name": "Rumah Julang Ngapak Pasundan", "subtitle": "Atap Sayap Burung Mengepak Pasak Umpak Tatapakan", "city": "Tasikmalaya", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_JABAR_01", "category": "alat_musik", "title": "Angklung Bambu Udjo", "secondary_title": "Instrumen Musik Bambu Getar Warisan Dunia", "emoji": "🎋", "asset_key": "angklung_sunda", "city_regency": "Bandung", "description": "Alat musik bambu bernada ganda yang digetarkan menghasilkan harmoni merdu berpadu, diakui UNESCO sebagai Warisan Budaya Takbenda Dunia.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO 2010", "tags": ["UNESCO", "Angklung", "Musik", "Sunda"], "is_popular": True},
            {"id": "REP_JABAR_02", "category": "seni_pertunjukan", "title": "Wayang Golek & Jaipongan", "secondary_title": "Teater Boneka Kayu Karakter Jenaka Si Cepot", "emoji": "🎭", "asset_key": "wayang_golek", "city_regency": "Bandung", "description": "Seni pertunjukan boneka kayu dengan tokoh jenaka berwajah merah Astrajingga (Si Cepot) yang menyuguhkan wejangan bijak bermuatan filosofi Sunda.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wayang Golek", "Cepot", "Kesenian"], "is_popular": True},
            {"id": "REP_JABAR_03", "category": "senjata", "title": "Kujang Pusaka Pajajaran", "secondary_title": "Bilah Melengkung Sakral Lambang Tanah Pasundan", "emoji": "🗡️", "asset_key": "kujang_pajajaran", "city_regency": "Bogor", "description": "Senjata pusaka berbilah melengkung menyerupai pulau Jawa dengan tiga mata lubang sakral simbol kemakmuran dan kedaulatan Prabu Siliwangi.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Kujang", "Pusaka", "Siliwangi"], "is_popular": True},
            {"id": "REP_JABAR_04", "category": "wastra", "title": "Batik Mega Mendung Cirebon", "secondary_title": "Wastra Awan Biru Berlapis Simbol Kelapangan Jiwa", "emoji": "🧣", "asset_key": "mega_mendung", "city_regency": "Cirebon", "description": "Motif batik awan bergradasi tujuh lapisan warna biru laut akulturasi Sunda dan Tionghoa yang melambangkan kesabaran meredam amarah nafsu.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Mega Mendung", "Batik"], "is_popular": False},
            {"id": "REP_JABAR_05", "category": "kuliner", "title": "Nasi Timbel Komplit Hayam Bakakak", "secondary_title": "Beras Bungkus Daun Pisang Sambal Terasi Dadak", "emoji": "🍲", "asset_key": "nasi_timbel", "city_regency": "Cianjur", "description": "Nasi pulen panas berbalut daun pisang disajikan dengan ayam kampung utuh bakar bakakak, sambal terasi dadak pedas, dan aneka lalapan segar leunca.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Nasi Timbel", "Sunda"], "is_popular": False},
            {"id": "REP_JABAR_06", "category": "arsitektur", "title": "Rumah Julang Ngapak Pasundan", "secondary_title": "Arsitektur Atap Sayap Burung Mengepak Pasak Umpak", "emoji": "🏛️", "asset_key": "julang_ngapak", "city_regency": "Tasikmalaya", "description": "Rumah panggung bambu kayu dengan atap julang ngapak dan cagak gunting yang dibangun di atas umpak batu tatapakan selaras alam perbukitan.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Julang Ngapak", "Tradisional"], "is_popular": False}
        ]
    },

    # 14 JAWA TENGAH
    {
        "code": "14_jawa_tengah",
        "name": "Jawa Tengah",
        "capital": "Semarang",
        "island": "Jawa",
        "tribes": "Suku Jawa (Solo, Banyumas, Kedu, Pesisir Kudus/Semarang/Pekalongan, Samin)",
        "languages": "Bahasa Jawa (Dialek Solo, Banyumasan/Ngapak, Semarangan)",
        "motto": "Prasetya Ulah Sakti Bhakti Praja (Janji Mengabdi Sepenuh Jiwa Raga Demi Kemakmuran Negeri)",
        "subtitle": "Mahakarya monolit Candi Borobudur UNESCO, kemegahan ukiran gebyok Rumah Joglo Kudus, filosofi adi luhung Gamelan Jawa, kelezatan Lumpia rebung Semarang, dan pusaka sakral Keris Jawa luk sembilan.",
        "bg_image": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.1510,
        "lng": 110.1403,
        "philosophical_values": """Falsafah peradaban Jawa berakar pada konsep 'Memayu Hayuning Bawana' (memelihara kelestarian alam semesta) serta 'Manunggaling Kawula Gusti' (penyatuan spiritual hamba dengan Sang Pencipta). Nilai kebijaksanaan hidup mengutamakan 'Urip Iku Urup' (hidup itu harus memberi nyala terang manfaat bagi sesama), keselarasan 'Tepo Seliro' (tenggang rasa), dan ketenangan jiwa 'Narimo Ing Pandum'.""",
        "traditional_house": {
            "name": "Rumah Joglo Kudus (Joglo Pencu) & Joglo Sinom",
            "structure": "Rumah adat kayu jati perhutani tua dengan struktur inti empat pilar penyangga utama kolosal tak berpaku (Soko Guru) yang menopang tumpukan balok kayu bertingkat ke dalam (Tumpangsari). Atap berbentuk piramida trapesium terjal meninggi di bagian tengah (pencu) yang melambangkan Gunung Meru tempat bernaung para dewata.",
            "zoning": "Terbagi dalam tata ruang filosofis bertingkat sakralitas: Pendopo (aula terbuka luas di bagian depan untuk menerima tamu dan latihan karawitan gamelan), Pringgitan (lorong penghubung tempat pagelaran wayang kulit kelir), Dalem Ageng (ruang privat sakral keluarga dengan tiga bilik Senthong Kiwa, Senthong Tengah/Petanen pemujaan Dewi Sri kemakmuran beras, dan Senthong Tengen), serta Gandok/Dapur di sayap samping.",
            "ornaments": "Pahatan ukir relief kayu jati tembus tiga dimensi (Gebyok Kudus) bermotif Kala Makara tolak bala, sulur Lung-lungan melati, naga kembar, dan gunungan wayang yang sangat halus tiada tandingannya di dunia."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Jawa Solo (Tarub, Siraman, Midodareni, Panggih, Kacar-Kucur)",
            "stages": [
                {"name": "Pasang Tarub & Tuwuhan", "desc": "Pemasangan tratak janur kuning dan sepasang pohon pisang raja berbuah matang, kelapa gading, dan tebu wulung di pintu gerbang perlambang kemakmuran."},
                {"name": "Siraman Air Kembang 7 Sumber Suci", "desc": "Kedua calon mempelai disiram air kembang setaman dari 7 sumber mata air suci oleh 7 orang sesepuh pinisepuh yang hidupnya bahagia rukun berkecukupan."},
                {"name": "Malam Midodareni (Turunnya Bidadari)", "desc": "Malam menjelang akad di mana calon pengantin wanita berdiam di kamar dirias tanpa tidur sembari menunggu turunnya wahyu kecantikan bidadari kahyangan."},
                {"name": "Upacara Panggih & Kacar-Kucur", "desc": "Pertemuan mempelai diiringi lempar daun sirih (balangan suruh), injak telur (ngidak ndog), membasuh kaki suami (wijik dadi), timbang bobot di pangkuan ayah (sinduran), menuangkan biji-bijian beras kuning dan uang receh logam ke pangkuan istri (kacar-kucur lambang nafkah lahir batin), dan suap-suapan nasi tumpeng (dulangan)."}
            ],
            "dowry": "Seperangkat cincin emas, kain batik tulis motif Sidomukti/Sidoasih, buah-buahan pala kependem, dan pisang raja ayu tanda kemakmuran.",
            "attire": "Mempelai mengenakan busana kebesaran Kasunanan Surakarta: Basahan Solo (kemben kain cinde hijau pupus tanpa baju berbalut kain batik Sido Asih berprada emas) atau Solo Putri (baju beludru hitam panjang bertabur sulaman emas bordir prada, kain batik Sidomukti, riasan dahi Paes Hitam Lengkung Gajahan dihiasi serbuk emas prada, cunduk mentul 7 tangkai emas di sanggul ukel tekuk, dan untaian melati tibo dodo). Pengantin pria mengenakan beskap beludru hitam bordir emas, kain samping batik kembar, kuluk penutup kepala, dan keris ladrang berhias ronce melati di pinggang."
        },
        "culinary": [
            {
                "name": "Lumpia Semarang Rebung Ebi Goreng Garing",
                "desc": "Kuliner akulturasi Tionghoa-Jawa legendaris berupa kulit gandum tipis garing yang membungkus tumisan rebung bambu muda iris halus yang tidak berbau langu, berpadu udang ebi segar, daging ayam atau kepiting, telur orak-arik, disajikan panas renyah bersama saus cocolan kental cokelat manis gurih berbahan tepung tapioka dan gula aren, lokio (bawang batak), dan cabai rawit hijau segar.",
                "context": "Mahakarya kuliner perpaduan cinta Tjoa Thay Joe dan Wasih sejak 1870 di Gang Lombok Semarang."
            },
            {
                "name": "Tengkleng Gajah Daging Tulang Kambing Solo",
                "desc": "Sup gulai kuah encer kuning kecokelatan berbahan tulang iga kambing, sumsum tulang belakang, pipi, dan kuping kambing yang dimasak lama bersama serai, daun jeruk, lengkuas, kayu manis, dan cengkeh hingga daging yang menempel di tulang empuk lepas saat disesap gurih.",
                "context": "Kuliner rakyat zaman penjajahan Belanda di mana bagian daging kambing terbaik diambil bangsawan dan rakyat jelata mengolah tulang kambing menjadi hidangan yang luar biasa lezat."
            },
            {
                "name": "Garang Asem Ayam Kampung Belimbing Wuluh",
                "desc": "Potongan ayam kampung muda yang dimasak bersama santan kelapa encer, cabai rawit merah utuh, bawang merah iris, dan irisan belimbing wuluh segar yang melimpah, dibungkus daun pisang berlapis rapat lalu dikukus hingga kuahnya mengeluarkan aroma gurih asam pedas yang segar di tenggorokan.",
                "context": "Kuliner khas pesisir utara Kudus dan Grobogan pelepas lelah para saudagar."
            },
            {
                "name": "Nasi Gandul Khas Pati",
                "desc": "Nasi putih pulen yang disiram kuah merah kecokelatan gurih manis berbumbu kluwek tipis, ketumbar, dan santan kental, disajikan di atas piring beralas daun pisang dengan lauk irisan daging sapi empuk, lidah sapi bacem, atau perkedel, disantap menggunakan suru (sendok lipat daun pisang).",
                "context": "Dahulu dijajakan dengan cara dipikul menggantung (gandul) keliling desa di Pati."
            }
        ],
        "arts": {
            "dance": "Tari Bedhaya Ketawang (tarian sakral keraton ditarikan 9 perawan suci lambang pertemuan Panembahan Senopati dan Kanjeng Ratu Kidul), Tari Gambyong penyambut tamu gembira, dan Tari Ebeg Banyumas.",
            "music": "Gamelan Jawa Lengkap (Gamelan Pelog dan Slendro berinstrumen Gong Ageng, Bonang Barung, Gender, Saron, Slenthem, Gambang, Rebab, Kendang, dan lantunan suara pesinden merdu).",
            "textile": "Batik Tulis Keraton Surakarta & Pesisir Pekalongan (motif Parang Kusumo, Sidomukti, Truntum lambang cinta bersemi, Sidoasih, Kawung) yang dibuat dengan canting tembaga lilin malam panas.",
            "weapon": "Keris Jawa (keris pusaka berluk lekuk ganjil 3, 5, 7, 9, 11 dengan pamor Udan Mas, Beras Wutah, Ron Genduru bertatahkan emas murni karya Empu Supo Mandrangi), dan Tombak Kyai Pleret."
        },
        "opk_table": [
            {"no": 1, "cat": "arsitektur", "name": "Candi Borobudur Mahakarya Monolit", "subtitle": "Monumen Buddha Terbesar Dunia Struktur Batu Andesit", "city": "Magelang", "status": "Warisan Dunia UNESCO 1991"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Joglo Kudus Gebyok Jati", "subtitle": "Soko Guru Tumpangsari Pahat Ukir Tiga Dimensi", "city": "Kudus", "status": "WBTb Nasional"},
            {"no": 3, "cat": "alat_musik", "name": "Gamelan Jawa Ageng Pelog Slendro", "subtitle": "Orkestrasi Gong Perunggu Akustik Warisan Dunia", "city": "Surakarta", "status": "Warisan Dunia UNESCO 2021"},
            {"no": 4, "cat": "kuliner", "name": "Lumpia Semarang Rebung Ebi", "subtitle": "Kulit Renyah Isi Rebung Ebi Saus Kental Gurih", "city": "Semarang", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Keris Jawa Luk Sembilan", "subtitle": "Senjata Pusaka Pamor Besi Meteorit Warisan Empu", "city": "Surakarta", "status": "Warisan Dunia UNESCO 2008"},
            {"no": 6, "cat": "wastra", "name": "Batik Tulis Sidomukti & Truntum", "subtitle": "Wastra Sakral Canting Lilin Malam Upacara Temu Manten", "city": "Pekalongan", "status": "Warisan Dunia UNESCO 2009"}
        ],
        "representations": [
            {"id": "REP_JATENG_01", "category": "arsitektur", "title": "Candi Borobudur Mahakarya Dunia", "secondary_title": "Monumen Buddha Monolit Terbesar di Dunia", "emoji": "🛕", "asset_key": "borobudur_temple", "city_regency": "Magelang", "description": "Mahakarya arsitektur batu andesit bertingkat stupa peninggalan Dinasti Syailendra abad ke-8 yang diakui UNESCO sebagai keajaiban dunia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Warisan Dunia UNESCO 1991", "tags": ["UNESCO", "Borobudur", "Candi", "Sejarah"], "is_popular": True},
            {"id": "REP_JATENG_02", "category": "alat_musik", "title": "Gamelan Jawa Laras Pelog Slendro", "secondary_title": "Orkestrasi Musik Adiluhung Warisan Dunia UNESCO", "emoji": "🔔", "asset_key": "gamelan_jawa", "city_regency": "Surakarta", "description": "Ensemble instrumen perunggu gong, kendang, dan saron yang menghasilkan alunan musik meditatif penuh kelembutan budi pekerti luhur Jawa.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO 2021", "tags": ["UNESCO", "Gamelan", "Musik", "Jawa"], "is_popular": True},
            {"id": "REP_JATENG_03", "category": "arsitektur", "title": "Rumah Joglo Kudus Gebyok Jati", "secondary_title": "Mahakarya Seni Ukir Tembus Kayu Jati Tumpangsari", "emoji": "🏛️", "asset_key": "joglo_kudus", "city_regency": "Kudus", "description": "Rumah adat kayu jati tanpa paku bertiang empat soko guru dengan atap pencu dan dinding gebyok berukir relief flora halus tiada tanding.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Joglo Kudus", "Gebyok"], "is_popular": False},
            {"id": "REP_JATENG_04", "category": "kuliner", "title": "Lumpia Semarang Rebung Ebi", "secondary_title": "Kulit Renyah Isi Rebung Gurih Saus Bawang", "emoji": "🥟", "asset_key": "lumpia_semarang", "city_regency": "Semarang", "description": "Kuliner perpaduan Tionghoa-Jawa berisi tumisan rebung muda renyah, udang ebi, dan telur yang digoreng garing dicocol saus manis kental.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Lumpia", "Semarang"], "is_popular": True},
            {"id": "REP_JATENG_05", "category": "senjata", "title": "Keris Jawa Luk Sembilan Pamor Meteorit", "secondary_title": "Senjata Pusaka Spiritual Tempaan Empu Keraton", "emoji": "🗡️", "asset_key": "keris_jawa", "city_regency": "Surakarta", "description": "Bilah besi baja berpadu batu meteorit dengan luk kelokan sembilan berhulu ukir kayu kemuning lambang kesempurnaan derajat ksatria.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "Warisan Dunia UNESCO 2008", "tags": ["UNESCO", "Keris", "Senjata", "Pusaka"], "is_popular": False},
            {"id": "REP_JATENG_06", "category": "wastra", "title": "Batik Tulis Canting Sidomukti", "secondary_title": "Wastra Malam Canting Motif Pengantin Kebahagiaan", "emoji": "🧣", "asset_key": "batik_sidomukti", "city_regency": "Pekalongan", "description": "Kain batik tulis tradisional berhias motif gurda dan ornamen bangunan megah yang melambangkan pengharapan kemakmuran abadi bagi pengantin.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO 2009", "tags": ["UNESCO", "Batik", "Wastra", "Jateng"], "is_popular": False}
        ]
    },

    # 15 DI YOGYAKARTA
    {
        "code": "15_di_yogyakarta",
        "name": "DI Yogyakarta",
        "capital": "Yogyakarta",
        "island": "Jawa",
        "tribes": "Suku Jawa (Ngayogyakarta Hadiningrat, Kadipaten Pakualaman)",
        "languages": "Bahasa Jawa (Dialek Mataram / Gagrak Ngayogyakarta)",
        "motto": "Hamemayu Hayuning Bawana (Memperindah dan Menjaga Keselarasan Alam Semesta)",
        "subtitle": "Kawasan Sumbu Filosofi Yogyakarta Warisan UNESCO, kedigdayaan Keraton Kasultanan Ngayogyakarta Hadiningrat, kelezatan Gudeg Yu Djum manggar nangka manis, dan keanggunan busana Paes Ageng pengantin.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.7956,
        "lng": 110.3695,
        "philosophical_values": """Falsafah peradaban Mataram Islam bertumpu pada 'Sumbu Filosofi Garis Imajiner' yang menghubungkan Panggung Krapyak (kelahiran manusia), Keraton Yogyakarta (kehidupan dewasa bertahta kebajikan), Tugu Golong Gilig (persatuan hamba dan Gusti), hingga Puncak Gunung Merapi. Konsep kepemimpinan Raja berpegang pada 'Tahta untuk Rakyat' karya Sri Sultan Hamengku Buwono IX yang mendahulukan kemaslahatan rakyat jelata.""",
        "traditional_house": {
            "name": "Bangsal Pagelaran & Rumah Joglo Mangkurat Keraton",
            "structure": "Kompleks istana keraton kayu jati kolosal bertiang soko guru emas berukir lung-lungan dan motif mirong lambang Praja Cihna. Atap joglo lambang gantung bertingkat menjulang tinggi beratapkan sirap kayu ulin hitam kokoh menopang kubah tumpangsari sembilan tingkat.",
            "zoning": "Penataan hierarki kosmologis: Pelataran Alun-alun Utara dengan dua Pohon Beringin Kembar kurung (Kyai Wijayadaru dan Kyai Dewadaru), Bangsal Pagelaran (tempat sowan para abdi dalem), Siti Hinggil (singgasana tahta agung Sultan), Dalem Proboyekso (tempat penyimpanan pusaka keramat tombak dan keris keraton), dan Keputren (tempat kediaman para putri keraton).",
            "ornaments": "Ukir prada emas murni bermotif Mirong (kaligrafi huruf Arab Allah dan Muhammad berwujud ornamen sulur tanaman), motif Gunungan Kayon, dan warna sakral keraton Gula Klapa (merah putih) dan Pareanom (hijau muda kuning)."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Kebesaran Keraton Yogyakarta (Paes Ageng Jangan Menir & Siraman)",
            "stages": [
                {"name": "Majang Tarub & Siraman Jamasan", "desc": "Penyiapan pelaminan kamar pengantin dengan kain batik cinde dan siraman air tujuh sendang keraton oleh permaisuri dan para sesepuh darah biru."},
                {"name": "Upacara Midodareni & Nyantri", "desc": "Calon mempelai pria datang ke keraton untuk diperiksa adab santunnya (nyantri) tanpa boleh melihat calon mempelai wanita yang dipingit di kamar keputren."},
                {"name": "Akad Ijab Kabul di Masjid Gedhe Kauman", "desc": "Pengucapan akad nikah di hadapan Penghulu Kraton dengan saksi para pangeran dan abdi dalem berbusana pranakan."},
                {"name": "Upacara Panggih Temu Manten Paes Ageng", "desc": "Prosesi pertemuan kedua mempelai di Bangsal Magangan dengan ritual Balangan Gantal sirih, Wijik Dadi memecah telur, Pondongan (mempelai pria menggendong mempelai wanita di dada lambang perlindungan derajat), dan minum air dewandaru."}
            ],
            "dowry": "Seperangkat kain batik motif Parang Rusak Barong pesanan khusus Sultan, perhiasan intan berlian keraton, dan uang logam kencana.",
            "attire": "Mempelai wanita mengenakan busana Paes Ageng teragung: riasan dahi Paes Hitam Berbingkai Emas Prada Murni, alis tanduk rusa menjangan ranggah, cunduk mentul kencana sembilan tangkai emas, busana kemben dodot kampuh motif alas-alasan bertabur hewan hutan prada emas, kalung kelat bahu naga emas, dan pending gelang kano emas melingkar. Mempelai pria bertelanjang dada mengenakan dodot kampuh kain batik motif Parang Rusak Barong, celana cinde sutra merah, kalung ulur melati, mahkota Kuluk Kanigoro hitam keemasan, dan selipan Keris Kyai Jaka Piturun di pinggang."
        },
        "culinary": [
            {
                "name": "Gudeg Yu Djum Manggar Nangka Ndeso Sambal Krecek",
                "desc": "Olahan nangka muda (gori) atau putik bunga kelapa muda (manggar) yang dimasak perlahan dalam kuali tanah liat tebal selama 24 jam bersama santan kelapa tua kental, daun jati muda (pemberi warna merah kecokelatan alami), gula aren kelapa Kulon Progo, lengkuas, serai, dan bawang merah, disajikan bersama sambal goreng krecek kulit sapi pedas kenyal bertabur cabai rawit merah utuh, telur bebek bacem kecokelatan kenyal, tahu bacem, dan suwiran ayam kampung gurih opor kering.",
                "context": "Mahakarya kuliner manis gurih legendaris yang telah menjadi identitas kota budaya Yogyakarta sejak abad ke-18."
            },
            {
                "name": "Bakpia Pathok Kacang Hijau Asli",
                "desc": "Kue panggang bundar berkulit pastry tipis berlapis-lapis renyah berbahan tepung terigu dan minyak kelapa, berisi adonan kacang hijau kupas tumbuk halus manis gurih harum aroma vanila dan pandan, dipanggang di atas tungku arang oven bata kuno.",
                "context": "Oleh-oleh pusaka akulturasi Tionghoa-Jawa kampung Pathok sejak tahun 1948 yang melegenda."
            },
            {
                "name": "Sate Klatak Kambing Muda Jeruji Sepeda",
                "desc": "Potongan daging kambing muda empuk yang hanya dibumbui garam laut kasar dan sedikit bawang putih, ditusuk menggunakan batang jeruji besi ruji sepeda (agar panas merambat ke bagian dalam daging hingga matang merata tanpa gosong), dibakar di atas bara arang panas hingga berbunyi 'klatak-klatak', disajikan dengan kuah gulai encer gurih harum rempah.",
                "context": "Kuliner malam legendaris khas kawasan Jejeran Bantul yang digemari para pelancong."
            },
            {
                "name": "Wedang Uwuh Imogiri Rempah Daun Pala",
                "desc": "Minuman seduhan rempah hangat berwarna merah marun alami berbahan serutan kayu secang merah, daun kayu manis kering, daun pala, daun cengkeh, serai, jahe bakar geprek, dan gula batu kristal.",
                "context": "Minuman kesehatan penghangat tubuh para abdi dalem penjaga Makam Raja-Raja Mataram Imogiri di perbukitan dingin."
            }
        ],
        "arts": {
            "dance": "Tari Beksan Menak (tarian keprajuritan gagah ciptaan Sri Sultan Hamengku Buwono IX berdasarkan Serat Menak), Tari Golek Ayun-Ayun para dara ayu, dan Tari Bedhaya Semang.",
            "music": "Gamelan Kyai Kanyut Mesem dan Gamelan Sekati (gamelan sakral berlaras pelog besar yang hanya dibunyikan saat perayaan Maulid Nabi Grebeg Sekaten di halaman Masjid Gedhe).",
            "textile": "Batik Tulis Larangan Kasultanan (motif Parang Rusak Barong khusus Sultan, Parang Barong, Udan Liris, Semen Rama) yang dahulu hanya boleh dikenakan keluarga raja di dalam dinding benteng keraton.",
            "weapon": "Keris Kyai Joko Piturun (keris pusaka mahkota tanda pewaris tahta Kasultanan Yogyakarta), Tombak Kyai Pleret penakluk Arya Penangsang, dan Keris Kyai Kopek pusaka Sri Sultan HB I."
        },
        "opk_table": [
            {"no": 1, "cat": "arsitektur", "name": "Sumbu Filosofi Yogyakarta", "subtitle": "Garis Kosmologis Panggung Krapyak Keraton Tugu Merapi", "city": "Yogyakarta", "status": "Warisan Dunia UNESCO 2023"},
            {"no": 2, "cat": "kuliner", "name": "Gudeg Yu Djum Nangka Manggar", "subtitle": "Masak Perlahan 24 Jam Kuali Tanah Liat Daun Jati", "city": "Yogyakarta", "status": "WBTb Nasional"},
            {"no": 3, "cat": "baju", "name": "Busana Pengantin Paes Ageng", "subtitle": "Riasan Dahi Prada Emas Murni & Dodot Kampuh Keraton", "city": "Yogyakarta", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Wayang Kulit Purwa Gagrak Ngayogyakarta", "subtitle": "Mahakarya Seni Bayang Kulit Kerbau Tatah Sungging", "city": "Bantul", "status": "Warisan Dunia UNESCO 2003"},
            {"no": 5, "cat": "senjata", "name": "Keris Kyai Joko Piturun", "subtitle": "Pusaka Mahkota Lambang Pewaris Tahta Kasultanan", "city": "Yogyakarta", "status": "WBTb Nasional"},
            {"no": 6, "cat": "wastra", "name": "Batik Motif Larangan Parang Rusak", "subtitle": "Wastra Sakral Ciptaan Sultan Agung Hanyokrokusumo", "city": "Yogyakarta", "status": "Warisan Dunia UNESCO 2009"}
        ],
        "representations": [
            {"id": "REP_DIY_01", "category": "arsitektur", "title": "Sumbu Filosofi Yogyakarta UNESCO", "secondary_title": "Garis Kosmologis Suci Panggung Krapyak Keraton Tugu", "emoji": "🏛️", "asset_key": "sumbu_filosofi", "city_regency": "Yogyakarta", "description": "Garis imajiner penataan tata ruang keraton dan kota peninggalan Sri Sultan HB I yang merefleksikan daur lingkaran kehidupan manusia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Warisan Dunia UNESCO 2023", "tags": ["UNESCO", "Keraton", "Filosofi", "Yogyakarta"], "is_popular": True},
            {"id": "REP_DIY_02", "category": "kuliner", "title": "Gudeg Manggar & Nangka Yu Djum", "secondary_title": "Kuliner Ikonik Masak 24 Jam Kuali Tanah Liat", "emoji": "🍲", "asset_key": "gudeg_jogja", "city_regency": "Yogyakarta", "description": "Olahan nangka muda berpadu santan kelapa kental dan gula aren yang dimasak perlahan seharian penuh disajikan dengan krecek pedas gurih.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gudeg", "Jogja"], "is_popular": True},
            {"id": "REP_DIY_03", "category": "baju", "title": "Busana Pengantin Paes Ageng", "secondary_title": "Riasan Dahi Prada Emas & Kain Dodot Kampuh", "emoji": "👑", "asset_key": "paes_ageng", "city_regency": "Yogyakarta", "description": "Tata rias pengantin kebesaran keraton dengan ukiran dahi berbingkai serbuk emas prada murni dan kain batik dodot motif alas-alasan agung.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Paes Ageng", "Adat", "Jogja"], "is_popular": False},
            {"id": "REP_DIY_04", "category": "seni_pertunjukan", "title": "Wayang Kulit Gagrak Ngayogyakarta", "secondary_title": "Teater Bayang Kulit Kerbau Tatah Sungging Dalang", "emoji": "🎭", "asset_key": "wayang_kulit_jogja", "city_regency": "Bantul", "description": "Seni pewayangan wayang purwa berbahan kulit kerbau pahat sungging halus dengan lakon filsafat serat mahabarata ramayana.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Warisan Dunia UNESCO 2003", "tags": ["UNESCO", "Wayang Kulit", "Kesenian"], "is_popular": False},
            {"id": "REP_DIY_05", "category": "senjata", "title": "Keris Kyai Joko Piturun", "secondary_title": "Pusaka Mahkota Lambang Kedaulatan Sultan", "emoji": "🗡️", "asset_key": "keris_piturun", "city_regency": "Yogyakarta", "description": "Senjata pusaka berbilah pamor besi meteorit warisan Sultan Agung yang disematkan kepada putra mahkota penanda penerus tahta keraton.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris", "Keraton"], "is_popular": False},
            {"id": "REP_DIY_06", "category": "wastra", "title": "Batik Motif Parang Rusak Barong", "secondary_title": "Wastra Motif Larangan Kasultanan Jogja", "emoji": "🧣", "asset_key": "parang_rusak", "city_regency": "Yogyakarta", "description": "Kain batik bermotif ombak karang laut selatan ciptaan Sultan Agung berukuran besar delapan sentimeter yang dahulu eksklusif khusus Sultan.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO 2009", "tags": ["UNESCO", "Batik", "Parang Rusak"], "is_popular": False}
        ]
    },

    # 16 JAWA TIMUR
    {
        "code": "16_jawa_timur",
        "name": "Jawa Timur",
        "capital": "Surabaya",
        "island": "Jawa",
        "tribes": "Suku Jawa (Wetan, Mataraman), Madura, Tengger Bromo, Osing Banyuwangi",
        "languages": "Bahasa Jawa (Dialek Surabaya/Arekan, Malangan), Madura, Osing",
        "motto": "Jer Basuki Mawa Beya (Keberhasilan Menuntut Pengorbanan dan Kerja Keras)",
        "subtitle": "Kejayaan Imperium Kemaharajaan Majapahit pemersatu Nusantara, kedahsyatan topeng Reog Ponorogo Singo Barong, kuah hitam Rawon kluwek tertua di dunia, dan keindahan Tari Gandrung Banyuwangi.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.5361,
        "lng": 112.2384,
        "philosophical_values": """Jiwa masyarakat Jawa Timur terpatri dalam semboyan 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa' karya Mpu Tantular era Majapahit abad ke-14. Sikap kepribadian 'Arek Suroboyo' yang egaliter, terbuka, berani membela tanah air (resolusi jihad 10 November), berpadu dengan keteguhan spiritual masyarakat Tengger penjaga kawah Bromo dan etos kerja keras membara masyarakat Pulau Madura.""",
        "traditional_house": {
            "name": "Rumah Joglo Situbondo & Rumah Adat Tikel Balung Osing",
            "structure": "Rumah panggung kayu jati dengan konstruksi atap limasan joglo atau atap pelana bersusun tiga (Tikel Balung/Crocogan) khas Osing Banyuwangi. Menggunakan sistem pasak kayu purus knock-down tanpa paku yang kokoh meredam goncangan gempa vulkanik pegunungan Bromo-Semeru-Ijen.",
            "zoning": "Terbagi atas Ambihe (serambi luar penerima tamu), Bale (ruang tengah musyawarah keluarga), Jerumah (kamar tidur pribadi keluarga), serta Pawon (dapur perapian tempat merebus rawon). Di desa adat Tengger, rumah dibangun berdekatan menghadap kawah Bromo tanpa pagar pekarangan simbol keterbukaan persaudaraan.",
            "ornaments": "Pahatan ukiran kayu motif Surya Majapahit (lingkaran matahari delapan penjuru mata angin dewata nawasanga) serta lisplang bermotif sulur tanaman gajah oling khas Banyuwangi."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Pegon Surabaya & Manten Tebu Jawa Timur",
            "stages": [
                {"name": "Nontoni & Nglamar", "desc": "Penjajakan adat dan peminangan resmi dengan membawa seserahan pisang ayu raja dan kue lapis Surabaya."},
                {"name": "Malam Midodareni & Tarub", "desc": "Malam pembersihan calon pengantin diiringi doa restu keluarga besar dan tetua kampung."},
                {"name": "Akad Nikah & Upacara Panggih Pegon", "desc": "Prosesi pertemuan kedua mempelai akulturasi Jawa, Arab, dan Belanda dengan arak-arakan tetabuhan musik Hadrah shalawat."},
                {"name": "Temu Manten & Kacar-Kucur", "desc": "Prosesi adat pecah telur, balangan sirih, kacar-kucur pundi rezeki, dan sungkeman takzim kepada kedua orang tua."}
            ],
            "dowry": "Emas murni, uang belanja adat, kain sarung tenun sutra Madura, dan sepasang bibit pohon kelapa lambang tunas kehidupan baru.",
            "attire": "Mempelai mengenakan Busana Pengantin Pegon Surabaya (kebaya panjang beludru bersulam benang perak dipadu riasan dahi paes tipis dan cunduk mentul goyang beruntai melati) atau Pengantin Osing Banyuwangi (busana hitam bertabur emas dengan mahkota Omprok Gandrung bertatahkan permata dan sayap burung merak di kepala). Pengantin pria mengenakan jas jubah beludru kancing emas, kain samping batik motif Gajah Oling, dan penutup kepala Odheng Madura berujung tegak."
        },
        "culinary": [
            {
                "name": "Rawon Daging Sapi Kluwek Hitam Surabaya",
                "desc": "Sup daging sapi tertua di dunia yang telah tercatat dalam Prasasti Taji (901 M) dengan sebutan 'Rarawwan'. Potongan daging sapi sandung lamur berlemak empuk yang dimasak dalam kuah kaldu hitam pekat gurih berbumbu rempah fermentasi biji kluwek hitam matang, bawang merah, serai, daun jeruk purut, lengkuas, dan jahe, disajikan mengepul panas bersama sepiring nasi putih, taoge pendek mentah segar, telur bebek asin gurih masir, sambal terasi cabai rawit pedas, dan kerupuk udang renyah.",
                "context": "Dinobatkan sebagai Sup Terlezat di Dunia versi TasteAtlas yang menjadi identitas kebanggaan kuliner Jawa Timur."
            },
            {
                "name": "Rujak Cingur Lidah Sapi Saus Petis Udang",
                "desc": "Campuran potongan cingur (tulang rawan hidung dan bibir sapi) kenyal empuk yang direbus bersama aneka sayuran rebus (kangkung, tauge, kacang panjang), mentimun iris, krai, bendoyo, tahu goreng, dan tempe, disiram saus petis udang hitam pekat gurih yang diulek bersama kacang tanah sangrai, pisang batu klutuk muda parut, terasi, asam jawa, dan cabai rawit pedas, disajikan bersama kerupuk putih.",
                "context": "Kuliner legendaris rakyat Surabaya sejak era pelabuhan Ujung Galuh."
            },
            {
                "name": "Bebek Sinjay Madura Bumbu Rempah Bebek Serundeng",
                "desc": "Daging bebek lokal muda yang dimarinasi bumbu pekat bawang putih, ketumbar, lengkuas, dan serai, digoreng garing keemasan dengan daging yang tetap sangat juicy lembut, disajikan bertabur remahan bumbu serundeng rempah gurih renyah dan sambal pencit mangga muda asam pedas menyengat.",
                "context": "Ikon kuliner pulau garam Madura di Bangkalan yang menjadi destinasi wisata kuliner nasional."
            },
            {
                "name": "Pecel Madiun Pincuk Daun Pisang",
                "desc": "Rebusan sayur-mayur segar (daun bayam, kenikir, kacang panjang, tauge, bunga turi putih, daun kembang turi) yang disiram sambal saus kacang tanah sangrai giling beraroma kencur pedas manis gurih, disajikan di atas pincuk daun pisang dengan rempeyek kacang tanah renyah berdaun jeruk purut.",
                "context": "Sarapan legendaris penuh gizi masyarakat mataraman Jawa Timur."
            }
        ],
        "arts": {
            "dance": "Reog Ponorogo (UNESCO Warisan Budaya Takbenda Dunia berupa tarian kolosal singo barong bermahkota bulu merak raksasa seberat 50 kg yang diangkat hanya dengan gigitan gigi penari Warok), Tari Gandrung Banyuwangi persembahan Dewi Sri, dan Tari Remo pembuka perhelatan ludruk.",
            "music": "Alat Musik Terompet Selompret Reog meliuk nyaring, Kendang Reog, Angklung Banyuwangi bernada pelog, dan orkes Patrol kentongan bambu.",
            "textile": "Batik Tulis Madura (warna menyala merah cabai, biru tua, hijau daun motif Gentongan berpewarna alami tahan puluhan tahun), Batik Gajah Oling Banyuwangi, dan Tenun Ikat Tuban gedogan kapas murni.",
            "weapon": "Celurit Madura (senjata tajam melengkung bulan sabit lambang harga diri ksatria Madura), Keris Majapahit berpamor beras wutah, dan Belati Penatas."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Reog Ponorogo Singo Barong", "subtitle": "Mahkota Bulu Merak Raksasa 50 Kg Gigitan Gigi", "city": "Ponorogo", "status": "Kandidat Warisan Dunia UNESCO"},
            {"no": 2, "cat": "kuliner", "name": "Rawon Daging Sapi Kluwek", "subtitle": "Sup Daging Sapi Kuah Hitam Tertua di Dunia (901 M)", "city": "Surabaya", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Gandrung Banyuwangi", "subtitle": "Tarian Pemujaan Dewi Sri Bermahkota Omprok Emas", "city": "Banyuwangi", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Celurit Sakral Madura", "subtitle": "Bilah Melengkung Bulan Sabit Pembela Kehormatan", "city": "Bangkalan", "status": "WBTb Nasional"},
            {"no": 5, "cat": "arsitektur", "name": "Situs Trowulan Ibu Kota Majapahit", "subtitle": "Arsitektur Bata Merah Candi Bajang Ratu Tikus", "city": "Mojokerto", "status": "WBTb Nasional"},
            {"no": 6, "cat": "wastra", "name": "Batik Tulis Gentongan Madura", "subtitle": "Wastra Warna Menyala Rendaman Gentong Alami", "city": "Pamekasan", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_JATIM_01", "category": "seni_pertunjukan", "title": "Reog Ponorogo Singo Barong", "secondary_title": "Tarian Singa Bermahkota Bulu Merak 50 Kg", "emoji": "🦁", "asset_key": "reog_ponorogo", "city_regency": "Ponorogo", "description": "Kesenian akrobatik kolosal di mana sang penari mengangkat topeng kepala singa berhias bulu merak seberat 50 kg hanya dengan kekuatan gigitan gigi.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Reog", "Ponorogo", "Kesenian", "Budaya"], "is_popular": True},
            {"id": "REP_JATIM_02", "category": "kuliner", "title": "Rawon Daging Sapi Kluwek", "secondary_title": "Sup Daging Kuah Hitam Rempah Tertua di Dunia", "emoji": "🍲", "asset_key": "rawon_surabaya", "city_regency": "Surabaya", "description": "Sup daging sapi berkuah hitam pekat kluwek yang dinobatkan sebagai sup terenak di dunia versi TasteAtlas dengan sejarah sejak era abad ke-10.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Rawon", "Surabaya"], "is_popular": True},
            {"id": "REP_JATIM_03", "category": "seni_pertunjukan", "title": "Tari Gandrung Banyuwangi", "secondary_title": "Tarian Anggun Persembahan Dewi Kemakmuran Padi", "emoji": "💃", "asset_key": "gandrung_banyuwangi", "city_regency": "Banyuwangi", "description": "Tarian sakral masyarakat Osing dengan mahkota mahkota omprok keemasan yang mengekspresikan rasa syukur atas berkah panen raya bumi.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Gandrung", "Banyuwangi"], "is_popular": False},
            {"id": "REP_JATIM_04", "category": "senjata", "title": "Celurit Sakral Madura", "secondary_title": "Bilah Melengkung Bulan Sabit Pembela Martabat", "emoji": "🗡️", "asset_key": "celurit_madura", "city_regency": "Bangkalan", "description": "Senjata tajam melengkung berbentuk bulan sabit bertuah karya pandai besi Madura yang menjadi simbol kejantanan dan pembela kehormatan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Celurit", "Madura"], "is_popular": False},
            {"id": "REP_JATIM_05", "category": "arsitektur", "title": "Gapura Bajang Ratu Majapahit", "secondary_title": "Pintu Gerbang Paduraksa Bata Merah Trowulan", "emoji": "🏛️", "asset_key": "gapura_bajang_ratu", "city_regency": "Mojokerto", "description": "Arsitektur gerbang bata merah abad ke-14 beratap tumpang bersayap peninggalan kemaharajaan Majapahit lambang pintu masuk suci.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Majapahit", "Trowulan"], "is_popular": False},
            {"id": "REP_JATIM_06", "category": "wastra", "title": "Batik Tulis Gentongan Madura", "secondary_title": "Wastra Warna Menyala Rendaman Gentong Alami", "emoji": "🧣", "asset_key": "batik_madura", "city_regency": "Pamekasan", "description": "Batik tulis berani warna menyala merah dan biru yang direndam dalam gentong tanah liat selama berbulan-bulan menghasilkan warna abadi.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Batik Madura", "Gentongan"], "is_popular": False}
        ]
    }
]
'''

with open(JAWA_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {JAWA_FILE} with 6 provinces.")
