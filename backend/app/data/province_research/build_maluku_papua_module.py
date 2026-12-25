# -*- coding: utf-8 -*-
import os

MALUKU_PAPUA_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "maluku_papua.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Maluku & Papua (8 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

MALUKU_PAPUA_PROVINCES = [
    # 31 MALUKU
    {
        "code": "31_maluku",
        "name": "Maluku",
        "capital": "Ambon",
        "island": "Maluku",
        "tribes": "Suku Ambon, Kei, Tanimbar, Seram (Alifuru), Buru, Banda",
        "languages": "Bahasa Melayu Ambon, Kei, Tanimbar, Alune",
        "motto": "Lawamena Haulala (Maju Terus Pantang Mundur Menyingsingkan Fajar Kemenangan)",
        "subtitle": "Kepulauan rempah pala dan cengkeh pusaka bumi, tradisi persaudaraan sejati Pela Gandong, Rumah Baileo tiang kayu terbuka tanpa dinding, kesegaran Papeda ikan kuah kuning, dan tabuhan Tifa totobuang.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.2385,
        "lng": 130.1453,
        "philosophical_values": """Falsafah peradaban kepulauan Maluku berakar pada persaudaraan abadi 'Pela Gandong' (ikatan sumpah darah persaudaraan sejati antardesa lintas agama Islam dan Kristen yang saling tolong menolong tanpa batas pamrih). Dipadukan semboyan kebersamaan 'Potong di kuku rasa di daging, ale rasa beta rasa' (penderitaan saudaramu adalah penderitaanku jua) dan kearifan adat laut 'Sasi' (larangan adat memanen hasil laut dan hutan sebelum masa matang demi kelestarian alam).""",
        "traditional_house": {
            "name": "Rumah Baileo (Balai Pertemuan Adat Maluku)",
            "structure": "Rumah panggung kayu terbuka kolosal tanpa dinding penutup sama sekali yang ditopang oleh 9 tiang kayu penyangga di sisi kiri dan kanan (mencerminkan persekutuan adat Siwa Lima: sembilan dan lima negeri bersaudara). Berdiri kokoh di atas pondasi batu alam tanpa sebatang paku besi.",
            "zoning": "Ruang terbuka luas tanpa sekat pembatas melambangkan musyawarah mufakat yang transparan tanpa rahasia di hadapan para tetua adat dan arwah leluhur. Di pelataran pintu masuk berdiri Batu Pamali (batu monolit suci tempat meletakkan sesaji persembahan kepada roh leluhur penjaga negeri).",
            "ornaments": "Ukir pahat kayu bermotif sepasang Ayam Jantan mengapit matahari terbit di atap bubungan (simbol keberanian ksatria menyongsong fajar kemenangan) dan ukiran anjing penjaga tanah ulayat."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Pela Gandong & Mas Kawin Harta Belis Maluku",
            "stages": [
                {"name": "Masuk Minta & Bawa Sirih Pinang", "desc": "Keluarga pria bertamu resmi membawa buah tangan sirih pinang dalam carana perak dan kue-kue tradisional khas Ambon."},
                {"name": "Penyerahan Mas Kawin Harta Belis", "desc": "Pemberian mahar adat Belis berupa piring keramik Tiongkok kuno (piring belang), gong perunggu, dan kain tenun Tanimbar."},
                {"name": "Prosesi Kain Gandong", "desc": "Kedua mempelai diselimuti selembar kain panjang tenun sutra Gandong oleh para tetua adat diiringi lantunan nyanyian Hena Masa Waja mendoakan persaudaraan abadi."},
                {"name": "Pemberkatan & Tari Katreji Pengantin", "desc": "Pemberkatan nikah suci di rumah ibadah disusul pesta dansa pergaulan Katreji yang riang gembira berpadu tiupan suling bambu."}
            ],
            "dowry": "Harta Belis berupa piring porselen antik Tiongkok, uang perak kuno, kain tenun ikat Tanimbar, dan perhiasan emas murni.",
            "attire": "Mempelai wanita mengenakan Baju Cele (baju kurung kain merah motif kotak-kotak kecil keemasan berpadu kebaya putih renda eropa, kain sarung tenun ikat Tanimbar motif tais matan, konde cepol berhias empat tusuk kembang goyang emas melati, dan selop beludru). Pengantin pria mengenakan jas Baniang beludru hitam panjang berkancing kuningan emas, kemeja putih berkerah tinggi, celana pantalon hitam, selempang kain tenun merah di bahu, dan penutup kepala ikat kain adat."
        },
        "culinary": [
            {
                "name": "Papeda Kenyal Kuah Kuning Ikan Cakalang Pala Banda",
                "desc": "Olahan pati sagu basah murni segar yang disiram air mendidih panas bergolak lalu diaduk cepat menggunakan sepasang sumpit kayu (gata-gata) hingga menjadi bubur bening kenyal transparan yang elastis lembut, disajikan hangat disiram kuah ikan cakalang atau tongkol segar kuah kuning rempah kunyit asam belimbing wuluh, daun kemangi harum, dan parutan biji pala Banda asli yang semerbak gurih.",
                "context": "Makanan pokok purba pemersatu masyarakat kepulauan rempah Maluku."
            },
            {
                "name": "Ikan Asar Asap Bambu Sambal Colo-Colo",
                "desc": "Ikan cakalang atau tongkol segar utuh yang dijepit bilah bambu lalu diasap perlahan di atas perapian sabut kelapa selama 4 jam hingga kering kecokelatan matang beraroma asap gurih, disajikan dengan cocolan sambal colo-colo mentah (irisan cabai rawit pedas, tomat hijau, bawang merah, daun kemangi, kecap manis, dan perasan jeruk limau kasturi).",
                "context": "Kuliner khas nelayan pesisir Teluk Ambon dan Pulau Haruku."
            },
            {
                "name": "Kohu-Kohu Sayuran Parutan Kelapa Ikan Cakalang Suwir",
                "desc": "Campuran sayuran mentah segar (kacang panjang iris halus, tauge pendek, daun kemangi wangi, mentimun iris) berpadu suwiran daging ikan cakalang asap gurih dan parutan kelapa muda yang dibumbui bawang merah, cabai rawit pedas, dan perasan air jeruk nipis.",
                "context": "Urapan khas Maluku penambah vitalitas yang sangat segar bergizi tinggi."
            },
            {
                "name": "Kue Bagea Kenari Sagu Panggang",
                "desc": "Kue kering tradisional berbentuk bulat renyah berbahan tepung sagu murni, gula aren, kayu manis, biji pala bubuk, dan cincangan kacang kenari gurih melimpah, dipanggang kering hingga harum wangi rempah.",
                "context": "Oleh-oleh pusaka kepulauan rempah teman minum kopi rarobang."
            }
        ],
        "arts": {
            "dance": "Tari Cakalele (tarian perang ksatria Maluku memegang parang tajam dan perisai salawaku berhias kulit kerang dengan hentakan kaki bertenaga diiringi tabuhan tifa cepat membakar semangat kepahlawanan Pattimura), Tari Lenso saputangan sutra para dara ayu, dan Tari Saureka-Reka lompat bambu.",
            "music": "Alat Musik Totobuang (ensemble deretan gong kecil perunggu berlaras diatonis bernada riang) berpadu Tifa perkusi tabuh kayu, dan orkes Suling Bambu Ambon tiup.",
            "textile": "Tenun Ikat Tanimbar (kain tenun ikat bernilai seni tinggi bermotif Tais Matan burung elang laut, motif Bunga Anggrek, dan motif Perahu Penjelajah) dengan pewarna alami akar mengkudu.",
            "weapon": "Parang Salawaku (senjata perang pusaka ksatria Maluku berbilah pedang besi baja panjang tajam berpasangan dengan perisai kayu Salawaku berbentuk ramping berhias tatahan kulit kerang mutiara purba)."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Perang Ksatria Cakalele", "subtitle": "Tarian Ksatria Parang Salawaku Semangat Pattimura", "city": "Ambon", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Papeda Kuah Kuning Pala Banda", "subtitle": "Pati Sagu Kenyal Kuah Ikan Kunyit Biji Pala Asli", "city": "Banda", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Baileo Terbuka Adat", "subtitle": "Balai Pertemuan Sembilan Tiang Siwa Lima Tanpa Dinding", "city": "Saparua", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Parang Salawaku Kulit Kerang", "subtitle": "Pedang Baja & Perisai Ramping Bertatahkan Mutiara", "city": "Ambon", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Tenun Ikat Pusaka Tanimbar", "subtitle": "Wastra Tenun Motif Tais Matan Pewarna Alami", "city": "Kepulauan Tanimbar", "status": "WBTb Nasional"},
            {"no": 6, "cat": "alat_musik", "name": "Ansambel Tifa Totobuang", "subtitle": "Gong Perunggu Diatonis & Perkusi Tabuh Kayu", "city": "Ambon", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_MALUKU_01", "category": "seni_pertunjukan", "title": "Tari Perang Ksatria Cakalele", "secondary_title": "Tarian Ksatria Parang Salawaku Kobaran Pattimura", "emoji": "⚔️", "asset_key": "tari_cakalele", "city_regency": "Ambon", "description": "Tarian perang ksatria Maluku memegang pedang parang tajam dan perisai salawaku bertatahkan mutiara dengan hentakan kaki bertenaga penuh kobaran jiwa patriot.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Cakalele", "Pattimura", "Maluku"], "is_popular": True},
            {"id": "REP_MALUKU_02", "category": "kuliner", "title": "Papeda Kuah Kuning Pala Banda", "secondary_title": "Pati Sagu Kenyal Kuah Ikan Rempah Biji Pala Asli", "emoji": "🍲", "asset_key": "papeda_ambon", "city_regency": "Banda", "description": "Kuliner pokok purba pati sagu kenyal yang digulung dengan sumpit gata-gata disiram kuah ikan kuning beraroma pala kepulauan Banda.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Papeda", "Pala Banda", "Maluku"], "is_popular": True},
            {"id": "REP_MALUKU_03", "category": "arsitektur", "title": "Rumah Adat Baileo Siwa Lima", "secondary_title": "Balai Panggung Kayu Terbuka Sembilan Tiang Penyangga", "emoji": "🏛️", "asset_key": "rumah_baileo", "city_regency": "Saparua", "description": "Rumah adat panggung kayu tanpa dinding penutup tempat musyawarah adat terbuka di hadapan batu pamali suci penjaga negeri.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Baileo", "Siwa Lima"], "is_popular": False},
            {"id": "REP_MALUKU_04", "category": "senjata", "title": "Parang Salawaku Kulit Kerang", "secondary_title": "Pedang Baja & Perisai Kayu Ramping Bertatah Mutiara", "emoji": "🗡️", "asset_key": "parang_salawaku", "city_regency": "Ambon", "description": "Senjata perang pusaka sepasang pedang parang panjang tajam dan perisai kayu salawaku berhiaskan tatahan kulit kerang mutiara laut purba.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Salawaku", "Parang"], "is_popular": False},
            {"id": "REP_MALUKU_05", "category": "wastra", "title": "Tenun Ikat Pusaka Tanimbar", "secondary_title": "Kain Tenun Tradisional Motif Tais Matan Rajawali", "emoji": "🧣", "asset_key": "tenun_tanimbar", "city_regency": "Kepulauan Tanimbar", "description": "Kain tenun ikat bermutu tinggi karya perempuan Tanimbar dengan motif burung elang rajawali laut berpewarna alami akar mengkudu merah tua.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Tanimbar", "Ikat"], "is_popular": False},
            {"id": "REP_MALUKU_06", "category": "alat_musik", "title": "Ansambel Tifa Totobuang", "secondary_title": "Gong Perunggu Diatonis & Perkusi Tabuh Kayu", "emoji": "🥁", "asset_key": "tifa_totobuang", "city_regency": "Ambon", "description": "Perpaduan harmonis alunan melodi barisan gong perunggu kecil totobuang dengan hentakan ritmis perkusi kendang tifa pengiring tarian adat.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Totobuang", "Tifa"], "is_popular": False}
        ]
    },

    # 32 MALUKU UTARA
    {
        "code": "32_maluku_utara",
        "name": "Maluku Utara",
        "capital": "Sofifi",
        "island": "Maluku",
        "tribes": "Suku Ternate, Tidore, Makian, Galela, Tobelo, Sahu, Sula",
        "languages": "Bahasa Ternate, Tidore, Tobelo, Galela, Sahu",
        "motto": "Marimoi Ngone Futuru (Bersatu Kita Kuat dan Kokoh Tak Tergoyahkan)",
        "subtitle": "Kecemerlangan Empat Kesultanan Moloku Kie Raha, arsitektur Rumah Sasadu Sahu beratap enam arah angin, kelezatan Gohu Ikan tuna mentah segar Ternate, dan tarian perang Soya-Soya.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": 1.5709,
        "lng": 127.8088,
        "philosophical_values": """Falsafah peradaban Moloku Kie Raha bertumpu pada persekutuan empat kesultanan pilar gunung berapi: Ternate, Tidore, Bacan, dan Jailolo. Menjunjung tinggi adab kepemimpinan berlandaskan syariat 'Kolano Ma Gam Ma Doro' (Pemerintahan untuk kemakmuran rakyat negeri) serta etos keberanian patriotik Sultan Baabullah menolak penjajahan bangsa asing demi kedaulatan rempah cengkeh tanah air.""",
        "traditional_house": {
            "name": "Rumah Sasadu (Suku Sahu Halmahera) & Kedaton Kesultanan Ternate",
            "structure": "Rumah panggung kayu terbuka kolosal suku Sahu tanpa dinding penutup dengan atap rumbia melengkung rendah yang memiliki enam pintu masuk (melambangkan keterbukaan menerima tetamu dari enam penjuru mata angin). Tiang-tiang kayu bulat berdiri di atas umpak batu tanpa sebutir paku besi.",
            "zoning": "Ruang pertemuan terbuka luas tempat menggelar perayaan pesta panen adat Orom Sasadu. Bagian bubungan atap dihiasi ornamen sepasang perahu kayu Kagunga menghadap ke laut dan darat lambang peradaban maritim dan agraris yang seimbang.",
            "ornaments": "Pahatan ukir kayu bermotif sulur tanaman cengkeh dan pala, lambang bintang sembilan, dan bendera kesultanan berkepala dua."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Kesultanan Ternate Tidore & Tradisi Joko Kaha",
            "stages": [
                {"name": "Batusasa & Melamar", "desc": "Utusan keluarga pria membawa tepak sirih bertudung kain songket kuning emas ke rumah kediaman wanita."},
                {"name": "Akad Ijab Nikah di Masjid Kesultanan", "desc": "Pengucapan akad nikah sakral di hadapan imam kesultanan disaksikan para Bobato adat berbusana jubah kebesaran."},
                {"name": "Tradisi Joko Kaha (Menginjak Tanah Keraton)", "desc": "Mempelai wanita dipandu menginjak rumput tanah keraton di atas piring porselen dan dibasuh air wangi kembang mawar melati sebagai simbol penerimaan resmi keluarga bangsawan."},
                {"name": "Duduk Bersanding Busana Manjojo", "desc": "Kedua pengantin bersanding di pelaminan berhias tirai sutra emas diiringi alunan musik Cikiry rebana kesultanan."}
            ],
            "dowry": "Uang belanja adat (mahar doi balanja), perhiasan emas kencana murni, kain tenun Pualam Ternate, dan sepohon cengkeh pusaka.",
            "attire": "Mempelai wanita mengenakan Busana Pengantin Manjojo (baju kurung beludru ungu atau merah tua bertabur sulaman benang emas tekat motif pucuk cengkeh, mahkota Bidadari Boki bertatah intan permata berkilau, kalung rantai bertingkat sembilan, dan pending emas di pinggang). Pengantin pria mengenakan jas jubah beludru merah kancing emas, celana panjang sutra, penutup kepala Tuala Lipat emas bertanduk, dan selipan Keris Ternate berhulu perak di pinggang."
        },
        "culinary": [
            {
                "name": "Gohu Ikan Tuna Mentah Segar (Sashimi Ternate)",
                "desc": "Potongan dadu daging ikan tuna atau cakalang laut segar mentah yang baru ditangkap nelayan, dilumuri garam laut murni dan perasan air jeruk lemon cui (jeruk kunci) yang mematangkan serat daging secara kimiawi alami, dicampur irisan bawang merah segar, cabai rawit pedas, dan daun kemangi wangi, lalu disiram minyak kelapa kelentik panas mendidih dan ditaburi kacang kenari panggang cincang gurih renyah.",
                "context": "Mahakarya kuliner ikan mentah legendaris Ternate yang sangat segar tanpa bau amis sama sekali."
            },
            {
                "name": "Popeda Ikan Kakap Merah Kuah Rempah Cengkeh",
                "desc": "Pati sagu basah kenyal yang digulung dengan sumpit bambu, disiram kuah kuning kaldu ikan kakap merah segar berbumbu kunyit, daun jeruk, serai, belimbing wuluh, dan sedikit aroma cengkeh Ternate yang hangat gurih.",
                "context": "Makanan pokok adat perjamuan perayaan hari besar di kedaton kesultanan."
            },
            {
                "name": "Halua Kenari Gula Aren Legit",
                "desc": "Kudapan manis tradisional berbahan biji kacang kenari pilihan gurih yang disangrai, lalu diselimuti lelehan karamel gula aren batok pekat mendidih hingga mengering mengkristal renyah harum.",
                "context": "Oleh-oleh pusaka khas Halmahera dan Ternate."
            },
            {
                "name": "Ayam Panggang Bumbu Kenari Santan Gurih",
                "desc": "Ayam kampung utuh yang dibakar di atas bara arang, lalu dimasak dalam kuah santan kelapa kental berpadu pasta kacang kenari giling halus, serai, kunyit, dan cabai rawit pedas.",
                "context": "Hidangan kehormatan menyambut tamu istimewa keluarga kerajaan."
            }
        ],
        "arts": {
            "dance": "Tari Soya-Soya (tarian perang heroik ksatria Ternate ciptaan Sultan Baabullah merayakan kemenangan mengusir penjajah Portugis dari Benteng Kastela tahun 1575, dibawakan puluhan pemuda membawa perisai salawaku berhias daun kelapa kencana dan pedang kayu sambil melompat energik), Tari Legu Sahu pesta panen, dan Tari Lalayon asmara muda-mudi.",
            "music": "Alat Musik Cikiry (rebana tabuh khas Ternate berbingkai kayu bulat kulit kambing), Gong perunggu kesultanan, dan tiupan Serunai bambu.",
            "textile": "Tenun Pualam Ternate (kain tenun sutra halus bermotif Bunga Cengkeh, motif Buah Pala, dan motif Perahu Juanga Kesultanan) berpewarna alami kayu mangrove.",
            "weapon": "Parang Salawaku Maluku Utara (pedang panjang tajam ksatria kesultanan berpadu perisai kayu salawaku bertatahkan cangkang mutiara laut Halmahera)."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Perang Heroik Soya-Soya", "subtitle": "Tarian Kemenangan Sultan Baabullah Mengusir Penjajah", "city": "Ternate", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Gohu Ikan Tuna Mentah Segar", "subtitle": "Sashimi Ikan Laut Minyak Kelapa Panas Kacang Kenari", "city": "Ternate", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Sasadu Suku Sahu", "subtitle": "Balai Adat Atap Rumbia 6 Pintu Perahu Kagunga", "city": "Halmahera Barat", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Parang Salawaku Mutiara Halmahera", "subtitle": "Senjata Pusaka Ksatria Kesultanan Moloku Kie Raha", "city": "Tidore", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Tenun Pualam Cengkeh Ternate", "subtitle": "Tenun Sutra Motif Bunga Cengkeh Buah Pala Alami", "city": "Ternate", "status": "WBTb Nasional"},
            {"no": 6, "cat": "baju", "name": "Busana Pengantin Manjojo Kesultanan", "subtitle": "Mahkota Bidadari Boki Beludru Ungu Sulam Emas", "city": "Tidore", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_MALUT_01", "category": "seni_pertunjukan", "title": "Tari Perang Heroik Soya-Soya", "secondary_title": "Tarian Kemenangan Sultan Baabullah Mengusir Penjajah", "emoji": "⚔️", "asset_key": "tari_soyasoya", "city_regency": "Ternate", "description": "Tarian perang ksatria Ternate ciptaan Sultan Baabullah merayakan kemenangan merebut benteng pertahanan penjajah dengan atraksi perisai salawaku.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Soya Soya", "Ternate", "Malut"], "is_popular": True},
            {"id": "REP_MALUT_02", "category": "kuliner", "title": "Gohu Ikan Tuna Mentah Ternate", "secondary_title": "Sashimi Tuna Segar Minyak Kelapa Panas Kenari", "emoji": "🐟", "asset_key": "gohu_ikan", "city_regency": "Ternate", "description": "Kuliner ikan tuna segar mentah yang dimatangkan perasan jeruk lemon cui disiram minyak kelapa panas dan taburan kacang kenari sangrai gurih.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gohu Ikan", "Ternate"], "is_popular": True},
            {"id": "REP_MALUT_03", "category": "arsitektur", "title": "Rumah Adat Sasadu Suku Sahu", "secondary_title": "Balai Panggung Enam Pintu Masuk Perahu Kagunga", "emoji": "🏛️", "asset_key": "rumah_sasadu", "city_regency": "Halmahera Barat", "description": "Balai pertemuan adat kayu tanpa dinding beratap rumbia melengkung dengan enam pintu masuk penanda persaudaraan terbuka suku Sahu Halmahera.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Sasadu", "Halmahera"], "is_popular": False},
            {"id": "REP_MALUT_04", "category": "senjata", "title": "Parang Salawaku Halmahera", "secondary_title": "Bilah Baja Pedang & Perisai Bertatah Cangkang Mutiara", "emoji": "🗡️", "asset_key": "salawaku_malut", "city_regency": "Tidore", "description": "Senjata perang pusaka kesultanan berupa pedang tajam dan perisai kayu ramping berhiaskan tatahan cangkang kerang mutiara laut purba.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Salawaku", "Tidore"], "is_popular": False},
            {"id": "REP_MALUT_05", "category": "wastra", "title": "Tenun Pualam Cengkeh Ternate", "secondary_title": "Wastra Tenun Sutra Motif Bunga Cengkeh Pala Alami", "emoji": "🧣", "asset_key": "tenun_ternate", "city_regency": "Ternate", "description": "Kain tenun sutra tradisional bermotif rempah cengkeh dan buah pala yang ditenun dengan alat tenun gedogan kayu menggunakan pewarna alami.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Ternate", "Cengkeh"], "is_popular": False},
            {"id": "REP_MALUT_06", "category": "baju", "title": "Busana Pengantin Manjojo Kesultanan", "secondary_title": "Mahkota Bidadari Boki Beludru Ungu Sulam Emas", "emoji": "👑", "asset_key": "busana_manjojo", "city_regency": "Tidore", "description": "Pakaian adat pengantin kebesaran permaisuri dengan mahkota Bidadari Boki emas bertatahkan intan permata dan jubah beludru sulaman emas tekat.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Busana", "Manjojo", "Kesultanan"], "is_popular": False}
        ]
    },

    # 33 PAPUA
    {
        "code": "33_papua",
        "name": "Papua",
        "capital": "Jayapura",
        "island": "Papua",
        "tribes": "Suku Sentani, Nafri, Tobati, Enggros, Biak, Waropen",
        "languages": "Bahasa Sentani, Biak, Tobati, Melayu Papua",
        "motto": "Karya Swabakhi (Membangun Negeri dengan Kekuatan Sendiri)",
        "subtitle": "Keindahan Danau Sentani berlatar Pegunungan Cycloop, arsitektur Rumah Kariwari kerucut segi delapan inisiasi pemuda, tradisi makan bersama Papeda Ikan Gabus danau, dan getaran Tifa berukir biawak.",
        "bg_image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.2699,
        "lng": 138.0804,
        "philosophical_values": """Falsafah peradaban masyarakat suku Sentani dan pesisir utara Papua berpusat pada kepemimpinan adat 'Ondoafi' (kepala suku tertinggi penjaga tanah ulayat, danau, dan kedamaian warganya). Mengedepankan filosofi 'Satu Tungku Tiga Batu' (simbol kerukunan tiga pilar: Adat, Agama, dan Pemerintah) serta persaudaraan tulus dalam tradisi makan papeda bersama dalam satu wadah helai sempe.""",
        "traditional_house": {
            "name": "Rumah Adat Kariwari (Suku Sentani & Tobati)",
            "structure": "Rumah panggung kayu bertiang pancang di tepian Danau Sentani dengan bentuk atap kerucut menjulang tinggi limas segi delapan setinggi 20 hingga 30 meter. Seluruh konstruksi dibangun dari batang kayu besi nibung, bambu hutan, dan atap anyaman daun sagu kering tanpa paku besi.",
            "zoning": "Memiliki tiga tingkatan lantai sakral: Lantai 1 (tempat pelatihan keterampilan berburu, memahat patung kayu, dan membuat senjata busur bagi remaja pria), Lantai 2 (tempat tidur dan ruang pertemuan khusus para tetua adat Ondoafi), serta Lantai 3 teratas (ruang mediasi spiritual suci memohon perlindungan kepada roh leluhur). Khusus diperuntukkan bagi pemuda yang memasuki masa inisiasi kedewasaan.",
            "ornaments": "Puncak atap dihiasi ukiran kayu Burung Cenderawasih bertengger dan dinding kulit kayu pohon Khombow berlukiskan motif ikan dan danau."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Suku Sentani & Mas Kawin Tomako Batu Pusaka",
            "stages": [
                {"name": "Penjajakan Adat & Bawa Pinang Sirih", "desc": "Utusan keluarga pria mendatangi kediaman wanita membawa talam sirih pinang dan manik-manik kaca purba."},
                {"name": "Pembayaran Mahar Mas Kawin Tomako Batu", "desc": "Penyerahan mas kawin adat bernilai sakral sangat tinggi berupa batu pusaka kapak batu giok hijau (Tomako Batu), piring keramik Tiongkok kuno (piring gantung), manik-manik kaca purba, dan puluhan karung pati sagu murni."},
                {"name": "Ritus Tokok Sagu & Pemberkatan Ondoafi", "desc": "Kedua mempelai membelah dan mengaduk adonan sagu bersama di hadapan Ondoafi disaksikan seluruh warga suku kampung."},
                {"name": "Tarian Persahabatan Yospan Pengantin", "desc": "Pesta perayaan adat diiringi alunan petikan gitar betot akustik dan tarian Yospan massal melompat ritmis penuh sukacita."}
            ],
            "dowry": "Tomako Batu (batu pusaka hijau berbentuk mata kapak kapur berharga sangat mahal), piring antik porselen Tiongkok dinasti Ming, manik-manik kaca purba, dan babi adat.",
            "attire": "Pengantin pria mengenakan Koteka labu air berhias bulu burung kasuari, rumbai-rumbai serat kulit kayu melinjo di pinggang, kalung taring babi hutan melingkar di dada, hiasan kepala mahkota bulu burung cenderawasih kuning kencana asli, dan memegang busur panah pusaka. Pengantin wanita mengenakan rok rumbai anyaman serat kulit kayu Khombow berlukiskan motif danau, hiasan manik-manik kaca menutupi dada, dan mahkota bulu cenderawasih di rambut."
        },
        "culinary": [
            {
                "name": "Papeda Kenyal Kuah Kuning Ikan Gabus Danau Sentani",
                "desc": "Olahan pati sagu murni basah yang disiram air mendidih mendidih lalu diputar cepat menggunakan sepasang sumpit bambu (hiloi) hingga membentuk gumpalan bubur bening kenyal lembut transparan, disajikan hangat disiram kuah kuning ikan gabus danau Sentani (ikan gastor) segar beraroma kunyit bakar, serai memar, daun kemangi wangi, dan perasan jeruk nipis segar.",
                "context": "Makanan pokok pusaka leluhur Papua yang dinikmati bersama seluruh anggota keluarga dalam piring kayu sempe."
            },
            {
                "name": "Ikan Bungkus Daun Talas Bakar Batu",
                "desc": "Ikan air tawar danau segar yang dibumbui pasta cabai rawit, serai, daun salam, dan garam laut, dibungkus berlapis-lapis daun talas hutan muda, lalu dipanggang di atas bara batu kali panas hingga matang empuk beraroma wangi daun talas gurih.",
                "context": "Kuliner istimewa jamuan pesta adat penyambutan tamu kehormatan Ondoafi."
            },
            {
                "name": "Sate Ulat Sagu Bakar Manis Gurih",
                "desc": "Ulat sagu gemuk berlemak segar yang dipanen dari batang pohon sagu yang telah membusuk di hutan rawa, ditusuk bilah lidi bambu lalu dibakar di atas bara api arang hingga kulitnya kecokelatan renyah gurih manis meleleh di lidah, kaya akan protein tinggi alami.",
                "context": "Camilan hutan berprotein super warisan nenek moyang Papua."
            },
            {
                "name": "Kue Bagea Sagu Kenari Danau",
                "desc": "Kue kering tradisional berbahan tepung sagu murni dan cincangan kacang kenari gurih beraroma bubuk kayu manis dan cengkeh yang dipanggang renyah.",
                "context": "Teman santap kopi dan teh panas di serambi rumah danau."
            }
        ],
        "arts": {
            "dance": "Tari Yospan (Yosim Pancar: tarian pergaulan persahabatan pemuda-pemudi Papua dengan gerakan melompat lincah dinamis akrobatik penuh keceriaan diiringi alat musik akustik petik dan gesek), Tari Suanggi perang magis, dan Tari Seka pesisir pantai.",
            "music": "Alat Musik Tifa Papua (UNESCO perkusi tabung kendang kayu bulat memanjang yang dilapisi kulit biawak kadal air yang direkatkan darah alami menghasilkan suara tabuhan beresonansi mantap menggetarkan tanah), dan suling bambu Kalaboso.",
            "textile": "Lukisan Kulit Kayu Khombow Danau Sentani (Warisan Budaya Takbenda Dunia berupa seni melukis di atas lembaran kulit pohon khombow menggunakan zat pewarna alami getah arang dan tanah liat bermotif ikan danau, burung cenderawasih, dan perahu kano).",
            "weapon": "Busur Panah Bambu Bulian bertali serat rotan dan Belati Tulang Burung Kasuari (senjata tikam tajam mematikan yang dipahat dari tulang paha burung kasuari berukir bulu manik-manik)."
        },
        "opk_table": [
            {"no": 1, "cat": "alat_musik", "name": "Alat Musik Tifa Kulit Biawak", "subtitle": "Perkusi Kayu Silinder Membran Kulit Kadal Darah Alami", "city": "Jayapura", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "kuliner", "name": "Papeda Kuah Kuning Ikan Gabus", "subtitle": "Sagu Kenyal Hiloi Kuah Kuning Ikan Danau Sentani", "city": "Jayapura", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Pergaulan Yospan Pancar", "subtitle": "Tarian Dinamis Melompat Akrobatik Persaudaraan", "city": "Biak Numfor", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Adat Kariwari Kerucut Segi Delapan", "subtitle": "Pusat Inisiasi Pemuda Danau Sentani 30 Meter", "city": "Jayapura", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Lukisan Kulit Kayu Khombow", "subtitle": "Karya Seni Lukis Kulit Pohon Pewarna Alami Danau", "city": "Jayapura", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Belati Tulang Burung Kasuari", "subtitle": "Senjata Tikam Pusaka Pahat Tulang Kasuari Bertatah", "city": "Sarmi", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PAPUA_01", "category": "alat_musik", "title": "Alat Musik Tifa Kulit Biawak", "secondary_title": "Perkusi Tabung Kayu Membran Kulit Kadal Alami", "emoji": "🥁", "asset_key": "tifa_papua", "city_regency": "Jayapura", "description": "Instrumen tabuh perkusi kayu bulat memanjang berukir motif leluhur dengan membran kulit biawak yang direkatkan darah alami beresonansi menggelegar.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Tifa", "Musik", "Papua"], "is_popular": True},
            {"id": "REP_PAPUA_02", "category": "kuliner", "title": "Papeda Kuah Kuning Ikan Gabus Sentani", "secondary_title": "Pati Sagu Kenyal Kuah Kuning Rempah Danau", "emoji": "🍲", "asset_key": "papeda_sentani", "city_regency": "Jayapura", "description": "Makanan pokok purba dari pati sagu kenyal yang digulung dengan sumpit hiloi disiram kuah ikan gabus danau Sentani beraroma kemangi segar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Papeda", "Sentani", "Papua"], "is_popular": True},
            {"id": "REP_PAPUA_03", "category": "seni_pertunjukan", "title": "Tari Pergaulan Yospan Pancar", "secondary_title": "Tarian Dinamis Melompat Akrobatik Persaudaraan", "emoji": "💃", "asset_key": "tari_yospan", "city_regency": "Biak Numfor", "description": "Tarian pergaulan pemuda-pemudi Papua dengan gerakan melompat lincah akrobatik diiringi alunan gitar betot akustik penuh keceriaan persahabatan.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Yospan", "Biak", "Papua"], "is_popular": True},
            {"id": "REP_PAPUA_04", "category": "arsitektur", "title": "Rumah Adat Kariwari Sentani", "secondary_title": "Pusat Inisiasi Pemuda Kerucut Segi Delapan 30 Meter", "emoji": "🏛️", "asset_key": "rumah_kariwari", "city_regency": "Jayapura", "description": "Rumah panggung kayu beratap kerucut limas segi delapan setinggi 30 meter di Danau Sentani tempat pendidikan inisiasi kedewasaan remaja pria.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Kariwari", "Sentani"], "is_popular": False},
            {"id": "REP_PAPUA_05", "category": "wastra", "title": "Lukisan Kulit Kayu Khombow", "secondary_title": "Seni Lukis Tradisional Lembaran Kulit Pohon Sentani", "emoji": "🖼️", "asset_key": "kulit_khombow", "city_regency": "Jayapura", "description": "Karya seni lukis tradisional di atas lembaran serat kulit kayu pohon khombow menggunakan zat pewarna alami tanah liat bermotif fauna danau.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Khombow", "Seni"], "is_popular": False},
            {"id": "REP_PAPUA_06", "category": "senjata", "title": "Belati Tulang Burung Kasuari", "secondary_title": "Senjata Pusaka Pahat Tulang Kasuari Bertatah Bulu", "emoji": "🗡️", "asset_key": "belati_kasuari", "city_regency": "Sarmi", "description": "Senjata tikam pusaka yang dipahat runcing dari tulang kaki burung kasuari liar berhiaskan rumbai bulu dan anyaman serat kulit kayu.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Belati Kasuari", "Pusaka"], "is_popular": False}
        ]
    },

    # 34 PAPUA BARAT
    {
        "code": "34_papua_barat",
        "name": "Papua Barat",
        "capital": "Manokwari",
        "island": "Papua",
        "tribes": "Suku Arfak (Hatam, Meyah, Moile, Sough), Doreri, Wandamen",
        "languages": "Bahasa Hatam, Meyah, Wamesa, Melayu Papua",
        "motto": "Cintaku Negeriku (Tanah Papua Damai Bersaudara)",
        "subtitle": "Titik peradaban Pulau Mansinam, Pegunungan Arfak berkabut sejuk, keunikan arsitektur Rumah Kaki Seribu (Mod Aki Aksa) bertiang ratusan batang kayu, dan Noken rajut serat anggrek UNESCO.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.3361,
        "lng": 133.1747,
        "philosophical_values": """Falsafah peradaban suku Arfak berpegang teguh pada 'Igkojei' (kebersamaan dan solidaritas hidup saling melindungi antar klan keluarga di pegunungan). Menghormati tanah leluhur dengan prinsip 'Menjaga alam seperti merawat tubuh ibu kandung sendiri'. Nilai sejarah peradaban Papua berpusat di Pulau Mansinam tempat masuknya peradaban Injil pembawa kedamaian tahun 1855.""",
        "traditional_house": {
            "name": "Rumah Kaki Seribu (Mod Aki Aksa Suku Arfak)",
            "structure": "Rumah panggung kayu bulat kolosal yang ditopang oleh ratusan hingga ribuan tiang kayu berdiameter kecil yang berdiri rapat berdampingan di bawah kolong rumah setinggi 2-3 meter dari tanah. Konstruksi ribuan tiang kayu ini dirancang khusus untuk meredam hempasan badai angin kencang gunung dan melindungi keluarga dari serangan hewan buas.",
            "zoning": "Ruang dalam luas tanpa sekat kamar pembatas permanen: bagian depan tempat perapian api kayu penghangat tubuh dan tempat musyawarah pria, serta bagian belakang tempat tidur keluarga dan anak-anak. Atap berbentuk kerucut tumpul terbuat dari anyaman daun jerami alang-alang atau kulit kayu.",
            "ornaments": "Tiang-tiang kayu penyangga dihiasi anyaman rotan simpul pengikat dan dinding bilah kulit kayu pohon melinjo."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Suku Arfak & Kain Timur Pusaka",
            "stages": [
                {"name": "Peminangan & Sirih Pinang Adat", "desc": "Utusan keluarga pria membawa tas Noken berisi sirih pinang dan manik-manik batu menghadap tetua adat keluarga wanita."},
                {"name": "Penyerahan Mahar Kain Timur Pusaka", "desc": "Penyerahan mas kawin adat berupa lembaran kain tenun pusaka Kain Timur (kain tenun saudagar kuno), hewan babi piaraan bertaring, dan manik-manik batu kuno."},
                {"name": "Ritus Injak Piring & Pengikatan Noken", "desc": "Mempelai wanita menginjak piring porselen antik dan disematkan tas Noken anyaman anggrek di kepala oleh ibu mertua tanda resmi diterima sebagai menantu."},
                {"name": "Tarian Magasa Massal Pengantin", "desc": "Warga sekampung menarikan tarian persaudaraan Magasa bergandengan tangan erat melompat ritmis merayakan penyatuan dua klan pegunungan."}
            ],
            "dowry": "Kain Timur (kain tenun pusaka bernilai sakral sangat tinggi), manik-manik batu purba, hewan babi adat wam, dan noken rajut serat anggrek.",
            "attire": "Mempelai wanita mengenakan rok rumbai-rumbai anyaman serat kulit kayu melinjo alami, kalung manik-manik batu warna-warni menutupi dada, mahkota bulu burung kasuari di dahi, dan tas Noken rajutan anggrek menggantung di kepala. Pengantin pria mengenakan Koteka labu air kuning keemasan berhias bulu kasuari, kalung taring babi hutan melengkung, coretan kapur putih di wajah, dan busur panah di tangan."
        },
        "culinary": [
            {
                "name": "Ikan Bakar Batu Manokwari Saus Cabai Tumbuk",
                "desc": "Ikan kakap merah laut segar atau tongkol yang dipanggang di atas hamparan batu kali panas membara hingga matang harum berasap, lalu disiram ulekan kasar cabai rawit merah pedas menyengat, bawang merah, garam laut kasar, dan perasan jeruk limau kasturi segar tanpa kecap manis.",
                "context": "Kuliner khas nelayan pesisir Teluk Doreri Manokwari yang menggugah selera."
            },
            {
                "name": "Papeda Kuah Kuning Ikan Laut Asam Belimbing",
                "desc": "Pati sagu kenyal lembut yang disiram kuah ikan kakap kuah kuning berbumbu kunyit tumbuk, serai, daun kemangi, dan belimbing wuluh segar yang asam gurih menghangatkan badan.",
                "context": "Makanan pokok adat yang selalu hadir pada jamuan perhelatan keluarga."
            },
            {
                "name": "Sayur Tagas-Tagas Daun Singkong & Ubi Jalar",
                "desc": "Pucuk daun singkong muda dan daun ubi jalar yang ditumbuk halus, dimasak bersama santan kelapa encer gurih, bunga pepaya pahit segar, dan cabai rawit pedas.",
                "context": "Lauk harian penambah energi masyarakat lereng Pegunungan Arfak."
            },
            {
                "name": "Sagu Lempeng Bakar Daun Nipah",
                "desc": "Tepung sagu murni yang dicetak dalam cetakan tanah liat (forna) lalu dipanggang kering hingga keras kecokelatan renyah tahan berbulan-bulan, disantap dengan dicelup ke dalam teh manis panas.",
                "context": "Bekal berburu ksatria Arfak saat menjelajahi hutan belantara."
            }
        ],
        "arts": {
            "dance": "Tari Magasa (tarian persaudaraan massal suku Arfak di mana puluhan pria dan wanita saling bergandengan tangan membentuk barisan melingkar melompat ritmis diiringi nyanyian alam semesta dan sahutan vokal), Tari Tumbuk Padi, dan Tari Mansorandak penyambutan kerabat.",
            "music": "Alat Musik Tifa Arfak (kendang perkusi tabung kayu bertutup kulit kadal air), dan tiupan terompet kerang laut Triton.",
            "textile": "Noken Rajut Serat Kulit Kayu Anggrek Hutan (UNESCO tas jaring anyaman tradisional multifungsi dari pintalan serat kulit pohon melinjo berhias serat anggrek hutan kuning alami yang disampirkan di dahi kepala).",
            "weapon": "Busur Panah Bambu Beracun pemburu Arfak dan Parang Mandau Arfak bergagang kayu besi."
        },
        "opk_table": [
            {"no": 1, "cat": "wastra", "name": "Noken Rajut Kulit Kayu Anggrek", "subtitle": "Tas Anyaman Tradisional Disampirkan di Dahi Kepala", "city": "Manokwari", "status": "Warisan Dunia UNESCO 2012"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Kaki Seribu Mod Aki Aksa", "subtitle": "Rumah Panggung Kayu Bulat Bertiang Ribuan Pilar", "city": "Pegunungan Arfak", "status": "WBTb Nasional"},
            {"no": 3, "cat": "kuliner", "name": "Ikan Bakar Batu Saus Cabai Tumbuk", "subtitle": "Ikan Laut Panggang Hamparan Batu Kali Cabai Kasar", "city": "Manokwari", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Tari Persaudaraan Magasa Arfak", "subtitle": "Tarian Massal Bergandengan Tangan Melompat Ritmis", "city": "Pegunungan Arfak", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Kain Timur Pusaka Suku Arfak", "subtitle": "Wastra Tenun Pusaka Berharga Jalur Sutra Kuno", "city": "Manokwari Selatan", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Busur Panah Bambu Berburu Arfak", "subtitle": "Senjata Panah Tali Serat Rotan Pemburu Pegunungan", "city": "Teluk Bintuni", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PABAR_01", "category": "wastra", "title": "Noken Rajut Kulit Kayu Anggrek", "secondary_title": "Tas Jaring Anyaman Tradisional Dahi Kepala UNESCO", "emoji": "👜", "asset_key": "noken_pabar", "city_regency": "Manokwari", "description": "Tas tradisional multifungsi dari pintalan serat kulit kayu pohon melinjo dan serat anggrek hutan yang disampirkan di dahi kepala warisan dunia UNESCO.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Noken", "Wastra", "Papua Barat"], "is_popular": True},
            {"id": "REP_PABAR_02", "category": "arsitektur", "title": "Rumah Kaki Seribu Mod Aki Aksa", "secondary_title": "Rumah Panggung Bertiang Ribuan Pilar Kayu Arfak", "emoji": "🏛️", "asset_key": "kaki_seribu", "city_regency": "Pegunungan Arfak", "description": "Rumah panggung kayu suku Arfak yang disangga oleh ratusan tiang kayu rapat untuk menahan hempasan angin badai kencang pegunungan berkabut.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Kaki Seribu", "Arfak"], "is_popular": True},
            {"id": "REP_PABAR_03", "category": "kuliner", "title": "Ikan Bakar Batu Saus Cabai Tumbuk", "secondary_title": "Ikan Laut Panggang Hamparan Batu Kali Cabai Pedas", "emoji": "🐟", "asset_key": "ikan_bakar_manokwari", "city_regency": "Manokwari", "description": "Olahan ikan laut segar yang dibakar di atas hamparan batu kali panas disiram saus cabai rawit merah tumbuk kasar khas Manokwari yang pedas menggigit.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Ikan Bakar", "Manokwari"], "is_popular": False},
            {"id": "REP_PABAR_04", "category": "seni_pertunjukan", "title": "Tari Persaudaraan Magasa Arfak", "secondary_title": "Tarian Massal Bergandengan Tangan Melompat Ritmis", "emoji": "💃", "asset_key": "tari_magasa", "city_regency": "Pegunungan Arfak", "description": "Tarian persahabatan masyarakat suku Arfak yang saling bergandengan tangan melingkar melangkah ritmis diiringi nyanyian syair puji-pujian alam semesta.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Magasa", "Arfak"], "is_popular": False},
            {"id": "REP_PABAR_05", "category": "wastra", "title": "Kain Timur Pusaka Suku Arfak", "secondary_title": "Wastra Tenun Pusaka Berharga Jalur Sutra Kuno", "emoji": "🧣", "asset_key": "kain_timur", "city_regency": "Manokwari Selatan", "description": "Kain tenun pusaka bernilai adat sakral sangat tinggi warisan jalur perdagangan rempah kuno yang menjadi mahar wajib perkawinan suku Arfak.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Kain Timur", "Pusaka"], "is_popular": False},
            {"id": "REP_PABAR_06", "category": "senjata", "title": "Busur Panah Bambu Berburu Arfak", "secondary_title": "Senjata Panah Tali Serat Rotan Pemburu Pegunungan", "emoji": "🏹", "asset_key": "panah_arfak", "city_regency": "Teluk Bintuni", "description": "Senjata berburu tradisional dari batang bambu hitam bertali serat rotan elastis dengan anak panah bermata kayu besi tajam pemburu rimba.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Panah", "Arfak"], "is_popular": False}
        ]
    },

    # 35 PAPUA SELATAN
    {
        "code": "35_papua_selatan",
        "name": "Papua Selatan",
        "capital": "Merauke",
        "island": "Papua",
        "tribes": "Suku Asmat, Marind-Anim, Mandobo, Yei, Muyu",
        "languages": "Bahasa Asmat, Marind, Mandobo",
        "motto": "Izakod Bekai Izakod Kai (Satu Hati Satu Tujuan Membangun Negeri)",
        "subtitle": "Kawasan rawa gambut terluas Nusantara, mahakarya seni ukir patung kayu Asmat UNESCO, arsitektur Rumah Tinggi pohon Korowai 50 meter, gurihnya Sagu Sep daging rusa, dan Tifa Asmat.",
        "bg_image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1800&auto=format&fit=crop&q=85",
        "lat": -7.0000,
        "lng": 139.5000,
        "philosophical_values": """Falsafah peradaban suku Asmat meyakini bahwa manusia lahir dari ukiran kayu yang dihembuskan nafas kehidupan oleh Dewa Fumeripitsy. Di Merauke, suku Marind-Anim memegang teguh semboyan persatuan 'Izakod Bekai Izakod Kai' (Satu hati satu tujuan hidup berdampingan secara damai). Menghormati tanah rawa dan hutan sagu sebagai ibu kandung kehidupan yang tidak boleh dinodai keserakahan.""",
        "traditional_house": {
            "name": "Rumah Tinggi Pohon Suku Korowai & Rumah Bujang Jew Asmat",
            "structure": "Rumah Tinggi pohon Korowai dibangun di atas tajuk pohon banyan raksasa setinggi 20 hingga 50 meter dari atas permukaan tanah dengan tangga batang kayu tunggal bertakik. Di Asmat, berdiri Rumah Bujang Jew (rumah panggung kayu besi kolosal sepanjang 50 meter di atas lumpur rawa yang disangga tiang-tiang kayu bakau raksasa tempat sakral para pemahat pria berkumpul).",
            "zoning": "Rumah Jew terbagi dalam deretan perapian keluarga yang sejajar dengan pintu-pintu keluar menghadap sungai. Merupakan pusat spiritual inisiasi pemuda, tempat merencanakan ekspedisi, dan tempat sakral mengukir patung Mbis leluhur.",
            "ornaments": "Tiang-tiang rumah Jew dihiasi ukiran patung figur leluhur bertumpuk, motif burung kakatua putih, motif kelelawar malam, dan motif tulang ikan."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Suku Marind-Anim & Asmat",
            "stages": [
                {"name": "Peminangan & Bawa Sagu Bakar", "desc": "Keluarga pria bertamu membawa sagu bakar lempeng dan sirih hutan untuk meminang gadis pujaan."},
                {"name": "Penyerahan Mahar Taring Babi & Patung Mbis", "desc": "Pemberian mas kawin berupa kalung taring babi hutan melingkar (mahar adat bernilai tinggi), patung ukiran kayu Asmat, dan noken serat sagu."},
                {"name": "Ritus Pengecatan Tubuh Pengantin", "desc": "Tubuh kedua mempelai dilukis motif garis-garis leluhur menggunakan kapur putih alami dan tanah liat merah darah diiringi tabuhan tifa bersahut-sahutan."},
                {"name": "Tarian Pesta Ulat Sagu", "desc": "Pesta perayaan adat bersama seluruh klan suku menyantap ulat sagu bakar dan menari tarian tifa semalam suntuk."}
            ],
            "dowry": "Kalung taring babi hutan melingkar (daging babi adat), patung ukir kayu Asmat, piring gantung antik, dan sagu sep panggang batu.",
            "attire": "Mempelai mengenakan rok rumbai anyaman serat pucuk daun sagu kering lembut, tubuh dihiasi lukisan motif kapur putih dan jelaga hitam, kalung taring anjing hutan dan taring babi di dada, mahkota bulu burung kasuari hitam pekat berhias bulu cenderawasih, serta memegang tombak kayu besi berukir di tangan."
        },
        "culinary": [
            {
                "name": "Sagu Sep Bakar Batu Isi Daging Rusa & Kelapa Gurih",
                "desc": "Olahan adonan tepung sagu basah segar yang dicampur potongan daging rusa liar padang savana Merauke empuk, parutan kelapa muda gurih, dan garam, dibungkus daun pisang berlapis rapat, lalu dipanggang di dalam tumpukan bara batu kali panas (bakar batu) hingga matang kenyal gurih harum berkaramel.",
                "context": "Kuliner seremonial sakral suku Marind-Anim Merauke pada pesta perayaan panen dan perkawinan adat."
            },
            {
                "name": "Papeda Kuah Kuning Ikan Kakap Merah Merauke",
                "desc": "Pati sagu kenyal lembut yang disiram kuah kuning kaldu ikan kakap merah laut Arafura segar berbumbu kunyit, daun jeruk, serai, dan cabai rawit pedas menyengat.",
                "context": "Makanan pokok harian keluarga pesisir pantai Merauke."
            },
            {
                "name": "Dendeng Daging Rusa Asap Merauke",
                "desc": "Irisan tipis daging rusa savana Merauke yang dimarinasi gula merah, ketumbar, bawang putih, dan garam, lalu dijemur kering dan diasap di atas bara kayu hingga empuk gurih manis tahan lama.",
                "context": "Oleh-oleh pusaka paling terkenal dari ujung timur perbatasan Merauke."
            },
            {
                "name": "Ulat Sagu Bakar Daun Nipah",
                "desc": "Ulat sagu segar yang dibungkus daun nipah lalu dipanggang sebentar di atas bara arang panas hingga empuk gurih manis berprotein tinggi.",
                "context": "Santapan sehat energi para pencari sagu di hutan rawa Asmat."
            }
        ],
        "arts": {
            "dance": "Tari Tifa Roh Asmat (tarian sakral para ksatria Asmat menghentakkan kaki bertenaga di atas tanah lumpur rawa sembari menabuh tifa bersuara berat menggelegar memanggil roh leluhur), Tari Perang Gatsi Marind-Anim, dan Tari Kasuari.",
            "music": "Alat Musik Tifa Asmat (UNESCO kendang kayu silinder ramping dengan pegangan ukir burung enggang berpenutup kulit biawak kadal air yang dipasang menggunakan getah pohon dan darah manusia), dan terompet tiup buah labu.",
            "textile": "Seni Pahat Ukir Kayu Asmat (Warisan Dunia UNESCO karya seni memahat patung kayu tiang Mbis setinggi 5-8 meter dan perisai perang berukir figur leluhur rumit tanpa sketsa gambar yang diakui dunia internasional sebagai mahakarya seni primitif terbaik di bumi).",
            "weapon": "Tombak Kayu Besi Asmat berbilah duri ekor ikan pari beracun, Busur Panah Berburu Bambu, dan Perisai Perang Jamas kayu belian bertatah kapur putih."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Seni Ukir Pahat Kayu Asmat", "subtitle": "Mahakarya Seni Pahat Patung Mbis Roh Leluhur Dunia", "city": "Asmat", "status": "Warisan Dunia UNESCO 2003"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Tinggi Pohon Korowai 50 Meter", "subtitle": "Rumah Kayu Panggung di Atas Tajuk Pohon Raksasa", "city": "Mappi", "status": "WBTb Nasional"},
            {"no": 3, "cat": "kuliner", "name": "Sagu Sep Panggang Batu Daging Rusa", "subtitle": "Sagu Campur Daging Rusa Savana Parutan Kelapa Gurih", "city": "Merauke", "status": "WBTb Nasional"},
            {"no": 4, "cat": "alat_musik", "name": "Tifa Asmat Berukir Kepala Burung", "subtitle": "Perkusi Silinder Kayu Pegangan Ukir Membran Kulit Biawak", "city": "Asmat", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Perisai Perang Kayu Asmat Jamas", "subtitle": "Tameng Ukir Kayu Pewarna Kapur Putih Darah Alami", "city": "Asmat", "status": "WBTb Nasional"},
            {"no": 6, "cat": "arsitektur", "name": "Rumah Bujang Adat Jew Asmat", "subtitle": "Balai Panggung Kolosal 50 Meter Sanggar Ukir Pahat", "city": "Asmat", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PALSEL_01", "category": "seni_pertunjukan", "title": "Seni Ukir Pahat Kayu Asmat UNESCO", "secondary_title": "Mahakarya Seni Pahat Patung Roh Leluhur Mbis", "emoji": "🗿", "asset_key": "ukir_asmat", "city_regency": "Asmat", "description": "Karya seni memahat patung kayu tiang Mbis figur leluhur suku Asmat dari sebatang pohon utuh yang diakui UNESCO sebagai mahakarya seni rupa dunia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Asmat", "Ukir", "Pahat"], "is_popular": True},
            {"id": "REP_PALSEL_02", "category": "arsitektur", "title": "Rumah Tinggi Pohon Korowai", "secondary_title": "Rumah Panggung di Atas Tajuk Pohon 50 Meter", "emoji": "🏛️", "asset_key": "rumah_korowai", "city_regency": "Mappi", "description": "Arsitektur rumah panggung unik suku Korowai yang dibangun di atas tajuk pohon banyan raksasa setinggi hingga 50 meter dari atas tanah rawa gambut.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Korowai", "Pohon", "Mappi"], "is_popular": True},
            {"id": "REP_PALSEL_03", "category": "kuliner", "title": "Sagu Sep Panggang Daging Rusa", "secondary_title": "Adonan Sagu Bakar Batu Isi Daging Rusa Gurih", "emoji": "🥩", "asset_key": "sagu_sep", "city_regency": "Merauke", "description": "Kuliner sakral suku Marind berbahan tepung sagu basah berpadu irisan daging rusa savana dan parutan kelapa yang dipanggang di atas bara batu panas.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sagu Sep", "Rusa", "Merauke"], "is_popular": False},
            {"id": "REP_PALSEL_04", "category": "alat_musik", "title": "Tifa Asmat Berukir Kepala Burung", "secondary_title": "Perkusi Silinder Kayu Pegangan Ukir Kulit Biawak", "emoji": "🥁", "asset_key": "tifa_asmat", "city_regency": "Asmat", "description": "Kendang perkusi kayu ramping khas suku Asmat dengan gagang berukir burung enggang berpenutup kulit biawak berperekat darah yang bersuara berat menggelegar.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Tifa", "Asmat"], "is_popular": False},
            {"id": "REP_PALSEL_05", "category": "senjata", "title": "Perisai Perang Jamas Asmat", "secondary_title": "Tameng Ukir Kayu Belian Pewarna Alami Darah Kapur", "emoji": "🛡️", "asset_key": "perisai_asmat", "city_regency": "Asmat", "description": "Perisai kayu perang suku Asmat berukir motif figur roh leluhur dengan pewarna alami kapur putih kerang dan oker merah penangkal panah musuh.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Perisai", "Asmat"], "is_popular": False},
            {"id": "REP_PALSEL_06", "category": "arsitektur", "title": "Rumah Bujang Adat Jew Asmat", "secondary_title": "Balai Panggung Kolosal 50 Meter Sanggar Pahat", "emoji": "🛖", "asset_key": "rumah_jew", "city_regency": "Asmat", "description": "Rumah adat kayu kolosal suku Asmat sepanjang puluhan meter tempat berkumpulnya para pemahat pria mengukir patung mbis sakral penenang roh.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Jew", "Asmat"], "is_popular": False}
        ]
    },

    # 36 PAPUA TENGAH
    {
        "code": "36_papua_tengah",
        "name": "Papua Tengah",
        "capital": "Nabire",
        "island": "Papua",
        "tribes": "Suku Mee (Ekari), Moni, Damal, Amungme, Dani",
        "languages": "Bahasa Mee, Moni, Damal, Amungme",
        "motto": "Emawa Mame Ta Imene (Maju Bersama Menuju Kesejahteraan Merata)",
        "subtitle": "Keagungan gletser salju khatulistiwa Puncak Jaya Carstensz, Danau Paniai purba, arsitektur Honai pegunungan penahan dingin, upacara Bakar Batu Barapen perdamaian klan, dan Noken serat anggrek.",
        "bg_image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.5000,
        "lng": 136.0000,
        "philosophical_values": """Falsafah peradaban suku Mee bertumpu pada 'Dimu' (kemampuan mengendalikan hawa nafsu dan keserakahan) dan 'Kagipai' (kejujuran dalam berusaha dan bekerja keras). Di kawasan Puncak Carstensz, suku Amungme memuliakan gunung salju sebagai kepala suci ibu bumi yang memberikan sumber air kehidupan yang harus dijaga dari penodaan eksploitasi.""",
        "traditional_house": {
            "name": "Rumah Emawa (Suku Mee) & Honai Pegunungan Salju",
            "structure": "Rumah panggung kayu bulat pendek suku Mee (Emawa) atau rumah bundar Honai berdinding papan kayu bertingkat dua dengan atap jerami alang-alang tebal kerucut tanpa jendela setinggi 2.5 meter. Struktur rapat tanpa jendela ini sengaja dirancang untuk mempertahankan hawa panas perapian dari hembusan angin dingin pegunungan Carstensz bersuhu beku.",
            "zoning": "Terbagi atas lantai bawah berlantai tanah tempat perapian batu api kayu (boma) tempat berkumpul menghangatkan tubuh dan memasak ubi, serta lantai loteng beralaskan jerami kering tebal empuk tempat tidur keluarga.",
            "ornaments": "Pintu kayu kecil dihiasi anyaman tali rotan dan dinding kayu diolesi minyak babi penahan angin dingin."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Suku Mee & Pembayaran Mahar Kulit Kerang Mege",
            "stages": [
                {"name": "Penjajakan Adat & Pembicaraan Keluarga", "desc": "Utusan keluarga pria membawa tas Noken berisi sirih hutan dan buah pinang untuk meminang anak gadis."},
                {"name": "Pembayaran Mahar Kulit Kerang Mege", "desc": "Penyerahan mas kawin adat tertinggi suku Mee berupa kulit kerang laut purba Koli / Mege (mata uang adat kerang bernilai sangat mahal yang diwariskan turun-temurun), puluhan ekor babi wam gemuk, dan tas noken serat anggrek kuning."},
                {"name": "Pesta Adat Bakar Batu Barapen", "desc": "Kedua keluarga besar menggelar upacara masak bersama di lubang batu panas Barapen memotong babi kurban adat dan memanggang ratusan kilogram ubi jalar manis."},
                {"name": "Tarian Perang Persaudaraan Yuwi", "desc": "Seluruh warga suku menarikan tarian Yuwi dengan seruan vokal heroik bersahut-sahutan merayakan penyatuan dua klan persaudaraan."}
            ],
            "dowry": "Kulit Kerang Mege kuno bertali rotan, puluhan ekor babi wam peliharaan, kain tenun noken anggrek, dan manik-manik batu pusaka.",
            "attire": "Pengantin pria mengenakan Koteka labu air kuning emas berhias bulu burung kasuari, kalung taring babi hutan melingkar di dada, hiasan kepala bulu cenderawasih, dan memegang busur panah kayu besi. Pengantin wanita mengenakan rok rumbai anyaman serat rumput Moghe berlapis-lapis, tas Noken rajutan anggrek kuning emas menggantung di kepala menutupi punggung, dan kalung kerang Mege di leher."
        },
        "culinary": [
            {
                "name": "Daging Ayam Bakar Batu Barapen Ubi Manis Paniai",
                "desc": "Daging ayam kampung atau daging babi segar yang dimasak di dalam lubang perapian tanah beralaskan hamparan tumpukan batu kali yang telah dipanaskan api membara berjam-jam, dilapisi dedaunan hutan, potongan ubi jalar manis (nota), singkong pulen, dan sayur pakis liar tanpa minyak dan tanpa bumbu kimia, menghasilkan daging empuk berair (juicy) dengan aroma asap harum alami.",
                "context": "Kuliner sakral pemersatu perdamaian adat seluruh suku di pegunungan tengah Papua."
            },
            {
                "name": "Ubi Jalar Merah Bakar Abu Paniai",
                "desc": "Ubi jalar manis berkulit merah ranum khas dataran tinggi Danau Paniai yang dibenamkan langsung ke dalam timbunan abu perapian perapian dapur hingga kulitnya gosong beraroma karamel manis legit meleleh di lidah.",
                "context": "Makanan pokok penghangat tubuh para ksatria pegunungan di malam hari bersuhu 10 derajat celcius."
            },
            {
                "name": "Ikan Mas Danau Paniai Kuah Kuning Asam",
                "desc": "Ikan mas air tawar segar hasil tangkapan nelayan Danau Paniai yang dimasak dalam kuah kuning asam belimbing wuluh beraroma kunyit segar dan cabai rawit pedas.",
                "context": "Lauk makan siang bergizi tinggi masyarakat pesisir Danau Paniai."
            },
            {
                "name": "Sayur Lilin Rebus Garam Abu Batu",
                "desc": "Batang sayur lilin (sejenis tebu telur muda) yang direbus empuk, dicocol ke dalam garam abu batu tradisional berbumbu cabai rawit pedas.",
                "context": "Sayuran pendamping setia upacara Barapen adat."
            }
        ],
        "arts": {
            "dance": "Tari Yuwi (tarian perang perayaan perdamaian suku Mee di mana para penari bergerak melangkah melingkar sembari menghentakkan busur panah dan menyuarakan seruan heroik vokal bersahut-sahutan), Tari Kurabesi, dan Tari Tifa Paniai.",
            "music": "Alat Musik Yuwi (seruling bambu tiup berlubang dua nada melankolis), Tifa Papua bertutup kulit kadal air, dan nyanyian vokal akapela Kaido.",
            "textile": "Noken Serat Anggrek Emas Suku Mee (UNESCO tas tradisional yang dirajut dari serat batang tumbuhan anggrek hutan berwarna kuning emas mengkilap alami tanpa pewarna kimia yang memakan waktu pembuatan berbulan-bulan).",
            "weapon": "Busur Panah Bambu Wani bermata kayu besi bergerigi racun getah pohon ipoh dan Parang Belati Ksatria Mee."
        },
        "opk_table": [
            {"no": 1, "cat": "upacara_adat", "name": "Upacara Bakar Batu Barapen Damai", "subtitle": "Ritus Masak Bersama Lubang Batu Panas Perdamaian Suku", "city": "Nabire", "status": "WBTb Nasional"},
            {"no": 2, "cat": "wastra", "name": "Noken Rajut Serat Anggrek Emas", "subtitle": "Tas Dahi Rajutan Serat Batang Anggrek Hutan Kuning", "city": "Paniai", "status": "Warisan Dunia UNESCO 2012"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Emawa Suku Mee Pegunungan", "subtitle": "Rumah Kayu Atap Jerami Penahan Dingin Salju", "city": "Dogiyai", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Daging Ayam Bakar Batu Ubi Paniai", "subtitle": "Daging Panggang Hamparan Batu Panas Daun Hutan", "city": "Paniai", "status": "WBTb Nasional"},
            {"no": 5, "cat": "seni_pertunjukan", "name": "Tari Perang Perdamaian Yuwi", "subtitle": "Tarian Vokal Heroik Menghentakkan Busur Panah", "city": "Deiyai", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Busur Panah Wani Ksatria Mee", "subtitle": "Senjata Panah Tali Serat Rotan Bermata Tulang Beracun", "city": "Intan Jaya", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PALTENG_01", "category": "upacara_adat", "title": "Upacara Bakar Batu Barapen Damai", "secondary_title": "Ritus Masak Lubang Batu Panas Pemersatu Persaudaraan", "emoji": "🔥", "asset_key": "bakar_batu", "city_regency": "Nabire", "description": "Ritus sakral memasak bersama daging dan ubi jalar di dalam lubang perapian batu panas membara sebagai simbol perdamaian abadi antarsuku.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Bakar Batu", "Barapen", "Papua Tengah"], "is_popular": True},
            {"id": "REP_PALTENG_02", "category": "wastra", "title": "Noken Rajut Serat Anggrek Emas", "secondary_title": "Tas Tradisional Rajutan Serat Batang Anggrek Kuning", "emoji": "👜", "asset_key": "noken_anggrek", "city_regency": "Paniai", "description": "Tas dahi tradisional bernilai tinggi yang dirajut dari serat batang anggrek hutan kuning emas alami tanpa zat pewarna buatan peninggalan suku Mee.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Noken", "Anggrek", "Paniai"], "is_popular": True},
            {"id": "REP_PALTENG_03", "category": "arsitektur", "title": "Rumah Emawa Suku Mee", "secondary_title": "Rumah Kayu Atap Jerami Alang-Alang Penahan Dingin", "emoji": "🏛️", "asset_key": "rumah_emawa", "city_regency": "Dogiyai", "description": "Rumah panggung kayu beratap jerami ilalang tebal tanpa jendela yang dirancang menahan hawa dingin bersuhu beku di sekitar lereng pegunungan salju.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Emawa", "Honai", "Mee"], "is_popular": False},
            {"id": "REP_PALTENG_04", "category": "kuliner", "title": "Ayam Bakar Batu Ubi Manis Paniai", "secondary_title": "Ayam Panggang Alami Lubang Batu Panas Daun Hutan", "emoji": "🍗", "asset_key": "ayam_bakar_batu", "city_regency": "Paniai", "description": "Olahan daging ayam kampung dan ubi jalar manis yang dimasak alami di bawah timbunan batu kali panas membara menghasilkan rasa gurih manis empuk.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Bakar Batu", "Paniai"], "is_popular": False},
            {"id": "REP_PALTENG_05", "category": "seni_pertunjukan", "title": "Tari Perang Perdamaian Yuwi", "secondary_title": "Tarian Vokal Heroik Menghentakkan Busur Panah Suku", "emoji": "🏹", "asset_key": "tari_yuwi", "city_regency": "Deiyai", "description": "Tarian ketangkasan prajurit suku Mee yang menghentakkan busur panah ke tanah sembari melantunkan syair persatuan merayakan selesainya sengketa perang.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Yuwi", "Kesenian"], "is_popular": False},
            {"id": "REP_PALTENG_06", "category": "senjata", "title": "Busur Panah Wani Ksatria Mee", "secondary_title": "Senjata Panah Tali Serat Rotan Bermata Kayu Besi", "emoji": "🎯", "asset_key": "panah_wani", "city_regency": "Intan Jaya", "description": "Senjata berburu dan perang pusaka dari bilah kayu wani bertali serat rotan elastis dengan mata panah bergerigi tajam beracun getah hutan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Panah Wani", "Mee"], "is_popular": False}
        ]
    },

    # 37 PAPUA PEGUNUNGAN
    {
        "code": "37_papua_pegunungan",
        "name": "Papua Pegunungan",
        "capital": "Jayawijaya (Wamena)",
        "island": "Papua",
        "tribes": "Suku Dani (Lembah Baliem), Lani, Yali, Walak, Nduga",
        "languages": "Bahasa Dani, Lani, Yali, Walak",
        "motto": "Nit Nilik Nit Hanorok (Kami Berdiri Kami Kuat Bersatu Demi Masa Depan)",
        "subtitle": "Kawasan spektakuler Lembah Baliem berkabut abadi, mumi ksatria perang purba Kurulu, arsitektur Rumah Bundar Honai beratap kubah jerami tebal, pesta kolosal Bakar Batu Barapen, dan alat musik Pikon.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.1000,
        "lng": 139.0000,
        "philosophical_values": """Falsafah peradaban suku Dani di Lembah Baliem berpusat pada nilai 'Hanorok' (keutamaan persaudaraan sejati, keberanian membela tanah ulayat, dan kedermawanan berbagi hasil bumi). Upacara sakral 'Bakar Batu Barapen' menjadi pranata adat tertinggi untuk mendamaikan sengketa perang klan, merayakan pernikahan, dan memulihkan keharmonisan kosmis antara manusia dan alam pegunungan Jayawijaya.""",
        "traditional_house": {
            "name": "Rumah Adat Honai (Suku Dani Lembah Baliem)",
            "structure": "Rumah bundar berarsitektur kubah jamur berdinding papan kayu bertingkat dua dengan atap jerami alang-alang tebal kerucut tanpa jendela berdiameter 5 hingga 7 meter setinggi 2.5 meter. Struktur atap jerami yang tebal dan melengkung rapat ini sangat efektif mengalirkan air hujan deras dan menahan hawa dingin pegunungan Wamena yang mencapai 10 derajat celcius.",
            "zoning": "Terbagi atas dua tingkatan lantai: Lantai Dasar (berlantai tanah berpasak kayu dengan perapian api kayu boma di tengah lingkaran tempat berkumpul menghangatkan badan dan memasak ubi hipere), serta Lantai Atas / Loteng (beralaskan bilah kayu berbalut anyaman rumput jerami kering tebal empuk tempat tidur pria). Di samping Honai berdiri Ebei (rumah wanita) dan Wamai (kandang babi wam).",
            "ornaments": "Pintu masuk sempit satu bilah papan kayu berhiaskan anyaman rotan dan tulang rusuk babi hutan di atas kusen ambang pintu."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Pesta Bakar Batu Lembah Baliem Suku Dani",
            "stages": [
                {"name": "Penjajakan Adat & Bawa Noken Anggrek", "desc": "Pemuda Dani mengirimkan tas Noken rajut anyaman anggrek berisi daun sirih hutan ke rumah orang tua gadis pujaan."},
                {"name": "Pembayaran Mahar Babi Wam & Noken", "desc": "Penyerahan mas kawin adat sakral berupa 5 hingga 20 ekor babi wam bertaring melengkung panjang, noken rajutan tangan, dan kapak batu giok hijau."},
                {"name": "Upacara Kolosal Bakar Batu Barapen", "desc": "Penyembelihan babi kurban adat dengan anak panah, lalu ratusan kilogram daging babi, ubi jalar hipere, dan sayuran hutan dimasak bersama di lubang batu kali membara disaksikan seluruh klan suku."},
                {"name": "Pemberian Gelar & Makan Bersama", "desc": "Kedua mempelai disuapi daging babi panggang batu oleh para kepala suku tanda resmi menjadi suami istri terhormat."}
            ],
            "dowry": "Babi wam bertaring melengkung (hewan adat bernilai kehormatan tertinggi), tas Noken anggrek Wamena, dan kapak batu Ye pusaka.",
            "attire": "Pengantin pria mengenakan Koteka labu air panjang tegak berhias rumbai bulu burung cenderawasih di dahi, kalung taring babi hutan melengkung melingkar di dada, coretan kapur putih di hidung bertaring babi, dan memegang tombak kayu besi. Pengantin wanita mengenakan rok rumbai anyaman rumput Sali bertingkat, tas Noken rajutan anggrek hutan menggantung di kepala menutupi punggung, dan kalung manik-manik batu di leher."
        },
        "culinary": [
            {
                "name": "Ubi Jalar Manis (Hipere) Bakar Batu Barapen Baliem",
                "desc": "Ubi jalar manis berdaging merah atau ungu tua khas Lembah Baliem berukuran besar yang dimasak alami di dalam lubang perapian batu kali panas membara bersama potongan daging babi empuk berlemak dan daun keladi hutan, menghasilkan rasa ubi yang sangat manis legit berair harum aroma asap kayu bakar.",
                "context": "Makanan pokok pusaka sumber kekuatan fisik ksatria suku Dani Lembah Baliem."
            },
            {
                "name": "Sayur Daun Labu & Jamur Hutan Rebus Abu Batu",
                "desc": "Pucuk daun labu manis dan jamur kuping hutan liar pegunungan yang direbus bersama garam abu batu tradisional berbumbu cabai rawit pedas.",
                "context": "Sayuran pendamping sehat upacara bakar batu adat."
            },
            {
                "name": "Kopi Arabika Wamena Aroma Karamel Cokelat Herbal",
                "desc": "Biji kopi arabika organik yang ditanam tanpa pupuk kimia di ketinggian 1.600-2.000 meter dpl Lembah Baliem, disangrai medium roast menghasilkan seduhan kopi bercitarasa manis karamel alami dengan sensasi herbal aromatik yang lembut di lambung.",
                "context": "Minuman pusaka penghangat tubuh di tengah dinginnya udara pegunungan Wamena."
            },
            {
                "name": "Sagu Lempeng Bakar Madu Hutan Wamena",
                "desc": "Lempengan sagu padat yang dipanggang renyah lalu diolesi madu lebah hutan liar pegunungan Jayawijaya yang manis wangi bunga hutan.",
                "context": "Bekal penjelajah pegunungan melintasi celah jurang Baliem."
            }
        ],
        "arts": {
            "dance": "Festival Budaya Lembah Baliem (atraksi kolosal simulasi perang tanding ksatria antar klan suku Dani, Lani, dan Yali membawa tombak kayu dan panah diiringi sorak sorai pekikan vokal yang mengguncang lembah), Tari Suanggi perang ksatria, dan Tari Seka pegunungan.",
            "music": "Alat Musik Pikon (UNESCO alat musik tiup getar tradisional dari bilah bambu kecil berutas tali rotan yang ditarik cepat menghasilkan suara getaran dengung rongga mulut yang sangat unik dan merdu), dan Tifa Wamena.",
            "textile": "Noken Wamena Serat Kulit Kayu & Anggrek Hutan (UNESCO warisan budaya takbenda dunia berupa tas jaring anyaman dahi kepala tahan beban berat peninggalan peradaban pegunungan purba).",
            "weapon": "Tombak Sege Kayu Besi Wamena (tombak panjang ksatria Dani berbilah kayu besi tajam), Busur Panah Bambu bertali rotan, dan Kapak Batu Ye."
        },
        "opk_table": [
            {"no": 1, "cat": "arsitektur", "name": "Rumah Adat Honai Lembah Baliem", "subtitle": "Rumah Bundar Kubah Jerami Ilalang Penahan Suhu Beku", "city": "Jayawijaya", "status": "WBTb Nasional"},
            {"no": 2, "cat": "alat_musik", "name": "Alat Musik Getar Pikon Bambu", "subtitle": "Instrumen Musik Tiup Getar Rongga Mulut Suku Dani", "city": "Jayawijaya", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Festival Budaya Lembah Baliem", "subtitle": "Atraksi Kolosal Simulasi Perang Ksatria Antar Klan", "city": "Jayawijaya", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Ubi Hipere Bakar Batu Barapen", "subtitle": "Ubi Jalar Manis Daging Panggang Lubang Batu Panas", "city": "Jayawijaya", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Noken Serat Kayu Lembah Baliem", "subtitle": "Tas Anyaman Dahi Kepala Warisan Dunia Ksatria", "city": "Jayawijaya", "status": "Warisan Dunia UNESCO 2012"},
            {"no": 6, "cat": "senjata", "name": "Tombak Sege Kayu Besi Wamena", "subtitle": "Senjata Tombak Panjang Pembela Martabat Suku Dani", "city": "Lanny Jaya", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PALPEG_01", "category": "arsitektur", "title": "Rumah Adat Honai Lembah Baliem", "secondary_title": "Rumah Bundar Kubah Jerami Alang-Alang Tebal Penahan Dingin", "emoji": "🛖", "asset_key": "honai_baliem", "city_regency": "Jayawijaya", "description": "Rumah adat kayu bulat berbentuk kubah jamur beratap jerami tebal tanpa jendela khas suku Dani yang dirancang mempertahankan kehangatan perapian di lembah berkabut.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Honai", "Baliem", "Dani"], "is_popular": True},
            {"id": "REP_PALPEG_02", "category": "alat_musik", "title": "Alat Musik Tiup Getar Pikon Bambu", "secondary_title": "Instrumen Musik Rongga Mulut Tradisional Suku Dani", "emoji": "🎵", "asset_key": "pikon_dani", "city_regency": "Jayawijaya", "description": "Alat musik bambu mungil yang ditiup dan ditarik talinya menghasilkan suara getaran dengung unik beresonansi di rongga mulut warisan purba Lembah Baliem.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Pikon", "Musik", "Dani"], "is_popular": True},
            {"id": "REP_PALPEG_03", "category": "seni_pertunjukan", "title": "Festival Budaya Lembah Baliem", "secondary_title": "Atraksi Kolosal Simulasi Perang Ksatria Lembah", "emoji": "⚔️", "asset_key": "festival_baliem", "city_regency": "Jayawijaya", "description": "Pentas kolosal tahunan menampilkan simulasi perang ksatria suku Dani, Lani, dan Yali mengenakan koteka dan bulu cendrawasih diiringi tarian perang heroik.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Festival", "Lembah Baliem", "Kesenian"], "is_popular": True},
            {"id": "REP_PALPEG_04", "category": "kuliner", "title": "Ubi Hipere Bakar Batu Barapen", "secondary_title": "Ubi Jalar Manis Alami Panggang Lubang Batu Panas", "emoji": "🍠", "asset_key": "hipere_baliem", "city_regency": "Jayawijaya", "description": "Ubi jalar merah manis khas Lembah Baliem yang dimasak di dalam lubang perapian batu panas membara menghasilkan rasa legit manis berair penghangat tubuh.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Hipere", "Bakar Batu"], "is_popular": False},
            {"id": "REP_PALPEG_05", "category": "wastra", "title": "Noken Serat Kayu Lembah Baliem", "secondary_title": "Tas Anyaman Tradisional Dahi Kepala Warisan Dunia", "emoji": "👜", "asset_key": "noken_wamena", "city_regency": "Jayawijaya", "description": "Tas jaring anyaman serat kulit pohon hutan pegunungan yang dirajut tangan oleh mama-mama Papua untuk membawa hasil bumi dan bayi tercinta.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO 2012", "tags": ["UNESCO", "Noken", "Wastra", "Wamena"], "is_popular": False},
            {"id": "REP_PALPEG_06", "category": "senjata", "title": "Tombak Sege Kayu Besi Wamena", "secondary_title": "Senjata Tombak Ksatria Lembah Baliem Pembela Suku", "emoji": "🗡️", "asset_key": "tombak_sege", "city_regency": "Lanny Jaya", "description": "Tombak panjang berbilah kayu besi tajam yang dipegang teguh para ksatria suku Dani saat menjaga pos perbatasan tanah ulayat klan dari ancaman musuh.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Tombak Sege", "Dani"], "is_popular": False}
        ]
    },

    # 38 PAPUA BARAT DAYA
    {
        "code": "38_papua_barat_daya",
        "name": "Papua Barat Daya",
        "capital": "Sorong",
        "island": "Papua",
        "tribes": "Suku Moi, Maybrat, Ayamaru, Misool, Raja Ampat",
        "languages": "Bahasa Moi, Maybrat, Ma'ya, Melayu Papua",
        "motto": "Bersatu Membangun Papua Barat Daya Nan Gemilang",
        "subtitle": "Keajaiban dunia gugusan kepulauan karang zamrud Raja Ampat, arsitektur Rumah Kaki Seribu Suku Moi pesisir, tradisi sakral Kain Timur Maybrat, dan semarak alunan musik Suling Tambur.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.0000,
        "lng": 131.5000,
        "philosophical_values": """Falsafah peradaban masyarakat suku Moi dan kepulauan Raja Ampat bertumpu pada hukum adat 'Sasi Laut' (larangan adat mengambil biota terumbu karang dan mutiara sebelum masa pembukaan sasi guna menjamin kelestarian ekosistem bawah laut). Dipadukan nilai kekeluargaan suku Maybrat 'Kain Timur' yang mengikat persaudaraan antar marga dalam saling menghormati dan menjaga perdamaian tanah ulayat adat.""",
        "traditional_house": {
            "name": "Rumah Kaki Seribu Suku Moi & Rumah Kayu Pesisir Raja Ampat",
            "structure": "Rumah panggung kayu pesisir yang berdiri di atas tiang-tiang kayu besi ulin di atas perairan karang laut dangkal atau tepi pantai hutan mangrove. Menggunakan pasak kayu dan ikatan tali rotan tahan hempasan gelombang ombak laut pasang surut.",
            "zoning": "Terbagi atas serambi pelataran depan tempat menambatkan perahu kano jukung dan memperbaiki jaring ikan, ruang tengah tempat berkumpul keluarga, serta kamar tidur di bagian belakang.",
            "ornaments": "Ukir pahat kayu bermotif Ikan Pari Manta kencana, motif Penyu Hijau laut, dan motif Burung Cenderawasih Merah endemik Raja Ampat."
        },
        "wedding_custom": {
            "name": "Upacara Adat Pembayaran Kain Timur Maybrat & Misool PBD",
            "stages": [
                {"name": "Peminangan & Sirih Pinang Pesisir", "desc": "Utusan keluarga pria membawa talam sirih pinang dan manik-manik mutiara laut ke rumah kediaman wanita."},
                {"name": "Penyerahan Mahar Sakral Kain Timur", "desc": "Pemberian mas kawin adat bernilai sangat tinggi berupa kain tenun pusaka Kain Timur peninggalan perdagangan kuno (Kain Pohon, Kain Seram), piring keramik antik, dan mutiara laut murni."},
                {"name": "Ritus Injak Piring & Penyerahan Noken", "desc": "Mempelai wanita menginjak piring porselen kuno di ambang pintu dan diserahkan tas Noken serat sagu oleh tetua adat wanita."},
                {"name": "Pawai Orkes Suling Tambur Pengantin", "desc": "Kedua pengantin diarak keliling kampung pesisir diiringi semaraknya tiupan orkes suling bambu dan dentaman perkusi drum Tambur keliling desa."}
            ],
            "dowry": "Kain Timur pusaka kuno bertuah, manik-manik mutiara laut Raja Ampat, piring porselen antik Tiongkok, dan perahu jukung kano.",
            "attire": "Mempelai wanita mengenakan rok rumbai anyaman serat pucuk daun sagu halus, kalung untaian mutiara laut murni berpadu taring babi hutan di dada, mahkota bulu burung cenderawasih merah asli Raja Ampat di kepala, dan tas noken anggrek. Pengantin pria mengenakan celana cawat rumbai serat sagu, kalung taring taring taring babi melengkung, mahkota bulu cenderawasih, coretan oker merah di wajah, dan memegang tombak panah ikan karang."
        },
        "culinary": [
            {
                "name": "Ikan Kakap Kuah Kuning Kelapa Muda Raja Ampat",
                "desc": "Potongan ikan kakap merah laut karang segar yang dimasak dalam kuah kuning asam pedas gurih berbumbu kunyit bakar, serai memar, belimbing wuluh segar, air kelapa muda manis alami, cabai rawit pedas, dan daun kemangi wangi, disajikan hangat bersama papeda kenyal gurih.",
                "context": "Kuliner mewah para pelaut dan penyelam setelah menjelajahi keindahan bawah laut Raja Ampat."
            },
            {
                "name": "Cacing Laut (Inson) Goreng Krispi Renyah Gurih",
                "desc": "Cacing laut pasir karang (inson) segar yang dibersihkan, dibumbui bawang putih, ketumbar, dan garam, lalu digoreng garing renyah dalam minyak kelapa panas membara, menghasilkan rasa gurih renyah melebihi kerupuk udang.",
                "context": "Kudapan laut langka berprotein tinggi khas perairan pulau Misool Raja Ampat."
            },
            {
                "name": "Udang Karang Lobster Bakar Saus Mentega Bawang",
                "desc": "Lobster laut segar hasil tangkapan nelayan pesisir yang dibelah dua lalu dipanggang di atas bara arang batok kelapa beroleskan saus mentega gurih, bawang putih cincang, dan perasan jeruk limau segar.",
                "context": "Sajian kuliner bahari kelas dunia di resort-resort Raja Ampat."
            },
            {
                "name": "Sagu Lempeng Bakar Saus Madu Hutan Sorong",
                "desc": "Lempengan sagu padat yang dipanggang renyah di atas bara api, disajikan panas dicocol saus madu lebah hutan liar Sorong yang manis kental harum.",
                "context": "Sarapan sehat para nelayan pulau sebelum melaut di pagi hari."
            }
        ],
        "arts": {
            "dance": "Tari Suling Tambur (UNESCO tarian kolosal persahabatan pesisir Raja Ampat di mana para pemuda dan pemudi berbaris rapi melangkah ritmis dinamis sembari meniup suling bambu bersuara melodi merdu dan memukul drum tambur perkusi bergemuruh riang), Tari Aluyen suku Moi, dan Tari Bintaki.",
            "music": "Orkes Suling Tambur (perpaduan unik alat musik tiup suling bambu berlubang nada melodis dengan drum perkusi tambur bergaya maritim), dan Tifa Raja Ampat berukir motif naga laut.",
            "textile": "Kerajinan Tenun Manik-Manik Suku Maybrat (anyaman kalung dan mahkota dari butiran manik-manik kaca purba) serta Noken rajut serat kulit kayu hutan.",
            "weapon": "Tombak Kalawai (tombak bermata besi cabang lima pemburu ikan karang), Busur Panah Berburu, dan Parang Pesisir Sorong."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Orkes Tari Suling Tambur Raja Ampat", "subtitle": "Tarian Kolosal Tiup Suling Bambu & Perkusi Tambur", "city": "Raja Ampat", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Ikan Kakap Kuah Kuning Kelapa Muda", "subtitle": "Ikan Karang Kuah Kunyit Air Kelapa Kemangi", "city": "Raja Ampat", "status": "WBTb Nasional"},
            {"no": 3, "cat": "wastra", "name": "Kain Timur Pusaka Suku Maybrat", "subtitle": "Wastra Tenun Sakral Mahar Perkawinan Adat", "city": "Maybrat", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Kaki Seribu Suku Moi Pesisir", "subtitle": "Rumah Panggung Kayu Ulin Pasang Surut Laut Dangkal", "city": "Sorong", "status": "WBTb Nasional"},
            {"no": 5, "cat": "upacara_adat", "name": "Tradisi Konservasi Sasi Laut Raja Ampat", "subtitle": "Hukum Adat Perlindungan Terumbu Karang Biota Laut", "city": "Raja Ampat", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Tombak Kalawai Cabang Lima", "subtitle": "Senjata Tradisional Pemburu Ikan Karang Bahari", "city": "Sorong", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_PABARDA_01", "category": "seni_pertunjukan", "title": "Orkes Musik Tari Suling Tambur", "secondary_title": "Tarian Kolosal Tiup Suling Bambu & Genderang Tambur", "emoji": "🎺", "asset_key": "suling_tambur", "city_regency": "Raja Ampat", "description": "Kesenian orkes tiup suling bambu berpadu tabuhan drum tambur berbaris ritmis mengiringi tarian pergaulan sukacita pesisir Raja Ampat.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Suling Tambur", "Raja Ampat"], "is_popular": True},
            {"id": "REP_PABARDA_02", "category": "kuliner", "title": "Ikan Kuah Kuning Kelapa Muda Raja Ampat", "secondary_title": "Ikan Kakap Laut Karang Kuah Kunyit Air Kelapa", "emoji": "🍲", "asset_key": "kuah_kuning_rajaampat", "city_regency": "Raja Ampat", "description": "Olahan ikan kakap karang segar berkuah kuning kunyit asam belimbing wuluh berpadu air kelapa muda manis harum dinikmati bersama papeda sagu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kuah Kuning", "Raja Ampat"], "is_popular": True},
            {"id": "REP_PABARDA_03", "category": "wastra", "title": "Kain Timur Pusaka Maybrat", "secondary_title": "Wastra Tenun Sakral Mahar Kehormatan Perkawinan", "emoji": "🧣", "asset_key": "kain_timur_maybrat", "city_regency": "Maybrat", "description": "Kain tenun pusaka kuno peninggalan jalur perdagangan sutra yang menjadi alat tukar adat dan mahar sakral paling dihargai suku Maybrat.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Kain Timur", "Maybrat"], "is_popular": False},
            {"id": "REP_PABARDA_04", "category": "arsitektur", "title": "Rumah Kaki Seribu Suku Moi Pesisir", "secondary_title": "Rumah Kayu Pesisir Bertiang Pancang Laut Dangkal", "emoji": "🏛️", "asset_key": "rumah_moi", "city_regency": "Sorong", "description": "Rumah panggung kayu pesisir suku Moi yang dibangun di atas tiang-tiang kayu ulin di perairan laut dangkal tahan hempasan ombak pasang.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Moi", "Sorong"], "is_popular": False},
            {"id": "REP_PABARDA_05", "category": "upacara_adat", "title": "Tradisi Konservasi Sasi Laut", "secondary_title": "Hukum Adat Larangan Panen Demi Kelestarian Biota Laut", "emoji": "🌊", "asset_key": "sasi_rajaampat", "city_regency": "Raja Ampat", "description": "Pranata hukum adat melarang penangkapan ikan dan biota terumbu karang selama periode tertentu demi menjaga kelestarian ekosistem bahari Raja Ampat.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Konservasi", "Sasi Laut", "Raja Ampat"], "is_popular": False},
            {"id": "REP_PABARDA_06", "category": "senjata", "title": "Tombak Kalawai Cabang Lima", "secondary_title": "Senjata Tradisional Pemburu Ikan Karang Bahari", "emoji": "🔱", "asset_key": "tombak_kalawai", "city_regency": "Sorong", "description": "Senjata tradisional tombak bermata besi cabang lima bertangkai bambu bulian panjang yang digunakan nelayan untuk menombak ikan di terumbu karang.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Kalawai", "Bahari"], "is_popular": False}
        ]
    }
]
'''

with open(MALUKU_PAPUA_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {MALUKU_PAPUA_FILE} with 8 provinces.")
