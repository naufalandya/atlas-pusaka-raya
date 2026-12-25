import { CulturalItem, DapobudStats, CrowdsourceItem, PassportStamp } from '../types/heritage';
import { PROVINCE_REPRESENTATIONS } from './provinceRepresentations';
import { resolveArtifactType } from '../lib/artifactModels';

const RAW_CULTURAL_ITEMS: CulturalItem[] = [
  // --- KATEGORI 1: SENJATA PUSAKA ---
  {
    id: "SENJATA-01",
    name: "Keris Luk 7 Pamor Meteorit",
    category: "senjata",
    province: "Jawa Tengah",
    island_group: "Jawa",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Teknologi Tradisional",
    decree_year: 2013,
    decree_number: "SK/012/M/2013",
    is_unesco: true,
    unesco_year: 2008,
    is_endangered: false,
    tagline: "Pusaka Jiwa & Harmoni Semesta Para Empu Jawa",
    description: "Senjata tikam asimetris legendaris dengan lekuk 7 bilah berhiaskan guratan pamor dari campuran bijih besi dan meteorit sakral. Ditempa dengan ribuan lipatan tempa oleh Empu Keraton.",
    philosophical_meaning: "Luk 7 (Pitu) melambangkan pitulungan (pertolongan ilahi). Simbol pengendalian hawa nafsu ksatria dan doa perlindungan bagi sang pemilik.",
    latitude: -7.5755,
    longitude: 110.8243,
    media_thumbnail: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&auto=format&fit=crop&q=80",
    tags: ["keris", "senjata", "pusaka", "jawa tengah", "unesco", "empu"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Rahasia Tempaan Keris Pusaka Warisan Empu Keraton Solo",
    audio_ambience: "Gamelan Slendro & Suara Hembusan Ububan Pandai Besi",
    audio_type: "gamelan",
    artifact_3d_type: "keris_pusaka",
    gallery_photos: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606744888344-498238f0176f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Jawa (Carakan)",
      original_script: "ꦏꦼꦫꦶꦱ꧀ꦥꦸꦱꦏꦤꦸꦱꦤ꧀ꦠꦫ",
      transliteration: "Keris Pusaka Nusantara",
      meaning: "Pusaka sejati manusia bukanlah bilah besi yang tajam di pinggang, melainkan ketajaman budi pekerti dan keteguhan iman di dalam sanubari."
    },
    folklore: {
      title: "Legenda Empu Gandring & Keris Berpamor Wahyu Tumurun",
      myth_origin: "Serat Pararaton & Babad Tanah Jawa",
      moral_lesson: "Kekuasaan yang direbut dengan dendam akan berakhir nestapa; sebaliknya pusaka yang ditempa dengan keikhlasan menjadi berkah perlindungan tanah air."
    },
    traditional_attire_info: "Diselipkan di belakang pinggang busana Beskap Jawa lengkap dengan sabuk cinde.",
    culinary_taste_profile: "Nasi Liwet Solo gurih dengan suwiran ayam opor & sambal goreng jeli.",
    workshop_experience: {
      title: "Kelas Tempa Pamor Besi & Eksplorasi Filosofi Keris",
      host_sanggar: "Padepokan Keris Banyuanyar Surakarta",
      duration: "3 Jam",
      price_idr: 125000,
      location: "Surakarta, Jawa Tengah",
      rating: 4.9,
      reviews_count: 84,
      highlight: "Belajar menempa logam panas dengan palu tradisional dan bawa pulang miniatur pamor sendiri."
    }
  },

  {
    id: "SENJATA-02",
    name: "Rencong Meucugek Serambi Mekkah",
    category: "senjata",
    province: "Aceh",
    island_group: "Sumatera",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Teknologi Tradisional",
    decree_year: 2013,
    decree_number: "SK/015/M/2013",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Simbol Huruf Bismillah Pembela Kehormatan Tanah Rencong",
    description: "Senjata belati tradisional khas Kesultanan Aceh dengan gagang meucugek melengkung berbentuk huruf Arab 'Lam' dan bilah lurus menyerupai huruf 'Alif', merangkai kaligrafi suci 'Bismillah'.",
    philosophical_meaning: "Prajurit yang mencabut rencong memegang sumpah bahwa perjuangan membela marwah keluarga dan bangsa semata-mata karena Allah SWT.",
    latitude: 5.5483,
    longitude: 95.3238,
    media_thumbnail: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
    tags: ["rencong", "senjata", "aceh", "serambi mekkah", "kehormatan"],
    video_url: "https://www.youtube.com/embed/Okm2p0qQ5r4",
    video_title: "Filosofi Bentuk Kaligrafi Rencong Pusaka Rakyat Aceh",
    audio_ambience: "Serune Kalee & Tabuhan Rapai Geurimpheng",
    audio_type: "rebana",
    artifact_3d_type: "rencong_aceh",
    gallery_photos: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Jawoe Aceh",
      original_script: "رينچوڠ مپاتوكين اومت",
      transliteration: "Rencong Meunyantokken Umat",
      meaning: "Rencong adalah penegak harga diri, pantang ditarik tanpa alasan yang adil dan benar menurut syariat."
    },
    folklore: {
      title: "Kisah Cut Nyak Dhien & Rencong Peninggalan Teuku Umar",
      myth_origin: "Hikayat Prang Kompeuni",
      moral_lesson: "Keberanian wanita pejuang mempertahankan kedaulatan tanah tumpah darah hingga tetes darah penghabisan."
    },
    traditional_attire_info: "Diselipkan di pinggang depan baju Meukasah hitam bersulam benang emas.",
    culinary_taste_profile: "Kuah Beulangong daging kambing kaya kapulaga & Sie Reuboh cuka aren.",
    workshop_experience: {
      title: "Melihat Pembuatan Sarung Rencong Ukir Gading & Kuningan",
      host_sanggar: "Rumoh Budaya Baet Banda Aceh",
      duration: "2 Jam",
      price_idr: 95000,
      location: "Banda Aceh",
      rating: 4.8,
      reviews_count: 52,
      highlight: "Saksikan pandai besi mengukir bilah rencong sambil mendengarkan lantunan syair didong."
    }
  },

  // --- KATEGORI 2: KULINER & RASA PUSAKA ---
  {
    id: "KULINER-01",
    name: "Rendang Darek Kayu Bakar",
    category: "kuliner",
    province: "Sumatera Barat",
    island_group: "Sumatera",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Pengetahuan Tradisional",
    decree_year: 2013,
    decree_number: "SK/031/M/2013",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Kuliner Terbaik Dunia Warisan Marandang Ninik Mamak",
    description: "Seni memasak perlahan daging sapi pilihan dengan santan kelapa tua dan belasan rempah aromatik selama 8 jam di atas tungku kayu bakar hingga air mengering dan minyak karamelisasi hitam legam.",
    philosophical_meaning: "Empat bahan penyusun melambangkan pilar musyawarah Minang: Dagiang (Niniak Mamak/tetua adat), Karambia (Cadiak Pandai/kaum cerdik), Lado (Alim Ulama), dan Pemasak (Masyarakat luas).",
    latitude: -0.9471,
    longitude: 100.4172,
    media_thumbnail: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop&q=80",
    tags: ["rendang", "kuliner", "minangkabau", "sumatera barat", "rempah"],
    video_url: "https://www.youtube.com/embed/e_Z3q4p00g8",
    video_title: "Ritual Marandang Rendang Darek Asli Payakumbuh",
    audio_ambience: "Gemercik Minyak Belanga & Alunan Saluang Pauah Bukittinggi",
    audio_type: "suling",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Arab Melayu (Jawi)",
      original_script: "رنداڠ دايڠ مينڠكاباو",
      transliteration: "Rendang Dagiang Minangkabau",
      meaning: "Ketekunan, kesabaran, dan kearifan menundukkan api kehidupan hingga menghasilkan mahakarya yang tahan lama melintasi zaman."
    },
    folklore: {
      title: "Bekal Para Saudagar Menyeberang Selat Melaka",
      myth_origin: "Tambo Alam Minangkabau",
      moral_lesson: "Ketangguhan perantau yang membawa cita rasa tanah leluhur sebagai pengingat jalan pulang ke kampung halaman."
    },
    traditional_attire_info: "Disajikan saat jamuan makan bajamba dengan busana Baju Kuruang Basiba.",
    culinary_taste_profile: "Kompleks gurih pedas manis karamel rempah dengan aroma asap kayu manis.",
    workshop_experience: {
      title: "Masterclass Marandang: Belajar Meracik Bumbu 16 Rempah",
      host_sanggar: "Dapur Pusaka Nagari Koto Gadang",
      duration: "4 Jam",
      price_idr: 150000,
      location: "Bukittinggi, Sumatera Barat",
      rating: 5.0,
      reviews_count: 118,
      highlight: "Masak rendang sendiri di kuali tembaga tradisional dan bawa pulang 500gr rendang matang."
    }
  },

  {
    id: "KULINER-02",
    name: "Papeda Ikan Kuah Kuning & Keladi Bakar",
    category: "kuliner",
    province: "Papua",
    island_group: "Papua",
    domain: "Pengetahuan dan Kebiasaan Mengenai Alam",
    category_opk: "Pengetahuan Tradisional",
    decree_year: 2015,
    decree_number: "SK/114/M/2015",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Kearifan Pohon Sagu Penjaga Ketahanan Pangan Tanah Mambruk",
    description: "Bubur sagu murni kenyal bening yang digulung dengan sepasang gata-gata kayu, disajikan bersama sup ikan kakap merah kuah kuning berempah kunyit, daun kemangi, dan jeruk nipis pesisir.",
    philosophical_meaning: "Satu pohon sagu dapat menghidupi satu keluarga selama berbulan-bulan. Simbol keterikatan sakral masyarakat adat Papua dengan kelestarian hutan sagu.",
    latitude: -2.5337,
    longitude: 140.7181,
    media_thumbnail: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80",
    tags: ["papeda", "sagu", "papua", "kuliner", "kuah kuning"],
    video_url: "https://www.youtube.com/embed/n4Mv14o_r_M",
    video_title: "Tradisi Mengolah Sagu & Menikmati Papeda Bersama di Danau Sentani",
    audio_ambience: "Denting Dayung Perahu Danau Sentani & Nyanyian Mama Papua",
    audio_type: "rebana",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Tutur Bahasa Sentani",
      original_script: "Papeda: Eha Neyau (Makanan Jiwa Sehat)",
      transliteration: "Eha Neyau",
      meaning: "Sagu adalah anugerah bumi yang menyatukan seluruh marga dalam satu mangkuk kebersamaan."
    },
    folklore: {
      title: "Legenda Putri Sagu dan Mata Air Danau Sentani",
      myth_origin: "Tutur Lisan Suku Sentani & Marind",
      moral_lesson: "Barangsiapa menebang pohon sagu tanpa menanam tunas baru, kelak keturunannya akan dijauhi berkah kemakmuran."
    },
    traditional_attire_info: "Disantap bersama mengenakan rumbai serat kulit kayu dan noken hias.",
    culinary_taste_profile: "Asam segar rempah kunyit berpadu lembutnya tekstur sagu alami.",
    workshop_experience: {
      title: "Kuliner Sentani: Belajar Menggulung Papeda dengan Gata-Gata",
      host_sanggar: "Desa Wisata Yoboi Danau Sentani",
      duration: "2 Jam",
      price_idr: 90000,
      location: "Jayapura, Papua",
      rating: 4.9,
      reviews_count: 67,
      highlight: "Naik perahu ke hutan sagu terapung dan santap papeda ikan kuah kuning segar di atas danau."
    }
  },

  // --- KATEGORI 3: BUSANA & KAIN ADAT ---
  {
    id: "PAKAIAN-01",
    name: "Batik Tulis Parang Rusak Barong",
    category: "pakaian",
    province: "DI Yogyakarta",
    island_group: "Jawa",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Keterampilan Tradisional",
    decree_year: 2013,
    decree_number: "SK/012/M/2013",
    is_unesco: true,
    unesco_year: 2009,
    is_endangered: false,
    tagline: "Garis Diagonal Ombak Samudra Kebijaksanaan Raja Jawa",
    description: "Motif batik larangan yang dulunya hanya boleh dikenakan oleh Raja dan Putra Mahkota Keraton. Pola huruf S yang saling bertaut diagonal tanpa putus digambar dengan canting malam tembus dua sisi kain mori primisima.",
    philosophical_meaning: "Menggambarkan gelombang ombak karang laut selatan yang tak pernah berhenti. Simbol perjuangan manusia menaklukkan nafsu pribadi dan memimpin rakyat dengan ketegasan moral.",
    latitude: -7.7956,
    longitude: 110.3695,
    media_thumbnail: "https://images.unsplash.com/photo-1606744888344-498238f0176f?w=800&auto=format&fit=crop&q=80",
    tags: ["batik", "parang", "yogyakarta", "unesco", "busana", "pakaian"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Proses Panjang Membatik Tulis Halus di Ndalem Keraton",
    audio_ambience: "Tiupan Canting Tembaga Panas & Alunan Gamelan Laras Pelog",
    audio_type: "gamelan",
    artifact_3d_type: "keris_pusaka",
    gallery_photos: [
      "https://images.unsplash.com/photo-1606744888344-498238f0176f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Jawa Kraton",
      original_script: "ꦥꦫꦁꦫꦸꦱꦏ꧀ꦧꦫꦺꦴꦁ",
      transliteration: "Parang Rusak Barong",
      meaning: "Kekuatan sejati sang ksatria bukanlah pedang penakluk, melainkan keteguhan memegang kebenaran kendati dihempas badai fitnah."
    },
    folklore: {
      title: "Sultan Agung Hanyokrokusumo & Meditasi Pantai Parangtritis",
      myth_origin: "Babad Mataram",
      moral_lesson: "Ilham keindahan karya seni lahir dari keheningan doa dan pengamatan mendalam terhadap tanda-tanda kebesaran alam semesta."
    },
    traditional_attire_info: "Dikenakan sebagai kain jarik bawahan dipadu Surjan lurik atau kebaya beludru hitam.",
    culinary_pairing: "Kopi Jos Arang Membara & Jenang Gempol Malioboro",
    workshop_experience: {
      title: "Workshop Canting Batik Tulis: Gambar Motif Pilihanmu Sendiri",
      host_sanggar: "Omah Batik Tirtodipuran",
      duration: "2.5 Jam",
      price_idr: 85000,
      location: "Yogyakarta",
      rating: 4.9,
      reviews_count: 142,
      highlight: "Pegang canting malam panas asli, celup pewarna soga alami, dan bawa pulang kain batik karyamu."
    }
  },

  {
    id: "PAKAIAN-02",
    name: "Tenun Ikat Sumba Motif Kuda Sandel",
    category: "pakaian",
    province: "Nusa Tenggara Timur",
    island_group: "Bali & Nusa Tenggara",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Keterampilan Tradisional",
    decree_year: 2014,
    decree_number: "SK/092/M/2014",
    is_unesco: false,
    unesco_year: null,
    is_endangered: true,
    tagline: "Kain Sakral Tenunan Tangan Persembahan Leluhur Marapu",
    description: "Kain tenun ikat lungsi pewarna alami dari akar pohon mengkudu (merah) dan tarum nila (biru) yang membutuhkan waktu penenunan hingga 8 bulan. Menampilkan figur kuda ksatria gagah lambang kebangsawanan Sumba.",
    philosophical_meaning: "Kuda (Njara) melambangkan kejantanan, kepemimpinan, serta kendaraan arwah leluhur menuju alam keabadian Marapu.",
    latitude: -9.6548,
    longitude: 120.2642,
    media_thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    tags: ["tenun", "sumba", "ntt", "marapu", "kain", "busana"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Ritual Pewarnaan Alami Akar Mengkudu Tenun Ikat Sumba Timur",
    audio_ambience: "Ketukan Alat Tenun Kayu Tradisional & Angin Sabana Bukit Wairinding",
    audio_type: "sasando",
    artifact_3d_type: "angklung_bambu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Tutur Sastra Marapu",
      original_script: "Hinggi Kombu - Njara Marapu",
      transliteration: "Hinggi Kombu - Njara Marapu",
      meaning: "Benang yang terajut adalah janji persaudaraan yang tak akan putus oleh waktu."
    },
    folklore: {
      title: "Legenda Kuda Emas Prailiu Penyelamat Kampung",
      myth_origin: "Cerita Lisan Kerajaan Prailiu",
      moral_lesson: "Kesetiaan hewan peliharaan terhadap tuannya adalah cermin kasih sayang tulus manusia kepada sesama makhluk hidup."
    },
    traditional_attire_info: "Dililitkan di pundak pria sebagai selendang kebesaran bersama hiasan kepala Ti'i Langga.",
    culinary_pairing: "Daging Se'i Asap Daun Kesambi & Jagung Titi Kering",
    workshop_experience: {
      title: "Belajar Merajut Benang Tenun Ikat Tradisional Bersama Mama Sumba",
      host_sanggar: "Kampung Adat Prailiu Sumba Timur",
      duration: "3 Jam",
      price_idr: 110000,
      location: "Waingapu, NTT",
      rating: 5.0,
      reviews_count: 73,
      highlight: "Pelajari teknik mengikat pola motif kuda dengan tali rami dan cara mencelup ke ramuan akar mengkudu."
    }
  },

  // --- KATEGORI 4: ARSITEKTUR & CAGAR BUDAYA ---
  {
    id: "ARSITEKTUR-01",
    name: "Rumah Gadang Gonjong Gajah Maharam",
    category: "arsitektur",
    province: "Sumatera Barat",
    island_group: "Sumatera",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Teknologi Tradisional",
    decree_year: 2013,
    decree_number: "SK/031/M/2013",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Rumah Panggung Tahan Gempa Beratap Runcing Tanduk Kerbau",
    description: "Rumah adat komunal suku Minangkabau bertiang miring elastis yang berdiri di atas batu ceper tanpa tertancap ke tanah. Memiliki atap gonjong bertingkat berbahan ijuk hitam yang meliuk anggun.",
    philosophical_meaning: "Konstruksi tanpa paku besi yang fleksibel saat gempa melambangkan kelenturan budi masyarakat Minang dalam menghadapi benturan gelombang kehidupan.",
    latitude: -0.9471,
    longitude: 100.4172,
    media_thumbnail: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&auto=format&fit=crop&q=80",
    tags: ["rumah gadang", "arsitektur", "minangkabau", "tahan gempa", "gonjong"],
    video_url: "https://www.youtube.com/embed/e_Z3q4p00g8",
    video_title: "Rahasia Arsitektur Tahan Gempa Rumah Gadang Minangkabau",
    audio_ambience: "Denting Talempong Pacik & Suara Angin Lembah Harau",
    audio_type: "suling",
    artifact_3d_type: "rumah_gadang",
    gallery_photos: [
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Jawi Minang",
      original_script: "رومه ݢادڠ ݢونجوڠ ليوق",
      transliteration: "Rumah Gadang Gonjong Liuk",
      meaning: "Pintu terbuka bagi yang lari meminta suaka, jendela lapang bagi yang haus ilmu pengetahuan."
    },
    folklore: {
      title: "Musyawarah Para Niniak Mamak Menentukan Arah Tiang Utama",
      myth_origin: "Tambo Koto Gadang",
      moral_lesson: "Keputusan bersama yang dicapai melalui musyawarah akan sekokoh tiang penyangga yang tahan goncangan zaman."
    },
    traditional_attire_info: "Hiasan dinding ukiran kayu bermotif Itiak Pulang Patang dan Kaluak Paku.",
    culinary_pairing: "Katupek Pitalah & Teh Talua Pinang",
    workshop_experience: {
      title: "Tur Arsitektur Rumah Gadang & Menginap di Kamar Ranji Nenek Moyang",
      host_sanggar: "Desa Wisata Saribu Rumah Gadang Solok Selatan",
      duration: "1 Hari / Tur",
      price_idr: 220000,
      location: "Solok Selatan, Sumatera Barat",
      rating: 4.9,
      reviews_count: 98,
      highlight: "Pelajari sambungan pasak kayu anti gempa dan rasakan kehangatan tidur di rumah berusia 200 tahun."
    }
  },

  {
    id: "ARSITEKTUR-02",
    name: "Stupa Agung Borobudur & Relief Mahakarya",
    category: "arsitektur",
    province: "Jawa Tengah",
    island_group: "Jawa",
    domain: "Cagar Budaya",
    category_opk: "Seni Rupa & Arsitektur",
    decree_year: 2013,
    decree_number: "SK/010/M/2013",
    is_unesco: true,
    unesco_year: 1991,
    is_endangered: false,
    tagline: "Candi Buddha Terbesar di Dunia Karya Wangsa Syailendra",
    description: "Monumen batu andesit bertingkat sembilan tanpa perekat semen dengan ribuan panel relief memukau yang menceritakan perjalanan hidup manusia dari alam hawa nafsu (Kamadhatu) menuju pencerahan murni (Arupadhatu).",
    philosophical_meaning: "Mandala kosmis terpadu yang memandu peziarah menaiki tangga pencerahan spiritual melepaskan belenggu egoisme duniawi.",
    latitude: -7.6079,
    longitude: 110.2038,
    media_thumbnail: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&auto=format&fit=crop&q=80",
    tags: ["borobudur", "candi", "arsitektur", "unesco", "stupa", "syailendra"],
    video_url: "https://www.youtube.com/embed/6iP_Kx6k6iA",
    video_title: "Kisah Relief Jamu & Kapal Layar Kuno di Candi Borobudur",
    audio_ambience: "Genta Suci Berdenting & Kicau Burung Fajar Bukit Dagi Borobudur",
    audio_type: "gamelan",
    artifact_3d_type: "stupa_candi",
    gallery_photos: [
      "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Kawi Kuno (Prasasti Kayumwungan)",
      original_script: "ꦧꦺꦴꦫꦺꦴꦧꦸꦢꦸꦂꦱꦩ꧀ꦨꦴꦫꦨꦹꦣꦫ",
      transliteration: "Bhumisambharabhudhara",
      meaning: "Gunung kebajikan sepuluh tingkatan boddhisattva untuk keselamatan seluruh alam semesta."
    },
    folklore: {
      title: "Legenda Gunadharma Sang Arsitek Agung Borobudur",
      myth_origin: "Cerita Rakyat Lereng Menoreh",
      moral_lesson: "Karya agung yang didedikasikan untuk kemaslahatan umat manusia akan tetap tegak berdiri melampaui peradaban ribuan tahun."
    },
    traditional_attire_info: "Kain batik corak kawung atau selendang putih saat menyusuri pradaksina.",
    culinary_pairing: "Mangut Beong Magelang Pedas & Keripik Belut Godean",
    workshop_experience: {
      title: "Membaca Relief Borobudur: Tur Eksklusif Jamu & Kapal Kuno Nusantara",
      host_sanggar: "Komunitas Sahabat Borobudur Heritage",
      duration: "3 Jam",
      price_idr: 120000,
      location: "Magelang, Jawa Tengah",
      rating: 4.9,
      reviews_count: 165,
      highlight: "Ditemani arkeolog menelusuri panel relief pembuatan jamu herbal dan kapal layar pelaut kuno."
    }
  },

  // --- KATEGORI 5: SENI PERTUNJUKAN, TARI & MUSIK ---
  {
    id: "SENI-01",
    name: "Tari Kecak Kolosal Sunset Uluwatu",
    category: "seni_pertunjukan",
    province: "Bali",
    island_group: "Bali & Nusa Tenggara",
    domain: "Seni Pertunjukan",
    category_opk: "Seni Tari & Vokal",
    decree_year: 2015,
    decree_number: "SK/112/M/2015",
    is_unesco: true,
    unesco_year: 2015,
    is_endangered: false,
    tagline: "Harmoni Ratusan Paduan Suara Melingkar di Tebing Samudra",
    description: "Tarian dramatik sakral tanpa alat musik pengiring yang dipentaskan oleh 70-100 pria bertelanjang dada melingkari lidah api unggun sambil meneriakkan ritme vokal cak-cak bersahutan membawakan epik Ramayana.",
    philosophical_meaning: "Vibrasi suara murni mengusir roh jahat, melambangkan kesetiaan tanpa batas pasukan wanara Sugriwa membela kebenaran melawan keangkuhan Rahwana.",
    latitude: -8.8291,
    longitude: 115.0849,
    media_thumbnail: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop&q=80",
    tags: ["kecak", "bali", "seni", "uluwatu", "unesco", "tari"],
    video_url: "https://www.youtube.com/embed/n4Mv14o_r_M",
    video_title: "Pertunjukan Spektakuler Tari Kecak Sunset Pura Luhur Uluwatu",
    audio_ambience: "Gema Paduan Vokal Cak-Cak & Deburan Ombak Tebing Samudra Hindia",
    audio_type: "kecak",
    artifact_3d_type: "topeng_barong",
    gallery_photos: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Bali Kuno",
      original_script: "ᬑᬁ​ᬲᬗ᭄ᬳ᭄ᬬᬂ​ᬯᬶᬥᬶ​ᬯᬵᬲ",
      transliteration: "Om Sang Hyang Widhi Wasa",
      meaning: "Kemuliaan bagi Tuhan Yang Maha Esa penuntun jalan kebenaran Dharma bagi seluruh alam semesta."
    },
    folklore: {
      title: "Kisah Hanuman Obong Membakar Alengka",
      myth_origin: "Kakawin Ramayana Kuno",
      moral_lesson: "Keberanian ksatria putih berhati suci mampu meruntuhkan benteng keserakahan sebesar apapun."
    },
    traditional_attire_info: "Kain kotak-kotak poleng hitam putih bermakna keseimbangan Rwa Bhineda.",
    culinary_pairing: "Bebek Betutu Daun Pisang & Sambal Matah Serapah",
    workshop_experience: {
      title: "Workshop Gerak Dasar Tari Kecak & Tari Barong Bersama Maestro Ubud",
      host_sanggar: "Sanggar Seni Tedung Agung Gianyar",
      duration: "2 Jam",
      price_idr: 100000,
      location: "Ubud, Bali",
      rating: 4.9,
      reviews_count: 210,
      highlight: "Pelajari teknik pernafasan ritme vokal cak dan coba riasan topeng Hanoman langsung."
    }
  },

  {
    id: "SENI-02",
    name: "Alat Musik Bambu Angklung Pagelaran",
    category: "seni_pertunjukan",
    province: "Jawa Barat",
    island_group: "Jawa",
    domain: "Seni Pertunjukan",
    category_opk: "Seni Musik Tradisional",
    decree_year: 2013,
    decree_number: "SK/016/M/2013",
    is_unesco: true,
    unesco_year: 2010,
    is_endangered: false,
    tagline: "Resonansi Gotong Royong Bambu Tatar Pasundan",
    description: "Instrumen musik multitonal dari bilah tabung bambu wulung pilihan yang digoyangkan hingga menghasilkan denting nada merdu. Satu tabung angklung mewakili satu nada, sehingga memerlukan kebersamaan kelompok untuk membentuk melodi lagu.",
    philosophical_meaning: "Gotong royong silih asih, silih asah, silih asuh. Tidak ada manusia yang dapat berdiri sendiri tanpa kontribusi sesama anak bangsa.",
    latitude: -6.9175,
    longitude: 107.6191,
    media_thumbnail: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&auto=format&fit=crop&q=80",
    tags: ["angklung", "jawa barat", "musik", "unesco", "sunda", "bambu"],
    video_url: "https://www.youtube.com/embed/6iP_Kx6k6iA",
    video_title: "Harmoni Orkestra Bambu Saung Angklung Udjo Bandung",
    audio_ambience: "Getaran Resonansi Bambu Diatonik & Tiupan Suling Degung Sunda",
    audio_type: "suling",
    artifact_3d_type: "angklung_bambu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Sunda Baku (Kaganga)",
      original_script: "ᮞᮤᮜᮤᮂ ᮃᮞᮤᮂ ᮞᮤᮜᮤᮂ ᮃᮞᮂ ᮞᮤᮜᮤᮂ ᮃᮞᮥᮂ",
      transliteration: "Silih Asih, Silih Asah, Silih Asuh",
      meaning: "Saling menyayangi, saling mencerdaskan, dan saling mengayomi dalam harmoni kehidupan bersama."
    },
    folklore: {
      title: "Dewi Sri Pohaci & Musik Pengiring Tanam Padi Sunda",
      myth_origin: "Carita Parahyangan & Wawacan Sulanjana",
      moral_lesson: "Merawat alam adalah bentuk rasa terima kasih manusia atas anugerah pangan yang tiada henti."
    },
    traditional_attire_info: "Iket Sunda Makuta Wangsa dan baju Salontreng hitam berkancing batok.",
    culinary_pairing: "Karedok Kacang Gurih & Es Lilin Bandung Gula Aren",
    workshop_experience: {
      title: "Belajar Merakit & Memainkan Angklung Bambu Sendiri",
      host_sanggar: "Saung Udjo Bamboo Lab",
      duration: "2 Jam",
      price_idr: 75000,
      location: "Bandung, Jawa Barat",
      rating: 4.9,
      reviews_count: 245,
      highlight: "Pelajari cara memotong bambu agar bernada pas dan bawa pulang 1 unit angklung bernada solfegio."
    }
  },

  // --- KATEGORI 6: PERMAINAN & OLAHRAGA RAKYAT ---
  {
    id: "PERMAINAN-01",
    name: "Gasing Kayu Melayu Riau",
    category: "permainan",
    province: "Kepulauan Riau",
    island_group: "Sumatera",
    domain: "Tradisi Lisan dan Permainan Rakyat",
    category_opk: "Permainan Rakyat",
    decree_year: 2014,
    decree_number: "SK/084/M/2014",
    is_unesco: false,
    unesco_year: null,
    is_endangered: true,
    tagline: "Seni Ketangkasan Berputar Poros Kayu Stigi Nusantara",
    description: "Permainan ketangkasan kuno menggunakan gasing ukir dari kayu keras stigi atau asam jawa yang dililit tali serat rami lalu dilempar berputar kencang di gelanggang tanah liat.",
    philosophical_meaning: "Keseimbangan hidup manusia. Seperti gasing yang hanya dapat berdiri tegak ketika berputar, manusia harus terus berkarya dan bergerak agar tidak runtuh oleh kemalasan.",
    latitude: 0.9167,
    longitude: 104.4500,
    media_thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
    tags: ["gasing", "permainan", "melayu", "kepri", "ketangkasan"],
    video_url: "https://www.youtube.com/embed/Okm2p0qQ5r4",
    video_title: "Atraksi Gasing Terbang Tradisional Pesisir Kepulauan Riau",
    audio_ambience: "Desingan Putaran Gasing Kayu & Sorak Riang Tepian Pantai",
    audio_type: "rebana",
    artifact_3d_type: "gasing_tradisional",
    gallery_photos: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Arab Melayu Kuno",
      original_script: "ݢاسيڠ بڤوتر تك برهنتاي",
      transliteration: "Gasing Berputar Tak Berhenti",
      meaning: "Hidup adalah putaran takdir, siapa yang menjaga poros kejujuran akan tetap kokoh di garis edar."
    },
    folklore: {
      title: "Sayembara Gasing Panglima Riau Meminang Putri Laut",
      myth_origin: "Hikayat Hang Tuah",
      moral_lesson: "Sportivitas dan kejujuran dalam bertanding lebih berharga daripada piala kemenangan semata."
    },
    traditional_attire_info: "Baju Melayu Teluk Belanga dengan kain samping tenun songket Siak.",
    culinary_pairing: "Otak-Otak Ikan Tenggiri Bakar Daun Kelapa & Es Laksamana Mengamuk",
    workshop_experience: {
      title: "Membubut Gasing Kayu Stigi & Adu Gasing di Gelanggang",
      host_sanggar: "Komunitas Gasing Tradisi Daik Lingga",
      duration: "2 Jam",
      price_idr: 70000,
      location: "Tanjungpinang, Kepri",
      rating: 4.8,
      reviews_count: 41,
      highlight: "Pelajari teknik melilit tali gasing dengan cepat dan mainkan tanding gasing bersama anak pulau."
    }
  },

  // --- KATEGORI 7: GAYA HIDUP, RITUS & ETNOMEDISIN ---
  {
    id: "GAYAHIDUP-01",
    name: "Kearifan Etnomedisin Jamu Gendong Borobudur",
    category: "gaya_hidup",
    province: "Jawa Tengah",
    island_group: "Jawa",
    domain: "Pengetahuan dan Kebiasaan Mengenai Alam",
    category_opk: "Pengetahuan Tradisional",
    decree_year: 2018,
    decree_number: "SK/221/M/2018",
    is_unesco: true,
    unesco_year: 2023,
    is_endangered: false,
    tagline: "Ramuan Rimpang Herbal Sehat Alami Warisan Relief Candi",
    description: "Praktik etnobotani pengobatan holistik masyarakat Jawa menggunakan perasan rimpang segar temulawak, kunyit asam, jahe merah, dan beras kencur yang digendong dalam botol kaca berkain jarik lurik.",
    philosophical_meaning: "Menjaga keharmonisan mikrokosmos tubuh manusia dengan kekayaan flora alam nusantara, mengobati penyakit dari akar keseimbangan energi prana.",
    latitude: -7.6079,
    longitude: 110.2038,
    media_thumbnail: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80",
    tags: ["jamu", "herbal", "unesco", "gaya hidup", "jawa tengah", "sehat"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Budaya Jamu Indonesia Resmi Ditetapkan Warisan Budaya UNESCO",
    audio_ambience: "Dentang Lumpang Tumbuk Rimpang Kunyit & Suara Pagi Pedesaan Jawa",
    audio_type: "gamelan",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606744888344-498238f0176f?w=800&auto=format&fit=crop&q=80"
    ],
    aksara: {
      script_name: "Aksara Jawa Pegon",
      original_script: "ꦗꦩꦸꦲꦺꦴꦱꦢꦤꦸꦱꦤ꧀ꦠꦫ",
      transliteration: "Jamu Husada Nusantara",
      meaning: "Kesembuhan sejati bersumber dari rasa syukur dan keikhlasan merawat tubuh sebagai titipan Ilahi."
    },
    folklore: {
      title: "Resep Rahasia Mbok Jamu Gendong Penjaga Stamina Prajurit Mataram",
      myth_origin: "Serat Centhini",
      moral_lesson: "Kearifan kuno seringkali menyimpan jawaban bagi kesehatan fisik dan ketenangan jiwa manusia modern."
    },
    traditional_attire_info: "Kebaya kutubaru sederhana, kain jarik gendong, dan caping anyaman bambu.",
    culinary_pairing: "Kunyit Asam Sirih Dingin & Wedang Uwuh Rempah Komplit",
    workshop_experience: {
      title: "Kelas Meracik Jamu Kunyit Asam & Jamu Awet Muda Alami",
      host_sanggar: "Omah Jamu Sukoharjo",
      duration: "2 Jam",
      price_idr: 80000,
      location: "Sukoharjo, Jawa Tengah",
      rating: 5.0,
      reviews_count: 189,
      highlight: "Tumbuk rimpang segar di cobek batu, peras sari kunyit asam murni, dan racik ramuan khas untuk dibawa pulang."
    }
  },
  // --- KARYA TAMBAHAN PER PROVINSI AGAR KAYA MULTI-KATEGORI ---
  {
    id: "KULINER-03",
    name: "Lumpia Basah Rebung Semarang",
    category: "kuliner",
    province: "Jawa Tengah",
    island_group: "Jawa",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Tradisi Kuliner",
    decree_year: 2014,
    decree_number: "SK/215/M/2014",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Harmoni Cita Rasa Akulturasi Tionghoa-Jawa",
    description: "Gulungan kulit gandum lembut berisi irisan rebung muda manis gurih, telur orak-arik, dan udang segar, disajikan dengan saus kental bawang putih dan daun lokio.",
    philosophical_meaning: "Perpaduan harmonis dua kebudayaan yang melahirkan persaudaraan rasa di kota pelabuhan Semarang.",
    latitude: -6.9667,
    longitude: 110.4167,
    media_thumbnail: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=800&auto=format&fit=crop&q=80",
    tags: ["lumpia", "semarang", "kuliner", "jawa tengah"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Warisan Resep Lumpia Semarang Sejak Abad ke-19",
    audio_ambience: "Pasar Pecinan Semarang & Suara Kuali Menggoreng",
    audio_type: "pasar",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Busana peranakan kebaya encim dengan selop sulam benang sutra.",
    culinary_taste_profile: "Manis gurih aroma rebung segar berpadu pedas rawit hijau."
  },
  {
    id: "PERMAINAN-02",
    name: "Egrang Bambu & Gasing Jawa",
    category: "permainan",
    province: "Jawa Tengah",
    island_group: "Jawa",
    domain: "Tradisi dan Ekspresi Lisan",
    category_opk: "Permainan Rakyat",
    decree_year: 2016,
    decree_number: "SK/118/M/2016",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Keseimbangan Raga & Ketangkasan Anak Negeri",
    description: "Permainan tradisional berjalan di atas dua batang bambu wulung dengan pijakan kayu, melatih ketangkasan, keseimbangan tubuh, dan keberanian melangkah.",
    philosophical_meaning: "Simbol kerendahan hati: semakin tinggi pijakan, semakin besar kehati-hatian agar tidak terjatuh.",
    latitude: -7.5000,
    longitude: 110.5000,
    media_thumbnail: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=80",
    tags: ["egrang", "permainan", "jawa tengah", "bambu"],
    video_url: "https://www.youtube.com/embed/fD3t9Pq9tA4",
    video_title: "Festival Olahraga Tradisional Egrang & Gobak Sodor",
    audio_ambience: "Sorak Sorai Anak Desa & Suara Hentakan Bambu",
    audio_type: "alam",
    artifact_3d_type: "gasing_tradisional",
    gallery_photos: [
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Celana kombor hitam dan ikat kepala udeng lurik."
  },
  {
    id: "KULINER-04",
    name: "Ayam Betutu Rempah Gilimanuk",
    category: "kuliner",
    province: "Bali",
    island_group: "Bali & Nusa Tenggara",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Tradisi Kuliner",
    decree_year: 2015,
    decree_number: "SK/088/M/2015",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Mahakarya Bumbu Base Genep 15 Rempah",
    description: "Ayam utuh yang dibaluri 15 ramuan bumbu base genep lengkap, dibungkus pelepah pinang atau daun pisang, lalu dipanggang lambat dalam sekam sekam bara api selama 12 jam.",
    philosophical_meaning: "Filosofi Tri Hita Karana: keselarasan manusia dengan flora rempah bumi dan api pemurnian.",
    latitude: -8.3405,
    longitude: 115.0920,
    media_thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80",
    tags: ["betutu", "bali", "kuliner", "rempah"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Rahasia Dapur Tradisional Ayam Betutu Otentik Bali",
    audio_ambience: "Alunan Rindik Bambu Pagi Hari di Ubud",
    audio_type: "rindik",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Kamen songket dengan selendang senteng kuning keemasan.",
    culinary_taste_profile: "Pedas gurih pekat beraroma kencur, kunyit bakar, dan terasi udang."
  },
  {
    id: "SENJATA-03",
    name: "Keris Kamardikan Bali Ganja Wulung",
    category: "senjata",
    province: "Bali",
    island_group: "Bali & Nusa Tenggara",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Teknologi Tradisional",
    decree_year: 2017,
    decree_number: "SK/140/M/2017",
    is_unesco: true,
    unesco_year: 2008,
    is_endangered: false,
    tagline: "Bilah Kehormatan Pasukan Ksatria Dewata",
    description: "Keris khas Bali berukuran lebih panjang dan kokoh, bertakhtakan ukiran dewa Nawa Sanga pada hulu kayu pelet hitam mengkilat.",
    philosophical_meaning: "Simbol keteguhan dharma mengalahkan adharma dalam kosmologi Hindu Bali.",
    latitude: -8.5069,
    longitude: 115.2625,
    media_thumbnail: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&auto=format&fit=crop&q=80",
    tags: ["keris", "bali", "senjata", "ksatria"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Empu Keris Bali: Menjaga Tradisi Pande Besi Klungkung",
    audio_ambience: "Gamelan Gong Gede & Denting Besi Pande",
    audio_type: "gamelan",
    artifact_3d_type: "keris_pusaka",
    gallery_photos: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Diselipkan di pinggang busana Payas Agung adat Bali.",
    workshop_experience: {
      title: "Menempa Aksara Sakral pada Bilah Keris Bali",
      host_sanggar: "Pande Besi Keris Klungkung",
      duration: "4 Jam",
      price_idr: 450000,
      location: "Klungkung, Bali",
      rating: 4.9,
      reviews_count: 82,
      highlight: "Pelajari ukiran motif ganja wulung dan pahat nama pribadi dengan aksara Bali di bilah tempaan."
    }
  },
  {
    id: "ARSITEKTUR-04",
    name: "Perahu Layar Phinisi Bulukumba",
    category: "arsitektur",
    province: "Sulawesi Selatan",
    island_group: "Sulawesi",
    domain: "Pengetahuan dan Kebiasaan Mengenai Alam",
    category_opk: "Arsitektur & Teknologi Tradisional",
    decree_year: 2017,
    decree_number: "SK/312/M/2017",
    is_unesco: true,
    unesco_year: 2017,
    is_endangered: false,
    tagline: "Mahakarya Kapal Kayu Penakluk Samudra Raya",
    description: "Seni pembuatan perahu layar tradisional bertiang dua dengan 7 helai layar agung, dibangun tanpa gambar teknik maupun paku besi oleh para Panrita Lopi suku Konjo.",
    philosophical_meaning: "Tujuh helai layar melambangkan kemampuan mengarungi tujuh samudra dengan perlindungan Tuhan Yang Maha Esa.",
    latitude: -5.5500,
    longitude: 120.4500,
    media_thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80",
    tags: ["phinisi", "kapal", "bulukumba", "unesco", "sulawesi"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Kisah Panrita Lopi: Pembuat Kapal Phinisi Tanpa Gambar",
    audio_ambience: "Deburan Ombak Pantai Bira & Pahat Kayu Ulin",
    audio_type: "pantai",
    artifact_3d_type: "perahu_phinisi",
    gallery_photos: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Sarung sutra Bugis Sabbe dan kemeja jas tutup Passapu.",
    workshop_experience: {
      title: "Ekspedisi Galangan Tradisional Phinisi Tanah Beru",
      host_sanggar: "Pusat Kerajinan Perahu Phinisi Bira",
      duration: "5 Jam",
      price_idr: 500000,
      location: "Bulukumba, Sulawesi Selatan",
      rating: 5.0,
      reviews_count: 114,
      highlight: "Naik langsung ke geladak kapal phinisi 30 meter dan pelajari pasak kayu besi ulin dari kepala tukang."
    }
  },
  {
    id: "KULINER-06",
    name: "Coto Makassar Rempah Tauco",
    category: "kuliner",
    province: "Sulawesi Selatan",
    island_group: "Sulawesi",
    domain: "Kemahiran Kerajinan Tradisional",
    category_opk: "Tradisi Kuliner",
    decree_year: 2015,
    decree_number: "SK/092/M/2015",
    is_unesco: false,
    unesco_year: null,
    is_endangered: false,
    tagline: "Kuah Kaldu 40 Macam Rempah Ampah Patangpulo",
    description: "Sup daging sapi khas Makassar yang dimasak perlahan dalam air cucian beras pertama dan racikan 40 rempah rahasia, disajikan hangat bersama ketupat daun kelapa.",
    philosophical_meaning: "Lambang kehangatan jamuan kehormatan bagi para tamu yang menginjakkan kaki di tanah Daeng.",
    latitude: -5.1477,
    longitude: 119.4327,
    media_thumbnail: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=800&auto=format&fit=crop&q=80",
    tags: ["coto", "makassar", "kuliner", "sulawesi selatan"],
    video_url: "https://www.youtube.com/embed/5-9jL2Z3B1U",
    video_title: "Rahasia Kuah Kental Coto Makassar Legendaris",
    audio_ambience: "Suara Hiruk Pikuk Pelabuhan Paotere Makassar",
    audio_type: "pelabuhan",
    artifact_3d_type: "kendil_jamu",
    gallery_photos: [
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=800&auto=format&fit=crop&q=80"
    ],
    traditional_attire_info: "Baju Bodo merah marun bertabur benang emas.",
    culinary_taste_profile: "Gurih kacang tanah sangrai berpadu harum serai dan lengkuas."
  }
];

// Synthesize complete cultural items from PROVINCE_REPRESENTATIONS for all 34 provinces
const SYNTHESIZED_ITEMS: CulturalItem[] = PROVINCE_REPRESENTATIONS.map((rep) => {
  const cat: CulturalItem['category'] = 
    rep.category === 'senjata' ? 'senjata' :
    rep.category === 'baju' ? 'pakaian' :
    rep.category === 'alat_musik' ? 'seni_pertunjukan' :
    rep.category === 'tempat' ? 'arsitektur' :
    'gaya_hidup';

  const resolved3D = resolveArtifactType(rep.assetKey, rep.category, rep.title);
  const artifact3d: CulturalItem['artifact_3d_type'] = (resolved3D || undefined) as any;

  return {
    id: `ITEM-${rep.id}`,
    name: rep.title,
    category: cat,
    province: rep.provinceName,
    island_group: rep.island,
    domain: rep.category === 'senjata' ? 'Kemahiran Kerajinan Tradisional' :
            rep.category === 'baju' ? 'Kemahiran Kerajinan Tradisional' :
            rep.category === 'alat_musik' ? 'Seni Pertunjukan' :
            rep.category === 'tempat' ? 'Cagar Budaya & Arsitektur Tradisional' :
            'Pengetahuan & Kebiasaan Perilaku Mengenai Alam',
    category_opk: rep.category === 'hewan' ? 'Kearifan Ekologi' : 'Teknologi Tradisional',
    decree_year: 2018,
    is_unesco: !!rep.unescoStatus?.toLowerCase().includes('unesco'),
    is_endangered: rep.category === 'hewan',
    tagline: rep.secondaryTitle || rep.title,
    description: rep.description,
    philosophical_meaning: `Kearifan luhur ${rep.title} mencerminkan filosofi keteguhan budi pekerti masyarakat ${rep.provinceName} yang diwariskan turun-temurun dari para leluhur.`,
    latitude: rep.lat,
    longitude: rep.lng,
    media_thumbnail: rep.imageUrl,
    tags: rep.tags,
    video_url: rep.videoUrl || '',
    video_title: rep.videoTitle || rep.title,
    artifact_3d_type: artifact3d,
    has_3d_model: Boolean(artifact3d),
    gallery_photos: [rep.imageUrl],
    aksara: {
      script_name: 'Aksara Nusantara',
      original_script: 'ꦥꦸꦱꦏꦤꦸꦱꦤ꧀ꦠꦫ',
      transliteration: rep.title,
      meaning: rep.description
    },
    folklore: {
      title: `Kisah Warisan Luhur ${rep.title}`,
      myth_origin: `Cerita Rakyat ${rep.provinceName}`,
      moral_lesson: 'Menjaga warisan pusaka leluhur adalah bukti cinta sejati kepada kelestarian tanah air.'
    },
    traditional_attire_info: `Busana kebesaran adat tradisi masyarakat ${rep.provinceName}.`,
    workshop_experience: {
      title: `Eksplorasi Kebudayaan ${rep.title}`,
      host_sanggar: `Sanggar Adat ${rep.provinceName}`,
      duration: '2 Jam',
      price_idr: 75000,
      location: rep.cityOrRegency || rep.provinceName,
      rating: 4.9,
      reviews_count: 54,
      highlight: 'Sertifikat Kelana & Panduan Langsung Maestro Adat'
    }
  };
});

export const INITIAL_CULTURAL_ITEMS: CulturalItem[] = [
  ...RAW_CULTURAL_ITEMS,
  ...SYNTHESIZED_ITEMS.filter(s => 
    !RAW_CULTURAL_ITEMS.some(raw => 
      raw.province.toLowerCase() === s.province.toLowerCase() &&
      raw.name.toLowerCase().includes(s.name.toLowerCase())
    )
  )
];

export const INITIAL_STATS: DapobudStats = {
  total_records: 1980,
  total_provinces: 38,
  total_unesco: 14,
  total_endangered: 47,
  domain_breakdown: {
    "Seni Pertunjukan": 540,
    "Kemahiran Kerajinan Tradisional": 490,
    "Adat Istiadat Masyarakat, Ritus, dan Perayaan": 410,
    "Tradisi dan Ekspresi Lisan": 320,
    "Pengetahuan dan Kebiasaan Mengenai Alam": 220
  },
  island_breakdown: {
    "Jawa": 680,
    "Sumatera": 450,
    "Bali & Nusa Tenggara": 320,
    "Sulawesi": 270,
    "Kalimantan": 160,
    "Papua & Maluku": 100
  }
};

export const INITIAL_CROWDSOURCE: CrowdsourceItem[] = [
  {
    id: "CS-001",
    title: "Tari Maena Nias Pesisir",
    province: "Sumatera Utara",
    city_district: "Kabupaten Nias Selatan",
    category: "seni_pertunjukan",
    domain: "Seni Pertunjukan",
    description: "Tarian massal penyambutan tamu dengan langkah kaki berirama serempak dan pantun syair berbahasa Li Niha yang mulai jarang dilantunkan pemuda pesisir.",
    submitter_name: "Sanggar Ono Niha",
    submitter_organization: "Komunitas Adat Teluk Dalam",
    upvotes: 42,
    status: "recommended_dapobud",
    created_at: "2026-10-24 14:30"
  },
  {
    id: "CS-002",
    title: "Kemahiran Anyam Daun Lontar Rote",
    province: "Nusa Tenggara Timur",
    city_district: "Kabupaten Rote Ndao",
    category: "pakaian",
    domain: "Kemahiran Kerajinan Tradisional",
    description: "Keahlian menganyam topi khas Ti'i Langga dan wadah haik air dari daun lontar kering, menghadapi kelangkaan pengrajin tua di atas usia 65 tahun.",
    submitter_name: "Marten Mandala",
    submitter_organization: "Paguyuban Pengrajin Lontar Nusak",
    upvotes: 38,
    status: "verified_community",
    created_at: "2026-10-25 09:15"
  },
  {
    id: "CS-003",
    title: "Permainan Tradisional Gobak Sodor Pesisir",
    province: "Jawa Timur",
    city_district: "Kabupaten Tuban",
    category: "permainan",
    domain: "Adat Istiadat Masyarakat, Ritus, dan Perayaan",
    description: "Permainan ketangkasan garis pantai yang melatih strategi benteng pertahanan anak-anak nelayan, terdesak oleh kecanduan gawai digital.",
    submitter_name: "Ahmad Fauzi",
    submitter_organization: "Forum Pemuda Bahari Tuban",
    upvotes: 19,
    status: "pending_curation",
    created_at: "2026-10-26 08:00"
  }
];
