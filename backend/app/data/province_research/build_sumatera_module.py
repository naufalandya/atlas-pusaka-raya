# -*- coding: utf-8 -*-
import os

SUMATERA_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "sumatera.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Sumatera (10 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

SUMATERA_PROVINCES = [
    # 01 ACEH
    {
        "code": "01_aceh",
        "name": "Aceh",
        "capital": "Banda Aceh",
        "island": "Sumatera",
        "tribes": "Suku Aceh, Gayo, Alas, Tamiang, Kluet, Singkil, Simeulue",
        "languages": "Bahasa Aceh, Gayo, Alas, Aneuk Jamee, Tamiang, Devayan",
        "motto": "Pancacita (Lima Cita-Cita Menuju Kemakmuran)",
        "subtitle": "Serambi Mekkah dengan keteguhan syariat, marwah Rencong Meucugek, arsitektur Rumoh Aceh anti-gempa, dan ritme tepuk dada Tari Saman Gayo UNESCO.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": 4.6951,
        "lng": 96.7494,
        "philosophical_values": """Falsafah hidup masyarakat Aceh berakar kuat pada pepatah kuno 'Adat bak Po Teumeureuhom, Hukom bak Syiah Kuala, Qanun bak Putroe Phang, Reusam bak Laksamana'. Filosofi ini memadukan hukum syariat Islam dengan kearifan adat leluhur secara harmonis. Nilai kehormatan (marwah), persaudaraan (seumeubeuet), dan kemandirian menjaga kedaulatan tanah rencong menjadi pilar identitas kultural masyarakat Aceh.""",
        "traditional_house": {
            "name": "Rumoh Aceh (Krong Pade)",
            "structure": "Rumah panggung kayu pasak kolosal setinggi 2.5 hingga 3 meter di atas tiang kayu ulin/seumantok berjumlah 16 hingga 24 tiang. Menggunakan sambungan pasak baji (bajee) dan ikatan tali ijuk rotan tanpa sebutir paku besi pun, memberikan fleksibilitas elastis yang meredam gelombang gempa tektonik.",
            "zoning": "Membujur tegak lurus dari Barat ke Timur menghadap Kiblat. Memiliki tiga tingkatan ruang sakral: Seuramoe Keue (serambi depan tempat musyawarah dan menyambut tamu pria), Seuramoe Teungoh atau Jamboe (ruang tengah bertingkat privasi tinggi khusus anak dara dan kamar tidur pengantin), dan Seuramoe Likot (serambi belakang sebagai dapur dan ruang ramah tamah wanita). Bagian kolong bawah dimanfaatkan sebagai Krong Pade (lumbung penyimpanan cadangan gabah padi desa).",
            "ornaments": "Ukir relief tembus bermotif flora sulur kaligrafi Arab, pola awan berarak (awan si-ong), bunga jeumpa melati, dan motif geometris pucuk rebung bertabur warna alami merah tua, hijau, dan emas simbol keagungan tauhid."
        },
        "wedding_custom": {
            "name": "Upacara Adat Perkawinan Peradaban Aceh (Ba Ranup hingga Tueng Dara Baro)",
            "stages": [
                {"name": "Jak Keumaleun & Ba Ranup", "desc": "Pihak keluarga pria menyelidiki kepribadian calon mempelai wanita (Jak Keumaleun), disusul rombongan tetua adat membawa sirih pinang lengkap (Ba Ranup) dalam wadah puan tembaga bertudung saji khas kasab emas sebagai lambang pelamaran resmi."},
                {"name": "Peukong Haba (Mameugang Haba)", "desc": "Musyawarah mufakat penentuan jumlah mahar (jeunamee), hari pelaksanaan akad nikah, dan penetapan adat timbal balik antara kedua belah pihak keluarga besar."},
                {"name": "Malam Boh Gaca (Malam Peugaca)", "desc": "Ritual melukis inai daun gaca merah alami pada jemari dan telapak tangan kedua mempelai selama 3 hingga 7 malam berturut-turut diiringi shalawat dan doa tolak bala oleh Mak Cut (tetua adat perempuan)."},
                {"name": "Tueng Linto Baro & Tueng Dara Baro", "desc": "Prosesi perarakan mempelai pria (Linto Baro) menuju rumah kediaman mempelai wanita (Dara Baro) disambut taburan beras kuning (breueh pade), cuci kaki air mawar, pemotongan bunga mayang kelapa, dan tradisi berbalas pantun adat Aceh."}
            ],
            "dowry": "Mahar dalam tradisi Aceh dihitung dalam satuan Mayam Emas Murni (1 mayam berkisar antara 3.33 gram emas murni). Jumlah mayam berkisar antara 10 hingga 30+ mayam bergantung pada kesepakatan trah keluarga dan status kehormatan.",
            "attire": "Mempelai pria (Linto Baro) mengenakan Kupiah Meukeutop berhias lapis tangkai emas, baju jas beludru hitam bertabur sulaman benang emas kasab Aceh, kain sarung songket sutra ija krong songket, dan sisipan Rencong Meucugek berhulu tanduk kerbau di pinggang. Mempelai wanita (Dara Baro) mengenakan baju Baju Kurung Inong beludru merah marun/hijau tua, celana Siluweue Cekak Musang, selempang Ija Sawak, mahkota Patham Dhou emas bertingkat bungong jeumpa, dan hiasan Kula Peunting menjuntai."
        },
        "culinary": [
            {
                "name": "Kuah Beulangong",
                "desc": "Gulai kari daging sapi atau kambing berkuah rempah pekat yang dimasak di kuali tembaga raksasa (beulangong) menggunakan kayu bakar panas, dipadu dengan potongan nangka muda (boh panah) atau pisang kepok muda, kelapa sangrai giling (u lheu), cabai rawit pedas, dan asam sunti belimbing wuluh kering.",
                "context": "Hidangan seremonial sakral yang dimasak bersama oleh kaum pria saat kenduri Maulid Nabi Muhammad SAW (Khanduri Molod), perayaan adat panen raya, dan pesta perkawinan desa."
            },
            {
                "name": "Mie Aceh Kepiting Rempah Rempah",
                "desc": "Mie kuning pipih tebal kenyal yang ditumis dengan pasta rempah halus 16 bumbu (kapulaga India, jintan, adas manis, ketumbar, cengkeh, kayu manis, dan jahe), kepiting bakau segar bercangkang keras, taoge, kubis, serta emping melinjo dan acar bawang merah Pidie.",
                "context": "Kuliner pesisir legendaris hasil akulturasi niaga maritim saudagar India Gujarat, Arab, Tiongkok, dan Melayu di pelabuhan Selat Malaka."
            },
            {
                "name": "Ayam Tangkap (Garoeng Manok)",
                "desc": "Potongan ayam kampung marinasi bawang putih, kunyit, dan garam yang digoreng kering bersama tumpukan daun temurui (daun salam koja/kari), daun pandan wangi, dan cabai hijau utuh hingga renyah semerbak harum.",
                "context": "Sajian jamuan penghormatan bagi tamu istimewa keluarga kerajaan Aceh sejak zaman Sultan Iskandar Muda."
            },
            {
                "name": "Timphan Srikaya Pisang Raja",
                "desc": "Kue basah tradisional berbalut daun pisang muda layu, dibuat dari adonan tepung ketan putih yang diuleni labu kuning kukus atau pisang raja ranum, diisi vla srikaya santan telur beraroma nangka, lalu dikukus hingga kenyal gurih.",
                "context": "Kue wajib pembuka hari raya Idul Fitri dan Idul Adha yang melahirkan falsafah: 'Uroe Krueh Timphan, Uroe Gadoh Tapai'."
            }
        ],
        "arts": {
            "dance": "Tari Saman Gayo (UNESCO 2011) berupa paduan suara tepuk dada bersaf rapat berkecepatan tinggi tanpa instrumen, Tari Seudati bertempo dinamis dengan petikan jari dan tepuk pinggul pahlawan, serta Tari Ratoeh Jaroe kreasi penari dara.",
            "music": "Ensemble Serune Kalee (aerofon tiup kayu gading berlidah rangkap), perkusi Rapai (rebana kayu nangka berbingkai kulit sapi dengan pasak rotan), Geundrang (gendang berkepala ganda), dan Canang gong kecil.",
            "textile": "Kain Kasab Aceh (sulaman benang emas/perak di atas beludru bermotif Bungong Jeumpa dan Pucuk Rebung) serta Tenun Sutra Nyak Mu Banda Aceh.",
            "weapon": "Rencong Meucugek berhulu melengkung seperti huruf Arab 'Bismillah', Siwah (senjata tikam bertatahkan permata pusaka raja), dan Peudeung Tumbok Lada bilah tajam berhulu gagang kerang kancil."
        },
        "opk_table": [
            {"no": 1, "cat": "senjata", "name": "Rencong Meucugek", "subtitle": "Bilah Tikam Berhulu Lengkung Karakter Bismillah", "city": "Banda Aceh", "status": "WBTb Nasional"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Tari Saman Gayo", "subtitle": "Tarian Seribu Tangan Bersaf Rapat Kecepatan Tinggi", "city": "Gayo Lues", "status": "Warisan Dunia UNESCO 2011"},
            {"no": 3, "cat": "arsitektur", "name": "Rumoh Aceh Krong Pade", "subtitle": "Rumah Kayu Panggung Pasak Tanpa Paku Tahan Gempa", "city": "Aceh Besar", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Kuah Beulangong Rempah", "subtitle": "Gulai Kuali Tembaga Maulid Daging Sapi & Nangka", "city": "Aceh Besar", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Serune Kalee & Rapai", "subtitle": "Aerofon Tiup & Perkusi Rebana Suci Tabuh Adat", "city": "Aceh Utara", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Malam Boh Gaca & Ba Ranup", "subtitle": "Ritus Melukis Daun Inai & Pelamaran Sirih Kasab", "city": "Pidie", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_ACEH_01", "category": "senjata", "title": "Rencong Meucugek", "secondary_title": "Bilah Tikam Berhulu Lengkung Karakter Bismillah", "emoji": "🗡️", "asset_key": "rencong_aceh", "city_regency": "Banda Aceh", "description": "Senjata pusaka tikam khas Aceh dengan gagang melengkung membentuk lafaz Bismillah. Simbol perlawanan suci melawan agresi kolonial.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Rencong", "Pusaka", "Aceh"], "is_popular": True},
            {"id": "REP_ACEH_02", "category": "seni_pertunjukan", "title": "Tari Saman Gayo", "secondary_title": "Tarian Seribu Tangan Bersaf Rapat", "emoji": "🎶", "asset_key": "tari_saman", "city_regency": "Gayo Lues", "description": "Tarian tepuk dada dan paha berkecepatan tinggi yang dilakukan berjajar rapat tanpa instrumen musik, diakui UNESCO atas keunikan ritme dan persaudaraannya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "Warisan Dunia UNESCO 2011", "tags": ["UNESCO", "Tari Saman", "Gayo"], "is_popular": True},
            {"id": "REP_ACEH_03", "category": "arsitektur", "title": "Rumoh Aceh Krong Pade", "secondary_title": "Rumah Kayu Panggung Tahan Gempa", "emoji": "🏛️", "asset_key": "rumah_aceh", "city_regency": "Aceh Besar", "description": "Rumah panggung kayu pasak beratap rumbia dengan kolong penyimpan lumbung padi (krong pade), dirancang fleksibel meredam goncangan gempa bumi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumoh Aceh", "Tradisional"], "is_popular": False},
            {"id": "REP_ACEH_04", "category": "kuliner", "title": "Kuah Beulangong Maulid", "secondary_title": "Gulai Kari Kawah Tembaga Nangka Muda", "emoji": "🍲", "asset_key": "kuah_beulangong", "city_regency": "Aceh Besar", "description": "Gulai kari rempah pekat daging sapi atau kambing yang dimasak bersama di kuali tembaga raksasa saat kenduri Maulid dan perhelatan perkawinan akbar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kuah Beulangong", "Kari", "Aceh"], "is_popular": True},
            {"id": "REP_ACEH_05", "category": "alat_musik", "title": "Serune Kalee & Rapai", "secondary_title": "Aerofon Tiup & Perkusi Rebana Suci", "emoji": "🎺", "asset_key": "serune_kalee", "city_regency": "Aceh Utara", "description": "Instrumen tiup kayu berlidah ganda berpadu dengan tabuhan genderang rapai dalam upacara penyambutan tamu agung dan perayaan adat.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Serune Kalee", "Rapai"], "is_popular": False},
            {"id": "REP_ACEH_06", "category": "upacara_adat", "title": "Adat Pernikahan & Malam Boh Gaca", "secondary_title": "Ritus Melukis Daun Inai Merah Suci", "emoji": "💍", "asset_key": "boh_gaca", "city_regency": "Pidie", "description": "Upacara sakral pelamaran sirih Ba Ranup dan periasan daun inai merah Malam Boh Gaca yang disematkan dengan doa keselamatan pada kedua mempelai pengantin.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Upacara Adat", "Boh Gaca"], "is_popular": False}
        ]
    },

    # 02 SUMATERA UTARA
    {
        "code": "02_sumatera_utara",
        "name": "Sumatera Utara",
        "capital": "Medan",
        "island": "Sumatera",
        "tribes": "Batak Toba, Karo, Mandailing, Simalungun, Pakpak, Angkola, Nias, Melayu Deli",
        "languages": "Bahasa Batak (Toba, Karo, Mandailing, Simalungun, Pakpak), Nias, Melayu Deli",
        "motto": "Marparbue Do Na Niula (Kerja Nyata Membuahkan Hasil Berlimpah)",
        "subtitle": "Kaldera Danau Toba purba, wastra suci Ulos Ragidup, kemegahan Rumah Bolon bergorga sakral, hentakan Gordang Sambilan, dan tradisi lompat batu Fahombo Nias.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": 2.1154,
        "lng": 99.5451,
        "philosophical_values": """Konsep kekerabatan Dalihan Na Tolu (tiga tungku tempat memasak) menjadi falsafah hidup masyarakat Batak: Somba Marhula-hula (hormat takzim kepada keluarga pihak istri sebagai sumber berkat), Elek Marboru (mengayomi dan menyayangi anak perempuan serta ipar), dan Manat Mardongan Tubu (hati-hati, santun, dan menjaga persatuan sesama klan semarga). Di Nias, kehormatan diwujudkan lewat keberanian lompat batu Hombo Batu dan hierarki Orahua.""",
        "traditional_house": {
            "name": "Rumah Bolon Batak & Omo Hada Nias",
            "structure": "Rumah panggung kayu kokoh beratap lengkung melengkung tinggi menyerupai haluan perahu perang kuno, ditopang tiang-tiang kayu bulat besar tanpa pasak paku di atas umpak batu cadas. Di Nias, Omo Sebua (rumah kepala suku) memiliki struktur tiang diagonal tahan gempa bumi tektonik.",
            "zoning": "Konsep tripartit makrokosmos: Kolong bawah (Tombara/Bara) melambangkan dunia bawah tempat ternak dan alat kerja, lantai panggung (Jabu) melambangkan dunia manusia tempat berkehidupan bersama tanpa sekat dinding pembatas permanen, dan loteng atap (Ginjang) melambangkan dunia dewata tempat menyimpan pusaka keramat dan tulang leluhur.",
            "ornaments": "Ukir pahat kayu Gorga Batak dengan kombinasi 3 warna sakral kosmik (Sitolu Bolit): Merah (Garam) perlambang keberanian dan darah, Putih (Bontar) perlambang kesucian, dan Hitam (Birong) perlambang keteguhan dan alam akhirat. Menampilkan motif Gorga Ipon-ipon, Gorga Boraspati (cecak simbol kebijaksanaan dan kemampuan beradaptasi di mana pun), dan payudara empat mata (Adop-adop) simbol kesuburan dan kemakmuran air susu ibu."
        },
        "wedding_custom": {
            "name": "Upacara Adat Perkawinan Batak Toba (Marhusip, Marhata Sinamot hingga Pamasu-masuon)",
            "stages": [
                {"name": "Marhusip (Berbisik Intim)", "desc": "Pertemuan tertutup antar delegasi keluarga dekat pria dan wanita untuk membicarakan rencana lamaran dan garis besar kesepakatan mahar tanpa melibatkan khalayak umum."},
                {"name": "Marhata Sinamot (Musyawarah Mahar Adat)", "desc": "Sidang adat resmi yang dihadiri lengkap oleh unsur Dalihan Na Tolu (Hula-hula, Dongan Tubu, Boru) guna menetapkan besaran mahar (Sinamot), hewan sembelihan (sapi/kerbau), jumlah ulos yang akan diserahkan, dan lokasi pesta adat (Horja Unjuk)."},
                {"name": "Pamasu-masuon Parbogason (Pemberkatan Pernikahan)", "desc": "Pemberkatan nikah suci di gereja yang dipimpin oleh pendeta dengan dihadiri oleh kedua belah pihak keluarga besar dan saksi marga."},
                {"name": "Pesta Horja Unjuk & Mangulosi", "desc": "Pesta unjuk adat akbar di mana pihak Hula-hula menyematkan Ulos Pansamot kepada orang tua pengantin pria, Ulos Hela kepada pasangan pengantin baru, dan Ulos Marjabu sembari menarikan tarian Tor-Tor diiringi gondang sabangunan."}
            ],
            "dowry": "Sinamot (mahar adat berupa uang tunai, hewan ternak kerbau/lembu, atau lahan sawah) yang diperhitungkan secara saksama berdasarkan status garis keturunan marga dan tingkat pendidikan mempelai wanita sebagai bentuk penghargaan martabat keluarga.",
            "attire": "Pengantin pria mengenakan jas hitam beludru bertenun benang emas, lilitan kain tenun Ulos Ragidup atau Ulos Sadum, tutup kepala mahkota Tali-tali Sortali merah keemasan di dahi, serta pusaka keris belati Batak. Pengantin wanita mengenakan kebaya songket merah menyala, kain tenun Ulos Ragi Hotang, ikat kepala Sortali emas bertatahkan permata, kalung susun rantai emas, dan pending gelang ukir perak Batak."
        },
        "culinary": [
            {
                "name": "Arsik Ikan Mas Andaliman",
                "desc": "Ikan mas segar dari Danau Toba yang dimasak utuh memanjang tanpa dibuang sisiknya dengan bumbu kuning melimpah: bulir merica batak Andaliman yang memberikan rasa getar getir kebas di lidah, asam gelugur, lokio (bawang batak), kecombrang (rias), dan kunyit sangrai.",
                "context": "Hidangan sakral yang wajib disajikan oleh pihak Hula-hula dalam upacara adat kelahiran anak, pernikahan, maupun doa restu keberangkatan merantau sebagai simbol keutuhan hidup (Dekke Simudur-udur)."
            },
            {
                "name": "Manuk Napinadar",
                "desc": "Ayam kampung panggang bara arang yang disiram saus bumbu kental pedas gurih berbahan andaliman segar tumbuk, bawang merah bakar, cabai rawit merah, jahe, kemiri sangrai, dan kuah santan kelapa tua atau darah ayam segar (pada varian adat).",
                "context": "Masakan adat penghormatan yang diberikan kepada pahlawan desa atau anggota keluarga yang hendak menghadapi perjuangan besar hidup."
            },
            {
                "name": "Mie Gomak Kuah Lontong Andaliman",
                "desc": "Mie lidi kenyal khas Toba berdiameter besar yang disajikan dengan kuah lontong gulai santan kunyit pedas beraroma andaliman dan serundeng kelapa kering parut.",
                "context": "Kuliner rakyat legendaris sarapan pagi di tepian Danau Toba dan pasar-pasar tradisional Balige."
            },
            {
                "name": "Naniura (Sashimi Tradisional Batak)",
                "desc": "Ikan mas mentah segar yang dimatangkan murni secara kimiawi alami menggunakan air perasan asam jungga (asam sitrun batak) selama 5-6 jam tanpa api, lalu dibaluri pasta bumbu andaliman, unte pangir, kecombrang, dan kacang tanah sangrai giling halus.",
                "context": "Dahulu merupakan hidangan rahasia perjamuan para Raja Batak (Sisingamangaraja) sebelum memimpin musyawarah penting kerajaan."
            }
        ],
        "arts": {
            "dance": "Tari Tor-Tor (Tor-Tor Somba, Tor-Tor Sipitu Cawan dengan mangkuk air suci di atas kepala), patung boneka kayu mistis Sigale-gale yang menari sendiri di Pulau Samosir, dan Tari Fataele perang Nias.",
            "music": "Ensemble Gondang Sabangunan (Sarune Bolon, Taganing drum melodi 5 nada, Ogung gong besar), dan perkusi Gordang Sambilan Mandailing (9 gendang raksasa pemanggil roh leluhur).",
            "textile": "Tenun Ulos Batak (Ulos Ragidup, Ulos Ragi Hotang, Ulos Mangiring, Ulos Sadum) dengan teknik tenun gedogan tradisional yang memakan waktu berbulan-bulan, serta Tenun Nisa Nias.",
            "weapon": "Piso Halasan (pedang pusaka Raja Batak bergagang tanduk rusa berukir), Piso Gaja Dompak (belati bertuah pembawa kemenangan Sisingamangaraja XII), dan pedang Tologu Nias."
        },
        "opk_table": [
            {"no": 1, "cat": "baju", "name": "Tenun Ulos Ragidup Batak", "subtitle": "Wastra Suci Tenun Pengikat Jiwa & Restu Kehidupan", "city": "Toba Samosir", "status": "Kandidat Warisan Dunia UNESCO"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Tari Tor-Tor & Sigale-Gale", "subtitle": "Gerak Ritmis Sakral Persembahan Roh Leluhur", "city": "Samosir", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Bolon Batak", "subtitle": "Lengkung Atap Pelana Kolosal Berhias Gorga 3 Warna", "city": "Simalungun", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Arsik Ikan Mas Andaliman", "subtitle": "Olahan Ikan Sakral Berbumbu Merica Batak Getar", "city": "Balige", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Gordang Sambilan Mandailing", "subtitle": "Sembilan Genderang Dinamis Ritus Horja Godang", "city": "Mandailing Natal", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Fahombo Batu Nias", "subtitle": "Tradisi Lompat Monolit Batu 2 Meter Kedewasaan Pria", "city": "Nias Selatan", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SUMUT_01", "category": "baju", "title": "Tenun Ulos Ragidup Batak", "secondary_title": "Wastra Suci Tenun Pengikat Jiwa & Restu", "emoji": "🧣", "asset_key": "ulos_batak", "city_regency": "Toba Samosir", "description": "Wastra tenun sakral dengan pola geometris ragidup (simbol kehidupan) yang dihadiahkan orang tua sebagai restu kehangatan jiwa dan perlindungan ilahi.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Kandidat Warisan Dunia UNESCO", "tags": ["Wastra", "Ulos", "Batak Toba"], "is_popular": True},
            {"id": "REP_SUMUT_02", "category": "seni_pertunjukan", "title": "Tari Tor-Tor & Sigale-Gale", "secondary_title": "Gerak Ritmis Persembahan Roh Leluhur", "emoji": "🎭", "asset_key": "tari_tortor", "city_regency": "Samosir", "description": "Tarian sakral diiringi tetabuhan gondang sabangunan dan patung kayu Sigale-gale yang dapat menari magis mengenang putra raja tercinta.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Tor-Tor", "Sigale-Gale"], "is_popular": True},
            {"id": "REP_SUMUT_03", "category": "arsitektur", "title": "Rumah Bolon Batak", "secondary_title": "Lengkung Atap Pelana Pelindung Kaum", "emoji": "🏛️", "asset_key": "rumah_bolon", "city_regency": "Simalungun", "description": "Arsitektur panggung kayu kolosal dengan ornamen ukiran Gorga tiga warna sakral (merah, putih, hitam) penjaga tolak bala.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Bolon", "Batak"], "is_popular": False},
            {"id": "REP_SUMUT_04", "category": "kuliner", "title": "Arsik Ikan Mas Andaliman", "secondary_title": "Olahan Ikan Berbumbu 'Merica Batak'", "emoji": "🐟", "asset_key": "arsik_ikan", "city_regency": "Balige", "description": "Ikan mas danau dimasak bumbu kuning kental asam gelugur, lokio, dan bulir andaliman liar yang memberi rasa getir kebas khas dataran tinggi.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Arsik", "Andaliman"], "is_popular": True},
            {"id": "REP_SUMUT_05", "category": "alat_musik", "title": "Gordang Sambilan Mandailing", "secondary_title": "Sembilan Genderang Dinamis Musik Kerajaan", "emoji": "🥁", "asset_key": "gordang_sambilan", "city_regency": "Mandailing Natal", "description": "Ensemble sembilan buah gendang kayu panjang bertingkat tangga nada yang ditabuh dalam ritme poliritmik upacara adat Horja Godang.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Gordang Sambilan"], "is_popular": False},
            {"id": "REP_SUMUT_06", "category": "upacara_adat", "title": "Lompat Batu Fahombo Nias", "secondary_title": "Uji Nyali Monolit Kedewasaan Ksatria", "emoji": "🗿", "asset_key": "fahombo_nias", "city_regency": "Nias Selatan", "description": "Tradisi melompati piramida tumpukan batu setinggi lebih dari 2 meter tanpa menyentuh puncaknya sebagai penanda kedewasaan ksatria prajurit Nias.", "badge_color": "#4F46E5", "accent_color": "#4338CA", "image_url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tradisi", "Fahombo", "Nias", "Lompat Batu"], "is_popular": False}
        ]
    },

    # 03 SUMATERA BARAT
    {
        "code": "03_sumatera_barat",
        "name": "Sumatera Barat",
        "capital": "Padang",
        "island": "Sumatera",
        "tribes": "Suku Minangkabau (Koto, Piliang, Bodi, Caniago), Mentawai",
        "languages": "Bahasa Minangkabau, Mentawai",
        "motto": "Tuah Sakato (Kesepakatan Musyawarah Membawa Tuah)",
        "subtitle": "Keluarga matrilineal terbesar dunia, Rumah Gadang bergonjong tanduk kerbau, mahakarya kuliner Rendang Warisan UNESCO, dan pesona Tari Piring di atas pecahan piring kaca.",
        "bg_image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1800&auto=format&fit=crop&q=85",
        "lat": -0.7399,
        "lng": 100.8000,
        "philosophical_values": """Falsafah Minangkabau bertumpu pada adagium monumental: 'Adat Basandi Syarak, Syarak Basandi Kitabullah (ABS-SBK)' serta 'Alam Takambang Jadi Guru'. Sistem kekerabatan menganut garis keturunan ibu (Matrilineal), di mana harta pusaka tinggi (tanah adat dan Rumah Gadang) diwariskan dari ibu kepada anak perempuan guna menjamin martabat dan kesejahteraan kaum perempuan, sedangkan peran kepemimpinan adat dan perlindungan keluarga dipegang oleh saudara laki-laki (Tungganai/Mamak).""",
        "traditional_house": {
            "name": "Rumah Gadang (Rumah Bagonjong)",
            "structure": "Rumah panggung kayu kolosal dengan bentuk atap melengkung tajam bertingkat menyerupai tanduk kerbau (gonjong), melambangkan kemenangan adu kerbau leluhur dan tekad menjulang ke langit. Dinding terbuat dari papan kayu ulin atau anyaman bambu (sasak bugih), berdiri di atas tiang kayu yang bertumpu pada batu ceper pipih (sandi) sehingga dapat berosilasi lentur menahan gempa bumi tanpa patah.",
            "zoning": "Ruang terbagi dalam hitungan ganjil petak (lanjar). Bagian depan merupakan aula terbuka memanjang (anjung) untuk musyawarah adat, sedangkan petak-petak kamar tidur berjejer di bagian belakang. Kamar paling ujung diperuntukkan bagi anak perempuan yang baru menikah, sedangkan anak laki-laki yang beranjak baligh tidur di Surau desa untuk belajar mengaji dan silat (Randai/Silek). Di pelataran depan berdiri Rangkiang (lumbung padi: Si Bayau-bayau, Si Tangguang Lapa, Si Bayo-bayo) sebagai simbol ketahanan pangan adat.",
            "ornaments": "Ukiran kayu relief penuh warna merah tua, emas, dan biru yang terinspirasi dari alam semesta Minang: motif Kaluak Paku Kacang Balimbiang (tumbuh melingkar simbol introspeksi diri), Itiak Pulang Patang (itik beriringan pulang petang simbol ketertiban dan musyawarah), serta Pucuk Rebung (muda berguna, tua kokoh melindung)."
        },
        "wedding_custom": {
            "name": "Prosesi Adat Perkawinan Minangkabau (Maresek, Batimbang Tando, Malam Bainai, Manjapuik Marapulai)",
            "stages": [
                {"name": "Maresek (Penjajakan Awal)", "desc": "Pihak keluarga perempuan mengutus tetua perempuan (Tante/Bako) untuk mendatangi keluarga pihak pria secara diam-diam untuk menjajaki kemungkinan pinangan."},
                {"name": "Batimbang Tando (Bertukar Tanda/Ikatan Adat)", "desc": "Upacara pertunangan resmi di mana kedua belah pihak keluarga saling bertukar pusaka keluarga bernilai tinggi (keris, kain songket, atau koin perak kuno) sebagai tanda pengikat janji suci yang tidak boleh diingkari sepihak."},
                {"name": "Malam Bainai (Menumbuk Inai Pengantin)", "desc": "Malam pelepasan masa lajang calon mempelai wanita (Anak Daro) diiringi ritual penempelan daun inai merah di kuku oleh para sesepuh wanita keluarga sembari membisikkan petuah kebajikan hidup berumah tangga."},
                {"name": "Manjapuik Marapulai & Basandiang di Pelaminan", "desc": "Prosesi penjemputan mempelai pria (Marapulai) oleh keluarga perempuan dengan membawa arak-arakan sirih adat, pemberian gelar kehormatan pusaka adat (Gelar Sutan/Marah) kepada mempelai pria sesuai adagium: 'Ketek banamo, gadang bagala', dilanjutkan duduk bersanding di pelaminan songket emas bertingkat."}
            ],
            "dowry": "Tradisi uang jemputan (Uang Japuik) atau mas kawin adat (Tando) yang diserahkan berdasarkan kesepakatan kaum adat, melambangkan penghormatan terhadap martabat mempelai pria yang akan bertamu (Urang Sumando) di kaum keluarga istrinya.",
            "attire": "Pengantin wanita (Anak Daro) mengenakan busana adat megah berbalut beludru merah kencang bertabur benang emas, kain songket tenun Pandai Sikek, kalung dukuh bertingkat emas, dan mahkota kepala kuningan berlapis emas murni raksasa yang sangat megah bernama Suntiang Gadang Minang seberat 3 hingga 5 kilogram. Pengantin pria (Marapulai) mengenakan jas beludru hitam berkerah tinggi (Baju Gadang), celana longgar songket sarawa, destar kain songket Deta Saluak, sisipan keris pusaka condong ke kiri, dan kain sarung sesamping songket emas."
        },
        "culinary": [
            {
                "name": "Rendang Daging Daka-Daka Payakumbuh",
                "desc": "Mahakarya gastronomi global terbaik dunia UNESCO. Potongan daging sapi kualitas prima yang dimasak perlahan (slow-cooking) selama 6 hingga 8 jam bersama santan murni kelapa tua parut peras, cabai merah keriting Bukit Tinggi, serai, daun jeruk purut, daun kunyit, lengkuas, dan puluhan rempah aromatik hingga cairan menyusut sempurna dari gulai, kalio, hingga menjadi rendang hitam legam berpasir gurih kaya antioksidan alami.",
                "context": "Simbol filosofi adat kepemimpinan Minang: Daging (simbol Niniak Mamak para pemimpin suku), Kelapa (simbol Cadiak Pandai kaum cendekiawan), Cabai (simbol Alim Ulama yang tegas mengajarkan syariat), dan Rempah (simbol Keluarga Besar Minangkabau yang mempersatukan)."
            },
            {
                "name": "Ayam Pop Bukittinggi",
                "desc": "Ayam kampung muda tanpa kulit yang dimarinasi bumbu bawang putih dan air kelapa muda manis, dikukus hingga dagingnya sangat empuk putih merekah, lalu dicelup sekejap (flash-fried) dalam minyak kelapa panas, disajikan dengan saus tomat cabai merah asam manis gurih dan rebusan daun singkong muda.",
                "context": "Kuliner legendaris perlintasan Bukittinggi yang telah menyajikan kehangatan rasa sejak pertengahan abad ke-20."
            },
            {
                "name": "Dendeng Batokok Cabe Ijo Balado",
                "desc": "Irisan tipis daging sapi yang direbus empuk bersama bumbu rempah, dipukul-pukul (batokok) dengan batu gilingan hingga pipih berserat, dibakar di atas bara arang batok, lalu disiram sambal uleg kasar cabai hijau keriting, bawang merah, dan tomat hijau segar berminyak kelapa.",
                "context": "Sajian favorit para saudagar dan musafir rantau yang singgah di kedai nasi kapau legendaris."
            },
            {
                "name": "Lamang Tapai Ketan Hitam",
                "desc": "Beras ketan putih dicampur santan gurih yang dimasukkan ke dalam ruas bambu talang beralas daun pisang muda, dipanggang condong di dekat perapian api kayu bakar (malamang), disajikan bersama kuah tape ketan hitam (tapai) beragi manis semriwing.",
                "context": "Kudapan adat wajib saat peringatan Maulid Nabi, perayaan Idul Fitri, dan pesta khatam Al-Qur'an anak-anak Minang."
            }
        ],
        "arts": {
            "dance": "Tari Piring (penari wanita dan pria mengayunkan dua piring porselen di telapak tangan tanpa jatuh berujung atraksi menginjak tumpukan pecahan piring beling tajam), Tari Payung lambang kasih sayang asmara, dan teater seni bela diri Randai bernyanyi vokal Simarantang.",
            "music": "Saluang (seruling bambu tiup melankolis bernada pentatonis Minang yang ditiup tanpa henti menggunakan teknik pernapasan melingkar), Talempong (gong logam kecil dipukul bernada diatonis ritmis), Gandang Tambua Tasa, dan Bansi.",
            "textile": "Songket Pandai Sikek berbenang emas makao murni (motif Saik Galamai, Kaluak Paku, Pucuak Rabuang) yang ditenun dengan kerapatan mikro benang sutra bernilai seni sangat tinggi.",
            "weapon": "Keris Minang berhulu kepala burung garuda, Karih pusaka ninik mamak berluk meliuk, Ruduih (senjata tebas perang Paderi), dan Kurambiak (Karambit pisau melengkung cakar harimau sakral silat Harimau Minangkabau)."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Rendang Daging Daka-Daka", "subtitle": "Mahakarya Gastronomi Dunia 4 Pilar Filosofi Adat", "city": "Payakumbuh", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Gadang Bagonjong", "subtitle": "Arsitektur Pasak Lentur Sandi Anti-Gempa Bumi", "city": "Tanah Datar", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Piring & Randai", "subtitle": "Atraksi Injak Piring Beling & Teater Silat Kaba", "city": "Solok", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Songket Pandai Sikek Emas", "subtitle": "Tenun Emas Makao Matrilineal Kerapatan Tinggi", "city": "Tanah Datar", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Kurambiak Cakar Harimau", "subtitle": "Bilah Melengkung Mematikan Silek Tradisional", "city": "Bukittinggi", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Batimbang Tando & Suntiang Gadang", "subtitle": "Ritus Bertukar Tanda & Mahkota Emas 5 Kg Pengantin", "city": "Padang", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SUMBAR_01", "category": "kuliner", "title": "Rendang Daging Minangkabau", "secondary_title": "Mahakarya Kuliner Terlezat Dunia Warisan Leluhur", "emoji": "🥘", "asset_key": "rendang_minang", "city_regency": "Payakumbuh", "description": "Olahan daging sapi rempah santan perlahan 8 jam yang diakui dunia atas kedalaman rasa dan filosofi persatuan 4 unsur kepemimpinan adat.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["Kuliner", "Rendang", "Minangkabau", "UNESCO"], "is_popular": True},
            {"id": "REP_SUMBAR_02", "category": "arsitektur", "title": "Rumah Gadang Bagonjong", "secondary_title": "Arsitektur Tahan Gempa Simbol Kemenangan Adat", "emoji": "🏛️", "asset_key": "rumah_gadang", "city_regency": "Tanah Datar", "description": "Rumah adat kaum matrilineal beratap gonjong tanduk kerbau menjulang langit dengan sistem tiang sandi bebas pasak anti-gempa.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Gadang", "Minang"], "is_popular": True},
            {"id": "REP_SUMBAR_03", "category": "seni_pertunjukan", "title": "Tari Piring & Randai", "secondary_title": "Atraksi Menginjak Pecahan Piring Beling Kaca", "emoji": "🎭", "asset_key": "tari_piring", "city_regency": "Solok", "description": "Tarian akrobatik mengayunkan dua piring porselen tanpa jatuh diakhiri atraksi menginjak pecahan beling tajam sebagai perlambang rasa syukur panen raya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kesenian", "Tari Piring", "Randai"], "is_popular": True},
            {"id": "REP_SUMBAR_04", "category": "baju", "title": "Songket Pandai Sikek & Suntiang", "secondary_title": "Tenun Emas Makao & Mahkota Pengantin 5 Kg", "emoji": "👑", "asset_key": "songket_suntiang", "city_regency": "Tanah Datar", "description": "Kemewahan kain tenun benang emas Pandai Sikek berpadu dengan mahkota Suntiang Gadang keemasan seberat 5 kg yang mencerminkan kemuliaan mempelai wanita.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Songket", "Suntiang", "Pernikahan"], "is_popular": False},
            {"id": "REP_SUMBAR_05", "category": "senjata", "title": "Kurambiak Cakar Harimau", "secondary_title": "Bilah Melengkung Silat Tradisional Harimau", "emoji": "🗡️", "asset_key": "karambit_minang", "city_regency": "Bukittinggi", "description": "Senjata genggam melengkung terinspirasi cakar harimau Sumatera yang digunakan pendekar Silek Minangkabau dalam pertarungan jarak dekat mematikan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Karambit", "Silek"], "is_popular": False},
            {"id": "REP_SUMBAR_06", "category": "alat_musik", "title": "Saluang & Talempong Pacik", "secondary_title": "Tiup Bambu Melankolis & Gong Logam Ritmis", "emoji": "🎺", "asset_key": "saluang_talempong", "city_regency": "Agam", "description": "Instrumen tiup bambu saluang dengan teknik pernapasan tanpa henti berpadu dengan ketukan ritmis logam talempong pacik pengiring pesta adat nagari.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Saluang", "Talempong"], "is_popular": False}
        ]
    },

    # 04 RIAU
    {
        "code": "04_riau",
        "name": "Riau",
        "capital": "Pekanbaru",
        "island": "Sumatera",
        "tribes": "Suku Melayu Riau, Sakai, Talang Mamak, Bonai, Orang Laut",
        "languages": "Bahasa Melayu Riau",
        "motto": "Bumi Lancang Kuning (Kejayaan Bahari Berdaulat)",
        "subtitle": "Pusat tamadun Melayu Riau, kemegahan Istana Siak Asserayah Hasyimiah, Rumah Selaso Jatuh Kembar, kelincahan gerak Tari Zapin, dan tenun sutra Siak berbenang emas.",
        "bg_image": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.2933,
        "lng": 101.7068,
        "philosophical_values": """Falsafah Melayu Riau berpegang teguh pada adagium: 'Adat bersendi syarak, syarak bersendi Kitabullah. Yang tua dihormati, yang muda disayangi, yang sama sebaya dikasihi'. Kearifan leluhur terpatri dalam Tunjuk Ajar Melayu karya Tenas Effendy yang mengajarkan keutamaan budi pekerti, amanah kepemimpinan, dan pelestarian rimba tanah ulayat: 'Tahu asal mula jadi, tahu hidup kan mati, tahu menjaga marwah negeri'.""",
        "traditional_house": {
            "name": "Rumah Selaso Jatuh Kembar",
            "structure": "Rumah panggung kayu meranti atau kulim bertiang tinggi dengan tangga masuk beratap selasar ganda (selaso). Selasar luar memiliki lantai lebih rendah daripada ruang tengah inti (jatuh kembar), memberikan sirkulasi udara sejuk di iklim tropis lembap.",
            "zoning": "Terbagi atas Selaso Luar (tempat duduk bermusyawarah pria dan menerima tamu asing), Ruang Tengah (tempat perhelatan adat, mengaji, dan tidur keluarga inti), serta Ruang Dapur/Penjempitan (tempat aktivitas kaum perempuan). Pada puncak bumbungan atap bersilang ornamen Selembayung menyerupai sepasang tanduk rusa atau kepala perahu naga pembawa berkah.",
            "ornaments": "Ukiran tembus papan tebuk bermotif flora sulur kaligrafi: Pucuk Rebung (lambang harapan masa depan), Awan Larat (lambang kelapangan budi), Kuntum Merebak (keanggunan), dan Itik Pulang Petang (kerukunan warga)."
        },
        "wedding_custom": {
            "name": "Perkawinan Adat Melayu Siak Riau (Merisik, Berinai Lebat, hingga Berbalas Pantun Pintu)",
            "stages": [
                {"name": "Merisik & Meminang", "desc": "Penyelidikan budi pekerti wanita oleh perwakilan keluarga pria membawa tepak sirih bertudung kain songket."},
                {"name": "Mengantar Tanda & Gantung-Gantung", "desc": "Pemberian tanda ikatan cincin belah rotan serta gotong royong menghias rumah kediaman dengan tabir pelaminan aneka warna adat."},
                {"name": "Malam Berinai Lebat", "desc": "Ritual pemolesan inai merah pada kuku jemari kedua mempelai diiringi lantunan zikir barzanji dan doa keselamatan oleh 7 tetua adat."},
                {"name": "Buka Pintu Hadang Kain & Bersanding", "desc": "Rombongan pengantin pria dihadang kain tabir di depan pintu rumah mempelai wanita dan wajib memenangkan tradisi berbalas pantun adat serta membayar uang buka pintu adat sebelum bersanding di pelaminan megah."}
            ],
            "dowry": "Mahar emas murni atau koin perak, disertai hantaran Tepak Sirih lengkap berkapur berpinang dan seperangkat kain tenun sutra Siak.",
            "attire": "Pengantin pria mengenakan Baju Kurung Cekak Musang beludru biru tua/kuning keemasan dengan lilitan Kain Samping Songket Siak sebatas lutut, ikat kepala Tanjak Dendam Tak Sudah, dan sisipan Keris Tumbuk Lada. Pengantin wanita mengenakan Baju Kurung Teluk Belanga sutra bertekat emas, kain sarung songket Siak motif siku keluang, mahkota Sunting Jurai Emas menjuntai, dan kalung dokoh bertingkat tiga."
        },
        "culinary": [
            {
                "name": "Gulai Belacan Udang Sungai Siak",
                "desc": "Olahan udang galah sungai berdaging manis kenyal yang dimasak dalam kuah santan kental merah pekat beraroma terasi belacan bakar khas pesisir, berpadu dengan petai renyah dan asam kandis yang gurih menggugah selera.",
                "context": "Masakan istimewa perjamuan kesultanan Siak dan pesta kenduri syukuran nelayan tepian Sungai Siak."
            },
            {
                "name": "Asam Pedas Ikan Baung",
                "desc": "Ikan air tawar Baung sungai berdaging tebal lembut tanpa duri halus, dimasak dalam kuah merah asam pedas tanpa santan dengan rempah cabai merah keriting, daun kesum wangi, serai memar, dan belimbing wuluh segar.",
                "context": "Kuliner harian kebanggaan masyarakat Riau yang menyegarkan tubuh di pesisir khatulistiwa."
            },
            {
                "name": "Bolu Kemojo Pandan Wangi",
                "desc": "Kue basah tradisional bertekstur legit padat menyerupai bingka, dipanggang dalam loyang kuningan berbentuk kelopak bunga kamboja (kemojo) dengan aroma wangi pekat air perasan daun suji pandan asli, santan kelapa tua, dan mentega.",
                "context": "Kue hantaran wajib pada upacara adat peminangan dan hidangan kehormatan menyambut tamu kerabat."
            },
            {
                "name": "Miso Pekanbaru Kaldu Sapi Rempah",
                "desc": "Perpaduan mie kuning kenyal dan bihun putih yang disiram kuah kaldu sapi bening gurih berbumbu cengkeh, kayu manis, dan kapulaga, disajikan dengan suwiran ayam goreng gurih, tahu goreng iris, daun seledri, dan kerupuk singkong renyah.",
                "context": "Kuliner rakyat legendaris perjumpaan sore hari di kota Pekanbaru."
            }
        ],
        "arts": {
            "dance": "Tari Zapin Siak (tarian langkah kaki dinamis berpasangan berirama padang pasir Melayu sarat nilai kesantunan), Tari Mak Yong, dan Tari Joget Lambak.",
            "music": "Gambus Melayu berdawai petik akustik, gendang Marwas kecil penentu ritme zapin, rebana Kompang, dan tiupan serunai Melayu.",
            "textile": "Tenun Siak Songket sutra berbenang emas makao (motif Pucuk Rebung, Siku Keluang, Bunga Tanjung, Awan Larat) warisan Permaisuri Tengku Maharatu.",
            "weapon": "Pedang Jenawi (pedang perang lurus panjang bermata satu panglima Siak), Tumbuk Lada (belati pendek tikam beracun), dan Keris Sempena Riau."
        },
        "opk_table": [
            {"no": 1, "cat": "seni_pertunjukan", "name": "Tari Zapin Siak Riau", "subtitle": "Tarian Langkah Kaki Santun Rumpun Melayu Nusantara", "city": "Siak", "status": "WBTb Nasional"},
            {"no": 2, "cat": "arsitektur", "name": "Rumah Selaso Jatuh Kembar", "subtitle": "Rumah Panggung Bumbungan Selembayung Tanduk Rusa", "city": "Pekanbaru", "status": "WBTb Nasional"},
            {"no": 3, "cat": "wastra", "name": "Tenun Siak Songket Emas", "subtitle": "Wastra Tenun Sutra Pusaka Sultan Siak Sri Indrapura", "city": "Siak", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Gulai Belacan Udang Sungai", "subtitle": "Kuah Santan Merah Terasi Panggang Petai Pesisir", "city": "Bengkalis", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Pedang Jenawi & Tumbuk Lada", "subtitle": "Pedang Lurus Perang & Belati Tikam Panglima Melayu", "city": "Kampar", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Malam Berinai Lebat Siak", "subtitle": "Ritus Melukis Daun Inai & Zikir Barzanji Pengantin", "city": "Siak", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_RIAU_01", "category": "seni_pertunjukan", "title": "Tari Zapin Siak Riau", "secondary_title": "Tarian Langkah Santun Akulturasi Melayu Arab", "emoji": "💃", "asset_key": "tari_zapin", "city_regency": "Siak", "description": "Tarian pergaulan Melayu sarat nilai ketakwaan yang dibawakan dengan langkah kaki berirama dinamis diiringi petikan gambus dan tetabuhan gendang marwas.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Zapin", "Siak", "Melayu"], "is_popular": True},
            {"id": "REP_RIAU_02", "category": "arsitektur", "title": "Rumah Selaso Jatuh Kembar", "secondary_title": "Balai Panggung Bertakhta Selembayung", "emoji": "🏛️", "asset_key": "rumah_selaso", "city_regency": "Pekanbaru", "description": "Arsitektur balai musyawarah Melayu dengan selasar luar bertingkat rendah dan hiasan bumbungan silang Selembayung penolak bala.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Selaso Jatuh Kembar", "Melayu"], "is_popular": True},
            {"id": "REP_RIAU_03", "category": "wastra", "title": "Tenun Siak Songket Emas", "secondary_title": "Wastra Sutra Bertekat Benang Emas Kerajaan", "emoji": "🧣", "asset_key": "tenun_siak", "city_regency": "Siak", "description": "Kain tenun songket mewah warisan Kesultanan Siak dengan ragam hias pucuk rebung dan awan larat berbenang emas makao mutu tinggi.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Siak", "Songket"], "is_popular": False},
            {"id": "REP_RIAU_04", "category": "kuliner", "title": "Gulai Belacan Udang Sungai", "secondary_title": "Gulai Santan Pedas Gurih Terasi Belacan Bakar", "emoji": "🍲", "asset_key": "gulai_belacan", "city_regency": "Bengkalis", "description": "Olahan udang galah sungai Siak berkuah santan pedas pekat berbumbu terasi belacan sangrai dan petai segar khas perairan gambut Melayu.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Gulai Belacan", "Riau"], "is_popular": False},
            {"id": "REP_RIAU_05", "category": "senjata", "title": "Pedang Jenawi Panglima Melayu", "secondary_title": "Pedang Lurus Perang Bermata Satu", "emoji": "🗡️", "asset_key": "pedang_jenawi", "city_regency": "Kampar", "description": "Pedang lurus baja sepanjang satu meter bermata satu dengan gagang kayu bertatah kuningan pusaka panglima perang maritim Riau.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Pedang Jenawi", "Pusaka"], "is_popular": False},
            {"id": "REP_RIAU_06", "category": "upacara_adat", "title": "Perkawinan Adat Berinai Lebat", "secondary_title": "Ritus Daun Inai & Balas Pantun Pintu", "emoji": "💍", "asset_key": "berinai_riau", "city_regency": "Siak", "description": "Tradisi memoleskan inai merah di kuku jari mempelai diiringi zikir barzanji dan adu ketangkasan berbalas pantun buka pintu adat sebelum bersanding.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Upacara Adat", "Berinai", "Pantun"], "is_popular": False}
        ]
    },

    # 05 KEPULAUAN RIAU
    {
        "code": "05_kepulauan_riau",
        "name": "Kepulauan Riau",
        "capital": "Tanjungpinang",
        "island": "Sumatera",
        "tribes": "Suku Melayu Kepulauan, Orang Laut (Suku Laut/Sama-Bajau), Tionghoa Selat",
        "languages": "Bahasa Melayu Kepulauan",
        "motto": "Berpancang Amanah Bersauh Marwah (Kemandirian Berpijak pada Kehormatan)",
        "subtitle": "Bumi Segantang Lada, tanah kelahiran standarisasi Bahasa Indonesia di Pulau Penyengat, Gurindam Dua Belas karya Raja Ali Haji, dan arsitektur Rumah Belah Bubung.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": 3.9456,
        "lng": 108.1429,
        "philosophical_values": """Falsafah peradaban bahari Kepulauan Riau berakar pada karya sastra adiluhung 'Gurindam Dua Belas' karya Pahlawan Nasional Raja Ali Haji: 'Barang siapa mengenal yang empat, maka ia itulah orang yang ma'rifat. Barang siapa mengenal diri, maka telah mengenal Tuhan yang bahari'. Kesantunan bertutur, kejujuran budi, dan keterbukaan terhadap pergaulan antarbangsa di Selat Malaka menjadi jiwa masyarakat Kepri.""",
        "traditional_house": {
            "name": "Rumah Belah Bubung (Rumah Rabung)",
            "structure": "Rumah panggung kayu pesisir yang berdiri di atas tiang kayu bakau atau tembesu di atas permukaan pasang surut air laut (kelong) atau tepi pantai. Atap berbentuk pelana terbelah simetris (belah bubung) yang ditutupi anyaman daun rumbia atau genteng sirap kayu.",
            "zoning": "Terbagi atas Selasar Depan (tempat merajut jaring ikan dan menyambut tetamu), Rumah Induk (kamar tidur keluarga dan ruang doa), serta Selasar Belakang/Dapur (tempat pengolahan hasil laut). Bagian kolong air dimanfaatkan sebagai tambatan perahu pompong nelayan.",
            "ornaments": "Papan lisplang berukir motif Pucuk Rebung, Geometri Bintang Sembilan, dan kisi-kisi ventilasi bermotif sulur sirih penyejuk angin laut."
        },
        "wedding_custom": {
            "name": "Upacara Adat Tepuk Tepung Tawar & Pernikahan Tamadun Melayu Kepri",
            "stages": [
                {"name": "Merisik & Hantar Tanda Sirih", "desc": "Utusan keluarga pria membawa tepak sirih bertutup kain songket kuning untuk memastikan status kesiapan anak dara."},
                {"name": "Menggantung & Mandi Sampat", "desc": "Tradisi memasang kelambu pelaminan berenda emas dan ritual mandi bunga tujuh rupa membersihkan diri dari aura buruk."},
                {"name": "Tepuk Tepung Tawar (Ritus Renjis)", "desc": "Prosesi penaburan beras kuning, beras putih, berteh (padi sangrai), dan merenjiskan air wangi daun setawar sedingin di telapak tangan pengantin oleh para sesepuh sebagai doa keselamatan hidup."},
                {"name": "Makan Berhadap & Berarak Diiringi Kompang", "desc": "Arak-arakan mempelai pria diiringi tetabuhan genderang Kompang dan lantunan Gurindam Dua Belas, disusul upacara makan hidangan sehidang berdua di depan pelaminan."}
            ],
            "dowry": "Uang hantaran adat dalam mata uang ringgit perak atau mayam emas, disertai tepak sirih tembaga, buah-buahan segar, dan kue tradisional lapis legit.",
            "attire": "Pengantin pria mengenakan Teluk Belanga beludru kuning keemasan berhias sulam tekat emas, lilitan kain sarung songket Kepri, penutup kepala Tanjak Dendam Tak Sudah, serta keris berhulu gading. Pengantin wanita mengenakan Kebaya Labuh sutra panjang berpadu kain songket motif pucuk rebung berenda emas, sanggul lipat pandan bertabur bunga melati hidup, dan kalung rantai dokoh sembilan tingkat."
        },
        "culinary": [
            {
                "name": "Otak-Otak Tenggiri Bakar Daun Kelapa",
                "desc": "Daging ikan tenggiri segar cincang halus yang dibumbui pasta cabai merah, santan kental, serai, bawang merah, dan kunyit, dibungkus daun kelapa hijau memanjang, lalu dipanggang di atas bara arang batok hingga mengeluarkan aroma asap gurih harum.",
                "context": "Kudapan pesisir legendaris khas perairan Pulau Bintan dan Tanjungpinang yang dinikmati bersama sambal kacang cuka merah."
            },
            {
                "name": "Mie Lendir Kuah Kacang Ubi Manis",
                "desc": "Mie kuning kenyal yang disiram kuah kental pekat berwarna cokelat gurih manis berbahan kacang tanah sangrai giling halus yang dimasak bersama ubi jalar rebus, gula merah, dan kaldu udang, disajikan dengan telur rebus belah dua, taoge segar, dan taburan cabai rawit hijau iris.",
                "context": "Sarapan legendaris pelabuhan laut yang menghangatkan tubuh para musafir pulau."
            },
            {
                "name": "Luti Gendang Anambas",
                "desc": "Roti goreng berbentuk lonjong bertabur tepung renyah di luar dengan tekstur lembut di dalam, berisi adonan abon daging ikan tongkol segar yang dimasak bumbu cabai pedas manis gurih.",
                "context": "Camilan khas Kepulauan Anambas yang menjadi teman minum teh tarik di kedai kopi tradisional."
            },
            {
                "name": "Sup Ikan Batam Kuah Asin Sawi Asin",
                "desc": "Fillet daging ikan kakap merah atau tenggiri segar yang direbus dalam kuah kaldu bening gurih berbumbu bawang merah goreng, tomat hijau iris, daun selada, dan sawi asin fermentasi yang menyegarkan tenggorokan.",
                "context": "Mahakarya kuliner akulturasi Melayu dan Tionghoa Selat di pesisir modern Pulau Batam."
            }
        ],
        "arts": {
            "dance": "Tari Persembahan Sirih (Sekapur Sirih) penyambutan tamu agung, Tari Tandak sedati Melayu pantai, dan Tari Inai penutup perhelatan perkawinan.",
            "music": "Kompang (perkusi rebana tanpa kerincingan yang ditabuh secara poliritmik bersahut-sahutan), Gendang Siantan, dan Nafiri tiup.",
            "textile": "Batik Gonggong Tanjungpinang (batik modern bermotif siput laut gonggong endemik) dan Tenun Songket Daun Sirih Kepri.",
            "weapon": "Keris Selat Melaka berpamor wos wutah, Tumbuk Lada bilah melengkung pendek, dan Badik Tumbok Kelong nelayan."
        },
        "opk_table": [
            {"no": 1, "cat": "upacara_adat", "name": "Upacara Tepuk Tepung Tawar", "subtitle": "Ritus Renjis Daun Setawar Sedingin Doa Keberkahan", "city": "Tanjungpinang", "status": "WBTb Nasional"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Gurindam Dua Belas Raja Ali Haji", "subtitle": "Karya Sastra Filsafat Moral Bahasa Indonesia", "city": "Pulau Penyengat", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Belah Bubung Pasang Surut", "subtitle": "Arsitektur Panggung Kayu Tahan Hempasan Air Laut", "city": "Bintan", "status": "WBTb Nasional"},
            {"no": 4, "cat": "kuliner", "name": "Otak-Otak Tenggiri Daun Kelapa", "subtitle": "Ikan Panggang Bara Arang Daun Kelapa Segar", "city": "Tanjungpinang", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Kompang Poliritmik Melayu", "subtitle": "Perkusi Tabuh Rebana Pengiring Tamadun Adat", "city": "Batam", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Keris Melayu Pulau Penyengat", "subtitle": "Pusaka Berhulu Kepala Burung Garuda Emas", "city": "Tanjungpinang", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_KEPRI_01", "category": "upacara_adat", "title": "Upacara Tepuk Tepung Tawar", "secondary_title": "Ritus Renjis Daun Setawar Sedingin", "emoji": "🌿", "asset_key": "tepung_tawar", "city_regency": "Tanjungpinang", "description": "Ritus sakral perenjisan air wangi bunga dan beras kuning ke telapak tangan pengantin dan tokoh masyarakat sebagai doa keselamatan lahir batin.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Tepuk Tepung Tawar", "Kepri"], "is_popular": True},
            {"id": "REP_KEPRI_02", "category": "kuliner", "title": "Otak-Otak Tenggiri Panggang", "secondary_title": "Ikan Tenggiri Rempah Balut Daun Kelapa", "emoji": "🐟", "asset_key": "otak_otak_kepri", "city_regency": "Tanjungpinang", "description": "Daging ikan tenggiri segar berpadu santan dan cabai merah yang dibungkus daun kelapa lalu dipanggang di atas bara arang batok kelapa harum.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Otak-Otak", "Tenggiri", "Kepri"], "is_popular": True},
            {"id": "REP_KEPRI_03", "category": "arsitektur", "title": "Rumah Belah Bubung Kelong", "secondary_title": "Arsitektur Panggung Kayu Pesisir Samudera", "emoji": "🏛️", "asset_key": "rumah_belah_bubung", "city_regency": "Bintan", "description": "Rumah panggung kayu beratap pelana terbelah simetris yang dibangun kokoh di atas pasang surut perairan laut pulau-pulau perbatasan.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Belah Bubung", "Pesisir"], "is_popular": False},
            {"id": "REP_KEPRI_04", "category": "seni_pertunjukan", "title": "Gurindam Dua Belas Raja Ali Haji", "secondary_title": "Mahakarya Sastra Adat Nilai Budi Pekerti", "emoji": "📜", "asset_key": "gurindam_12", "city_regency": "Pulau Penyengat", "description": "Dua belas pasal puisi didaktis karya sastrawan agung Raja Ali Haji yang menjadi cikal bakal standarisasi bahasa persatuan Indonesia.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Sastra", "Gurindam 12", "Penyengat"], "is_popular": False},
            {"id": "REP_KEPRI_05", "category": "alat_musik", "title": "Kompang Tabuh Rebana Melayu", "secondary_title": "Perkusi Kulit Kambing Ritmis Maritim", "emoji": "🥁", "asset_key": "kompang_kepri", "city_regency": "Batam", "description": "Ensemble rebana kayu tanpa kencer yang dimainkan secara bersahut-sahutan mengiringi arak-arakan pengantin dan perayaan hari besar adat.", "badge_color": "#F59E0B", "accent_color": "#D97706", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Kompang", "Melayu"], "is_popular": False},
            {"id": "REP_KEPRI_06", "category": "senjata", "title": "Keris Warisan Kesultanan Riau-Lingga", "secondary_title": "Pusaka Bilah Pamor Emas Permaisuri", "emoji": "🗡️", "asset_key": "keris_lingga", "city_regency": "Lingga", "description": "Senjata tikam pusaka bangsawan kesultanan Lingga dengan sarung berbalut lempengan emas murni berukir sulur flora laut.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris", "Lingga"], "is_popular": False}
        ]
    },

    # 06 JAMBI
    {
        "code": "06_jambi",
        "name": "Jambi",
        "capital": "Jambi",
        "island": "Sumatera",
        "tribes": "Suku Melayu Jambi, Kerinci, Batin, Kubu (Suku Anak Dalam/Orang Rimba)",
        "languages": "Bahasa Melayu Jambi, Kerinci",
        "motto": "Sepucuk Jambi Sembilan Lurah (Kesatuan Seluruh Wilayah Adat Sungai Batanghari)",
        "subtitle": "Kawasan percandian bata merah terluas Muaro Jambi, eksotisme Rumah Panggung Kajang Lako, kelezatan Tempoyak Ikan Patin fermentasi durian, dan pusaka sakral Keris Siginjai.",
        "bg_image": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.4852,
        "lng": 102.4381,
        "philosophical_values": """Falsafah adat Jambi berbunyi: 'Adat bersendi syara', syara' bersendi Kitabullah. Syara' mengato, adat memakai. Titian tereh lapuk, janji betepati'. Di kalangan Orang Rimba (Suku Anak Dalam), berlaku hukum sakral 'Seloko Seliki' yang menjaga kelestarian hutan adat Bukit Duabelas: 'Menghilangkan sebatang pohon sialang madu sama dengan meruntuhkan martabat kaum rimba'.""",
        "traditional_house": {
            "name": "Rumah Panggung Kajang Lako",
            "structure": "Rumah panggung kayu ulin atau merbau berukuran luas setinggi 2 hingga 2.5 meter dengan bentuk atap melengkung mirip perahu terbalik dengan ujung lancip menjulang (kajang lako/atap lipat). Pintu masuk memiliki undakan tangga kayu bertingkat ganjil.",
            "zoning": "Terbagi atas delapan ruangan bertingkat fungsi: Pelamban (teras depan penyambut tamu), Ruang Gaho (penyimpanan barang pecah belah dan air cuci kaki), Masinding (ruang musyawarah pria), Tengah (ruang keluarga inti dan tidur gadis remaja), Balik Melintang (kamar tidur kehormatan orang tua/kepala adat), dan Dapur.",
            "ornaments": "Ukir pahat kayu bermotif sulur tanaman pakis, flora bungo kangkung, bunga tanjung, dan motif sisik ikan arwana simbol kemakmuran perairan sungai Batanghari."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Jambi (Mengantar Tanda, Sebalik Sumpah, hingga Berbalas Pantun Rentak Besapih)",
            "stages": [
                {"name": "Mengantar Tanda & Sirih Semenda", "desc": "Penyerahan tepak sirih bertudung kain songket dan cincin emas pengikat pertunangan."},
                {"name": "Mandi Taman Bunga & Berinai Curai", "desc": "Ritual pembersihan diri calon mempelai di taman bunga diiringi petikan gambus kecapi dan doa keselamatan."},
                {"name": "Ijab Kabul & Upacara Sebalik Sumpah", "desc": "Pengucapan akad nikah disusul ikrar adat sebalik sumpah saling setia menjaga kehormatan keluarga semenda."},
                {"name": "Tari Rentak Besapih & Duduk Bersanding", "desc": "Pentas tarian adat penyatuan dua klan keluarga besar yang saling berjalin selendang sutra, dilanjutkan duduk bersanding di pelaminan megah berlapis kain sulam benang emas Jambi."}
            ],
            "dowry": "Uang belanja adat (belanjo hangus), kain songket tenun motif batanghari, perhiasan emas murni, dan seperangkat perabotan kayu jati kuno.",
            "attire": "Pengantin pria mengenakan Baju Kurung Tanggung beludru merah bertabur sulaman emas, celana panjang beludru, kain songket samping sebatas lutut, mahkota penutup kepala Lacak berkepala tiga, dan keris pusaka diselipkan di pinggang. Pengantin wanita mengenakan Baju Kurung Tanggung beludru merah marun berhias benang emas, kain sarung songket Jambi motif kembang melati, mahkota Duri Pandan bertingkat emas, kalung sembilan tingkat, dan gelang kano perak berukir."
        },
        "culinary": [
            {
                "name": "Tempoyak Ikan Patin Sungai Batanghari",
                "desc": "Daging buah durian matang yang difermentasi garam alami selama beberapa hari hingga mengeluarkan rasa asam segar gurih beraroma tajam harum, dimasak bersama ikan patin liar segar dari Sungai Batanghari, kunyit giling, cabai rawit pedas, dan serai memar tanpa minyak goreng.",
                "context": "Hidangan seremonial kebanggaan masyarakat Jambi yang menjadi menu wajib kenduri adat dan jamuan kehormatan."
            },
            {
                "name": "Gulai Tepek Ikan",
                "desc": "Adonan daging ikan tenggiri dan tepung sagu yang dipipihkan (ditepek), direbus matang, dipotong belah ketupat, lalu dimasak dalam kuah gulai santan kental berbumbu kemiri, cabai merah, kunyit, dan asam kandis.",
                "context": "Masakan pusaka yang hanya disajikan saat perhelatan akbar perkawinan adat dan acara penobatan gelar datuk adat."
            },
            {
                "name": "Nasi Gemuk Daging Suwir Kuah Kari",
                "desc": "Beras pulen yang ditanak bersama santan kelapa gurih, daun pandan wangi, dan serai harum, disajikan dengan daging sapi suwir empuk berbumbu kari pekat, telur rebus balado, sambal terasi uleg, dan taburan bawang merah goreng renyah.",
                "context": "Sarapan legendaris pengisi energi para pekerja perahu dan warga kota Jambi sejak zaman kolonial."
            },
            {
                "name": "Kue Gandus Tabur Ebi Gurih",
                "desc": "Kue basah berbahan dasar tepung beras dan santan kelapa yang dikukus dalam cetakan mangkuk bulat, diberi taburan ebi cincang sangrai, bawang merah goreng, seledri iris, dan cabai merah iris pedas gurih.",
                "context": "Kue tradisional teman minum teh petang di serambi rumah panggung Melayu Jambi."
            }
        ],
        "arts": {
            "dance": "Tari Sekapur Sirih (tarian sakral penyambutan tamu agung dengan menyuguhkan daun sirih dalam wadah carano tembaga), Tari Selampit Delapan (tari perajutan 8 selendang sutra warna-warni mengelilingi tonggak persatuan), dan Tari Kelik Elang.",
            "music": "Kelintang Perunggu (ensemble barisan gong kecil perunggu berlaras pelog), Gendang Melayu, Gambus, dan Serangko (terompet tanduk kerbau purba Kerinci).",
            "textile": "Batik Jambi (motif Batanghari, Kapal Sanggat, Duren Pecah, Kuau Berhias, Angso Duo) dengan pewarnaan alami kayu secang, jering, dan getah lambato.",
            "weapon": "Keris Siginjai (keris pusaka Raja Jambi Rangkayo Hitam berbilah luk lima bertatahkan emas murni dan intan permata berlian), Pedang Melayu, dan Tombak Kujur."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Tempoyak Ikan Patin Batanghari", "subtitle": "Fermentasi Durian Asam Gurih Ikan Sungai Alami", "city": "Jambi", "status": "WBTb Nasional"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Tari Sekapur Sirih Jambi", "subtitle": "Tarian Sakral Penghormatan Carano Sirih Pinang", "city": "Jambi", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Panggung Kajang Lako", "subtitle": "Arsitektur Atap Lipat Perahu Balik Melintang", "city": "Muaro Jambi", "status": "WBTb Nasional"},
            {"no": 4, "cat": "senjata", "name": "Keris Siginjai Emas Berlian", "subtitle": "Pusaka Mahkota Lambang Kedaulatan Kesultanan Jambi", "city": "Jambi", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Batik Jambi Motif Angso Duo", "subtitle": "Wastra Pewarna Alami Getah Hutan Tropis", "city": "Jambi", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Tari Selampit Delapan Perkawinan", "subtitle": "Ritus Anyaman Delapan Selendang Penyatuan Klan", "city": "Batanghari", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_JAMBI_01", "category": "kuliner", "title": "Tempoyak Ikan Patin Batanghari", "secondary_title": "Kuliner Fermentasi Durian Rempah Ikan Sungai", "emoji": "🍲", "asset_key": "tempoyak_patin", "city_regency": "Jambi", "description": "Daging durian fermentasi alami dimasak pedas gurih bersama ikan patin segar Sungai Batanghari menghasilkan citarasa asam manis beraroma khas.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Tempoyak", "Patin", "Jambi"], "is_popular": True},
            {"id": "REP_JAMBI_02", "category": "seni_pertunjukan", "title": "Tari Sekapur Sirih", "secondary_title": "Tarian Sakral Penyambutan Tamu Kehormatan", "emoji": "🎭", "asset_key": "tari_sekapur_sirih", "city_regency": "Jambi", "description": "Tarian anggun para dara melayu menyuguhkan carano sirih kapur pinang sebagai simbol penerimaan tamu agung dengan hati bersih.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Sekapur Sirih", "Jambi"], "is_popular": True},
            {"id": "REP_JAMBI_03", "category": "senjata", "title": "Keris Siginjai Pusaka Kerajaan", "secondary_title": "Bilah Luk Lima Bertakhta Intan Berlian", "emoji": "🗡️", "asset_key": "keris_siginjai", "city_regency": "Jambi", "description": "Senjata pusaka lambang kedaulatan Raja Jambi berbilah besi pamor kuno dengan sarung bersalut emas murni berhias batu permata mulia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris Siginjai", "Pusaka"], "is_popular": False},
            {"id": "REP_JAMBI_04", "category": "arsitektur", "title": "Rumah Panggung Kajang Lako", "secondary_title": "Rumah Tradisional Atap Perahu Lipat Delapan Ruang", "emoji": "🏛️", "asset_key": "rumah_kajang_lako", "city_regency": "Muaro Jambi", "description": "Arsitektur panggung kayu ulin dengan bentuk atap melengkung menyerupai perahu kajang lako yang memiliki delapan hierarki tata ruang adat.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Kajang Lako", "Tradisional"], "is_popular": False},
            {"id": "REP_JAMBI_05", "category": "wastra", "title": "Batik Jambi Motif Angso Duo", "secondary_title": "Wastra Pewarna Alami Lambang Asal Mula Negeri", "emoji": "🧣", "asset_key": "batik_jambi", "city_regency": "Jambi", "description": "Kain batik tradisional dengan motif sepasang angsa (angso duo) penuntun pencarian lokasi kota Jambi yang diwarnai getah kayu alami.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Batik Jambi", "Angso Duo"], "is_popular": False},
            {"id": "REP_JAMBI_06", "category": "upacara_adat", "title": "Tari Selampit Delapan Perkawinan", "secondary_title": "Ritus Anyaman Selendang Penyatuan Dua Klan", "emoji": "💍", "asset_key": "selampit_delapan", "city_regency": "Batanghari", "description": "Tradisi perajutan delapan helai selendang sutra warna-warni oleh delapan penari muda-mudi sebagai lambang penyatuan harmonis kedua keluarga pengantin.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Pernikahan", "Upacara Adat", "Selampit"], "is_popular": False}
        ]
    },

    # 07 SUMATERA SELATAN
    {
        "code": "07_sumatera_selatan",
        "name": "Sumatera Selatan",
        "capital": "Palembang",
        "island": "Sumatera",
        "tribes": "Suku Melayu Palembang, Komering, Ogan, Pasemah, Enim, Rawas",
        "languages": "Bahasa Melayu Palembang, Komering, Musi",
        "motto": "Bersatu Teguh (Bumi Sriwijaya Nan Gemilang)",
        "subtitle": "Kecemerlangan Kemaharajaan Bahari Sriwijaya abad ke-7, arsitektur Rumah Limas bertingkat kekijing, kemewahan Songket Lepus Emas, dan kuliner Pempek Ikan Tenggiri cuko hitam legendaris.",
        "bg_image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.3194,
        "lng": 104.9147,
        "philosophical_values": """Falsafah peradaban Sriwijaya bertumpu pada Prasasti Kedukan Bukit (682 M): 'Dapunta Hyan marlapas dari Minanga tamwan mamawa yan bala dua laksa... marbuat wanua Sriwijaya siddhayatra subhiksa' (Membangun negeri makmur sentosa jaya). Nilai kebangsawanan luhur tercermin dalam adat 'Simbur Cahaya' Ratu Sinuhun yang mengatur etika pergaulan, kesetiaan sumpah janji, dan martabat perempuan di Bumi Melayu Sriwijaya.""",
        "traditional_house": {
            "name": "Rumah Limas Palembang",
            "structure": "Rumah panggung kayu beratap piramida bertingkat lima (limas) dengan konstruksi kayu tembesu dan unglen tahan lapuk ratusan tahun. Dihiasi ornamen atap Simbar berbentuk tanduk kambing berukir sulur emas penolak bala.",
            "zoning": "Memiliki sistem lantai bertingkat lima (Kekijing) yang mencerminkan kasta kehormatan adat: Tingkat 1 (Pagar Tenggalung untuk tamu umum), Tingkat 2 (Jogan untuk kaum kerabat muda), Tingkat 3 (Kekijing Ketiga untuk undangan adat), Tingkat 4 (Kekijing Keempat untuk kerabat dekat sepuh), dan Tingkat 5 (Gegajah/Pangkeng untuk para tetua bangsawan dan kamar tidur utama pengantin).",
            "ornaments": "Ukir relief tembus kayu berpernis merah hati dan lapis emas murni prada bermotif Bunga Melati, Teratai Kembar, Naga Melingkar, dan Bunga Mawar simbol keagungan istana kedaulatan."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Munggah Aesan Gede & Selendang Mayang Palembang",
            "stages": [
                {"name": "Madik & Menyusun Sirih", "desc": "Penyelidikan budi pekerti gadis oleh keluarga pria membawa tepak sirih peninggalan leluhur."},
                {"name": "Berjanji & Mengantar Tanda", "desc": "Pertemuan resmi menetapkan uang belanja hantaran adat dan penyerahan cincin belah rotan emas."},
                {"name": "Upacara Munggah (Hari Puncak Akad)", "desc": "Rombongan pengantin pria membawa arak-arakan 12 macam hantaran buah tangan emas dan diiringi tabuhan rebana terbangan menuju rumah mempelai wanita."},
                {"name": "Suap-suapan & Duduk di Pelaminan Songket", "desc": "Kedua pengantin disuapi nasi ketan kunyit ayam panggang oleh para sesepuh tanda limpahan kasih sayang, disusul duduk bersanding di pelaminan songket emas bertingkat."}
            ],
            "dowry": "Uang belanja adat (duit belanja), mas kawin mayam emas murni, dan kain songket tenun Lepus emas pusaka keluarga turun-temurun.",
            "attire": "Mempelai mengenakan busana kerajaan Sriwijaya teragung di dunia: Aesan Gede (baju beludru merah berhias kalung tapak jajo emas bersusun sembilan, gelang kano emas, terate penutup dada bertatah permata, dan mahkota Karsun Singkel emas bertingkat merak) atau Aesan Paksangko (bermahkota intan permata dipadu jubah beludru sulam benang emas)."
        },
        "culinary": [
            {
                "name": "Pempek Palembang Cuko Asli Gula Batok Linggau",
                "desc": "Olahan daging ikan tenggiri segar giling berpadu tepung sagu tapioka kenyal gurih (Kapal Selam berisi telur bebek utuh, Lenjer panjang, Adaan bawang, dan Kulit garing), digoreng keemasan dan dicelup dalam kuah cuko hitam kental asam manis pedas yang terbuat dari rebusan gula batok aren hitam Lubuklinggau, cabai rawit hijau uleg, bawang putih melimpah, dan cuka asam jawa alami.",
                "context": "Mahakarya gastronomi pesisir Sungai Musi yang telah melegenda sejak era kolonial dan saudagar Tionghoa abad ke-16."
            },
            {
                "name": "Pindang Patin Pegagan Nanas Meranjat",
                "desc": "Ikan patin liar berlemak gurih yang dimasak dalam kuah bening merah menyala berbumbu cabai merah bakar, serai, daun salam, kunyit, terasi panggang, kemangi wangi, dan potongan nanas ranum manis yang memberikan kesegaran asam pedas tiada tara.",
                "context": "Masakan harian kaum bangsawan dan petani dataran basah Ogan Ilir yang menyegarkan badan."
            },
            {
                "name": "Kue Maksuba & Lapis Kojo Telur Bebek",
                "desc": "Kue lapis basah legendaris yang dibuat dari adonan 25 butir telur bebek, mentega wisman, susu kental manis, dan gula pasir, dipanggang selapis demi selapis dengan kesabaran tinggi hingga membentuk lapisan belang marmer keemasan yang sangat legit meleleh di lidah.",
                "context": "Kue kehormatan wajib hantaran pengantin dalam adat perkawinan Munggah Palembang."
            },
            {
                "name": "Tekwan & Model Kuah Kaldu Udang",
                "desc": "Butiran adonan ikan tenggiri kenyal yang disajikan dalam semangkuk kuah kaldu kepala udang gurih bening beraroma bawang putih dan lada, dilengkapi jamur kuping hitam kenyal, bunga sedap malam kering, irisan bengkuang manis, bihun, dan seledri.",
                "context": "Kuliner hangat teman menikmati semilir angin senja di pelataran Jembatan Ampera."
            }
        ],
        "arts": {
            "dance": "Tari Gending Sriwijaya (tarian sakral kolosal persembahan tepak sirih prada menyambut tamu agung kepala negara), Tari Tanggai jemari lentik bercakar kuku emas, dan Tari Erai-Erai.",
            "music": "Ensemble gamelan Melayu Kromongan, perkusi Terbangan rebana piring, violin biola, dan akordeon Melayu.",
            "textile": "Songket Palembang Ratu Segala Kain (Songket Lepus Bintang Emas, Limar berpewarna alami, Songket Tawur, dan Treng Tuntum) berbenang emas makao murni bernilai puluhan juta rupiah per helai.",
            "weapon": "Tombak Trisula Sriwijaya bermata tiga pusaka maritim, Keris Palembang luk lekuk sembilan berhulu kepala burung raja udang bertatah emas, dan Kudok Pasemah."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Pempek Palembang Cuko Hitam", "subtitle": "Mahakarya Gastronomi Ikan Tenggiri Gula Batok Aren", "city": "Palembang", "status": "WBTb Nasional"},
            {"no": 2, "cat": "wastra", "name": "Songket Lepus Emas Palembang", "subtitle": "Ratu Segala Wastra Tenun Benang Emas Makao Murni", "city": "Palembang", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Gending Sriwijaya", "subtitle": "Tarian Sakral Menyambut Tamu Agung Kepala Negara", "city": "Palembang", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Limas Lima Tingkat", "subtitle": "Arsitektur Piramida Kekijing Kayu Tembesu Unglen", "city": "Palembang", "status": "WBTb Nasional"},
            {"no": 5, "cat": "senjata", "name": "Tombak Trisula & Keris Palembang", "subtitle": "Senjata Pusaka Tiga Mata Kedaulatan Sriwijaya", "city": "Palembang", "status": "WBTb Nasional"},
            {"no": 6, "cat": "upacara_adat", "name": "Aesan Gede & Perkawinan Munggah", "subtitle": "Busana Kebesaran Kerajaan Sriwijaya Emas 9 Susun", "city": "Palembang", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SUMSEL_01", "category": "kuliner", "title": "Pempek Palembang Cuko Asli", "secondary_title": "Ikon Kuliner Ikan Tenggiri Saus Gula Batok Hitam", "emoji": "🥟", "asset_key": "pempek_palembang", "city_regency": "Palembang", "description": "Olahan daging ikan tenggiri kenyal gurih berpadu saus cuko hitam pekat pedas asam manis berbahan gula batok aren murni Lubuklinggau.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Pempek", "Palembang"], "is_popular": True},
            {"id": "REP_SUMSEL_02", "category": "wastra", "title": "Songket Lepus Emas Palembang", "secondary_title": "Mahakarya Tenun Emas Bernilai Seni Tertinggi", "emoji": "🧣", "asset_key": "songket_palembang", "city_regency": "Palembang", "description": "Kain tenun sutra berbenang emas makao murni yang dijuluki Ratu Wastra Nusantara warisan kejayaan kemaharajaan Sriwijaya.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Songket", "Palembang"], "is_popular": True},
            {"id": "REP_SUMSEL_03", "category": "seni_pertunjukan", "title": "Tari Gending Sriwijaya", "secondary_title": "Tarian Sakral Sambutan Tamu Agung Tepak Emas", "emoji": "👑", "asset_key": "gending_sriwijaya", "city_regency": "Palembang", "description": "Tarian kolosal persembahan sekapur sirih pembawa payung kebesaran yang diiringi lantunan lagu megah keagungan peradaban Sriwijaya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Gending Sriwijaya", "Sakral"], "is_popular": False},
            {"id": "REP_SUMSEL_04", "category": "arsitektur", "title": "Rumah Limas Kekijing", "secondary_title": "Arsitektur Panggung Lima Tingkat Kehormatan", "emoji": "🏛️", "asset_key": "rumah_limas", "city_regency": "Palembang", "description": "Rumah panggung kayu tembesu beratap limas bertingkat lima (kekijing) berhias ukiran ornamen simbar tanduk penolak bala.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Limas", "Palembang"], "is_popular": False},
            {"id": "REP_SUMSEL_05", "category": "baju", "title": "Busana Pengantin Aesan Gede", "secondary_title": "Pakaian Kebesaran Adat Bertatah Mahkota Emas", "emoji": "👘", "asset_key": "aesan_gede", "city_regency": "Palembang", "description": "Busana pengantin agung berlapis emas murni dengan kalung tapak jajo dan mahkota Karsun Singkel yang melambangkan kemuliaan raja permaisuri.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Busana", "Aesan Gede", "Pernikahan"], "is_popular": False},
            {"id": "REP_SUMSEL_06", "category": "senjata", "title": "Tombak Trisula & Keris Palembang", "secondary_title": "Pusaka Sakral Tiga Mata Senjata Maritim", "emoji": "🗡️", "asset_key": "trisula_palembang", "city_regency": "Palembang", "description": "Senjata perang pusaka prajurit laut Sriwijaya berhulu ukir kepala burung garuda dengan tiga bilah tajam penakluk musuh.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Trisula", "Sriwijaya"], "is_popular": False}
        ]
    },

    # 08 KEPULAUAN BANGKA BELITUNG
    {
        "code": "08_bangka_belitung",
        "name": "Kepulauan Bangka Belitung",
        "capital": "Pangkalpinang",
        "island": "Sumatera",
        "tribes": "Suku Melayu Bangka, Melayu Belitung, Tionghoa Hakka Bangka, Sawang (Laut)",
        "languages": "Bahasa Melayu Bangka, Melayu Belitung, Hakka",
        "motto": "Serumpun Sebalai (Persatuan Erat Berbagai Suku dalam Semangat Kekeluargaan)",
        "subtitle": "Kawasan geologi granit purba geopark Belitong UNESCO, tradisi harmoni 'Thong Ngin Fan Ngin Jit Jit' Melayu-Tionghoa, Lempah Kuning nanas segar, dan petikan mistis Musik Dambus.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -2.7411,
        "lng": 106.4406,
        "philosophical_values": """Falsafah luhur masyarakat Bangka Belitung terangkum dalam semboyan 'Thong Ngin Fan Ngin Jit Jit' (Melayu dan Tionghoa adalah satu keluarga bersaudara). Nilai toleransi akulturasi ini diwujudkan dalam tradisi 'Nganggung Sepintu Sedulang' di mana tiap kepala keluarga membawa dulang tudung saji berisi makanan ke masjid atau balai desa untuk disantap bersama tanpa memandang sekat agama dan etnis.""",
        "traditional_house": {
            "name": "Rumah Panggung Melayu Belitung & Rumah Rakit Terapung",
            "structure": "Rumah panggung kayu bertiang tinggi di darat dan Rumah Rakit terapung di atas drum/bambu di tepian sungai. Dinding terbuat dari papan kayu ulin atau pelepah daun sagu dengan atap pelana bersudut curam anti-badai laut.",
            "zoning": "Terbagi atas Ruang Depan (anjung untuk menerima tamu dan santap nganggung), Ruang Tengah (kamar tidur keluarga dan penyimpanan kain adat), serta Ruang Dapur/Belakang (tempat memasak ikan lempah kuning). Pelataran luar dilengkapi tangga ganjil dan gentong air cuci kaki.",
            "ornaments": "Ukir kayu sederhana bermotif Pucuk Rebung, anyaman bilik bambu bermotif catur, dan tudung saji anyaman daun mengkuang merah kuning khas Bangka."
        },
        "wedding_custom": {
            "name": "Upacara Adat Pernikahan Busana Paksian & Mandi Belimau Bangka Belitung",
            "stages": [
                {"name": "Ngunjung & Merisik", "desc": "Pihak keluarga pria berkunjung membawa buah tangan sirih pinang untuk menanyakan kesediaan calon pengantin wanita."},
                {"name": "Mandi Belimau (Pembersihan Jiwa)", "desc": "Ritual siraman air rebusan daun limau purut dan aneka bunga wangi untuk menyucikan lahir batin calon mempelai sehari sebelum akad."},
                {"name": "Akad Nikah & Tradisi Berebut Lawang", "desc": "Rombongan pengantin pria dihadang lawang rintangan kain di pintu gerbang dan harus memenangkan balas pantun jenaka serta membayar uang buka lawang adat."},
                {"name": "Nganggung Pengantin & Duduk Bersanding", "desc": "Warga kampung mengantarkan dulang-dulang makanan lempah kuning ke rumah pengantin, dilanjutkan duduk bersanding di pelaminan bermahkota emas Paksian."}
            ],
            "dowry": "Emas murni, seperangkat alat shalat, uang belanja adat, serta dulang tudung saji berisi aneka kue basah tradisional.",
            "attire": "Pengantin wanita mengenakan Baju Kurung Renda Merah/Kuning Emas berbahan sutra bertabur manik-manik, kain sarung songket Bangka tenun cual, dan mahkota megah Paksian Emas berhias kembang goyang dan ornamen burung hong akulturasi Tionghoa-Melayu. Pengantin pria mengenakan jubah beludru merah berkerah tinggi, selempang songket cual, penutup kepala Sungkon berhias intan, dan kain samping songket."
        },
        "culinary": [
            {
                "name": "Lempah Kuning Ikan Laut Nanas",
                "desc": "Olahan ikan kakap merah, tenggiri, atau bawal laut segar yang dimasak kuah kuning menyala tanpa santan berbumbu kunyit tumbuk, cabai rawit pedas, terasi tobelo gurih, asam jawa, dan potongan nanas ranum manis asam yang meledak segar di lidah.",
                "context": "Kuliner utama kebanggaan seluruh keluarga di Bangka Belitung yang disajikan bersama nasi putih hangat."
            },
            {
                "name": "Rusip Ikan Teri Fermentasi Gula Merah",
                "desc": "Ikan teri bilis segar yang difermentasi bersama garam dan gula aren batok di dalam tempayan tanah liat tertutup selama 7 hingga 14 hari, dinikmati mentah bersama irisan bawang merah, cabai rawit, perasan jeruk kunci limau kasturi, dan lalapan pucuk ubi rebus.",
                "context": "Sambal fermentasi purba nelayan pesisir yang kaya probiotik alami penggugah selera makan."
            },
            {
                "name": "Mie Belitung Kuah Udang Ebi Kental",
                "desc": "Mie kuning kenyal yang disiram kuah kaldu udang kental manis gurih berwarna kecokelatan yang dikentalkan tepung tapioka, disajikan di atas selembar daun simpur hutan beralaskan piring, dilengkapi irisan kentang rebus, tahu goreng, taoge, emping melinjo, dan udang rebus utuh.",
                "context": "Kuliner perjumpaan ikonik kedai kopi legendaris di Manggar dan Tanjung Pandan."
            },
            {
                "name": "Martabak Bangka (Hok Lo Pan)",
                "desc": "Kue adonan tepung terigu telur bersarang empuk berpori tebal yang dipanggang di wajan besi tebal, diolesi mentega melimpah, dan ditaburi gula pasir, kacang tanah sangrai giling, wijen, cokelat meises, dan keju parut lumer.",
                "context": "Mahakarya kudapan manis perantau Tionghoa Hakka Bangka yang menjadi kuliner malam terpopuler di seluruh pelosok Indonesia."
            }
        ],
        "arts": {
            "dance": "Tari Campak Belitung (tarian pergaulan muda-mudi yang lincah gembira berbalas pantun asmara), Tari Kedidi yang meniru gerak lincah burung kedidi pesisir pantai, dan Tari Men Sahang Lah Mirah (tari panen lada putih muntok).",
            "music": "Alat Musik Dambus (instrumen petik kayu lempung berukir kepala kijang rusa bertali senar nilon), Gendang Melayu, Gong perunggu, dan akordeon.",
            "textile": "Kain Tenun Cual Bangka (kain tenun ikat songket berbenang emas motif Bebek Berseluk, Bunga Cengkeh, dan Kembang Setaman) berteknologi tenun gedogan yang sangat halus.",
            "weapon": "Parang Bangka berujung melengkung lebar pembuka lahan hutan lada, Pisau Raut rotan, dan Siwar (belati tikam nelayan)."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Lempah Kuning Ikan Nanas", "subtitle": "Kuah Asam Kunyit Terasi Tobelo Ikan Laut Segar", "city": "Pangkalpinang", "status": "WBTb Nasional"},
            {"no": 2, "cat": "wastra", "name": "Kain Tenun Cual Bangka", "subtitle": "Tenun Ikat Songket Benang Emas Motif Bebek Berseluk", "city": "Muntok", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Campak Belitung", "subtitle": "Tarian Pergaulan Gembira Pantun Muda-Mudi", "city": "Belitung", "status": "WBTb Nasional"},
            {"no": 4, "cat": "alat_musik", "name": "Musik Dambus Kepala Rusa Kijang", "subtitle": "Alat Petik Dawai Akustik Berukir Kepala Kijang", "city": "Bangka Barat", "status": "WBTb Nasional"},
            {"no": 5, "cat": "upacara_adat", "name": "Tradisi Nganggung Sepintu Sedulang", "subtitle": "Makan Bersama Dulang Tudung Saji Toleransi Etnis", "city": "Bangka", "status": "WBTb Nasional"},
            {"no": 6, "cat": "baju", "name": "Pakaian Pengantin Paksian Emas", "subtitle": "Busana Akulturasi Mahkota Burung Hong Tionghoa Melayu", "city": "Pangkalpinang", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_BABEL_01", "category": "kuliner", "title": "Lempah Kuning Ikan Nanas", "secondary_title": "Sup Ikan Kuah Kuning Nanas Segar Terasi Tobelo", "emoji": "🍲", "asset_key": "lempah_kuning", "city_regency": "Pangkalpinang", "description": "Olahan ikan laut segar berkuah kuning kunyit asam pedas tanpa santan dipadu potongan nanas manis dan terasi tobelo gurih khas kepulauan timah.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Lempah Kuning", "Babel"], "is_popular": True},
            {"id": "REP_BABEL_02", "category": "wastra", "title": "Kain Tenun Cual Bangka", "secondary_title": "Tenun Ikat Songket Sutra Benang Emas Muntok", "emoji": "🧣", "asset_key": "tenun_cual", "city_regency": "Muntok", "description": "Kain tenun tradisional perpaduan teknik ikat dan songket sutra berbenang emas bermotif kembang setaman bernilai pusaka warisan bangsawan Muntok.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Cual", "Muntok"], "is_popular": True},
            {"id": "REP_BABEL_03", "category": "alat_musik", "title": "Musik Dambus Kepala Kijang", "secondary_title": "Instrumen Petik Berukir Kepala Rusa Akustik", "emoji": "🪕", "asset_key": "dambus_babel", "city_regency": "Bangka Barat", "description": "Alat musik petik khas Bangka berbentuk labu memanjang dengan ujung kepala kijang rusa bertali senar nilon pengiring lagu zapin dan campak.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Dambus", "Kijang"], "is_popular": False},
            {"id": "REP_BABEL_04", "category": "seni_pertunjukan", "title": "Tari Campak Belitung", "secondary_title": "Tarian Pergaulan Lincah Berbalas Pantun", "emoji": "💃", "asset_key": "tari_campak", "city_regency": "Belitung", "description": "Tarian rakyat yang dibawakan penari wanita dan pria dengan gerak lincah dinamis diiringi irama akordeon dan tabuhan gendang campak.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Campak", "Belitung"], "is_popular": False},
            {"id": "REP_BABEL_05", "category": "upacara_adat", "title": "Tradisi Nganggung Sepintu Sedulang", "secondary_title": "Kenduri Gotong Royong Dulang Tudung Saji", "emoji": "🍽️", "asset_key": "nganggung_sedulang", "city_regency": "Bangka", "description": "Ritus gotong royong membawa dulang tudung saji berisi hidangan adat ke balai desa untuk disantap bersama sebagai simbol persaudaraan lintas etnis.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Nganggung", "Tradisi"], "is_popular": False},
            {"id": "REP_BABEL_06", "category": "baju", "title": "Busana Pengantin Paksian Emas", "secondary_title": "Mahkota Burung Hong Akulturasi Melayu Tionghoa", "emoji": "👑", "asset_key": "paksian_babel", "city_regency": "Pangkalpinang", "description": "Pakaian pengantin agung bertabur benang emas dengan mahkota kembang goyang Paksian yang menggabungkan kemewahan estetika Melayu dan Tionghoa.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Busana", "Paksian", "Pernikahan"], "is_popular": False}
        ]
    },

    # 09 BENGKULU
    {
        "code": "09_bengkulu",
        "name": "Bengkulu",
        "capital": "Bengkulu",
        "island": "Sumatera",
        "tribes": "Suku Rejang, Serawai, Lembak, Enggano, Kaur, Mukomuko",
        "languages": "Bahasa Rejang, Serawai, Lembak, Enggano, Melayu Bengkulu",
        "motto": "Sekundang Setungguan Seio Sekato (Seia Sekata Setia Menuju Kebaikan Bersama)",
        "subtitle": "Habitat pusaka raksasa Rafflesia Arnoldii, jejak sejarah benteng kolonial Fort Marlborough dan Rumah Pengasingan Bung Karno, wastra Kain Besurek kaligrafi Arab, dan dentum tabuh musik Dol.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.5778,
        "lng": 102.3464,
        "philosophical_values": """Masyarakat Bengkulu menjunjung tinggi hukum adat 'Adat Bimbang Gedang' dan filosofi kerukunan 'Sekundang Setungguan' yang berarti saling tolong-menolong dalam duka dan suka. Di kalangan suku Rejang, kearifan lokal berakar pada tulisan aksara purba 'Kaganga' dan hukum adat 'Adat Kutai' yang menjaga hutan lindung Bukit Barisan: 'Hutan larangan tempat air memancar, jangan ditebang jangan dicemar'.""",
        "traditional_house": {
            "name": "Rumah Bubungan Lima",
            "structure": "Rumah panggung kayu medang atau kayu jati setinggi 1.8 hingga 2.2 meter di atas tiang kayu bulat bertumpu pada umpak batu cadas anti-rayap. Bentuk atap menjulang tinggi menyerupai limas dengan bumbungan atap bertanduk lima perlambang lima rukun Islam atau lima sila kebangsaan.",
            "zoning": "Terbagi atas Berendo (teras serambi depan tempat menerima tamu umum), Ruang Tengah (aula musyawarah dan tempat berkumpul sanak saudara), Bilik Tidur Utama, dan Dapur (tempat pengolahan masakan pendap dan bagar hiu). Tangga masuk di bagian depan dibuat dalam bilangan anak tangga ganjil.",
            "ornaments": "Ukir relief kayu bermotif bunga melati, relung pakis sulur, dan motif kaligrafi flora di ventilasi jendela penyejuk angin samudera Hindia."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Bimbang Gedang Betunang & Tari Andun Bengkulu",
            "stages": [
                {"name": "Nelesik & Betunang (Pertunangan)", "desc": "Penyelidikan budi pekerti wanita oleh utusan tetua pria disusul peresmian pertunangan dengan saling bertukar cincin tanda adat."},
                {"name": "Bimbang Gedang (Sidang Musyawarah Adat)", "desc": "Musyawarah akbar para pemangku adat dan kepala kaum untuk menyepakati besaran uang hantaran adat dan jadwal pesta desa."},
                {"name": "Malam Menari Tari Andun", "desc": "Pentas tarian adat massal di pelataran desa semalam suntuk di mana bujang dan gadis saling menari mengenakan sarung adat menjajaki jodoh dan mendoakan mempelai."},
                {"name": "Akad Nikah & Duduk Bersanding Berinai", "desc": "Pelaksanaan akad nikah di depan penghulu disusul perarakan pengantin menuju pelaminan berbalut kain tenun Besurek bersulam benang emas."}
            ],
            "dowry": "Uang hantaran adat (uang hantaran hangus), mas kawin mayam emas murni, dan selembar kain pusaka Tenun Besurek motif kaligrafi bunga rafflesia.",
            "attire": "Pengantin pria mengenakan jas beludru merah hati bersulam benang emas tekat, celana beludru, sarung songket samping sebatas lutut, mahkota penutup kepala Destar bertanduk emas, dan keris Bengkulu berhulu ukir kayu kemuning. Pengantin wanita mengenakan baju kurung beludru merah bersulam benang emas, kain sarung Kain Besurek keemasan, mahkota Singal bertingkat bunga goyang emas, kalung sembilan susun, dan gelang kano berukir naga."
        },
        "culinary": [
            {
                "name": "Pendap Ikan Laut Daun Talas Gulung",
                "desc": "Potongan ikan laut segar (kakap, tenggiri, atau kembung) yang dibumbui parutan kelapa sangrai, cabai merah, kunyit, lengkuas, serai, dan asam gelugur, dibungkus berlapis-lapis daun talas muda, diikat tali bambu, lalu direbus selama 8 jam tanpa henti hingga getah talas hilang sempurna dan bumbu meresap gurih pekat.",
                "context": "Kuliner seremonial sakral khas Bengkulu Selatan yang menjadi sajian kehormatan saat kenduri Bimbang Adat."
            },
            {
                "name": "Bagar Hiu Gurih Kelapa Sangrai",
                "desc": "Olahan daging ikan hiu karang (hiu punai) yang dimasak bumbu rempah pekat kelapa parut sangrai giling hitam, cengkeh, kayu manis, pala, dan cabai merah tanpa kuah santan sama sekali, menghasilkan aroma rempah eksotis yang pekat gurih.",
                "context": "Masakan kesukaan Bung Karno saat menjalani masa pengasingan politik di Bengkulu (1938–1942) yang dimasak langsung oleh Ibu Fatmawati."
            },
            {
                "name": "Kue Bay Tat Selai Nanas Gurih",
                "desc": "Kue tar panggang khas bangsawan Bengkulu berbahan tepung terigu, mentega, santan kelapa kental, dan gula, dibentuk dalam loyang bergaris motif silang dan diolesi selai nanas manis asam mengkilap di atasnya.",
                "context": "Kue bangsawan kerajaan Melayu Bengkulu yang wajib ada pada hari raya Idul Fitri dan hantaran pengantin."
            },
            {
                "name": "Tempoyak Ikan Mas Rejang",
                "desc": "Daging durian fermentasi asam khas dataran tinggi Rejang Lebong yang dimasak bersama ikan mas air tawar Danau Mas Harun Bastari dan cabai rawit pedas menyengat.",
                "context": "Lauk penghangat tubuh di daerah pegunungan dingin Curup dan Kepahiang."
            }
        ],
        "arts": {
            "dance": "Tari Andun (tarian pergaulan sakral muda-mudi saat pesta perkawinan Bimbang Adat diiringi tabuhan kolintang), Tari Bidadari Teminang Anak, dan Tari Kejei (tari sakral Rejang).",
            "music": "Alat Musik Dol (perkusi bedug besar berbingkai kayu kelapa dan kulit sapi tebal yang ditabuh bertenaga mengeluarkan suara dentum gelegar menggetarkan dada), Tassa kecil, dan Serunai tiup.",
            "textile": "Kain Besurek (wastra batik khas perpaduan motif kaligrafi huruf Arab gundul dengan ornamen Bunga Rafflesia Arnoldii mekar merah tua dan relung daun melati).",
            "weapon": "Keris Bengkulu (keris berluk tiga dengan sarung kayu gaharu wangi), Badik Serawai, dan Kudok bertangkai kayu keras."
        },
        "opk_table": [
            {"no": 1, "cat": "kuliner", "name": "Pendap Ikan Daun Talas Gulung", "subtitle": "Ikan Bumbu Kelapa Rebus 8 Jam Daun Talas Muda", "city": "Bengkulu Selatan", "status": "WBTb Nasional"},
            {"no": 2, "cat": "wastra", "name": "Kain Wastra Besurek Kaligrafi", "subtitle": "Batik Perpaduan Kaligrafi Arab & Bunga Rafflesia", "city": "Bengkulu", "status": "WBTb Nasional"},
            {"no": 3, "cat": "alat_musik", "name": "Alat Musik Dol Gelegar Samudera", "subtitle": "Perkusi Bedug Batang Kelapa Ritus Sakral Tabut", "city": "Bengkulu", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Tari Andun Pesta Bimbang Adat", "subtitle": "Tarian Semalam Suntuk Perjodohan Muda-Mudi", "city": "Bengkulu Selatan", "status": "WBTb Nasional"},
            {"no": 5, "cat": "arsitektur", "name": "Rumah Bubungan Lima", "subtitle": "Arsitektur Pasak Anti-Rayap Kayu Medang Lima Sila", "city": "Bengkulu", "status": "WBTb Nasional"},
            {"no": 6, "cat": "kuliner", "name": "Bagar Hiu Rempah Fatmawati", "subtitle": "Masakan Favorit Bung Karno Masa Pengasingan", "city": "Bengkulu", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_BENGKULU_01", "category": "kuliner", "title": "Pendap Ikan Daun Talas", "secondary_title": "Ikan Laut Bungkus Daun Talas Rebus 8 Jam", "emoji": "🍲", "asset_key": "pendap_bengkulu", "city_regency": "Bengkulu Selatan", "description": "Olahan ikan berbalur parutan kelapa sangrai berbumbu pekat yang dibungkus daun talas muda lalu direbus lama hingga bumbu meresap sempurna.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Pendap", "Bengkulu"], "is_popular": True},
            {"id": "REP_BENGKULU_02", "category": "wastra", "title": "Kain Wastra Besurek Kaligrafi", "secondary_title": "Batik Perpaduan Kaligrafi Arab & Bunga Rafflesia", "emoji": "🧣", "asset_key": "kain_besurek", "city_regency": "Bengkulu", "description": "Wastra batik ikonik Bengkulu yang menggabungkan tulisan kaligrafi Arab dengan estetika flora pusaka dunia Rafflesia Arnoldii.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Kain Besurek", "Rafflesia"], "is_popular": True},
            {"id": "REP_BENGKULU_03", "category": "alat_musik", "title": "Alat Musik Dol Tabut Bengkulu", "secondary_title": "Perkusi Bedug Batang Kelapa Suara Menggelegar", "emoji": "🥁", "asset_key": "musik_dol", "city_regency": "Bengkulu", "description": "Instrumen tabuh kolosal dari batang kelapa dan kulit sapi tebal yang dimainkan secara bertalu-talu mengeluarkan gemuruh menggetarkan jiwa.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Dol", "Tabut"], "is_popular": False},
            {"id": "REP_BENGKULU_04", "category": "seni_pertunjukan", "title": "Tari Andun Bimbang Gedang", "secondary_title": "Tarian Pergaulan Sakral Pesta Pernikahan Adat", "emoji": "💃", "asset_key": "tari_andun", "city_regency": "Bengkulu Selatan", "description": "Tarian sakral yang ditarikan para pemuda dan pemudi desa dalam balutan kain sarung adat pada pesta pernikahan perhelatan Bimbang Gedang.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Andun", "Bimbang"], "is_popular": False},
            {"id": "REP_BENGKULU_05", "category": "arsitektur", "title": "Rumah Bubungan Lima", "secondary_title": "Rumah Panggung Kayu Medang Bertanduk Lima", "emoji": "🏛️", "asset_key": "rumah_bubungan_lima", "city_regency": "Bengkulu", "description": "Arsitektur panggung kayu medang anti-rayap bertiang kokoh di atas umpak batu dengan atap bubungan menjulang lima sisi penjaga marwah kaum.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Bubungan Lima", "Tradisional"], "is_popular": False},
            {"id": "REP_BENGKULU_06", "category": "senjata", "title": "Keris Bengkulu Luk Tiga", "secondary_title": "Bilah Pamor Wos Wutah Sarung Kayu Gaharu", "emoji": "🗡️", "asset_key": "keris_bengkulu", "city_regency": "Bengkulu", "description": "Senjata tikam pusaka bangsawan Melayu Bengkulu berluk tiga yang diselipkan di pinggang kain songket bersulam benang emas.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris", "Bengkulu"], "is_popular": False}
        ]
    },

    # 10 LAMPUNG
    {
        "code": "10_lampung",
        "name": "Lampung",
        "capital": "Bandar Lampung",
        "island": "Sumatera",
        "tribes": "Suku Lampung (Pepadun & Saibatin)",
        "languages": "Bahasa Lampung (Dialek Api & Dialek Nyow)",
        "motto": "Sai Bumi Ruwa Jurai (Satu Bumi Dua Tradisi Rukun)",
        "subtitle": "Gerbang gerimis Selat Sunda, kemegahan Mahkota Siger bertatahkan emas murni, arsitektur Rumah Nuwo Sesat, eksotisme Kain Tapis sulam benang emas, dan hidangan Seruit tempoyak.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.5586,
        "lng": 105.4068,
        "philosophical_values": """Falsafah hidup masyarakat Lampung terangkum dalam lima pilar keluhuran 'Piil Pesenggiri' (kehormatan diri dan keteguhan harga diri): 1. Pesenggiri (pantang menyerah menjaga marwah), 2. Juluk Adek (memiliki nama gelar kehormatan kepribadian), 3. Nemui Nyimah (ramah tamah terbuka menyambut tamu), 4. Nengah Nyappur (pandai bergaul dan bermusyawarah di tengah masyarakat), dan 5. Sakai Sambayan (bergotong royong saling membantu tanpa pamrih).""",
        "traditional_house": {
            "name": "Rumah Nuwo Sesat (Nuwo Balak)",
            "structure": "Rumah panggung kayu kolosal bertiang kayu ulin bulat kokoh setinggi 2 hingga 2.5 meter dengan pondasi umpak batu batu sungai. Atap berbentuk pelana besar dari anyaman ilalang atau genteng tembikar tebal dengan bubungan atap berhias ornamen perahu naga pusaka.",
            "zoning": "Terbagi atas Ijan Geladak (tangga naik bertutup atap), Anjungan (serambi depan tempat penerimaan tamu terhormat), Ruang Tetabuhan (tempat pemain gamelan kulintang saat upacara adat begawi), Ruang Pusiban (aula persidangan adat kepala klan pepadun), dan Bilik Kebik (kamar tidur keluarga).",
            "ornaments": "Ukiran kayu relief bermotif sulur tanaman kopi, lada hitam, daun sirih, dan motif geometris perahu naga melambangkan pelayaran mengarungi samudra kehidupan."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Sebambangan & Begawi Cakak Pepadun Lampung",
            "stages": [
                {"name": "Nenggei / Sebambangan", "desc": "Tradisi pelarian sukarela calon pengantin wanita ke rumah kerabat pihak pria atas dasar cinta sama cinta dengan meninggalkan surat adat (tengepik) dan uang pelangkah."},
                {"name": "Manjau Mengian & Sujud Adat", "desc": "Keluarga pria datang bertamu secara resmi memohon maaf kepada orang tua wanita membawa seserahan adat sirih pinang dan uang perdamaian adat."},
                {"name": "Upacara Begawi Cakak Pepadun", "desc": "Pesta adat akbar selama 3 hingga 7 hari 7 malam di mana kedua mempelai dan orang tuanya dianugerahi gelar kehormatan adat tertinggi (Sutan, Raja, Pangeran, Ratu) di atas tahta singgasana Pepadun disaksikan pemotongan hewan kerbau adat."},
                {"name": "Duduk di Pelaminan Bermahkota Siger Emas", "desc": "Kedua pengantin bersanding di pelaminan megah diiringi tetabuhan gamelan tala balak dan tarian Cangget."}
            ],
            "dowry": "Uang mahar adat (dau seserahan), kerbau sembelihan begawi, seperangkat perhiasan emas murni, dan selembar kain pusaka Tapis Lampung sulam benang emas kuno.",
            "attire": "Pengantin wanita mengenakan mahkota raksasa berlapis emas murni seberat 3 kg berbentuk lekuk sembilan (pada Pepadun) atau lekuk tujuh (pada Saibatin) bernama Mahkota Siger Lampung yang melambangkan tahta ratu pelindung negeri, baju kurung beludru putih/merah bertabur sulam emas, kain Tapis Inuh tenun sutra, kalung buah jukung, dan gelang kano emas melingkar di lengan. Pengantin pria mengenakan jas beludru hitam, kain songket Tapis gantung sebatas lutut, mahkota penutup kepala Kikat kopiah emas, dan sisipan senjata Terapang bertatahkan permata."
        },
        "culinary": [
            {
                "name": "Seruit Ikan Baung Sambal Tempoyak & Mangga Kweni",
                "desc": "Ikan air tawar sungai (baung, belida, atau patin) yang dibakar di atas bara arang batok kelapa, lalu dicampur dan dibejek bersama sambal terasi mentah, pasta durian fermentasi tempoyak manis asam gurih, irisan mangga kweni segar, dan sedikit air hangat, disantap bersama nasi putih pulen dan aneka lalapan mentah pucuk daun jambu mete, terong bulat, dan petai.",
                "context": "Ritual santap bersama keluarga besar Lampung ('Nyeluit') yang melambangkan kebersamaan dan kerukunan warga."
            },
            {
                "name": "Gulai Taboh Ikan Nila & Kacang Merah Santan Kental",
                "desc": "Ikan nila atau ikan asap (ikan haruan) yang dimasak kuah santan kelapa tua kental beraroma rempah kunyit, serai, daun salam, cabai rawit pedas, berpadu dengan rebusan biji kacang merah empuk, rebung manis, dan daun pakis segar.",
                "context": "Hidangan penghangat tubuh khas dataran tinggi pesisir Krui dan Liwa Lampung Barat."
            },
            {
                "name": "Benjak Enjak Pisang Raja Ketan Gurih",
                "desc": "Kudapan manis tradisional berbahan beras ketan putih pulen, pisang raja yang telah matang ranum manis, santan kelapa gurih, dan gula aren, dibungkus daun pisang muda lalu dikukus hingga legit wangi semerbak.",
                "context": "Kue adat wajib dalam perayaan upacara Begawi dan penyambutan kerabat jauh."
            },
            {
                "name": "Kopi Robusta Lampung Aroma Cokelat Karamel",
                "desc": "Biji kopi robusta petik merah matang dari perkebunan lereng Gunung Pesagi Liwa dan Tanggamus yang disangrai dengan profil gelap (dark roast), diseduh tubruk dengan aroma tebal cokelat karamel dan sensasi pahit mantap yang kuat.",
                "context": "Minuman wajib penyambut tamu di serambi rumah panggung Nuwo Sesat sepanjang hari."
            }
        ],
        "arts": {
            "dance": "Tari Cangget (tarian kehormatan sidang gawi adat bujang dan gadis di hadapan para pemangku adat), Tari Melinting (tari kelincahan kipas sutra putri keraton Melinting), dan Tari Bedana (tari zapin gembira).",
            "music": "Alat Musik Gamolan Pekhing (alat musik pukul purba bilah bambu 8 tangga nada yang lebih tua dari gamelan perunggu), Kulintang perunggu Tala Balak, Kompang, dan Gendang.",
            "textile": "Kain Tapis Lampung (kain tenun kapas berbenang katun gelap yang disulam secara tekun berbulan-bulan menggunakan benang emas murni motif Gajah Lampung, Kapal Jung, Pucuk Rebung, dan Bintang Perak).",
            "weapon": "Terapang (keris pusaka lekuk khas Lampung berhulu tanduk kerbau bertatahkan perak dan emas), Badik Lampung bilah tajam beracun, dan Tombak Payan pemburu rimba."
        },
        "opk_table": [
            {"no": 1, "cat": "baju", "name": "Kain Tapis Sulam Benang Emas", "subtitle": "Wastra Tenun Pusaka Mahakarya Sulam Tangan Emas", "city": "Bandar Lampung", "status": "WBTb Nasional"},
            {"no": 2, "cat": "upacara_adat", "name": "Mahkota Siger Emas & Begawi", "subtitle": "Mahkota Kebesaran Tahta 9 Lekuk Ratu Lampung", "city": "Lampung Tengah", "status": "WBTb Nasional"},
            {"no": 3, "cat": "kuliner", "name": "Seruit Sambal Tempoyak & Kweni", "subtitle": "Tradisi Santap Ikan Bakar Nyeluit Rukun Bersama", "city": "Tulang Bawang", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Tari Cangget Gawi Adat", "subtitle": "Tarian Kehormatan Sidang Penobatan Gelar Adat", "city": "Lampung Utara", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Gamolan Pekhing Bambu Purba", "subtitle": "Instrumen Musik Purba 8 Bilah Bambu Bertangga Nada", "city": "Lampung Barat", "status": "WBTb Nasional"},
            {"no": 6, "cat": "arsitektur", "name": "Rumah Nuwo Sesat Balak", "subtitle": "Balai Adat Panggung Kolosal Persidangan Pepadun", "city": "Way Kanan", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_LAMPUNG_01", "category": "baju", "title": "Kain Tapis Sulam Benang Emas", "secondary_title": "Wastra Tenun Tradisional Sulam Emas Adiluhung", "emoji": "🧣", "asset_key": "kain_tapis", "city_regency": "Bandar Lampung", "description": "Kain tenun kapas gelap bertabur sulaman benang emas murni motif kapal jung dan gajah warisan bernilai seni tinggi masyarakat Lampung.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Kain Tapis", "Lampung"], "is_popular": True},
            {"id": "REP_LAMPUNG_02", "category": "upacara_adat", "title": "Mahkota Siger Emas Lampung", "secondary_title": "Mahkota Keagungan Adat Lambang Kehormatan Wanita", "emoji": "👑", "asset_key": "siger_lampung", "city_regency": "Lampung Tengah", "description": "Mahkota kuningan berlapis emas sembilan lekuk yang melambangkan keagungan martabat wanita dan sembilan marga pepadun persatuan Lampung.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Adat", "Siger", "Pernikahan", "Lampung"], "is_popular": True},
            {"id": "REP_LAMPUNG_03", "category": "kuliner", "title": "Seruit Sambal Tempoyak Kweni", "secondary_title": "Ikan Sungai Bakar Santap Bersama Tempoyak", "emoji": "🍲", "asset_key": "seruit_lampung", "city_regency": "Tulang Bawang", "description": "Tradisi santap bersama ikan bakar baung yang dicampur sambal terasi mentah, tempoyak durian asam gurih, dan irisan mangga kweni segar.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Seruit", "Tempoyak", "Lampung"], "is_popular": True},
            {"id": "REP_LAMPUNG_04", "category": "seni_pertunjukan", "title": "Tari Cangget Gawi Adat", "secondary_title": "Tarian Sakral Sidang Penobatan Gelar Bujang Gadis", "emoji": "🎭", "asset_key": "tari_cangget", "city_regency": "Lampung Utara", "description": "Tarian kehormatan yang dibawakan pemuda dan pemudi mengenakan pakaian adat lengkap di hadapan para penyimbang adat dalam pesta begawi.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Cangget", "Begawi"], "is_popular": False},
            {"id": "REP_LAMPUNG_05", "category": "alat_musik", "title": "Gamolan Pekhing Bambu Purba", "secondary_title": "Instrumen Musik Bambu 8 Tangga Nada Nusantara", "emoji": "🎵", "asset_key": "gamolan_pekhing", "city_regency": "Lampung Barat", "description": "Alat musik purba dari bilah-bilah bambu yang dipukul dengan stik kayu menghasilkan tangga nada pentatonis kuno pegunungan Liwa.", "badge_color": "#F59E0B", "accent_color": "#D97706", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Gamolan Pekhing", "Bambu"], "is_popular": False},
            {"id": "REP_LAMPUNG_06", "category": "arsitektur", "title": "Rumah Nuwo Sesat Lamban", "secondary_title": "Balai Adat Panggung Kolosal Persidangan Pepadun", "emoji": "🏛️", "asset_key": "nuwo_sesat", "city_regency": "Way Kanan", "description": "Rumah panggung kayu ulin bertiang tinggi besar dengan tangga Ijan Geladak beratap tempat musyawarah pemangku adat dalam penetapan hukum.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Nuwo Sesat", "Lampung"], "is_popular": False}
        ]
    }
]
'''

with open(SUMATERA_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {SUMATERA_FILE} with 10 provinces.")
