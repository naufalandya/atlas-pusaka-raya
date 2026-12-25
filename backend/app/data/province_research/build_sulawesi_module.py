# -*- coding: utf-8 -*-
import os

SULAWESI_FILE = os.path.abspath(os.path.join(os.path.dirname(__file__), "sulawesi.py"))

file_content = '''# -*- coding: utf-8 -*-
"""
Modul Riset Mendalam Wilayah Sulawesi (6 Provinsi)
Kementerian Kebudayaan RI - Hackathon BudayaGo
"""

SULAWESI_PROVINCES = [
    # 25 SULAWESI UTARA
    {
        "code": "25_sulawesi_utara",
        "name": "Sulawesi Utara",
        "capital": "Manado",
        "island": "Sulawesi",
        "tribes": "Suku Minahasa (Tontemboan, Toulour, Tombulu, Tonsea), Mongondow, Sangir, Talaud",
        "languages": "Bahasa Minahasa, Mongondow, Sangir, Melayu Manado",
        "motto": "Si Tou Timou Tumou Tou (Manusia Baru Bermakna Jika Mampu Memanusiakan Manusia Lain - Dr. Sam Ratulangi)",
        "subtitle": "Kekayaan terumbu karang Bunaken dunia, arsitektur Rumah Kayu Woloan anti-gempa, aroma wangi Tinutuan Bubur Manado kemangi labu kuning, dentang perkusi Kolintang kayu cempaka, dan ketangguhan Tari Kabasaran.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.6247,
        "lng": 123.9750,
        "philosophical_values": """Falsafah luhur peradaban Minahasa tercermin dalam wejangan Dr. Sam Ratulangi: 'Si Tou Timou Tumou Tou' (Manusia hidup untuk mendidik dan memanusiakan sesamanya). Nilai persaudaraan erat terikat dalam budaya 'Mapalus' (gotong royong tolong menolong tanpa pamrih dalam duka dan suka) serta semboyan kerukunan 'Torang Samua Basudara' yang menjadikan Sulut percontohan toleransi terbaik di Indonesia.""",
        "traditional_house": {
            "name": "Rumah Panggung Pewaris Woloan (Minahasa)",
            "structure": "Rumah panggung kayu bongkar pasang (knock-down) tahan gempa yang dibuat dari kayu besi aliwowos dan cempaka bertiang 16-18 pilar kokoh setinggi 2-3 meter dari tanah. Memiliki dua tangga masuk kembar di sisi kiri dan kanan depan yang menyatu di serambi bordes penolak bala.",
            "zoning": "Terbagi atas Serambi Depan Bordes (tempat menyambut tamu dan bersantai), Ruang Depan Luas (aula pertemuan keluarga dan acara selamatan), Kamar-Kamar Tidur di sepanjang koridor tengah, serta Ruang Dapur/Belakang tempat memasak tinutuan dan ayam woku.",
            "ornaments": "Papan lisplang berukir motif geometris flora meliuk sulur pakis dan ventilasi jalusi kayu bermotif bunga cempaka harum pelindung keharmonisan rumah tangga."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Minahasa & Toki Pintu Adat",
            "stages": [
                {"name": "Maso Minta & Baposiar", "desc": "Keluarga pria bertamu resmi membawa seserahan kue-kue tradisional dan kain adat untuk meminang calon mempelai wanita."},
                {"name": "Upacara Toki Pintu Adat", "desc": "Mempelai pria mengetuk pintu rumah pengantin wanita sebanyak tiga kali sembari melantunkan syair adat Minahasa sebelum pintu dibuka oleh orang tua mempelai wanita."},
                {"name": "Pemberkatan Nikah Kudus", "desc": "Pengucapan janji setia suci pernikahan di gereja dipimpin pendeta dengan dihadiri seluruh keluarga besar jemaat."},
                {"name": "Resepsi Perkawinan & Tari Katrili", "desc": "Pesta jamuan adat meriah diiringi alunan merdu orkes musik Kolintang kayu dan tarian pergaulan riang Katrili dan tarian perang Kabasaran."}
            ],
            "dowry": "Seperangkat perhiasan emas murni, uang belanja hantaran adat, kain tenun Bentenan, dan pohon kelapa produktif ladang.",
            "attire": "Mempelai mengenakan Busana Tonaas Wangko pengantin Minahasa: gaun kebaya putih panjang bertabur renda eropa berpadu kain tenun Bentenan motif Pinatikan, mahkota mahkota kencana cempaka emas di sanggul rambut, dan untaian melati. Pengantin pria mengenakan jas beludru hitam berkerah tinggi bersulam benang emas, selempang kain tenun merah, topi Porong bertanduk emas, dan sisipan pedang pusaka Santi di pinggang."
        },
        "culinary": [
            {
                "name": "Tinutuan Bubur Manado Labu Kuning Daun Gedi",
                "desc": "Bubur beras gurih sehat yang dimasak berpadu potongan labu kuning manis lembut, ubi jalar, butiran jagung manis pipil segar, kangkung, daun bayam, daun kemangi wangi, dan daun gedi berlendir alami yang mengentalkan kuah sekaligus menyehatkan lambung, disajikan panas mengepul bersama sambal dabu-dabu segar, perkedel jagung krispi, dan potongan ikan asin goreng garing.",
                "context": "Mahakarya kuliner sarapan legendaris penuh gizi kebanggaan seluruh masyarakat Kota Manado."
            },
            {
                "name": "Ayam Rica-Rica Kemangi Pedas Menyengat",
                "desc": "Potongan ayam kampung goreng yang ditumis dalam bumbu rica pedas melimpah berbahan ulekan kasar cabai rawit merah, bawang merah, jahe segar bakar, serai memar, dan daun kemangi segar yang harum pedas membakar lidah.",
                "context": "Ikon kuliner pedas nomor satu Sulawesi Utara yang telah diadopsi di seluruh Nusantara."
            },
            {
                "name": "Cakalang Fufu Asap Sambal Dabu-Dabu Lilang",
                "desc": "Ikan cakalang laut segar utuh yang dibelah dua, dijepit bilah bambu, lalu diasap perlahan di atas sabut kelapa selama 4 jam hingga berwarna cokelat kemerahan matang harum, disuwir-suwir dan dicocol sambal dabu-dabu mentah (cabai rawit iris, tomat merah/hijau iris, bawang merah, garam, dan siraman minyak kelapa panas).",
                "context": "Oleh-oleh pusaka hasil tangkapan nelayan pesisir Bitung dan Manado."
            },
            {
                "name": "Klappertaart Kelapa Muda Kenari Panggang",
                "desc": "Kue puding panggang akulturasi Belanda-Minahasa berbahan daging kelapa muda segar berlimpah, susu sapi murni, tepung terigu, mentega, kuning telur, ditaburi kacang kenari renyah, kismis manis, dan bubuk kayu manis wangi di atasnya.",
                "context": "Kue penutup mewah yang selalu hadir pada perayaan pesta Natal dan hari besar keluarga di Minahasa."
            }
        ],
        "arts": {
            "dance": "Tari Kabasaran (tarian perang sakral prajurit ksatria Minahasa berpakaian serba merah menyala membawa pedang Santi tajam dan perisai kayu sambil melototkan mata dan menghentakkan kaki gagah berani), Tari Maengket syukur panen, dan Tari Katrili.",
            "music": "Alat Musik Kolintang Kayu Cempaka (UNESCO ensemble perkusi bilah-bilah kayu bernada diatonis yang dimainkan serempak menghasilkan alunan orkestra harmoni akustik yang sangat merdu), dan orkes tiup Musik Bambu Seng.",
            "textile": "Tenun Bentenan (wastra tenun sutra purba suku Minahasa yang ditenun dengan teknik ikat lungsi menggunakan pewarna alami akar kayu motif Pinatikan dan Tinompak Kuda).",
            "weapon": "Pedang Santi (senjata perang pusaka ksatria Minahasa berbilah lurus tajam dengan hulu ukiran kepala burung nuri) dan Pisau Belati Tombak."
        },
        "opk_table": [
            {"no": 1, "cat": "alat_musik", "name": "Musik Kolintang Kayu Cempaka", "subtitle": "Instrumen Musik Perkusi Bilah Kayu Harmoni Dunia", "city": "Minahasa", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "kuliner", "name": "Tinutuan Bubur Manado Daun Gedi", "subtitle": "Bubur Labu Kuning Sayuran Daun Gedi Kemangi", "city": "Manado", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Perang Ksatria Kabasaran", "subtitle": "Atraksi Beladiri Merah Menyala Pedang Santi Perisai", "city": "Tomohon", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Panggung Woloan Minahasa", "subtitle": "Rumah Kayu Bongkar Pasang Anti-Gempa Tangga Kembar", "city": "Tomohon", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Kain Tenun Sutra Bentenan", "subtitle": "Tenun Ikat Lungsi Langka Motif Pinatikan Alami", "city": "Minahasa Tenggara", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Pedang Santi Ksatria Minahasa", "subtitle": "Senjata Perang Bilah Lurus Hulu Kepala Burung", "city": "Minahasa Utara", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SULUT_01", "category": "alat_musik", "title": "Musik Kolintang Kayu Minahasa", "secondary_title": "Instrumen Perkusi Bilah Kayu Cempaka Warisan Dunia", "emoji": "🪵", "asset_key": "kolintang_minahasa", "city_regency": "Minahasa", "description": "Alat musik perkusi bilah kayu cempaka bernada diatonis yang menghasilkan melodi harmoni orkestra indah kebanggaan masyarakat Minahasa.", "badge_color": "#059669", "accent_color": "#047857", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Kolintang", "Musik", "Minahasa"], "is_popular": True},
            {"id": "REP_SULUT_02", "category": "kuliner", "title": "Tinutuan Bubur Manado Asli", "secondary_title": "Bubur Labu Kuning Sehat Daun Gedi & Dabu-Dabu", "emoji": "🍲", "asset_key": "tinutuan_manado", "city_regency": "Manado", "description": "Bubur beras bergizi tinggi berpadu labu kuning manis, jagung pipil, bayam, dan daun gedi khas Manado disajikan dengan sambal dabu-dabu pedas.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Tinutuan", "Manado"], "is_popular": True},
            {"id": "REP_SULUT_03", "category": "seni_pertunjukan", "title": "Tari Perang Kabasaran", "secondary_title": "Tarian Ksatria Merah Menyala Pedang Santi", "emoji": "⚔️", "asset_key": "tari_kabasaran", "city_regency": "Tomohon", "description": "Tarian keprajuritan gagah berani suku Minahasa dengan pakaian serba merah membawa pedang santi tajam dan perisai penolak marabahaya.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Kabasaran", "Minahasa"], "is_popular": True},
            {"id": "REP_SULUT_04", "category": "arsitektur", "title": "Rumah Panggung Kayu Woloan", "secondary_title": "Rumah Kayu Bongkar Pasang Anti-Gempa Bumi", "emoji": "🏛️", "asset_key": "rumah_woloan", "city_regency": "Tomohon", "description": "Arsitektur rumah panggung kayu aliwowos dengan dua tangga kembar simetris yang dibangun dengan sistem knock-down anti-gempa vulkanik.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Woloan", "Tradisional"], "is_popular": False},
            {"id": "REP_SULUT_05", "category": "wastra", "title": "Kain Tenun Sutra Bentenan", "secondary_title": "Wastra Tenun Ikat Lungsi Langka Pewarna Alami", "emoji": "🧣", "asset_key": "tenun_bentenan", "city_regency": "Minahasa Tenggara", "description": "Kain tenun pusaka suku Minahasa bermotif geometris pinatikan yang ditenun menggunakan benang sutra halus dan zat pewarna akar tumbuhan hutan.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Bentenan", "Minahasa"], "is_popular": False},
            {"id": "REP_SULUT_06", "category": "senjata", "title": "Pedang Santi Pusaka Ksatria", "secondary_title": "Bilah Baja Lurus Tajam Hulu Ukir Kepala Burung", "emoji": "🗡️", "asset_key": "pedang_santi", "city_regency": "Minahasa Utara", "description": "Pedang pusaka para pemimpin adat Tonaas Minahasa berbilah lurus tajam dengan hulu kayu keras berukir kepala burung nuri lambang kewaspadaan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Pedang Santi", "Pusaka"], "is_popular": False}
        ]
    },

    # 26 GORONTALO
    {
        "code": "26_gorontalo",
        "name": "Gorontalo",
        "capital": "Gorontalo",
        "island": "Sulawesi",
        "tribes": "Suku Gorontalo (Hulontalo), Suwawa, Atinggola",
        "languages": "Bahasa Gorontalo, Suwawa, Atinggola",
        "motto": "Duluwo Limo Lo Pohalaa (Dua Puluh Lima Persaudaraan dalam Satu Ikatan Kekeluargaan)",
        "subtitle": "Bumi Serambi Madinah peradaban para wali, arsitektur balai adat Rumah Dulohupa berhias talapua, kesegaran Binte Biluhuta jagung manis udang, seni sulam tangan Karawo, dan ritus lampu Tumbilotohe.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": 0.6999,
        "lng": 122.4467,
        "philosophical_values": """Falsafah peradaban Gorontalo bertumpu pada hukum adat syariat: 'Adat bersendikan syara', syara' bersendikan Kitabullah. Aadati hula-hulaa to saraa, saraa hula-hulaa to Kuru'ani' (Adat bersandar pada hukum Islam, hukum Islam bersandar pada Al-Qur'an). Menjunjung tinggi martabat kejujuran, kerendahan hati, dan persaudaraan sejati lima kerajaan adat 'Limo Lo Pohalaa'.""",
        "traditional_house": {
            "name": "Rumah Dulohupa (Balai Musyawarah Adat)",
            "structure": "Rumah panggung kayu jati dan damar setinggi 2.5 meter di atas tanah dengan sokongan 32 pilar kayu kokoh (mencerminkan 32 prinsip hukum adat). Atap pelana kayu sirap bertingkat dua menyerupai pelana kuda dengan hiasan puncak Talapua (dua bilah kayu bersilang lambang pertahanan negeri).",
            "zoning": "Terbagi atas serambi anjungan depan tempat menerima tamu adat, ruang sidang utama Dulohupa tempat para pemangku adat (Baate) menggelar persidangan perkara hukum adat, serta kamar pangkeng tempat pelaminan pernikahan adat dan busana Bili'u.",
            "ornaments": "Ukir pahat kayu tembus bermotif sulur daun sirih, buah kelapa, dan motif kaligrafi Arab berpadu ornamen perisai adat."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Molapi Saronde & Busana Adat Bili'u Gorontalo",
            "stages": [
                {"name": "Mopoloduwo Rahasia & Modepito Mahar", "desc": "Penjajakan adat secara halus disusul pengantaran mahar adat (mahar sirih pinang dan seperangkat emas murni) ke rumah wanita."},
                {"name": "Malam Tidi Lo O'ayabu (Tari Kipas Putri)", "desc": "Mempelai wanita menarikan tarian kipas sakral Tidi di depan pelaminan disaksikan para sesepuh tanda kesiapan mengabdi sebagai ibu rumah tangga."},
                {"name": "Tradisi Molapi Saronde (Tarian Selendang Pria)", "desc": "Mempelai pria menarikan tarian Saronde mengibaskan selendang sutra di depan orang tua calon mertua untuk memperlihatkan keanggunan budi dan ketangkasannya."},
                {"name": "Akad Ijab Kabul & Duduk Bersanding Bili'u", "desc": "Pengucapan akad nikah disusul bersanding di pelaminan megah mengenakan mahkota kebesaran Bili'u lapis emas murni."}
            ],
            "dowry": "Uang belanja adat (mahar maharu), kain sulam Karawo sutra, perhiasan emas murni, dan buah kelapa bertunas tanda kesuburan.",
            "attire": "Pengantin wanita mengenakan busana kebesaran Bili'u teragung: baju kurung beludru ungu atau merah tua bertabur manik-manik benang emas, mahkota emas Bili'u bertingkat sembilan berhias ronce melati Tuhi-tuhi menjuntai di pipi, kalung Bhu'ahu di dada, dan gelang Pateda emas melingkar di lengan. Pengantin pria mengenakan jas jubah Mukuta beludru bersulam benang emas, celana panjang, penutup kepala Wadamala bertatah permata, dan sisipan Keris Sele bertatahkan emas di pinggang."
        },
        "culinary": [
            {
                "name": "Binte Biluhuta (Milu Siram) Jagung Manis Udang Segar",
                "desc": "Olahan biji jagung manis pulen yang direbus matang, disajikan dalam mangkuk bersama suwiran daging ikan cakalang/tenggiri asap gurih, udang laut segar, parutan kelapa muda gurih, daun kemangi wangi, daun bawang, irisan cabai rawit pedas, dan perasan jeruk limau kasturi segar yang disiram kuah kaldu ikan panas mengepul.",
                "context": "Mahakarya sup jagung khas pesisir Teluk Tomini yang menghangatkan tubuh para nelayan sejak berabad-abad silam."
            },
            {
                "name": "Ayam Iloni Bumbu Santan Panggang Kemiri",
                "desc": "Potongan ayam kampung bakar yang dimasak dalam kuah santan kelapa kental berbumbu kemiri sangrai, jahe, kunyit, bawang merah, dan cabai rawit pedas hingga bumbu meresap berkaramel gurih manis di atas bara arang.",
                "context": "Masakan pusaka perjamuan para raja kesultanan Gorontalo."
            },
            {
                "name": "Tili Aya Gula Merah Telur Bebek Kukus Pandan",
                "desc": "Kue penutup tradisional bertekstur lembut lumer berbahan adonan telur bebek, santan kelapa kental, dan irisan gula aren murni beraroma daun pandan suji wangi yang dikukus matang.",
                "context": "Makanan wajib pelengkap sahur pertama bulan suci Ramadhan dan kenduri arwah leluhur."
            },
            {
                "name": "Kue Sabongi Ubi Pisang Raja Goreng",
                "desc": "Kudapan goreng tradisional berbahan parutan ubi kayu singkong gurih yang membungkus potongan buah pisang raja matang manis, digoreng keemasan renyah di luar dan lembut manis di dalam.",
                "context": "Teman santap kopi petang para tetua adat di serambi rumah panggung."
            }
        ],
        "arts": {
            "dance": "Tari Saronde (tarian adat selendang sutra mempelai pria menjajaki restu mertua di malam perkawinan), Tari Dana-Dana pergaulan gembira berirama zapin padang pasir, dan Tari Tidi Lo O'ayabu kipas putri keraton.",
            "music": "Alat Musik Polopalo (instrumen pukul bambu berlubang berbentuk garpu tala yang dipukulkan ke lutut menghasilkan nada rongga kayu beresonansi merdu), rebana Marwas, dan Gendang Hulontalo.",
            "textile": "Kain Sulam Karawo (WBTb Nasional kerajinan sulam tangan tertua yang dikerjakan dengan mencabut serat benang kain katun/sutra satu demi satu lalu mengikat dan menyulamnya kembali dengan jarum membentuk motif bunga dan burung merak).",
            "weapon": "Keris Sele Gorontalo (senjata tikam pusaka berbilah lurus tajam berhulu ukir kayu kemuning berlapis lempeng perak) dan Parang Wamilo."
        },
        "opk_table": [
            {"no": 1, "cat": "wastra", "name": "Kain Sulam Tangan Karawo", "subtitle": "Mahakarya Cabut Serat Benang Sulam Jarum Halus", "city": "Gorontalo", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Binte Biluhuta Jagung Manis Udang", "subtitle": "Sup Jagung Ikan Asap Parutan Kelapa Muda Limau", "city": "Gorontalo", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Dulohupa Balai Adat", "subtitle": "Arsitektur Panggung 32 Pilar Kayu Atap Talapua", "city": "Gorontalo", "status": "WBTb Nasional"},
            {"no": 4, "cat": "seni_pertunjukan", "name": "Tari Selendang Saronde Perkawinan", "subtitle": "Tarian Pria Mengibaskan Selendang Sutra Pinangan", "city": "Gorontalo", "status": "WBTb Nasional"},
            {"no": 5, "cat": "alat_musik", "name": "Alat Musik Bambu Polopalo", "subtitle": "Instrumen Pukul Bambu Garpu Tala Resonansi Rongga", "city": "Bone Bolango", "status": "WBTb Nasional"},
            {"no": 6, "cat": "baju", "name": "Busana Pengantin Bili'u Emas", "subtitle": "Mahkota 9 Tingkat Tuhi-tuhi Melati Kesultanan", "city": "Gorontalo", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_GORONTALO_01", "category": "wastra", "title": "Kain Sulam Tangan Karawo", "secondary_title": "Wastra Sulam Cabut Benang Halus Pusaka Gorontalo", "emoji": "🧣", "asset_key": "sulam_karawo", "city_regency": "Gorontalo", "description": "Karya seni sulaman tangan tradisional yang rumit dengan mencabut serat benang kain satu persatu lalu disulam kembali membentuk motif flora bernilai seni tinggi.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Karawo", "Sulam", "Gorontalo"], "is_popular": True},
            {"id": "REP_GORONTALO_02", "category": "kuliner", "title": "Binte Biluhuta Jagung Manis", "secondary_title": "Sup Jagung Manis Cakalang Udang Kuah Limau", "emoji": "🍲", "asset_key": "binte_biluhuta", "city_regency": "Gorontalo", "description": "Kuliner sup jagung manis pipil berpadu suwiran ikan cakalang asap, udang segar, dan parutan kelapa muda gurih beraroma kemangi dan perasan jeruk limau.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Binte Biluhuta", "Jagung", "Gorontalo"], "is_popular": True},
            {"id": "REP_GORONTALO_03", "category": "arsitektur", "title": "Rumah Adat Dulohupa", "secondary_title": "Balai Panggung Musyawarah 32 Tiang Pilar Adat", "emoji": "🏛️", "asset_key": "rumah_dulohupa", "city_regency": "Gorontalo", "description": "Balai adat panggung kayu bertiang 32 pilar kokoh beratap pelana kuda dengan hiasan puncak Talapua lambang kedaulatan musyawarah mufakat.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Dulohupa", "Gorontalo"], "is_popular": False},
            {"id": "REP_GORONTALO_04", "category": "seni_pertunjukan", "title": "Tari Selendang Saronde", "secondary_title": "Tarian Pria Mengibaskan Selendang Meminang Gadis", "emoji": "💃", "asset_key": "tari_saronde", "city_regency": "Gorontalo", "description": "Tarian sakral malam pertunangan di mana calon mempelai pria mengibaskan selendang sutra di depan calon mertua untuk menunjukkan kehalusan pekerti budi.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Saronde", "Pernikahan"], "is_popular": False},
            {"id": "REP_GORONTALO_05", "category": "alat_musik", "title": "Alat Musik Bambu Polopalo", "secondary_title": "Instrumen Musik Pukul Garpu Tala Berongga Suara", "emoji": "🎵", "asset_key": "alat_polopalo", "city_regency": "Bone Bolango", "description": "Alat musik pukul tradisional dari batang bambu air berbentuk garpu tala yang dipukulkan ke lutut menghasilkan resonansi suara getar berongga merdu.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Polopalo", "Bambu"], "is_popular": False},
            {"id": "REP_GORONTALO_06", "category": "baju", "title": "Busana Pengantin Bili'u Emas", "secondary_title": "Mahkota Adat Sembilan Tingkat Ratu Gorontalo", "emoji": "👑", "asset_key": "busana_biliu", "city_regency": "Gorontalo", "description": "Pakaian adat pengantin kebesaran wanita Gorontalo dengan mahkota emas sembilan lekuk berhias untaian melati tuhi-tuhi lambang kesucian ratu istana.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Busana", "Biliu", "Pernikahan"], "is_popular": False}
        ]
    },

    # 27 SULAWESI TENGAH
    {
        "code": "27_sulawesi_tengah",
        "name": "Sulawesi Tengah",
        "capital": "Palu",
        "island": "Sulawesi",
        "tribes": "Suku Kaili, Kulawi, Pamona, Lore, Tolitoli, Buol, Saluan, Banggai",
        "languages": "Bahasa Kaili (Ledo, Tara, Rai), Pamona, Kulawi, Mori",
        "motto": "Nosarara Nosabatutu (Bersaudara Kita Bersatu Menuju Kejayaan)",
        "subtitle": "Kawasan megalitikum purba patung batu Pokekea Lore Lindu, arsitektur Rumah Tambi bertiang kayu satu, kelezatan Kaledo kaki lembu asam jawa pedas, busana kulit kayu Fuya, dan tarian Dero.",
        "bg_image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1800&auto=format&fit=crop&q=85",
        "lat": -1.4300,
        "lng": 121.4456,
        "philosophical_values": """Falsafah hidup suku Kaili berpegang teguh pada 'Nosarara Nosabatutu' (bersaudara dalam satu ikatan kekeluargaan dan bersatu dalam tekad bersama). Prinsip keadilan hukum adat diatur dalam 'Kelo' dan musyawarah 'Libu' yang mengedepankan perdamaian perdamaian adat serta penghormatan pada tanah ulayat leluhur cagar biosfer Lore Lindu.""",
        "traditional_house": {
            "name": "Rumah Tambi (Suku Lore & Kaili)",
            "structure": "Rumah panggung kayu beratap ijuk piramida terjal menyerupai kerucut raksasa yang membentang dari puncak menjulang hingga menyentuh umpak batu landasan tanah. Struktur atap sekaligus berfungsi sebagai dinding pelindung rumah dari hempasan angin kencang pegunungan.",
            "zoning": "Ruang dalam berbentuk persegi tanpa sekat dinding pembatas permanen: bagian tengah merupakan perapian dapur (Rapu) dan ruang tidur kepala keluarga, serambi samping untuk tempat tidur anak gadis, dan bagian teras depan untuk musyawarah adat. Tangga masuk dibuat dalam bilangan ganjil (tiga atau lima anak tangga).",
            "ornaments": "Puncak atap dihiasi sepasang tanduk kerbau (Peba'a) lambang kejantanan ksatria pembela desa dan ukiran kepala kerbau di ambang pintu masuk perlambang kemakmuran pangan."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Suku Kaili & Tari Dero Persaudaraan",
            "stages": [
                {"name": "Mombesara & Bawa Sirih Pinang", "desc": "Lamaran adat resmi keluarga pria mendatangi kediaman wanita membawa talam sirih pinang berbalut kain tenun Donggala."},
                {"name": "Penyerahan Sompo & Hantaran Adat", "desc": "Penyerahan uang adat mahar (Sompo), hewan ternak kerbau, dan perlengkapan busana sutra kepada pihak keluarga wanita."},
                {"name": "Akad Ijab Nikah & Ketukan Gendang Kakula", "desc": "Pengucapan akad nikah disusul alunan irama riang musik Kakula gong kecil menyambut peresmian ijab kabul."},
                {"name": "Pesta Tarian Dero Semalam Suntuk", "desc": "Warga sekampung bergandengan tangan membentuk lingkaran besar menarikan tarian Dero semalam suntuk merayakan kebahagiaan kedua mempelai."}
            ],
            "dowry": "Sompo adat berupa uang tunai, hewan kerbau bertanduk panjang, kain tenun Donggala motif Buya Bomba, dan pakaian kulit kayu Fuya pusaka.",
            "attire": "Pengantin wanita mengenakan Baju Nggembe (baju kurung sutra ungu atau merah marun berkerah bundar bertabur payet benang emas, kain tenun sutra Donggala motif Buya Sobi, mahkota penutup kepala Siga bertanduk emas, dan kalung susun rantai emas). Pengantin pria mengenakan kemeja Baju Koja beludru hitam, celana panjang, sarung tenun setengah paha, ikat kepala Siga lipatan ksatria, dan selipan pedang pusaka Guma di pinggang."
        },
        "culinary": [
            {
                "name": "Kaledo Kaki Lembu Kuah Asam Jawa Pedas Menyengat",
                "desc": "Olahan potongan tulang kaki sapi atau lembu segar berlubang sumsum gurih yang direbus perlahan bersama kaldu daging bening gurih berbumbu asam jawa mentah segar, cabai rawit hijau uleg kasar, serai memar, dan garam laut Donggala murni tanpa santan dan tanpa minyak, disajikan panas mengepul dengan sumsum tulang yang diseruput menggunakan sedotan bambu bersama singkong rebus pulen.",
                "context": "Mahakarya kuliner sup tulang legendaris suku Kaili Lembah Palu yang menyegarkan tubuh."
            },
            {
                "name": "Uta Kelo Sayur Daun Kelor Kuah Santan Pisang Kepok",
                "desc": "Sayur berkuah santan kelapa encer gurih berbahan daun kelor segar (kelo), potongan pisang kepok muda empuk, udang rebon kering, dan cabai rawit pedas.",
                "context": "Sayur pusaka harian masyarakat Kaili yang diyakini melipatgandakan stamina tubuh."
            },
            {
                "name": "Lalampa Toba Beras Ketan Ikan Tongkol Bakar Daun Pisang",
                "desc": "Ketan putih gurih santan yang diisi suwiran daging ikan tongkol bakar berbumbu pedas rempah kemangi, dibungkus daun pisang memanjang, diolesi minyak kelapa, lalu dipanggang di atas bara arang batok kelapa harum.",
                "context": "Kudapan sarapan legendaris teman minum teh di pelabuhan laut Teluk Palu."
            },
            {
                "name": "Duo Bada Ikan Teri Asin Sambal Tomat Cabe Rawit",
                "desc": "Ikan teri bilis asin kering khas perairan Teluk Palu yang ditumis garing bersama irisan cabai rawit merah, bawang merah, dan tomat merah segar berminyak panas.",
                "context": "Lauk pembangkit selera makan pendamping nasi jagung hangat."
            }
        ],
        "arts": {
            "dance": "Tari Dero (tarian persaudaraan massal di mana seluruh penari pria dan wanita bergandengan tangan erat membentuk lingkaran besar bergerak dinamis berirama melangkah maju mundur diiringi lantunan pantun dan tabuhan gong), Tari Mokambu penyambut tamu, dan Tari Balia ritual penyembuhan.",
            "music": "Alat Musik Kakula (ensemble deretan gong kecil perunggu berlaras nada pentatonis yang dipukul dengan stik kayu pengiring pesta perkawinan), Lalove (seruling bambu panjang meliuk mistis), dan Gendang Gimba.",
            "textile": "Pakaian Kain Kulit Kayu Fuya (UNESCO teknik pembuatan kain purba dari kulit pohon ivo atau beringin yang dipukul-pukul dengan batu watu rono hingga lentur lembut) serta Tenun Sutra Donggala motif Buya Bomba.",
            "weapon": "Pedang Guma (pedang pusaka ksatria Kaili berbilah baja tajam dengan gagang ukir kepala burung enggang berhias rambut manusia) dan Tombak Doke."
        },
        "opk_table": [
            {"no": 1, "cat": "wastra", "name": "Pakaian Kulit Kayu Fuya Purba", "subtitle": "Wastra Serat Kulit Pohon Beringin Ketukan Batu Rono", "city": "Sigi", "status": "Warisan Dunia UNESCO Intangible"},
            {"no": 2, "cat": "kuliner", "name": "Kaledo Kaki Lembu Kuah Asam", "subtitle": "Sup Tulang Kaki Sapi Sumsum Sedotan Asam Jawa", "city": "Donggala", "status": "WBTb Nasional"},
            {"no": 3, "cat": "seni_pertunjukan", "name": "Tari Dero Lingkaran Persaudaraan", "subtitle": "Tarian Massal Bergandengan Tangan Pantun Adat", "city": "Poso", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Rumah Tambi Arsitektur Piramida", "subtitle": "Rumah Panggung Atap Ijuk Kerucut Tanduk Kerbau", "city": "Poso", "status": "WBTb Nasional"},
            {"no": 5, "cat": "wastra", "name": "Tenun Sutra Donggala Buya Bomba", "subtitle": "Tenun Sutra Motif Flora Geometris Donggala", "city": "Donggala", "status": "WBTb Nasional"},
            {"no": 6, "cat": "alat_musik", "name": "Ansambel Gong Kakula & Lalove", "subtitle": "Gong Perunggu Baris & Seruling Bambu Mistik", "city": "Palu", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SULTENG_01", "category": "wastra", "title": "Pakaian Kulit Kayu Fuya Purba", "secondary_title": "Wastra Serat Kulit Pohon Warisan Neolitikum UNESCO", "emoji": "🪵", "asset_key": "kulit_kayu_fuya", "city_regency": "Sigi", "description": "Pakaian purba dari ketukan serat kulit kayu pohon ivo menggunakan alat pemukul batu watu rono warisan tradisi tertua Nusantara yang diakui UNESCO.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "Warisan Dunia UNESCO", "tags": ["UNESCO", "Fuya", "Kulit Kayu", "Sulteng"], "is_popular": True},
            {"id": "REP_SULTENG_02", "category": "kuliner", "title": "Kaledo Kaki Lembu Donggala", "secondary_title": "Sup Sumsum Tulang Sapi Kuah Asam Jawa Pedas", "emoji": "🍲", "asset_key": "kaledo_palu", "city_regency": "Donggala", "description": "Olahan sup tulang kaki lembu berlubang sumsum gurih berkuah bening asam jawa mentah segar dan cabai rawit pedas khas suku Kaili.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Kaledo", "Palu", "Sulteng"], "is_popular": True},
            {"id": "REP_SULTENG_03", "category": "seni_pertunjukan", "title": "Tari Dero Lingkaran Persaudaraan", "secondary_title": "Tarian Massal Bergandengan Tangan Semalam Suntuk", "emoji": "💃", "asset_key": "tari_dero", "city_regency": "Poso", "description": "Tarian persahabatan di mana seluruh warga desa bergandengan tangan melingkar melangkah ritmis mengikuti irama tabuhan gong perunggu.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Dero", "Poso"], "is_popular": False},
            {"id": "REP_SULTENG_04", "category": "arsitektur", "title": "Rumah Tambi Piramida Kerucut", "secondary_title": "Rumah Panggung Atap Ijuk Terjal Tanduk Kerbau", "emoji": "🏛️", "asset_key": "rumah_tambi", "city_regency": "Poso", "description": "Rumah adat suku Lore beratap kerucut ijuk membentang hingga mendekati umpak batu pondasi yang tahan goncangan gempa perbukitan lembah.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Tambi", "Lore"], "is_popular": False},
            {"id": "REP_SULTENG_05", "category": "wastra", "title": "Tenun Sutra Donggala Buya Bomba", "secondary_title": "Wastra Tenun Sutra Halus Motif Bunga Tradisional", "emoji": "🧣", "asset_key": "tenun_donggala", "city_regency": "Donggala", "description": "Kain tenun sutra bernilai pusaka warisan pelabuhan Donggala bermotif bunga bomba yang dikerjakan dengan alat tenun gedogan tradisional.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Donggala", "Sutra"], "is_popular": False},
            {"id": "REP_SULTENG_06", "category": "alat_musik", "title": "Ansambel Kakula Gong Perunggu", "secondary_title": "Deretan Gong Kecil Berlaras Nada Pentatonis", "emoji": "🔔", "asset_key": "kakula_sulteng", "city_regency": "Palu", "description": "Alat musik deretan gong perunggu kecil di atas kotak kayu yang dipukul bertalu-talu mengiringi upacara pesta penyambutan tamu kehormatan.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800", "unesco_status": "WBTb Nasional", "tags": ["Alat Musik", "Kakula", "Gong"], "is_popular": False}
        ]
    },

    # 28 SULAWESI BARAT
    {
        "code": "28_sulawesi_barat",
        "name": "Sulawesi Barat",
        "capital": "Mamuju",
        "island": "Sulawesi",
        "tribes": "Suku Mandar, Mamasa, Pattae",
        "languages": "Bahasa Mandar, Mamasa, Pattae",
        "motto": "Mellete Diatonganan (Meniti di Atas Kebenaran, Keadilan, dan Kejujuran Luhur)",
        "subtitle": "Kekaguman perahu layar bercadik tertipis di dunia Sandeq Mandar, kemegahan Rumah Boyang kayu ulin pesisir, atraksi Kuda Menari Sayyang Pattu'du, gurihnya Jepa sagu bakar, dan tenun sutra Sa'be Mandar.",
        "bg_image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&auto=format&fit=crop&q=85",
        "lat": -2.8441,
        "lng": 119.2321,
        "philosophical_values": """Falsafah peradaban bahari Mandar berakar pada adagium leluhur: 'Mellete Diatonganan, Mepondong Diada, Mappasitengang Di Sarak' (Meniti di atas kebenaran, bersandar pada adat istiadat, dan mengacu pada syariat agama). Ketangguhan para pelaut 'Passandeq' mengarungi samudra luas melahirkan jiwa pemberani yang pantang berputus asa menjaga marwah kedaulatan tanah Mandar.""",
        "traditional_house": {
            "name": "Rumah Boyang (Mandar) & Banua Tada (Mamasa)",
            "structure": "Rumah panggung kayu ulin dan jati pesisir bertiang 20-30 pilar kayu kokoh yang bertumpu pada umpak batu cadas tanpa ditanam ke tanah. Atap pelana bersusun bertingkat dua dengan bumbungan atap berhias ornamen Tombong selasar yang anggun.",
            "zoning": "Terbagi atas Samboyang (serambi depan tempat musyawarah adat dan menerima tamu), Tangnga Boyang (ruang tengah tempat tidur keluarga inti), Buyang Boyang (kamar anak gadis yang dipingit), serta Tapang (loteng atas tempat menyimpan beras dan pusaka keris).",
            "ornaments": "Ukir pahat kayu tembus bermotif bunga melati, relung pakis, dan kepala perahu Sandeq di lisplang atap."
        },
        "wedding_custom": {
            "name": "Upacara Adat Perkawinan Sayyang Pattu'du (Kuda Menari) Mandar",
            "stages": [
                {"name": "Mappatabe & Melamar", "desc": "Penjajakan adat keluarga pria memohon izin meminang dengan membawa buah tangan sirih lekesan."},
                {"name": "Penyerahan Sompa & Uang Belanja", "desc": "Pemberian mahar mas kawin Sompa (koin emas atau hewan kerbau) dan uang belanja pesta adat."},
                {"name": "Pawai Adat Sayyang Pattu'du", "desc": "Kedua pengantin diarak keliling kampung menunggangi kuda piaraan yang telah dilatih menari langkah ritmis (Sayyang Pattu'du) mengikuti hentakan tabuhan genderang rebana Parrawana dan alunan syair pantun Kalindaqdaq."},
                {"name": "Duduk Bersanding di Pelaminan Sutra", "desc": "Kedua pengantin duduk bersanding di pelaminan berbalut kain sutra Lipa Sa'be Mandar diiringi doa keselamatan sesepuh adat."}
            ],
            "dowry": "Sompa adat berupa koin emas murni, uang panai belanja pesta, kain sarung sutra Lipa Sa'be Mandar, dan kuda piaraan terlatih.",
            "attire": "Pengantin wanita mengenakan baju kurung sutra tipis Rawang Boko berhias renda emas, kain sarung tenun sutra Lipa Sa'be Mandar motif Sure' Salaka, hiasan kepala mahkota kembang goyang emas, kalung rantai bertingkat, dan pending emas di pinggang. Pengantin pria mengenakan jas Baju Tutu beludru hitam berkerah kancing emas, kain sarung sutra samping sebatas lutut, penutup kepala songkok to bone berhias benang emas, dan selipan Badik Gayang di pinggang."
        },
        "culinary": [
            {
                "name": "Jepa Sagu Parutan Kelapa Bakar Pan Tembikar",
                "desc": "Makanan pokok tradisional berbentuk lempengan bundar pipih berbahan tepung sagu basah segar yang dicampur parutan kelapa muda gurih, dibakar di atas kuali piring tanah liat (panjepangan) panas membara di atas tungku api kayu hingga matang kecokelatan renyah gurih, disantap panas bersama lauk ikan Bau Peapi kuah kuning pedas asam.",
                "context": "Kuliner pokok purba masyarakat pesisir Mandar bekal melaut para passandeq mengarungi Selat Makassar."
            },
            {
                "name": "Bau Peapi Ikan Cakalang Kuah Kuning Asam Mangga",
                "desc": "Potongan ikan cakalang atau tongkol segar yang dimasak dalam kuah kuning asam pedas gurih berbumbu kunyit, asam mangga muda kering (pappais), minyak kelapa mandar murni (minyak tallo), bawang merah mandar, dan cabai rawit pedas menyengat.",
                "context": "Masakan harian legendaris penambah nafsu makan nelayan Mandar."
            },
            {
                "name": "Golla Kambu Ketan Kacang Gula Aren Wangi",
                "desc": "Kudapan manis legit tradisional berbahan beras ketan putih, parutan kelapa muda sangrai, kacang tanah sangrai renyah, dan gula aren murni beraroma daun pandan, dibungkus daun pisang kering rapi.",
                "context": "Kue hantaran wajib pada upacara adat perkawinan dan pesta panen."
            },
            {
                "name": "Tetuk Ikan Asap Kuah Santan Encer",
                "desc": "Ikan laut segar yang diasap di atas bara sabut kelapa lalu dimasak dalam kuah santan kelapa encer berbumbu serai, daun jeruk, dan cabai rawit utuh.",
                "context": "Sajian hangat keluarga nelayan Majene di malam hari."
            }
        ],
        "arts": {
            "dance": "Atraksi Sayyang Pattu'du (kuda menari langkah ritmis berhias pelana perak pengiring pengantin), Tari Pattudu (tarian kipas sutra para putri bangsawan Mandar yang melambangkan kelembutan budi pekerti), dan Tari Bamba Manurung.",
            "music": "Musik Rebana Parrawana (perkusi rebana tabuh kayu berbingkai kulit kambing khas Mandar yang ditabuh serentak membangkitkan semangat), dan alunan petikan Calong bambu.",
            "textile": "Tenun Sutra Sa'be Mandar (kain sarung sutra lipa sabbe bermotif geometris kotak catur mengkilap Sure' Penggawa, Sure' Salaka, Sure' Marasa yang ditenun dengan alat tenun gedogan tradisional).",
            "weapon": "Badik Gayang Mandar (senjata tikam pusaka berbilah baja pamor pamor kurissi bertatahkan emas dengan hulu ukir kayu kemuning melengkung anggun)."
        },
        "opk_table": [
            {"no": 1, "cat": "upacara_adat", "name": "Atraksi Kuda Menari Sayyang Pattu'du", "subtitle": "Arak-arakan Pengantin Berkuda Langkah Ritmis Tabuh Rebana", "city": "Polewali Mandar", "status": "WBTb Nasional"},
            {"no": 2, "cat": "kuliner", "name": "Jepa Sagu Bakar & Bau Peapi", "subtitle": "Lempengan Sagu Pan Tembikar Ikan Kuah Minyak Kelapa", "city": "Majene", "status": "WBTb Nasional"},
            {"no": 3, "cat": "wastra", "name": "Tenun Sutra Sa'be Mandar Lipa Sabbe", "subtitle": "Kain Sarung Sutra Mengkilap Motif Sure' Salaka", "city": "Polewali Mandar", "status": "WBTb Nasional"},
            {"no": 4, "cat": "arsitektur", "name": "Perahu Cadik Layar Sandeq Mandar", "subtitle": "Mahakarya Perahu Layar Tertipis & Tercepat di Dunia", "city": "Majene", "status": "WBTb Nasional"},
            {"no": 5, "cat": "arsitektur", "name": "Rumah Panggung Boyang Mandar", "subtitle": "Rumah Kayu Pesisir Bertiang 30 Pilar Atap Tombong", "city": "Mamuju", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Badik Gayang Pusaka Mandar", "subtitle": "Bilah Baja Pamor Kurissi Warisan Ksatria Laut", "city": "Polewali Mandar", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SULBAR_01", "category": "upacara_adat", "title": "Tradisi Kuda Menari Sayyang Pattu'du", "secondary_title": "Arak-arakan Pengantin Berkuda Menari Ritmis", "emoji": "🐎", "asset_key": "sayyang_pattudu", "city_regency": "Polewali Mandar", "description": "Tradisi arak-arakan mengendarai kuda yang telah dilatih menari langkah ritmis mengikuti hentakan tabuhan rebana parrawana mengiringi pengantin.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Sayyang Pattudu", "Kuda", "Mandar"], "is_popular": True},
            {"id": "REP_SULBAR_02", "category": "kuliner", "title": "Jepa Sagu Bakar & Bau Peapi", "secondary_title": "Lempengan Sagu Bakar Kuali Ikan Kuah Kuning", "emoji": "🍲", "asset_key": "jepa_mandar", "city_regency": "Majene", "description": "Makanan pokok purba lempengan sagu parutan kelapa yang dibakar di atas piring kuali tanah liat disantap bersama ikan bau peapi pedas asam gurih.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Jepa", "Bau Peapi", "Mandar"], "is_popular": True},
            {"id": "REP_SULBAR_03", "category": "wastra", "title": "Tenun Sutra Sa'be Mandar", "secondary_title": "Sarung Sutra Berkilau Motif Kotak Sure Salaka", "emoji": "🧣", "asset_key": "sabe_mandar", "city_regency": "Polewali Mandar", "description": "Kain sarung tenun sutra tradisional khas suku Mandar dengan kilau benang sutra halus motif kotak geometris sure penggawa warisan leluhur.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Sabe Mandar", "Sutra"], "is_popular": False},
            {"id": "REP_SULBAR_04", "category": "arsitektur", "title": "Perahu Layar Sandeq Mandar", "secondary_title": "Perahu Layar Bercadik Tertipis Tercepat di Dunia", "emoji": "⛵", "asset_key": "perahu_sandeq", "city_regency": "Majene", "description": "Perahu layar bercadik kayu khas pelaut ulung Mandar yang mampu meluncur kencang membelah ombak samudra luas dengan kecepatan tinggi.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Sandeq", "Perahu", "Mandar"], "is_popular": False},
            {"id": "REP_SULBAR_05", "category": "senjata", "title": "Badik Gayang Pusaka Mandar", "secondary_title": "Bilah Baja Pamor Kurissi Hulu Ukir Kayu Kemuning", "emoji": "🗡️", "asset_key": "badik_gayang", "city_regency": "Polewali Mandar", "description": "Senjata pusaka berbilah tajam melengkung karya pandai besi Mandar yang menjadi lambang keberanian dan harga diri ksatria pelaut.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Badik", "Gayang"], "is_popular": False},
            {"id": "REP_SULBAR_06", "category": "arsitektur", "title": "Rumah Panggung Boyang Mandar", "secondary_title": "Rumah Kayu Pesisir Bertiang 30 Pilar Atap Tombong", "emoji": "🏛️", "asset_key": "rumah_boyang", "city_regency": "Mamuju", "description": "Rumah panggung kayu pesisir bertiang pilar kokoh di atas umpak batu cadas beratap pelana bertingkat penanda derajat status bangsawan Mandar.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "WBTb Nasional", "tags": ["Arsitektur", "Rumah Boyang", "Mandar"], "is_popular": False}
        ]
    },

    # 29 SULAWESI SELATAN
    {
        "code": "29_sulawesi_selatan",
        "name": "Sulawesi Selatan",
        "capital": "Makassar",
        "island": "Sulawesi",
        "tribes": "Suku Bugis, Makassar, Toraja, Duri",
        "languages": "Bahasa Bugis, Makassar, Toraja",
        "motto": "Toddo Puli (Teguh dalam Pendirian dan Kebajikan Luhur Tanpa Goyah)",
        "subtitle": "Kecemerlangan perahu pinisi pelaut samudra UNESCO, arsitektur megah Rumah Tongkonan Toraja beratap perahu langit, gurihnya Coto Makassar kuah kacang 40 rempah, dan Baju Bodo tertua di dunia.",
        "bg_image": "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=1800&auto=format&fit=crop&q=85",
        "lat": -3.6687,
        "lng": 119.9741,
        "philosophical_values": """Falsafah peradaban Bugis-Makassar berpusat pada konsep 'Siri' Na Pacce' (Siri' adalah harga diri martabat kehormatan jiwa, dan Pacce adalah solidaritas rasa peduli empati yang mendalam bagi sesama manusia). Dipadukan filosofi kepemimpinan 'Lontara Latoa': Malempu (jujur), Warani (pemberani), Magetteng (teguh memegang amanah), dan Macca (cerdas berilmu). Di Toraja, kosmologi 'Aluk Todolo' menjaga keseimbangan dunia arwah leluhur Puya.""",
        "traditional_house": {
            "name": "Rumah Tongkonan Toraja (UNESCO) & Balla Lompoa Gowa",
            "structure": "Rumah panggung kayu kolosal Toraja beratap melengkung menjulang mirip haluan perahu terbalik menghadap ke arah utara (asal mula nenek moyang). Seluruh dinding terbuat dari papan kayu ulin berukir pahat Pa'ssura empat warna kosmik (merah darah, kuning kemuliaan, putih kesucian, hitam kematian). Di depan tiang utama (Tulak Somba) berjejer susunan puluhan tanduk kerbau kurban tanda status kehormatan keluarga.",
            "zoning": "Terbagi atas Banua Sura (rumah utama bertingkat) yang memiliki tiga petak: Tangdo' (ruang utara tempat sesaji dan tidur anak kecil), Sali (ruang tengah perapian dan musyawarah), serta Sambung (ruang selatan tempat tidur kepala keluarga). Di depan Tongkonan berjejer lumbung padi Alang Sura.",
            "ornaments": "Pahatan ukir relief kayu bermotif Pa'tedong (kepala kerbau simbol kemakmuran), Pa'barre Allo (matahari sumber kehidupan), dan Pa'manuk Londong (ayam jantan lambang keberanian ksatria)."
        },
        "wedding_custom": {
            "name": "Upacara Perkawinan Adat Mappacci Bugis Makassar & Rambu Solo' Toraja",
            "stages": [
                {"name": "Mappatabe & Madduppa", "desc": "Penjajakan adat dan pelamaran resmi membawa sirih pinang dalam wadah tembaga berukir."},
                {"name": "Penyerahan Uang Panai & Sompa", "desc": "Sidang musyawarah adat menetapkan besaran Uang Panai (uang belanja pesta kehormatan martabat gadis) dan mas kawin Sompa tanah/emas."},
                {"name": "Malam Mappacci (Penyucian Jiwa)", "desc": "Ritual melumurkan tumbukan daun pacar inai merah di telapak tangan kedua mempelai di atas bantal sembilan lapis oleh 9 orang sesepuh bangsawan diiringi doa keselamatan."},
                {"name": "Akad Nikah & Duduk di Pelaminan Baju Bodo", "desc": "Pengucapan ijab kabul di hadapan penghulu disusul bersanding di pelaminan gebyok emas mengenakan busana Baju Bodo."}
            ],
            "dowry": "Uang Panai (uang belanja kehormatan bernilai puluhan hingga ratusan juta rupiah), Sompa emas murni, kain sarung tenun sutra Lipa Sabbe, dan sebilah Badik Gecong pusaka.",
            "attire": "Pengantin wanita mengenakan busana Baju Bodo tertua di dunia (baju kurung sutra tipis segi empat tanpa lengan warna merah darah berhias payet emas, kain sarung sutra Bugis motif kotak kecil balo renni, mahkota Saloko emas berhias burung merak, kalung rante sembilan susun, dan gelang ponto kencana). Pengantin pria mengenakan jas Baju Tutu beludru hitam berkerah kancing emas, kain sarung sutra lipa sabbe sebatas lutut, penutup kepala Songkok To Bone bersulam serat benang emas murni, dan sisipan Keris Badik Gecong berhulu gading di pinggang."
        },
        "culinary": [
            {
                "name": "Coto Makassar Daging Sapi Kuah Kacang 40 Bumbu Rempah",
                "desc": "Olahan potongan daging sapi empuk, lidah, hati, babat, dan paru goreng yang disiram kuah kaldu kental gurih pekat berbahan rebusan kacang tanah sangrai giling halus, air tajin beras putih, serai, lengkuas, ketumbar, jintan, cengkeh, kayu manis, dan biji pala, disajikan panas dalam mangkuk tanah liat bersama potongan ketupat daun kelapa berbentuk jajar genjang, taburan daun bawang, bawang merah goreng, dan sambal taoco pedas gurih.",
                "context": "Mahakarya kuliner kesultanan Gowa yang melegenda sejak abad ke-16."
            },
            {
                "name": "Konro Bakar Iga Sapi Saus Kacang Hitam Kluwek",
                "desc": "Iga sapi raksasa berdaging tebal yang direbus lama dalam kuah kaldu rempah kluwek hitam hingga sangat empuk, lalu dibakar di atas bara arang panas berlumur bumbu kecap manis pedas, disajikan disiram kuah saus kacang tanah kental dan semangkuk kuah sup konro gurih beraroma kayu manis.",
                "context": "Kuliner mewah kebanggaan jamuan pesta di Kota Makassar."
            },
            {
                "name": "Pallubasa Daging Sapi Kuah Kelapa Sangrai & Telur Mentah",
                "desc": "Sup daging sapi empuk berkuah cokelat kental kaya rempah berpadu taburan kelapa parut sangrai tumbuk gurih harum (serundeng basah), disajikan panas dengan cocolan sebutir kuning telur ayam kampung mentah (alas) yang meleleh gurih di lidah.",
                "context": "Kuliner sarapan penambah vitalitas para pekerja pelabuhan Paotere Makassar."
            },
            {
                "name": "Pisang Epe Bakar Saus Gula Merah Durian Losari",
                "desc": "Buah pisang raja mengkal yang dipanggang di atas bara arang batok kelapa, dijepit menggunakan papan kayu hingga pipih melebar, lalu disiram saus gula aren cair kental beraroma durian atau nangka legit.",
                "context": "Kudapan santai legendaris menikmati matahari terbenam di sepanjang Pantai Losari."
            }
        ],
        "arts": {
            "dance": "Tari Pakarena (tarian sakral putri istana Kesultanan Gowa yang mengayunkan kipas sutra berukuran besar dengan gerakan yang sangat lembut lambat penuh keanggunan wanita berpadu tabuhan drum gendang Gandrang dan tiupan puik-puik meledak keras energik), Tari Pagellu Toraja, dan Tari Salonreng.",
            "music": "Alat Musik Gandrang (drum perkusi ganda kayu nangka), Puik-Puik (terompet tiup lidah ganda berirama meliuk nyaring), Geso-Geso rebab Toraja berdawai satu, dan Kancapi Bugis.",
            "textile": "Tenun Sutra Sengkang Wajo (kain tenun sarung sutra asli Lipa Sabbe dengan ragam hias motif Balo Renni, Balo Tettong, dan motif Makalu berpewarna alami cerah mengkilap) serta Tenun Ikat Toraja motif Pa'tedong.",
            "weapon": "Badik Gecong (senjata tikam pusaka bangsawan Bugis Makassar berbilah baja pamor batu meteorit kurissi beracun pembela harga diri martabat siri'), Badik Luwu, dan Keris Pusaka Gowa."
        },
        "opk_table": [
            {"no": 1, "cat": "arsitektur", "name": "Mahakarya Kapal Layar Pinisi", "subtitle": "Seni Rancang Bangun Perahu Layar Kayu Tanpa Paku", "city": "Bulukumba", "status": "Warisan Dunia UNESCO 2017"},
            {"no": 2, "cat": "kuliner", "name": "Coto Makassar Kuah Kacang Rempah", "subtitle": "Rebusan Daging Sapi 40 Bahan Rempah Air Tajin", "city": "Makassar", "status": "WBTb Nasional"},
            {"no": 3, "cat": "arsitektur", "name": "Rumah Tongkonan Toraja", "subtitle": "Arsitektur Panggung Atap Perahu Langit Pa'ssura", "city": "Tana Toraja", "status": "Warisan Dunia UNESCO Tentative"},
            {"no": 4, "cat": "baju", "name": "Baju Bodo Busana Tertua Dunia", "subtitle": "Wastra Sutra Segi Empat Tenun Lipa Sabbe Bugis", "city": "Makassar", "status": "WBTb Nasional"},
            {"no": 5, "cat": "seni_pertunjukan", "name": "Tari Pakarena Gandrang Gowa", "subtitle": "Tarian Kipas Sutra Anggun Tabuhan Puik-Puik Nyaring", "city": "Gowa", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Badik Gecong Pamor Kurissi", "subtitle": "Senjata Pusaka Pembela Kehormatan Martabat Siri'", "city": "Bone", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SULSEL_01", "category": "arsitektur", "title": "Kapal Layar Pinisi Bulukumba", "secondary_title": "Mahakarya Perahu Kayu Layar Pelaut Ulung Dunia", "emoji": "⛵", "asset_key": "kapal_pinisi", "city_regency": "Bulukumba", "description": "Mahakarya pembuatan perahu layar tradisional tanpa paku kayu besi peninggalan suku Bugis-Makassar yang diakui UNESCO sebagai Warisan Dunia.", "badge_color": "#0284C7", "accent_color": "#0369A1", "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", "unesco_status": "Warisan Dunia UNESCO 2017", "tags": ["UNESCO", "Pinisi", "Perahu", "Bulukumba"], "is_popular": True},
            {"id": "REP_SULSEL_02", "category": "kuliner", "title": "Coto Makassar Kuah Kacang 40 Bumbu", "secondary_title": "Sup Daging Sapi Rempah Kental Mangkuk Tanah Liat", "emoji": "🍲", "asset_key": "coto_makassar", "city_regency": "Makassar", "description": "Olahan daging sapi empuk berkuah kental kacang tanah sangrai giling dan air tajin rempah yang disajikan dalam mangkuk tembikar bersama ketupat.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Coto Makassar", "Makassar"], "is_popular": True},
            {"id": "REP_SULSEL_03", "category": "arsitektur", "title": "Rumah Tongkonan Toraja", "secondary_title": "Arsitektur Panggung Kayu Atap Perahu Menjulang", "emoji": "🏛️", "asset_key": "rumah_tongkonan", "city_regency": "Tana Toraja", "description": "Rumah adat kolosal Toraja beratap melengkung tinggi menyerupai perahu menghadap utara dengan dinding kayu berukir motif Pa'ssura empat warna.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Warisan Dunia UNESCO Tentative", "tags": ["UNESCO", "Tongkonan", "Toraja", "Arsitektur"], "is_popular": True},
            {"id": "REP_SULSEL_04", "category": "baju", "title": "Baju Bodo & Sarung Sutra Sabbe", "secondary_title": "Busana Tradisional Tertua di Dunia Khas Bugis", "emoji": "👘", "asset_key": "baju_bodo", "city_regency": "Makassar", "description": "Pakaian adat tertua berbentuk segi empat longgar berbahan sutra tipis bersulam emas berpadu sarung tenun sutra Lipa Sabbe Sengkang Wajo.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800", "unesco_status": "WBTb Nasional", "tags": ["Baju Bodo", "Busana", "Bugis", "Makassar"], "is_popular": False},
            {"id": "REP_SULSEL_05", "category": "seni_pertunjukan", "title": "Tari Kipas Pakarena Gowa", "secondary_title": "Tarian Kipas Anggun Irama Genderang Gandrang Cepat", "emoji": "💃", "asset_key": "tari_pakarena", "city_regency": "Gowa", "description": "Tarian sakral keanggunan putri bangsawan Gowa mengayunkan kipas sutra berirama lambat lembut berpadu tabuhan drum gandrang dan tiupan puik-puik.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Pakarena", "Gowa"], "is_popular": False},
            {"id": "REP_SULSEL_06", "category": "senjata", "title": "Badik Gecong Pamor Kurissi", "secondary_title": "Senjata Pusaka Pembela Kehormatan Diri Siri'", "emoji": "🗡️", "asset_key": "badik_gecong", "city_regency": "Bone", "description": "Senjata tikam pusaka suku Bugis Makassar berbilah baja pamor batu meteorit kurissi pembela kehormatan dan martabat jiwa siri na pacce.", "badge_color": "#F59E0B", "accent_color": "#D97706", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Badik", "Bugis"], "is_popular": False}
        ]
    },

    # 30 SULAWESI TENGGARA
    {
        "code": "30_sulawesi_tenggara",
        "name": "Sulawesi Tenggara",
        "capital": "Kendari",
        "island": "Sulawesi",
        "tribes": "Suku Buton, Tolaki, Muna, Moronene, Bajau",
        "languages": "Bahasa Tolaki, Wolio (Buton), Muna, Moronene",
        "motto": "Bolimo Karo Somanamo Lipu (Rela Berkorban Raga Demi Keselamatan Tanah Air)",
        "subtitle": "Benteng keraton batu kapur terluas di dunia Benteng Keraton Buton Guiness Book, tradisi persaudaraan Tari Lulo melingkar suku Tolaki, kenyalnya Sinonggi sagu kuah ikan, dan tenun Masalili Muna.",
        "bg_image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1800&auto=format&fit=crop&q=85",
        "lat": -4.1449,
        "lng": 122.1746,
        "philosophical_values": """Falsafah peradaban Kesultanan Buton berakar pada semboyan: 'Bolimo Karo Somanamo Lipu, Bolimo Lipu Somanamo Sara, Bolimo Sara Somanamo Agama' (Korbankan diri demi negeri, korbankan negeri demi hukum adat, korbankan adat demi membela agama). Pada suku Tolaki, tatanan moral diatur oleh 'Kalo Sara' (simbol lingkaran rotan suci pemersatu perdamaian adat).""",
        "traditional_house": {
            "name": "Benteng Keraton Wolio Buton & Rumah Banua Tada",
            "structure": "Kompleks benteng keraton batu kapur karang seluas 23.3 hektar keliling 2.740 meter yang dinobatkan sebagai benteng terluas di dunia versi Guinness World Records. Di dalamnya berdiri Rumah Adat Banua Tada (rumah panggung kayu jati bertiang pilar tanpa paku) dan Istana Malige peninggalan Sultan Buton bertingkat empat berhias nenas kencana.",
            "zoning": "Penataan istana Malige: Tingkat 1 (ruang sidang adat dan tempat menerima tamu kerajaan), Tingkat 2 (kamar tidur putra mahkota dan putri bangsawan), Tingkat 3 (kamar privasi Sultan dan Permaisuri), serta Tingkat 4 (ruang mediasi spiritual puncak).",
            "ornaments": "Ukir relief kayu jati bermotif Buah Nenas Kencana (simbol kemandirian rakyat Buton yang dapat tumbuh subur di karang terjal) dan motif Naga Emas Kesultanan Wolio."
        },
        "wedding_custom": {
            "name": "Upacara Adat Perkawinan Kalo Sara Tolaki & Posuo Buton Sultra",
            "stages": [
                {"name": "Ritus Pingitan Gadis Posuo", "desc": "Calon pengantin wanita menjalani masa pemingitan Posuo selama 4 hingga 7 hari di ruang tertutup untuk dibersihkan jiwa dan mentalnya menuju kedewasaan berumah tangga."},
                {"name": "Sidang Adat Musyawarah Kalo Sara", "desc": "Penyerahan lingkaran rotan suci Kalo Sara di atas talam kuningan di hadapan pemangku adat Puutobu sebagai penetapan restu perkawinan."},
                {"name": "Penyerahan Mahar Pundi Adat", "desc": "Keluarga pria mengantarkan mahar emas, kerbau adat, dan kain tenun Buton motif corak nenas."},
                {"name": "Tarian Persaudaraan Molulo Massal", "desc": "Seluruh keluarga dan undangan bergandengan tangan menarikan tarian Lulo bersama kedua mempelai di pelaminan merayakan kebahagiaan."}
            ],
            "dowry": "Mahar adat Kalo Sara berupa koin emas, uang belanja pesta, kain tenun Muna Masalili, dan hewan ternak kerbau.",
            "attire": "Mempelai wanita mengenakan Busana Pengantin Ajo Wolio beludru hitam bertabur payet benang emas, mahkota Biancana emas bertatah intan permata, ronce bunga melati tibo dodo, dan kain sarung tenun Buton motif nenas. Pengantin pria mengenakan jas beludru hitam berkerah tinggi bersulam emas, celana panjang, kain sarung tenun setengah paha, kopiah emas bertanduk, dan sisipan Keris Buton luk lima bertatahkan emas."
        },
        "culinary": [
            {
                "name": "Sinonggi Sagu Kenyal Kuah Ikan Palumara Segar",
                "desc": "Olahan pati sagu basah segar murni yang dilarutkan air mendidih panas lalu diputar cepat menggunakan sumpit kayu bambu (o-sande) hingga membentuk gumpalan bening kenyal lembut yang elastis, disiram kuah kaldu ikan laut kuning pedas segar (Palumara) berbumbu kunyit tumbuk, serai, belimbing wuluh asam, cabai rawit pedas, disajikan bersama sayur bening bayam jagung pipil.",
                "context": "Makanan pokok purba suku Tolaki yang menjadi simbol kebersamaan santap 'Mosonggi'."
            },
            {
                "name": "Kasuami Ubi Kayu Parut Kukus Tumpeng Kerucut",
                "desc": "Singkong ubi kayu putih parut yang diperas air racun alaminya hingga kering, lalu dimasukkan ke dalam anyaman daun lontar berbentuk kerucut tumpeng kecil, dikukus hingga matang kenyal gurih, disantap bersama ikan bakar cakalang dan sambal colo-colo.",
                "context": "Makanan pokok andalan pelaut suku Buton dan nelayan pulau Wakatobi."
            },
            {
                "name": "Kabuto Ubi Kering Fermentasi Parutan Kelapa",
                "desc": "Singkong ubi kayu kering yang difermentasi alami di tempat teduh hingga berjamur kehitaman gurih, dipotong-potong lalu dikukus hingga kenyal pulen, disajikan hangat bertabur parutan kelapa muda gurih dan sedikit garam.",
                "context": "Makanan tradisional penahan lapar masyarakat Pulau Muna di musim paceklik."
            },
            {
                "name": "Sate Pokea Kerang Air Tawar Sungai Sampara",
                "desc": "Daging kerang remis air tawar (pokea) sungai Sampara yang direbus empuk, ditusuk bilah bambu, lalu dibakar dengan olesan bumbu kacang tanah giling pedas manis gurih beraroma kunyit dan serai.",
                "context": "Kuliner jalanan legendaris di sepanjang jembatan Sungai Sampara Kendari."
            }
        ],
        "arts": {
            "dance": "Tari Lulo / Molulo (tarian persaudaraan suku Tolaki di mana penari pria dan wanita saling mengaitkan jari tangan membentuk lingkaran raksasa yang bergerak melompat ritmis diiringi tabuhan gong perunggu tanpa memandang sekat status sosial dan agama), Tari Lumense pengusir bala, dan Tari Mangaru ksatria pedang.",
            "music": "Alat Musik Gambus Buton akustik petik berdawai, Gong perunggu Kalo Sara, Dimba (gendang kayu membran kulit kerbau), dan suling tiup bambu Baasi.",
            "textile": "Tenun Buton (wastra tenun sutra bermotif corak Nenas, motif Kasopa, dan motif Kumbaea) serta Tenun Masalili Muna motif Bura Satondu pewarna alami daun mangga.",
            "weapon": "Keris Buton (senjata pusaka peninggalan Sultan Murhum berbilah luk lima bertatahkan emas murni), Tombak Karada, dan Parang Taawu Tolaki."
        },
        "opk_table": [
            {"no": 1, "cat": "arsitektur", "name": "Benteng Keraton Wolio Buton Terluas Dunia", "subtitle": "Kompleks Benteng Batu Kapur Karang 23.3 Hektar", "city": "Baubau", "status": "Guinness World Records"},
            {"no": 2, "cat": "seni_pertunjukan", "name": "Tari Persaudaraan Lulo Molulo", "subtitle": "Tarian Massal Lingkaran Bergandengan Tangan Tolaki", "city": "Kendari", "status": "WBTb Nasional"},
            {"no": 3, "cat": "kuliner", "name": "Sinonggi Sagu Kuah Ikan Palumara", "subtitle": "Sagu Kenyal Sumpit Bambu Ikan Kuning Belimbing Wuluh", "city": "Kendari", "status": "WBTb Nasional"},
            {"no": 4, "cat": "wastra", "name": "Tenun Tradisional Masalili Muna", "subtitle": "Wastra Tenun Gedogan Pewarna Alami Daun Mangga", "city": "Muna", "status": "WBTb Nasional"},
            {"no": 5, "cat": "upacara_adat", "name": "Upacara Ritus Kalo Sara Adat", "subtitle": "Lingkaran Rotan Suci Pemersatu Hukum Perdamaian", "city": "Konawe", "status": "WBTb Nasional"},
            {"no": 6, "cat": "senjata", "name": "Keris Pusaka Kesultanan Buton", "subtitle": "Bilah Luk Lima Bertatah Emas Sultan Murhum", "city": "Baubau", "status": "WBTb Nasional"}
        ],
        "representations": [
            {"id": "REP_SULTRA_01", "category": "arsitektur", "title": "Benteng Keraton Wolio Buton", "secondary_title": "Benteng Batu Kapur Karang Terluas di Dunia", "emoji": "🏰", "asset_key": "benteng_buton", "city_regency": "Baubau", "description": "Kompleks benteng pertahanan batu karang seluas 23.3 hektar peninggalan Kesultanan Buton yang tercatat dalam Guinness World Records terluas di dunia.", "badge_color": "#D97706", "accent_color": "#B45309", "image_url": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=800", "unesco_status": "Guinness World Records", "tags": ["Benteng", "Buton", "Arsitektur", "Sultra"], "is_popular": True},
            {"id": "REP_SULTRA_02", "category": "seni_pertunjukan", "title": "Tari Persaudaraan Molulo", "secondary_title": "Tarian Massal Bergandengan Tangan Lingkaran Rukun", "emoji": "💃", "asset_key": "tari_lulo", "city_regency": "Kendari", "description": "Tarian persahabatan suku Tolaki di mana seluruh warga saling berpegangan tangan melingkar melangkah ritmis mengikuti tabuhan gong tanpa memandang kasta.", "badge_color": "#E11D48", "accent_color": "#BE123C", "image_url": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800", "unesco_status": "WBTb Nasional", "tags": ["Tari", "Lulo", "Molulo", "Tolaki"], "is_popular": True},
            {"id": "REP_SULTRA_03", "category": "kuliner", "title": "Sinonggi Sagu Kuah Palumara", "secondary_title": "Pati Sagu Kenyal Gurih Ikan Kuah Kuning Belimbing", "emoji": "🍲", "asset_key": "sinonggi_kendari", "city_regency": "Kendari", "description": "Makanan pokok purba berbahan pati sagu kenyal yang digulung dengan sumpit bambu disiram kuah ikan laut palumara segar asam pedas kunyit.", "badge_color": "#EA580C", "accent_color": "#C2410C", "image_url": "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800", "unesco_status": "WBTb Nasional", "tags": ["Kuliner", "Sinonggi", "Sagu", "Sultra"], "is_popular": True},
            {"id": "REP_SULTRA_04", "category": "wastra", "title": "Tenun Tradisional Masalili Muna", "secondary_title": "Wastra Tenun Gedogan Pewarna Alami Daun Mangga", "emoji": "🧣", "asset_key": "tenun_masalili", "city_regency": "Muna", "description": "Kain tenun tradisional masyarakat Pulau Muna bermotif bura satondu dengan pewarna alami daun mangga dan kayu mahoni yang ditenun secara teliti.", "badge_color": "#B45309", "accent_color": "#92400E", "image_url": "https://images.unsplash.com/photo-1605649487212-47bdab064df8?w=800", "unesco_status": "WBTb Nasional", "tags": ["Wastra", "Tenun Muna", "Masalili"], "is_popular": False},
            {"id": "REP_SULTRA_05", "category": "upacara_adat", "title": "Ritus Hukum Adat Kalo Sara", "secondary_title": "Lingkaran Rotan Suci Pemersatu Hukum Perdamaian", "emoji": "🌿", "asset_key": "kalo_sara", "city_regency": "Konawe", "description": "Simbol pusaka anyaman rotan melingkar suci suku Tolaki yang diletakkan di atas talam kuningan sebagai mahkota hukum adat tertinggi perdamaian.", "badge_color": "#10B981", "accent_color": "#059669", "image_url": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800", "unesco_status": "WBTb Nasional", "tags": ["Upacara Adat", "Kalo Sara", "Tolaki"], "is_popular": False},
            {"id": "REP_SULTRA_06", "category": "senjata", "title": "Keris Pusaka Kesultanan Buton", "secondary_title": "Bilah Luk Lima Bertatahkan Emas Sultan Murhum", "emoji": "🗡️", "asset_key": "keris_buton", "city_regency": "Baubau", "description": "Senjata tikam pusaka warisan Sultan Buton pertama berbilah luk lima tajam dengan gagang bersalut lempengan emas murni berhias permata nilam.", "badge_color": "#8B5CF6", "accent_color": "#7C3AED", "image_url": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800", "unesco_status": "WBTb Nasional", "tags": ["Senjata", "Keris Buton", "Pusaka"], "is_popular": False}
        ]
    }
]
'''

with open(SULAWESI_FILE, "w", encoding="utf-8") as f:
    f.write(file_content)

print(f"Successfully generated {SULAWESI_FILE} with 6 provinces.")
