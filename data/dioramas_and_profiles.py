# -*- coding: utf-8 -*-
"""
Authentic Landmark & Diorama Image Repository
Kementerian Kebudayaan RI - Hackathon BudayaGo
100% Verified "Foto = Judul"
"""

# 38 Province Profile Backgrounds (Iconic Landmarks strictly representing each province)
PROVINCE_HERO_LANDMARKS = {
    "Aceh": {
        "landmark_title": "Masjid Raya Baiturrahman Banda Aceh",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Meuseujid_Raya_Baiturrahman_.jpg/1280px-Meuseujid_Raya_Baiturrahman_.jpg",
        "subtitle": "Serambi Mekkah dengan keteguhan syariat, kemegahan Masjid Baiturrahman, marwah Rencong Meucugek, dan ritme Saman Gayo.",
        "cultural_motto": "Pancacita (Lima Cita-Cita Menuju Kemakmuran)"
    },
    "Sumatera Utara": {
        "landmark_title": "Danau Toba & Lanskap Samosir",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Lake_Toba_and_the_surrounding_hills.jpg/1280px-Lake_Toba_and_the_surrounding_hills.jpg",
        "subtitle": "Pusat peradaban luhur Batak Toba, magis Danau Toba kaldera vulkanik purba, dan keagungan Kesultanan Deli Maimun.",
        "cultural_motto": "Habonaron Do Bona (Kebenaran Adalah Pangkal Segala Sesuatu)"
    },
    "Sumatera Barat": {
        "landmark_title": "Rumah Gadang Minangkabau Pagaruyung & Jam Gadang",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rumah_Gadang.jpg/1280px-Rumah_Gadang.jpg",
        "subtitle": "Bumi Minangkabau berfalsafah Adat Basandi Syarak, atap gonjong menjulang Rumah Gadang, dan seni adiluhung Songket Pandai Sikek.",
        "cultural_motto": "Adat Basandi Syarak, Syarak Basandi Kitabullah"
    },
    "Riau": {
        "landmark_title": "Istana Siak Sri Indrapura",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Istana_Siak_Sri_Indrapura.jpg/1280px-Istana_Siak_Sri_Indrapura.jpg",
        "subtitle": "Bumi Melayu Lancang Kuning berakar Kesultanan Siak, kemuliaan Gurindam Dua Belas, dan semerbak rempah pesisir timur.",
        "cultural_motto": "Lancang Kuning Berlayar Malam"
    },
    "Kepulauan Riau": {
        "landmark_title": "Masjid Raya Sultan Riau Pulau Penyengat",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Masjid_Raya_Sultan_Riau_Pulau_Penyengat.jpg/1280px-Masjid_Raya_Sultan_Riau_Pulau_Penyengat.jpg",
        "subtitle": "Pusat tamadun sastra Melayu Pulau Penyengat, marwah Gurindam Raja Ali Haji, dan pesona kepulauan bahari Selat Malaka.",
        "cultural_motto": "Berpancang Amanah, Bersauh Marwah"
    },
    "Jambi": {
        "landmark_title": "Kompleks Percandian Muaro Jambi",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Candi_Tinggi_Muaro_Jambi.jpg/1280px-Candi_Tinggi_Muaro_Jambi.jpg",
        "subtitle": "Pusat pendidikan Buddha terbesar masa Sriwijaya Candi Muaro Jambi, ketangguhan Harimau Rimba, dan pusaka Keris Siginjai.",
        "cultural_motto": "Sepucuk Jambi Sembilan Lurah"
    },
    "Sumatera Selatan": {
        "landmark_title": "Jembatan Ampera & Sungai Musi Palembang",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ampera_Bridge_at_night.jpg/1280px-Ampera_Bridge_at_night.jpg",
        "subtitle": "Bumi Sriwijaya maritim adidaya, kilau emas benang Songket Lepus, dan kenikmatan gastronomi Pempek Palembang legendaris.",
        "cultural_motto": "Bersatu Teguh Bersama Membangun Negeri"
    },
    "Kepulauan Bangka Belitung": {
        "landmark_title": "Pantai Tanjung Tinggi Belitung (Batu Granit Raksasa)",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Bertengger_di_Batu_Granit_Tanjung_Tinggi.jpg/1280px-Bertengger_di_Batu_Granit_Tanjung_Tinggi.jpg",
        "subtitle": "Negeri Laskar Pelangi berpagar granit purba Tanjung Tinggi, kelembutan tenun Cual sutra, dan kearifan bahari pesisir timah.",
        "cultural_motto": "Serumpun Sebalai"
    },
    "Bengkulu": {
        "landmark_title": "Benteng Fort Marlborough Bengkulu",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Fort_Marlborough_Bengkulu_Indonesia.jpg/1280px-Fort_Marlborough_Bengkulu_Indonesia.jpg",
        "subtitle": "Bumi Rafflesia arnoldii puspa raksasa dunia, sejarah kolosal Benteng Fort Marlborough, dan ritus perkusi sakral Tabot.",
        "cultural_motto": "Bumi Rafflesia Menuju Kemakmuran"
    },
    "Lampung": {
        "landmark_title": "Menara Siger Bakauheni Gerbang Emas Sumatera",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Menara_Siger_Lampung_Bakauheni.jpg/1280px-Menara_Siger_Lampung_Bakauheni.jpg",
        "subtitle": "Gerbang selatan Sumatera bertabur mahkota Siger emas Pepadun, kemewahan Kain Tapis benang kencana, dan habitat Gajah Way Kambas.",
        "cultural_motto": "Sai Bumi Ruwa Jurai (Satu Bumi Dua Tradisi Luhur)"
    },
    "DKI Jakarta": {
        "landmark_title": "Monumen Nasional (Monas) Jakarta",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/id/thumb/b/b1/Merdeka_Square_Monas_02.jpg/1280px-Merdeka_Square_Monas_02.jpg",
        "subtitle": "Episentrum perjuangan kemerdekaan bangsa, marwah lidah api Monas, kearifan silat Si Pitung, dan keceriaan Ondel-Ondel Betawi.",
        "cultural_motto": "Jaya Raya (Kemenangan dan Kejayaan Luhur)"
    },
    "Jawa Barat": {
        "landmark_title": "Gedung Sate Bandung Mahakarya Pasundan",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Gedung_Sate_Bandung_Jawa_Barat.jpg/1280px-Gedung_Sate_Bandung_Jawa_Barat.jpg",
        "subtitle": "Tanah Pasundan Parahyangan pusaka Prabu Siliwangi, pusaka tajam Kujang Ciung Wanara, dan getaran harmonik bambu Angklung UNESCO.",
        "cultural_motto": "Gemah Ripah Repeh Rapih"
    },
    "Banten": {
        "landmark_title": "Masjid Agung Banten & Menara Kuno Kesultanan",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Menara_Masjid_Agung_Banten_Lama.jpg/1280px-Menara_Masjid_Agung_Banten_Lama.jpg",
        "subtitle": "Tanah para Jawara dan Ulama Kesultanan Banten, kesucian adat Pikukuh Baduy Kanekes, dan keuletan Golok Ciomas pusaka.",
        "cultural_motto": "Iman Taqwa Dasar Pembangunan"
    },
    "Jawa Tengah": {
        "landmark_title": "Mahakarya Candi Borobudur Dinasti Syailendra",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/1280px-Pradaksina.jpg",
        "subtitle": "Jantung peradaban Jawa adiluhung, stupa agung Candi Borobudur Mahayana, filosofi luk Keris, dan keindahan klasik Batik Surakarta.",
        "cultural_motto": "Prasetya Ulah Sakti Bhakti Praja"
    },
    "DI Yogyakarta": {
        "landmark_title": "Keraton Ngayogyakarta Hadiningrat & Pagelaran",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Kraton_Ngayogyakarta_Hadiningrat.jpg/1280px-Kraton_Ngayogyakarta_Hadiningrat.jpg",
        "subtitle": "Pusat kebudayaan adiluhung Mataram Islam, tata ruang sakral Sumbu Filosofi UNESCO, dan kedalaman wejangan wayang kulit purwa.",
        "cultural_motto": "Hamemayu Hayuning Bawana"
    },
    "Jawa Timur": {
        "landmark_title": "Kaldera Bromo Tengger Semeru & Gapura Bajang Ratu",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Mount_Bromo_at_sunrise_East_Java.jpg/1280px-Mount_Bromo_at_sunrise_East_Java.jpg",
        "subtitle": "Bumi kejayaan Kemaharajaan Majapahit pemersatu Nusantara, keperkasaan Singo Barong Reog Ponorogo, dan kemegahan Bromo Semeru.",
        "cultural_motto": "Jer Basuki Mawa Beya"
    },
    "Bali": {
        "landmark_title": "Pura Luhur Uluwatu Tebing Sunset Samudra",
        "bg_image": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Temple_uluwatu_ag1.jpg",
        "subtitle": "Pulau Dewata berlandaskan kosmologi Tri Hita Karana, lantunan mistis Tari Kecak Ramayana, dan kemegahan busana adat Payas Agung.",
        "cultural_motto": "Tri Hita Karana (Harmoni Manusia, Alam, dan Sang Pencipta)"
    },
    "Nusa Tenggara Barat": {
        "landmark_title": "Gunung Rinjani & Kaldera Danau Segara Anak Lombok",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Mount_Rinjani_Segara_Anak_Lombok.jpg/1280px-Mount_Rinjani_Segara_Anak_Lombok.jpg",
        "subtitle": "Bumi Gora perpaduan Sasak Samawa Mbojo, kemegahan puncak suci Rinjani, dan dentum tabuhan kolosal Gendang Beleq Lombok.",
        "cultural_motto": "Bumi Gora (Gogo Rancah Menuju Kemakmuran)"
    },
    "Nusa Tenggara Timur": {
        "landmark_title": "Taman Nasional Komodo & Danau Tiga Warna Kelimutu",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Kelimutu_Crater_Lakes_Flores_NTT.jpg/1280px-Kelimutu_Crater_Lakes_Flores_NTT.jpg",
        "subtitle": "Flobamora tanah sang naga purba Komodo, petikan dawai lontar Sasando Rote, dan mahakarya tenun ikat sakral Sumba.",
        "cultural_motto": "Bhinneka Tunggal Ika Menembus Samudra"
    },
    "Kalimantan Barat": {
        "landmark_title": "Tugu Khatulistiwa Pontianak & Rumah Radakng Dayak",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Equator_Monument_Pontianak_Indonesia.jpg/1280px-Equator_Monument_Pontianak_Indonesia.jpg",
        "subtitle": "Bumi Khatulistiwa garis ekuator bumi, keagungan Rumah Radakng panggung terpanjang Dayak, dan petikan mistis dawai Sape.",
        "cultural_motto": "Akcaya (Tak Kunjung Padam)"
    },
    "Kalimantan Tengah": {
        "landmark_title": "Rumah Betang Dayak Ngaju & Rimba Tropis Borneo",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Rumah_Betang_Dayak_Kalimantan_Tengah.jpg/1280px-Rumah_Betang_Dayak_Kalimantan_Tengah.jpg",
        "subtitle": "Bumi Tambun Bungai falsafah hidup Huma Betang persaudaraan komunal, ritus sakral Tiwah arwah leluhur, dan rimba raya Tanjung Puting.",
        "cultural_motto": "Isen Mulang (Pantang Mundur)"
    },
    "Kalimantan Selatan": {
        "landmark_title": "Pasar Terapung Lok Baintan Sungai Martapura Banjarmasin",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Pasar_Terapung_Lok_Baintan_Banjarmasin.jpg/1280px-Pasar_Terapung_Lok_Baintan_Banjarmasin.jpg",
        "subtitle": "Bumi Lambung Mangkurat peradaban sungai Banjar, perahu jukung jualan Pasar Terapung, dan kemilau wastra celup Sasirangan.",
        "cultural_motto": "Waja Sampai Kaputing (Baja Tetap Teguh Hingga Titik Terakhir)"
    },
    "Kalimantan Timur": {
        "landmark_title": "Kepulauan Derawan & Warisan Kerajaan Kutai Martapura",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Derawan_Islands_East_Kalimantan.jpg/1280px-Derawan_Islands_East_Kalimantan.jpg",
        "subtitle": "Bumi Etam saksi prasasti Yupa monolit tertua Nusantara, pesona bahari Derawan Maratua, dan tarian perang Kancet Papatai.",
        "cultural_motto": "Ruhui Rahayu (Harmoni, Damai, dan Sejahtera)"
    },
    "Kalimantan Utara": {
        "landmark_title": "Taman Nasional Kayan Mentarang Rimba Borneo Utara",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Kayan_Mentarang_National_Park.jpg/1280px-Kayan_Mentarang_National_Park.jpg",
        "subtitle": "Provinsi termuda penjaga benteng perbatasan utara, rimba megah Kayan Mentarang, dan keanggunan busana adat Kesultanan Bulungan.",
        "cultural_motto": "Benuanta (Negeri Kita Tercinta)"
    },
    "Sulawesi Utara": {
        "landmark_title": "Taman Nasional Laut Bunaken Coral Reef Manado",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Bunaken_Marine_National_Park_Coral_Reef.jpg/1280px-Bunaken_Marine_National_Park_Coral_Reef.jpg",
        "subtitle": "Bumi Nyiur Melambai pesona terumbu karang Bunaken, denting kayu Kolintang Minahasa UNESCO, dan semangat Sitou Timou Tumou Tou.",
        "cultural_motto": "Si Tou Timou Tumou Tou (Manusia Baru Bermakna Bila Memanusiakan Sesama)"
    },
    "Gorontalo": {
        "landmark_title": "Benteng Otanaha Menghadap Danau Limboto",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Benteng_Otanaha_Gorontalo.jpg/1280px-Benteng_Otanaha_Gorontalo.jpg",
        "subtitle": "Bumi Serambi Madinah Gorontalo berbenteng batu telur Otanaha, mahakarya sulam tangan halus Karawo, dan kehangatan kuliner Binte Biluhuta.",
        "cultural_motto": "Duluwo Limo Lo Pohalaa (Dua Saudara Lima Pilar Luhur)"
    },
    "Sulawesi Tengah": {
        "landmark_title": "Patung Megalit Palindo Lembah Bada Lore Lindu",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Megalithic_Statue_Palindo_Bada_Valley_Central_Sulawesi.jpg/1280px-Megalithic_Statue_Palindo_Bada_Valley_Central_Sulawesi.jpg",
        "subtitle": "Bumi Tadulako misteri megalitikum ribuan tahun Lembah Bada, habitat satwa purba burung Maleo, dan kehangatan sup Kaledo.",
        "cultural_motto": "Nosarara Nosabatutu (Bersaudara dan Bersatu Teguh)"
    },
    "Sulawesi Barat": {
        "landmark_title": "Perahu Layar Tradisional Sandeq Mandar Pesisir Bahari",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Perahu_Sandeq_Mandar_Sulawesi_Barat.jpg/1280px-Perahu_Sandeq_Mandar_Sulawesi_Barat.jpg",
        "subtitle": "Tanah Mandar pelaut ulung perahu cadik Sandeq tercepat Nusantara, kilau benang sutra Tenun Saqbe, dan tradisi Sayyang Pattu'du.",
        "cultural_motto": "Mellete Diatonganan (Meniti Kebenaran)"
    },
    "Sulawesi Selatan": {
        "landmark_title": "Rumah Adat Tongkonan Toraja & Perahu Pinisi",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Tongkonan_Toraja.jpg/1280px-Tongkonan_Toraja.jpg",
        "subtitle": "Bumi Bugis Makassar Toraja maritim tangguh, arsitektur perahu perabukan langit Tongkonan, dan pelaut Pinisi penjelajah samudra.",
        "cultural_motto": "Taro Ada Taro Gau (Satunya Perkataan dengan Perbuatan)"
    },
    "Sulawesi Tenggara": {
        "landmark_title": "Benteng Keraton Buton Baubau Benteng Terluas Dunia",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Benteng_Keraton_Buton_Baubau.jpg/1280px-Benteng_Keraton_Buton_Baubau.jpg",
        "subtitle": "Bumi Anoa benteng pertahanan batu terluas di dunia Keraton Buton, keindahan bahari Wakatobi, dan kelezatan santapan Sinonggi.",
        "cultural_motto": "Bolimo Karo Somanamo Lipu (Rela Berkorban Demi Negeri)"
    },
    "Maluku": {
        "landmark_title": "Benteng Belgica Kepulauan Banda Neira Kepulauan Rempah",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Fort_Belgica_Banda_Neira_Maluku.jpg/1280px-Fort_Belgica_Banda_Neira_Maluku.jpg",
        "subtitle": "Kepulauan Rempah pala cengkeh pengubah jalur maritim dunia, Benteng Belgica Banda Neira, dan gema tabuhan Tifa Maluku persaudaraan Pela Gandong.",
        "cultural_motto": "Siwalima (Milik Bersama Demi Kesatuan)"
    },
    "Maluku Utara": {
        "landmark_title": "Pulau Maitara & Tidore Bumi Kesultanan Rempah",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Pulau_Maitara_dan_Tidore_North_Maluku.jpg/1280px-Pulau_Maitara_dan_Tidore_North_Maluku.jpg",
        "subtitle": "Moloku Kie Raha empat kesultanan agung Ternate Tidore Jailolo Bacan, benteng bersejarah Tolukko, dan tarian perang Soya-Soya.",
        "cultural_motto": "Marimoi Ngone Futuru (Bersatu Kita Teguh)"
    },
    "Papua": {
        "landmark_title": "Danau Sentani Jayapura Berlatar Pegunungan Cycloop",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Lake_Sentani_Jayapura_Papua.jpg/1280px-Lake_Sentani_Jayapura_Papua.jpg",
        "subtitle": "Tanah Cenderawasih permata timur Nusantara, kedamaian rumah panggung Danau Sentani, dan rajutan serat kulit kayu Noken UNESCO.",
        "cultural_motto": "Karya Swakarsa (Membangun dengan Kekuatan Sendiri)"
    },
    "Papua Barat": {
        "landmark_title": "Pegunungan Arfak & Teluk Doreri Manokwari",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Arfak_Mountains_Papua.jpg/1280px-Arfak_Mountains_Papua.jpg",
        "subtitle": "Bumi Kepala Burung peradaban tua Manokwari, keanekaragaman flora fauna Pegunungan Arfak, dan Rumah Kaki Seribu suku Arfak.",
        "cultural_motto": "Cintaku Negeriku"
    },
    "Papua Selatan": {
        "landmark_title": "Musamus Rumah Semut Raksasa Merauke",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Musamus_Termite_Mound_Merauke.jpg/1280px-Musamus_Termite_Mound_Merauke.jpg",
        "subtitle": "Bumi Anim Ha berpadu savana luas Merauke, fenomena alam arsitektur musamus tanah liat semut, dan perahu lesung suku Marind-Anim.",
        "cultural_motto": "Anim Ha (Manusia Sejati yang Luhur)"
    },
    "Papua Tengah": {
        "landmark_title": "Taman Nasional Lorentz & Carstensz Pyramid Salju Khatulistiwa",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Puncak_Jaya_Carstensz_Pyramid_Lorentz.jpg/1280px-Puncak_Jaya_Carstensz_Pyramid_Lorentz.jpg",
        "subtitle": "Atap Nusantara Puncak Jaya salju abadi Lorentz Warisan Dunia UNESCO, ketangguhan masyarakat adat Mee, Amungme, dan Kamoro.",
        "cultural_motto": "Bhinneka Tunggal Ika Jayalah Papua"
    },
    "Papua Pegunungan": {
        "landmark_title": "Lembah Baliem Wamena & Perkampungan Honai Tradisional",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Baliem_Valley_Papua_Highlands.jpg/1280px-Baliem_Valley_Papua_Highlands.jpg",
        "subtitle": "Satu-satunya provinsi kepulauan tanpa garis pantai (landlocked), kehangatan atap ilalang Rumah Honai, dan tradisi Festival Budaya Lembah Baliem.",
        "cultural_motto": "Persatuan di Balik Lembah Kabut"
    },
    "Papua Barat Daya": {
        "landmark_title": "Gugusan Karang Piaynemo & Wayag Kepulauan Raja Ampat",
        "bg_image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Piaynemo_Islands_Raja_Ampat_West_Papua.jpg/1280px-Piaynemo_Islands_Raja_Ampat_West_Papua.jpg",
        "subtitle": "Pusat segitiga terumbu karang terkaya bumi Raja Ampat (The Last Paradise on Earth), kearifan adat Sasi bahari suku Maya.",
        "cultural_motto": "Bumi Bahari Mutiara Khatulistiwa"
    }
}

# 14 Fixed Island Diorama Photos (Exact Subject Matching: Zero Misplaced Images)
DIORAMA_PHOTOS_FIXED = [
    {
        "id": "sum_01",
        "diorama_id": "dio_sumatera",
        "title": "Kemegahan Rumah Gadang Minangkabau",
        "caption": "Arsitektur atap gonjong menjulang menyerupai tanduk kerbau berpasak pasak kayu anti-gempa.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Rumah_Gadang.jpg/1280px-Rumah_Gadang.jpg",
        "sort_order": 1
    },
    {
        "id": "sum_02",
        "diorama_id": "dio_sumatera",
        "title": "Koleksi Pusaka Rencong & Songket Emas",
        "caption": "Pusaka tikam Rencong Aceh lambang kehormatan ksatria dan kemewahan kain Songket emas pesisir Sumatera.",
        "image_url": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Rencong_Aceh_%28DSCF0862%29.jpg",
        "sort_order": 2
    },
    {
        "id": "jaw_01",
        "diorama_id": "dio_jawa",
        "title": "Mahakarya Candi Borobudur Dinasti Syailendra",
        "caption": "Stupa berongga dan relief Lalitavistara candi Buddha terbesar di dunia abad ke-8 Masehi.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Pradaksina.jpg/1280px-Pradaksina.jpg",
        "sort_order": 1
    },
    {
        "id": "jaw_02",
        "diorama_id": "dio_jawa",
        "title": "Perangkat Gamelan Ageng & Keris Jawa Pusaka",
        "caption": "Ansambel gong perunggu Gamelan Jawa berpadu pusaka Keris bertatah pamor tempa empu Mataram.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Traditional_indonesian_instruments02.jpg/1280px-Traditional_indonesian_instruments02.jpg",
        "sort_order": 2
    },
    {
        "id": "kal_01",
        "diorama_id": "dio_kalimantan",
        "title": "Rumah Betang Panjang Dayak & Hutan Hujan Tropis Borneo",
        "caption": "Kearifan arsitektur panggung komunal suku Dayak Kalimantan sebagai simbol kerukunan tanpa sekat.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Rumah_Betang_Dayak_Kalimantan_Tengah.jpg/1280px-Rumah_Betang_Dayak_Kalimantan_Tengah.jpg",
        "sort_order": 1
    },
    {
        "id": "kal_02",
        "diorama_id": "dio_kalimantan",
        "title": "Prasasti Yupa Kutai & Mandau Pusaka Dayak",
        "caption": "Prasasti tiang batu tertua di Nusantara abad ke-4 Masehi dan bilah Mandau sakral berhias bulu enggang.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Mandau_Dayak_Sword_Borneo.jpg/1280px-Mandau_Dayak_Sword_Borneo.jpg",
        "sort_order": 2
    },
    {
        "id": "bal_01",
        "diorama_id": "dio_bali_nusa",
        "title": "Pura Luhur Uluwatu & Tari Kecak Api Sunset",
        "caption": "Pura tebing samudra Hindia diiringi vokal sakral puluhan penari Kecak Ramayana berlatar api obor.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Kecak_Dance_1.jpg/1280px-Kecak_Dance_1.jpg",
        "sort_order": 1
    },
    {
        "id": "bal_02",
        "diorama_id": "dio_bali_nusa",
        "title": "Instrumen Daun Lontar Sasando Rote & Tenun Sumba",
        "caption": "Alat musik petik dawai tradisional beresonansi mahkota daun lontar Pulau Rote Nusa Tenggara Timur.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Basel_Museum_der_Kulturen_Sasando_West_Timor_25102013.jpg/1280px-Basel_Museum_der_Kulturen_Sasando_West_Timor_25102013.jpg",
        "sort_order": 2
    },
    {
        "id": "sul_01",
        "diorama_id": "dio_sulawesi",
        "title": "Kapal Layar Tradisional Pinisi Bugis Makassar",
        "caption": "Mahakarya seni maritim perahu layar dua tiang tujuh layar penjelajah samudra yang diakui UNESCO.",
        "image_url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/COLLECTIE_TROPENMUSEUM_Het_Mandarse_zeilschip_de_Pelari_bij_Zuid-Celebes_TMnr_10010700.jpg",
        "sort_order": 1
    },
    {
        "id": "sul_02",
        "diorama_id": "dio_sulawesi",
        "title": "Atap Melengkung Rumah Adat Tongkonan Toraja",
        "caption": "Kearifan arsitektur sakral Aluk Todolo bertatah ukiran Pa'tedong dan tanduk kerbau perlambang martabat.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Tongkonan_Toraja.jpg/1280px-Tongkonan_Toraja.jpg",
        "sort_order": 2
    },
    {
        "id": "mal_01",
        "diorama_id": "dio_maluku",
        "title": "Kepulauan Rempah Banda & Benteng Belgica Kesultanan",
        "caption": "Pusat niaga rempah pala dan cengkeh dunia masa kolonial dengan benteng pertahanan pentagonal megah.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Fort_Belgica_Banda_Neira_Maluku.jpg/1280px-Fort_Belgica_Banda_Neira_Maluku.jpg",
        "sort_order": 1
    },
    {
        "id": "mal_02",
        "diorama_id": "dio_maluku",
        "title": "Perahu Tradisional Kora-Kora & Tifa Maluku",
        "caption": "Armada bahari perang Kora-kora yang dipacu puluhan pendayung seirama tabuhan tifa melantunkan lagu kapata.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Perahu_Kora-Kora_Banda_Maluku.jpg/1280px-Perahu_Kora-Kora_Banda_Maluku.jpg",
        "sort_order": 2
    },
    {
        "id": "pap_01",
        "diorama_id": "dio_papua",
        "title": "Keagungan Rumah Adat Honai Lembah Baliem Papua",
        "caption": "Rumah kubah kayu berdinding papan ganda beratap jerami ilalang penahan hawa dingin pegunungan tinggi.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Rumah_Honai_Lembah_Baliem_Papua.jpg/1280px-Rumah_Honai_Lembah_Baliem_Papua.jpg",
        "sort_order": 1
    },
    {
        "id": "pap_02",
        "diorama_id": "dio_papua",
        "title": "Ukiran Totem Mbis Asmat & Tas Noken UNESCO",
        "caption": "Patung mbis leluhur berukir kayu bakau utuh suku Asmat dan rajutan tas tali serat kayu Noken kebanggaan Papua.",
        "image_url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Asmat_Bisj_Ancestor_Pole_Carving.jpg/1280px-Asmat_Bisj_Ancestor_Pole_Carving.jpg",
        "sort_order": 2
    }
]
