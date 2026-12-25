// GTA Jakarta 3D - Centralized Game Data & Constants
import { RadioStation, JourneyStage, SanctumRelicData } from '../types';

export interface DioramaPhoto {
  id?: string;
  url: string;
  title?: string;
  caption?: string;
  sort_order?: number;
}

export interface DioramaData {
  id: string;
  title: string;
  era: string;
  desc: string;
  artifact: string;
  imageUrl?: string;
  sourceUrl?: string;
  x?: number;
  z?: number;
  photos?: DioramaPhoto[];
  activePhotoIndex?: number;
}

export const DIORAMA_LIST: DioramaData[] = [
  {
    id: 'sangiran',
    title: 'Manusia Purba Sangiran',
    era: '1.8 Jt SM',
    desc: 'Awal kehidupan manusia purba Homo erectus di kubah Sangiran, lembah purba Bengawan Solo yang diakui UNESCO sebagai Warisan Dunia.',
    artifact: 'Fosil Rahang Sangiran 17',
    imageUrl: '/images/dioramas/sangiran_01.jpg',
    sourceUrl: 'https://whc.unesco.org/en/list/593/',
    x: -58,
    z: -35,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'sangiran_01',
        url: '/images/dioramas/sangiran_01.jpg',
        title: 'Lansekap Lembah Purba Sangiran',
        caption: 'Kubah geologi purba lembah Bengawan Solo berusia 1.8 juta tahun yang diakui UNESCO.'
      },
      {
        id: 'sangiran_02',
        url: '/images/dioramas/sangiran_02.jpg',
        title: 'Rekonstruksi Fosil Homo Erectus',
        caption: 'Temuan tengkorak Sangiran 17 serta kapak perimbas paleolitikum nusantara.'
      },
      {
        id: 'sangiran_03',
        url: '/images/dioramas/sangiran_03.jpg',
        title: 'Museum Purbakala Sangiran Klaster Krikilan',
        caption: 'Pusat riset evolusi manusia terpenting di Asia Tenggara.'
      }
    ]
  },
  {
    id: 'borobudur',
    title: 'Kejayaan Borobudur',
    era: 'Abad 8 - 9 M',
    desc: 'Mahakarya wangsa Syailendra dalam mendirikan monumen stupa Borobudur berpadu dengan maritim Sriwijaya.',
    artifact: 'Prasasti Talang Tuwo & Stupa Borobudur',
    imageUrl: '/images/dioramas/borobudur_01.jpg',
    sourceUrl: 'https://id.wikipedia.org/wiki/Borobudur',
    x: -58,
    z: 0,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'borobudur_01',
        url: '/images/dioramas/borobudur_01.jpg',
        title: 'Fajar Keemasan Candi Borobudur',
        caption: 'Kemegahan teras Arupadhatu menghadap Gunung Merapi dan Perbukitan Menoreh.'
      },
      {
        id: 'borobudur_02',
        url: '/images/dioramas/borobudur_02.jpg',
        title: 'Relief Kapal Samudera Raksa',
        caption: 'Bukti arkeologis ketangguhan pelaut nusantara menaklukkan jalur rempah samudra.'
      },
      {
        id: 'borobudur_03',
        url: '/images/dioramas/borobudur_03.jpg',
        title: 'Stupa Berongga Sang Buddha Gautama',
        caption: 'Relief adiluhung perpaduan seni arsitektur mandala dan spiritualitas Jawa Kuno.'
      }
    ]
  },
  {
    id: 'majapahit',
    title: 'Kerajaan Majapahit',
    era: '1293 M',
    desc: 'Kemaharajaan maritim Nusantara dengan Sumpah Palapa Patih Gajah Mada mempersatukan kepulauan dwipantara.',
    artifact: 'Surya Majapahit & Gapura Bajang Ratu',
    imageUrl: '/images/dioramas/majapahit_01.jpg',
    sourceUrl: 'https://id.wikipedia.org/wiki/Majapahit',
    x: -58,
    z: 35,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'majapahit_01',
        url: '/images/dioramas/majapahit_01.jpg',
        title: 'Gapura Paduraksa Bajang Ratu Trowulan',
        caption: 'Gerbang utama istana Wilwatikta berbahan bata merah terracotta khas Majapahit.'
      },
      {
        id: 'majapahit_02',
        url: '/images/dioramas/majapahit_02.jpg',
        title: 'Candi Wringin Lawang',
        caption: 'Gerbang bentar agung pintu masuk kawasan peribadatan dan hunian para bangsawan.'
      },
      {
        id: 'majapahit_03',
        url: '/images/dioramas/majapahit_03.jpg',
        title: 'Pusaka Surya Majapahit',
        caption: 'Lambang kekuasaan kosmologi kemaharajaan maritim terbesar di Asia Tenggara.'
      }
    ]
  },
  {
    id: 'diponegoro',
    title: 'Perang Diponegoro',
    era: '1825 - 1830 M',
    desc: 'Perjuangan rakyat Jawa melawan kolonial Belanda yang dipimpin Pangeran Diponegoro, diabadikan oleh Raden Saleh.',
    artifact: 'Keris Kyai Nogo Siluman',
    imageUrl: '/images/dioramas/diponegoro_01.jpg',
    sourceUrl: 'https://id.wikipedia.org/wiki/Penangkapan_Pangeran_Diponegoro',
    x: 58,
    z: -35,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'diponegoro_01',
        url: '/images/dioramas/diponegoro_01.jpg',
        title: 'Penangkapan Pangeran Diponegoro (Raden Saleh, 1857)',
        caption: 'Mahakarya seni lukis perintis modern Indonesia menggambarkan harga diri sang pejuang.'
      },
      {
        id: 'diponegoro_02',
        url: '/images/dioramas/diponegoro_02.jpg',
        title: 'Keris Kyai Nogo Siluman',
        caption: 'Pusaka sakral berlekuk pamor emas yang dipulangkan dari Kerajaan Belanda ke Indonesia.'
      },
      {
        id: 'diponegoro_03',
        url: '/images/dioramas/borobudur_02.jpg',
        title: 'Kuda Hitam & Jubah Perjuangan',
        caption: 'Taktik perang gerilya Perang Jawa yang menguras kas kolonial Hindia Belanda.'
      }
    ]
  },
  {
    id: 'budi_utomo',
    title: 'Budi Utomo 1908',
    era: '20 Mei 1908',
    desc: 'Kebangkitan nasional pertama dari perlawanan kedaerahan bersenjata menuju kesadaran berbangsa di gedung STOVIA Jakarta.',
    artifact: 'Ikrar Pemuda & Prangko STOVIA 1908',
    imageUrl: '/images/dioramas/budi_utomo_01.jpg',
    sourceUrl: 'https://id.wikipedia.org/wiki/Budi_Utomo',
    x: 58,
    z: 0,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'budi_utomo_01',
        url: '/images/dioramas/budi_utomo_01.jpg',
        title: 'Gedung Sekolah Kedokteran STOVIA',
        caption: 'Ruang bersejarah lahirnya fajar kesadaran kebangsaan dan persatuan pemuda nusantara.'
      },
      {
        id: 'budi_utomo_02',
        url: '/images/dioramas/budi_utomo_02.jpg',
        title: 'Museum Kebangkitan Nasional Kwitang',
        caption: 'Koleksi instrumen medis antik dan arsip tulisan tangan pergerakan dr. Soetomo.'
      },
      {
        id: 'budi_utomo_03',
        url: '/images/dioramas/budi_utomo_03.jpg',
        title: 'Manifesto Kebangsaan Pemuda 1908',
        caption: 'Awal transformasi perjuangan fisik kedaerahan menjadi diplomasi intelektual terorganisir.'
      }
    ]
  },
  {
    id: 'proklamasi_dio',
    title: 'Detik-Detik Proklamasi',
    era: '17 Agustus 1945',
    desc: 'Pembacaan naskah kemerdekaan oleh Bung Karno dan Bung Hatta di Pegangsaan Timur 56 Jakarta.',
    artifact: 'Naskah Klad Bung Karno & Mikrofon 1945',
    imageUrl: '/images/dioramas/proklamasi_dio_01.jpg',
    sourceUrl: 'https://id.wikipedia.org/wiki/Proklamasi_Kemerdekaan_Indonesia',
    x: 58,
    z: 35,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'proklamasi_dio_01',
        url: '/images/dioramas/proklamasi_dio_01.jpg',
        title: 'Pembacaan Teks Proklamasi oleh Bung Karno',
        caption: 'Foto otentik karya Frans Mendur saat proklamasi dibacakan di teras rumah Pegangsaan Timur 56.'
      },
      {
        id: 'proklamasi_dio_02',
        url: '/images/dioramas/proklamasi_dio_02.jpg',
        title: 'Naskah Klad Tulisan Tangan Bung Karno',
        caption: 'Draft orisinal hasil perumusan bersama Bung Hatta dan Achmad Soebardjo di rumah Laksamana Maeda.'
      },
      {
        id: 'proklamasi_dio_03',
        url: '/images/dioramas/proklamasi_dio_03.jpg',
        title: 'Naskah Otentik Ketikan Sayuti Melik',
        caption: 'Naskah resmi berkop kemerdekaan yang dibacakan ke seluruh pelosok tanah air melalui corong radio RRI.'
      }
    ]
  },
  {
    id: 'dio_sumatera',
    title: 'Paviliun Budaya Sumatera & Aceh',
    era: 'Sriwijaya & Samudera Pasai',
    desc: 'Kawasan pameran kebudayaan Pulau Sumatera: Rencong Meucugek Aceh, Rumah Gadang Minangkabau, Kain Songket Pandai Sikek, dan Prasasti Kedukan Bukit Sriwijaya.',
    artifact: 'Rencong Aceh Emas & Prasasti Kedukan Bukit',
    imageUrl: '/images/dioramas/dio_sumatera_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: -33.5,
    z: -40,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'sum_01',
        url: '/images/dioramas/dio_sumatera_01.jpg',
        title: 'Kemegahan Rumah Gadang & Masjid Raya Baiturrahman',
        caption: 'Arsitektur atap gonjong bertingkat dan mahakarya Serambi Mekkah Aceh.'
      },
      {
        id: 'sum_02',
        url: '/images/dioramas/dio_sumatera_02.jpg',
        title: 'Koleksi Pusaka Rencong & Songket Emas',
        caption: 'Simbol keberanian dan martabat luhur peradaban pesisir Sumatera.'
      }
    ]
  },
  {
    id: 'dio_jawa',
    title: 'Paviliun Keagungan Jawa & Sunda',
    era: 'Tarumanegara & Mataram Islam',
    desc: 'Pusat peradaban adiluhung tanah Jawa dan Tatar Sunda: Candi Borobudur, Keraton Yogyakarta, Keris Naga Sasra, Gamelan Pelog, Wayang Kulit, dan Batik Tulis.',
    artifact: 'Keris Kyai Naga Sasra & Prasasti Ciaruteun',
    imageUrl: '/images/dioramas/dio_jawa_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: 33.5,
    z: -40,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'jaw_01',
        url: '/images/dioramas/dio_jawa_01.jpg',
        title: 'Mahakarya Candi Borobudur & Keraton',
        caption: 'Relief kemegahan Dinasti Syailendra dan keindahan arsitektur Mataram.'
      },
      {
        id: 'jaw_02',
        url: '/images/dioramas/dio_jawa_02.jpg',
        title: 'Perangkat Gamelan Ageng & Keris Kyai Naga Sasra',
        caption: 'Pusaka tempaan empu dengan luk 13 berlapis emas permata.'
      }
    ]
  },
  {
    id: 'dio_kalimantan',
    title: 'Paviliun Warisan Borneo Dayak',
    era: 'Kerajaan Kutai Martadipura (Abad 4 M)',
    desc: 'Kekayaan rimba zamrud khatulistiwa dan kearifan suku Dayak: Rumah Betang ulin, Mandau Dayak bertatahkan perak, Talawang perisai burung enggang, dan Prasasti Yupa tertua di Nusantara.',
    artifact: 'Prasasti Yupa Kutai & Mandau Kenyah',
    imageUrl: '/images/dioramas/dio_kalimantan_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: -33.5,
    z: -100,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'kal_01',
        url: '/images/dioramas/dio_kalimantan_01.jpg',
        title: 'Rumah Betang Panjang Dayak & Hutan Tropis Borneo',
        caption: 'Kearifan arsitektur panggung komunal suku Dayak Kalimantan.'
      },
      {
        id: 'kal_02',
        url: '/images/dioramas/dio_kalimantan_02.jpg',
        title: 'Prasasti Yupa & Mandau Dayak Kenyah',
        caption: 'Prasasti tiang batu tertua di Nusantara mencatat kedermawanan Raja Mulawarman.'
      }
    ]
  },
  {
    id: 'dio_bali_nusa',
    title: 'Paviliun Dewata, Sasak & Flobamora',
    era: 'Bali Kuno & Kesultanan Bima',
    desc: 'Harmoni spiritual dan seni Pulau Dewata Bali serta kepulauan Nusa Tenggara: Candi Bentar, Barong Ket, Alat Musik Sasando Rote, dan Tenun Ikat Sumba Timur.',
    artifact: 'Sasando Rote & Topeng Barong Ket',
    imageUrl: '/images/dioramas/dio_bali_nusa_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: 33.5,
    z: -100,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'bal_01',
        url: '/images/dioramas/dio_bali_nusa_01.jpg',
        title: 'Keanggunan Pura & Tari Barong Bali',
        caption: 'Simbol perlindungan spiritual dan harmoni kosmik Tri Hita Karana.'
      },
      {
        id: 'bal_02',
        url: '/images/dioramas/dio_bali_nusa_02.jpg',
        title: 'Instrumen Daun Lontar Sasando Rote & Tenun Sumba',
        caption: 'Alat musik petik khas Pulau Rote beresonansi magis dari helai daun lontar.'
      }
    ]
  },
  {
    id: 'dio_sulawesi',
    title: 'Paviliun Bahari Bugis & Tongkonan Toraja',
    era: 'Kedatuan Luwu & Kesultanan Gowa',
    desc: 'Peradaban bahari ulung suku Bugis Makassar dan arsitektur mistis Tana Toraja: Kapal Layar Pinisi UNESCO, Rumah Adat Tongkonan, Baju Bodo, dan Badik Gecong.',
    artifact: 'Miniatur Kapal Pinisi & Badik Gecong',
    imageUrl: '/images/dioramas/dio_sulawesi_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: -33.5,
    z: -160,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'sul_01',
        url: '/images/dioramas/dio_sulawesi_01.jpg',
        title: 'Kapal Layar Tradisional Pinisi Bugis Makassar',
        caption: 'Warisan Budaya Takbenda Dunia UNESCO penjelajah samudra Nusantara.'
      },
      {
        id: 'sul_02',
        url: '/images/dioramas/dio_sulawesi_02.jpg',
        title: 'Atap Melengkung Perahu Rumah Tongkonan Toraja',
        caption: "Kearifan kosmologi Aluk Todolo berhias ukiran Pa'tedong."
      }
    ]
  },
  {
    id: 'dio_maluku',
    title: 'Paviliun Kejayaan Jalur Rempah Maluku',
    era: 'Kesultanan Ternate, Tidore & Banda',
    desc: 'Pusat kejayaan Jalur Rempah dunia (The Spice Islands): Rumah Adat Baileo, Perahu Perang Kora-Kora, Tifa Totobuang Siwalima, dan pusaka cengkeh pala emas.',
    artifact: 'Perahu Kora-Kora & Guci Emas Rempah',
    imageUrl: '/images/dioramas/dio_maluku_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: 33.5,
    z: -160,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'mal_01',
        url: '/images/dioramas/dio_maluku_01.jpg',
        title: 'Kepulauan Rempah Banda & Benteng Kesultanan',
        caption: 'Pusat perdagangan rempah pala dan cengkeh yang mengubah sejarah maritim dunia.'
      },
      {
        id: 'mal_02',
        url: '/images/dioramas/dio_maluku_02.jpg',
        title: 'Perahu Tradisional Kora-Kora & Tifa Maluku',
        caption: 'Armada bahari tangguh pembela kedaulatan kepulauan Maluku.'
      }
    ]
  },
  {
    id: 'dio_papua',
    title: 'Paviliun Puncak Mahakarya Papua & Cenderawasih',
    era: 'Peradaban Suku Asmat & Lembah Baliem',
    desc: 'Bumi Matahari Terbit ujung timur Nusantara: Replika megah Rumah Honai suku Dani, ukiran tiang totem Mbis suku Asmat UNESCO, Tas Noken tradisional, dan Mahkota Burung Cenderawasih.',
    artifact: 'Totem Mbis Asmat & Tas Noken UNESCO',
    imageUrl: '/images/dioramas/dio_papua_01.jpg',
    sourceUrl: 'https://kebudayaan.kemdikbud.go.id',
    x: 0,
    z: -213,
    activePhotoIndex: 0,
    photos: [
      {
        id: 'pap_01',
        url: '/images/dioramas/dio_papua_01.jpg',
        title: 'Keagungan Rumah Adat Honai Lembah Baliem',
        caption: 'Rumah kubah kayu ilalang hangat lambang persatuan keluarga komunal Papua.'
      },
      {
        id: 'pap_02',
        url: '/images/dioramas/dio_papua_02.jpg',
        title: 'Ukiran Totem Mbis Asmat & Tas Noken UNESCO',
        caption: 'Karya seni pahat kayu kelas dunia penghubung dunia arwah leluhur suku Asmat.'
      }
    ]
  }
];

export const RADIO_STATIONS: { id: RadioStation; name: string }[] = [
  { id: 'slendro', name: 'Slendro 98.4 FM' },
  { id: 'dangdut', name: 'Dangdut 102.1 FM' },
  { id: 'citypop', name: 'Synthwave 88.0 FM' },
  { id: 'proklamasi', name: 'RRI 1945' }
];

export interface QuestStageInfo {
  icon: string;
  chapter: string;
  instruction: (checkpoint?: number) => string;
}

export const QUEST_STAGES_CONFIG: Record<JourneyStage, QuestStageInfo> = {
  meet_udin: {
    icon: '🍳',
    chapter: 'Chapter 1: Sang Pendatang Baru',
    instruction: () => 'Datangi Warung Kerak Telor Bang Udin di Lenggang Jakarta [E]'
  },
  time_trial: {
    icon: '⏱️',
    chapter: 'Chapter 2: Uji Nyali Balap Merdeka',
    instruction: (checkpoint = 0) => `Lintasi 4 Checkpoint Ring! Sisa Checkpoint: ${4 - checkpoint}`
  },
  find_relics: {
    icon: '🏆',
    chapter: 'Chapter 3: Perburuan Pusaka Nusantara',
    instruction: () => 'Gunakan Trampolin Pegas untuk menjangkau 3 Zamrud Pusaka!'
  },
  bundaran_hi: {
    icon: '🏙️',
    chapter: 'Chapter 4: Konvoi Malam Bundaran HI',
    instruction: () => 'Berkendara ke Bundaran HI & capai Patung Selamat Datang!'
  },
  free_roam: {
    icon: '🌟',
    chapter: 'Eksplorasi Bebas Batavia',
    instruction: () => 'Jelajahi seluruh rahasia kota, kumpulkan koin & modifikasi Bajaj!'
  }
};

export const PRESET_HERITAGE_ARTWORKS = [
  {
    name: 'Perang Diponegoro (Raden Saleh)',
    url: '/images/dioramas/diponegoro_01.jpg'
  },
  {
    name: 'Candi Borobudur Megah',
    url: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80'
  },
  {
    name: 'Detik Proklamasi 1945',
    url: '/images/dioramas/proklamasi_dio_01.jpg'
  },
  {
    name: 'Kubah Purba Sangiran',
    url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=80'
  },
  {
    name: 'Surya Kemaharajaan Majapahit',
    url: 'https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    name: 'Gedung STOVIA 1908',
    url: '/images/dioramas/budi_utomo_01.jpg'
  }
];

export const SANCTUM_RELICS_DATA: SanctumRelicData[] = [
  {
    id: 'keris_nagasasra',
    name: 'Keris Kyai Naga Sasra Emas',
    category: 'Senjata Pusaka Adiluhung',
    origin: 'Kerajaan Majapahit, Jawa Timur',
    era: 'Abad ke-14 Masehi',
    desc: 'Keris pusaka legendaris berluk 13 bertatahkan emas murni berbentuk naga bersisik seribu (Naga Sasra) dari pangkal gandik hingga pucuk bilah. Merupakan simbol kedaulatan, kepemimpinan spiritual, dan perlindungan sakral kemakmuran Nusantara.',
    philosophicalMeaning: 'Melambangkan keteguhan iman dan kesadaran spiritual manusia dalam menundukkan hawa nafsu duniawi untuk mencapai kedamaian semesta (Memayu Hayuning Bawana).',
    statusOPK: 'Warisan Budaya Takbenda Dunia UNESCO (2005) & Cagar Budaya Peringkat Nasional',
    icon: '🗡️'
  },
  {
    id: 'mahkota_hayam_wuruk',
    name: 'Mahkota Kencana Hayam Wuruk',
    category: 'Regalia Kemaharajaan',
    origin: 'Trowulan, Jawa Timur',
    era: '1350 - 1389 Masehi',
    desc: 'Mahkota seremonial Prabu Hayam Wuruk bersepuh emas murni 24 karat dihiasi batu mirah delima dan zamrud khatulistiwa. Memiliki ornamen sayap Garuda dan lidah api kencana perlambang dewa pelindung cakrawala dwipantara.',
    philosophicalMeaning: 'Perwujudan amanah kepemimpinan luhur (Astabrata) bahwa seorang pemimpin wajib mengayomi rakyatnya bagaikan mentari yang menyinari, angin yang menyapa, dan samudra yang menampung keluh kesah sesama.',
    statusOPK: 'Masterpiece Pusaka Kerajaan Nusantara & Objek Koleksi Utama Negara',
    icon: '👑'
  },
  {
    id: 'prasasti_batutulis',
    name: 'Prasasti Kuno Batutulis Sunda',
    category: 'Arkeologi & Aksara Kawi',
    origin: 'Bogor, Jawa Barat (Pakuan Pajajaran)',
    era: 'Tahun 1533 Masehi (1455 Saka)',
    desc: 'Monolit batu andesit purba setinggi 2 meter bertuliskan 9 baris aksara Kawi Sunda Kuno yang memuat titah Sri Baduga Maharaja (Prabu Siliwangi), mengenang pembangunan parit pertahanan, telaga rena mahawijaya, dan hutan lindung Samida.',
    philosophicalMeaning: 'Petuah kelestarian lingkungan dan kearifan ekologis bahwa kemakmuran suatu peradaban bergantung pada keselarasan menjaga tanah, air, dan hutan pusaka leluhur.',
    statusOPK: 'Cagar Budaya Peringkat Nasional (UU No. 11/2010)',
    icon: '📜'
  },
  {
    id: 'gamelan_guntur_madu',
    name: 'Gong Pusaka Kyai Guntur Madu',
    category: 'Alat Musik Sakral Keraton',
    origin: 'Kasunanan Surakarta Hadiningrat, Jawa Tengah',
    era: 'Abad ke-16 Masehi',
    desc: 'Gong perunggu ageng bermotif naga kembar bersepuh emas yang menghasilkan getaran frekuensi rendah poliritmik mistis (Guntur Madu). Suara gema perunggunya terdengar hingga jarak puluhan kilometer sebagai penanda upacara sakral Sekaten.',
    philosophicalMeaning: 'Harmoni nada pelog melambangkan keterpaduan kosmik antara makrokosmos (jagad gedhe) dan mikrokosmos (jagad cilik) dalam keheningan batin.',
    statusOPK: 'Warisan Budaya Takbenda Dunia UNESCO (2021) - Gamelan Indonesia',
    icon: '🔔'
  },
  {
    id: 'rencong_aceh',
    name: 'Rencong Meucugek Emas Aceh',
    category: 'Senjata Pusaka Khasanah',
    origin: 'Kesultanan Aceh Darussalam',
    era: 'Abad ke-16 Masehi',
    desc: 'Senjata tikam legendaris khas Tanah Rencong dengan bilah melengkung berhulu menyerupai aksara Arab Ba, Sin, Mim, dan Lam (simbol kalimah Bismillah). Melambangkan keberanian syahid dan ketundukan kepada Sang Maha Pencipta.',
    philosophicalMeaning: 'Keberanian menegakkan kebenaran tanpa gentar serta kepatuhan mutlak jiwa ksatria pada nilai-nilai keadilan Ilahiah.',
    statusOPK: 'Warisan Budaya Takbenda Indonesia (WBTb Nasional)',
    icon: '🗡️'
  },
  {
    id: 'prasasti_kedukan_bukit',
    name: 'Prasasti Kedukan Bukit Sriwijaya',
    category: 'Arkeologi Kemaharajaan Bahari',
    origin: 'Palembang, Sumatera Selatan',
    era: 'Tahun 683 Masehi (605 Saka)',
    desc: 'Batu andesit prasasti tertua Kerajaan Sriwijaya yang memuat riwayat perjalanan suci (Siddhayatra) Dapunta Hyang dengan membawa 20.000 bala tentara mendirikan perkampungan makmur dan pusat ilmu pengetahuan dunia.',
    philosophicalMeaning: 'Keteguhan visi bahari dan kejayaan maritim yang menyatukan kepulauan Nusantara dalam peradaban kosmopolit dunia.',
    statusOPK: 'Cagar Budaya Peringkat Nasional',
    icon: '📜'
  },
  {
    id: 'prasasti_yupa',
    name: 'Prasasti Yupa Kutai Martadipura',
    category: 'Prasasti Tertua Nusantara',
    origin: 'Muara Kaman, Kalimantan Timur',
    era: 'Abad ke-4 Masehi (± 400 M)',
    desc: 'Tiang batu monolit prasasti tertua yang pernah ditemukan di kepulauan Indonesia, bertuliskan aksara Pallawa awal berbahasa Sansekerta yang mengisahkan kedermawanan agung Sang Maharaja Mulawarman mempersembahkan 20.000 ekor lembu.',
    philosophicalMeaning: 'Kedermawanan dan kebajikan tanpa pamrih seorang pemimpin yang senantiasa menyejahterakan rakyat dan kaum bijak demi kedamaian jagad.',
    statusOPK: 'Benda Cagar Budaya Peringkat Nasional (Koleksi Utama Museum Nasional)',
    icon: '🗿'
  },
  {
    id: 'mandau_talawang',
    name: 'Mandau Pusaka & Talawang Dayak',
    category: 'Pusaka Ksatria Dayak',
    origin: 'Kalimantan Tengah & Barat',
    era: 'Turun-temurun Leluhur Dayak',
    desc: 'Pedang Mandau bertatahkan tembaga dan perak berhulu tanduk rusa berukir kepala naga aso, bersanding dengan Talawang perisai kayu ulin berhias bulu burung enggang lambang pelindung suku.',
    philosophicalMeaning: 'Kesatuan jiwa ksatria menjaga kelestarian rimba leluhur dan perlindungan sakral bagi keluarga besar suku.',
    statusOPK: 'Warisan Budaya Takbenda Indonesia',
    icon: '🛡️'
  },
  {
    id: 'sasando_rote',
    name: 'Alat Musik Sasando Rote Daun Lontar',
    category: 'Instrumen Musik Tradisional',
    origin: 'Pulau Rote, Nusa Tenggara Timur',
    era: 'Abad ke-7 Masehi',
    desc: 'Instrumen musik petik dawai polifonik mahakarya rakyat Rote dengan wadah resonansi alami yang terbuat dari rajutan daun lontar (haik). Menghasilkan alunan melodi lembut yang menenangkan jiwa.',
    philosophicalMeaning: 'Kreativitas menyatu dengan alam flora lokal menghasilkan harmoni musikalitas spiritual yang menggetarkan sanubari.',
    statusOPK: 'Warisan Budaya Takbenda Indonesia',
    icon: '🎵'
  },
  {
    id: 'barong_ket',
    name: 'Topeng Sakral Barong Ket Bali',
    category: 'Seni Sakral Mitologi',
    origin: 'Gianyar & Klungkung, Bali',
    era: 'Abad ke-11 Masehi',
    desc: 'Topeng singa mistis berkepala merah bersepuh prada emas dengan jenggot rambut manusia suci dan cermin kaca pelindung, perwujudan Sang Banas Pati Raja pelindung kebajikan (Dharma) melawan angkara murka.',
    philosophicalMeaning: 'Konsep keseimbangan kosmis Rwa Bhineda, bahwa kebaikan dan kebatilan senantiasa berdampingan dan kebajikan selalu menang mengayomi semesta.',
    statusOPK: 'Warisan Budaya Takbenda Dunia UNESCO (2015) - Tari Tradisional Bali',
    icon: '🦁'
  },
  {
    id: 'pinisi_sulawesi',
    name: 'Kapal Layar Tradisional Pinisi Bugis',
    category: 'Mahakarya Maritim UNESCO',
    origin: 'Bulukumba & Makassar, Sulawesi Selatan',
    era: 'Abad ke-14 Masehi',
    desc: 'Mahakarya arsitektur perkapalan kayu tradisional suku Bugis-Makassar dengan 2 tiang layar utama dan 7 helai layar penjelajah samudra dunia yang dibangun tanpa menggunakan sebatang paku logam pun.',
    philosophicalMeaning: 'Ketangguhan jiwa pelaut Nusantara: Sekali layar terkembang, pantang biduk surut ke pantai.',
    statusOPK: 'Warisan Budaya Takbenda Dunia UNESCO (2017)',
    icon: '⛵'
  },
  {
    id: 'badik_gecong',
    name: 'Badik Pusaka Gecong Bugis',
    category: "Senjata Adat Siri' na Pacce",
    origin: 'Luwu & Bone, Sulawesi Selatan',
    era: 'Abad ke-15 Masehi',
    desc: 'Senjata pusaka berbilah pendek melengkung tajam dengan pamor meteorit kurissi beracun, lambang harga diri dan martabat ksatria Bugis-Makassar.',
    philosophicalMeaning: "Prinsip hidup Siri' na Pacce (menjaga kehormatan diri, keluarga, dan solidaritas persaudaraan).",
    statusOPK: 'Warisan Budaya Takbenda Indonesia',
    icon: '🗡️'
  },
  {
    id: 'perahu_kora_kora',
    name: 'Perahu Kora-Kora Rempah Maluku',
    category: 'Armada Bahari Tradisional',
    origin: 'Ternate, Tidore & Banda, Maluku',
    era: 'Abad ke-15 Masehi',
    desc: 'Perahu dayung berkecepatan tinggi khas kepulauan Maluku dengan katir bambu penyeimbang dan haluan berukir kepala nuri, armada tangguh penjaga kedaulatan kepulauan rempah nusantara.',
    philosophicalMeaning: 'Gotong royong serempak ratusan pendayung dalam satu irama tifa menjaga keutuhan bumi kepulauan rempah.',
    statusOPK: 'Warisan Budaya Takbenda Indonesia',
    icon: '🛶'
  },
  {
    id: 'totem_mbis_asmat',
    name: 'Tiang Totem Mbis Sakral Suku Asmat',
    category: 'Karya Seni Ukir Kayu UNESCO',
    origin: 'Agats, Pesisir Papua Selatan',
    era: 'Tradisi Purba Leluhur Asmat',
    desc: 'Pahatan tiang kayu bakau utuh setinggi 6 meter yang menjulang vertikal berukir figur-figur leluhur bersusun dengan sayap copen meliuk di puncak, perantara sakral dunia manusia dengan arwah nenek moyang (Safan).',
    philosophicalMeaning: 'Penghormatan tertinggi kepada leluhur dan ikatan kekal manusia dengan hutan bakau serta samudra Papua.',
    statusOPK: 'Koleksi Etnografi Kelas Dunia & Warisan Budaya Takbenda UNESCO',
    icon: '🗿'
  },
  {
    id: 'noken_papua',
    name: 'Tas Noken Anyaman Kulit Kayu Papua',
    category: 'Kerajinan Tradisional UNESCO',
    origin: 'Pegunungan Tengah & Lembah Baliem, Papua',
    era: 'Tradisi Leluhur Papua Kuno',
    desc: 'Tas jaring multifungsi yang dianyam tangan dari serat kulit pohon mahkota dewa atau melinjo yang dikenakan menggantung di kepala, lambang kesuburan, kehidupan, dan cinta kasih seorang ibu Papua.',
    philosophicalMeaning: 'Nilai berbagi, perdamaian, dan kesederhanaan hidup yang menjamin kelangsungan generasi penerus.',
    statusOPK: 'Warisan Budaya Takbenda Dunia UNESCO (2012) yang Memerlukan Perlindungan Mendesak',
    icon: '🎒'
  },
  {
    id: 'cenderawasih_emas',
    name: 'Mahkota Pusaka Burung Cenderawasih',
    category: 'Regalia Simbol Surga',
    origin: 'Tanah Papua (Bird of Paradise)',
    era: 'Koleksi Sakral Kebudayaan Nusantara',
    desc: 'Mahkota seremonial berlapis emas murni dengan figur Burung Cenderawasih (Paradisaea apoda) berbulu sayap keemasan yang melambangkan keanggunan, fajar harapan, dan kesucian tanah timur Indonesia.',
    philosophicalMeaning: 'Kemurnian jiwa dan rasa syukur mendalam atas anugerah keanekaragaman hayati terkaya di bumi nusantara.',
    statusOPK: 'Ikon Mahakarya Pusaka Fauna & Budaya Indonesia',
    icon: '✨'
  }
];