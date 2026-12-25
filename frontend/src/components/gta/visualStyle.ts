import * as THREE from 'three';

/* ==========================================================================
   TATA RUPA DUNIA 3D — satu sumber untuk langit, kabut, pencahayaan,
   dan palet gedung.

   Sebelumnya setiap gedung memilih warnanya sendiri dari seluruh roda warna
   pada kejenuhan penuh (hijau zamrud, biru elektrik, kuning kenari, toska),
   tanpa peta lingkungan sama sekali. Akibatnya kaca gedung terbaca sebagai
   bidang permen datar dan kota menyakitkan mata. Berkas ini menggantinya
   dengan satu palet tropis yang sudah diredam, plus peta lingkungan langit
   supaya kaca dan logam memantulkan sesuatu — bukan sekadar berwarna.
   ========================================================================== */

export interface SetelanTema {
  langitAtas: number;
  langitBawah: number;
  kabut: number;
  kabutRapat: number;
  matahari: number;
  matahariKuat: number;
  ambien: number;
  ambienKuat: number;
  hemiAtas: number;
  hemiBawah: number;
  hemiKuat: number;
  lingkunganKuat: number;
  pajanan: number;
}

export const PALET: { siang: SetelanTema; malam: SetelanTema } = {
  siang: {
    langitAtas: 0x3f7cb0,
    langitBawah: 0xc3d9e4,
    kabut: 0xb4cbda,
    kabutRapat: 0.0024,
    matahari: 0xfff2e0,
    matahariKuat: 1.75,
    ambien: 0xeef3f8,
    ambienKuat: 0.5,
    hemiAtas: 0xd6e7f2,
    // Pantulan tanah: plaza beton dan aspal, bukan rumput gelap. Nilai lama
    // (olive tua) membuat sisi bayangan gedung jatuh ke hitam kehijauan.
    hemiBawah: 0x9d9789,
    hemiKuat: 0.9,
    lingkunganKuat: 1.15,
    pajanan: 1.06
  },
  malam: {
    langitAtas: 0x070e1c,
    langitBawah: 0x16263f,
    kabut: 0x101d33,
    kabutRapat: 0.003,
    matahari: 0x8fb0dc,
    matahariKuat: 0.4,
    ambien: 0x2b3952,
    ambienKuat: 0.42,
    hemiAtas: 0x24344f,
    hemiBawah: 0x10151f,
    hemiKuat: 0.5,
    lingkunganKuat: 0.55,
    pajanan: 1.15
  }
};

export const temaDunia = (malam: boolean): SetelanTema => (malam ? PALET.malam : PALET.siang);

/* --------------------------------------------------------------------------
   Palet gedung.

   Kaca dan beton diambil dari keluarga sempit — abu kebiruan, hijau laut
   teredam, perunggu — yang dibedakan oleh GELAP-TERANG, bukan oleh warna.
   Identitas merek tetap terbaca lewat papan nama atap, bukan dengan mengecat
   seluruh menara memakai warna logonya.
   -------------------------------------------------------------------------- */

/** Keluarga kaca: semuanya rendah jenuh. */
export const KACA = {
  perak: 0xc9d6de,
  abuBiru: 0xa8bdcc,
  laut: 0x90aab4,
  giok: 0x9cb8ac,
  batuTulis: 0x7e95a6,
  tembaga: 0xcaa881,
  asap: 0x8699a6
};

/** Keluarga dinding: beton, batu kapur, arang. */
export const DINDING = {
  betonHangat: 0xcfc6b6,
  betonAbu: 0xb2ada4,
  batuKapur: 0xdcd5c7,
  batuGelap: 0x918c83,
  arang: 0x6a6861,
  perunggu: 0xa98c66
};

export interface TemaGedung {
  nama?: string;
  facade: number;
  glass: number;
  trim: number;
  roughness: number;
  metalness: number;
}

/** Menara latar. Tujuh varian supaya deretan panjang tidak terbaca seragam,
 *  tetapi tetap satu keluarga warna. */
export const TEMA_GEDUNG: TemaGedung[] = [
  { nama: 'Menara kaca perak', facade: DINDING.betonAbu,    glass: KACA.perak,     trim: DINDING.batuGelap, roughness: 0.66, metalness: 0.10 },
  { nama: 'Menara abu biru',   facade: DINDING.batuGelap,   glass: KACA.abuBiru,   trim: DINDING.arang,     roughness: 0.62, metalness: 0.12 },
  { nama: 'Menara batu kapur', facade: DINDING.batuKapur,   glass: KACA.laut,      trim: DINDING.betonAbu,  roughness: 0.72, metalness: 0.08 },
  { nama: 'Menara arang',      facade: DINDING.arang,       glass: KACA.batuTulis, trim: DINDING.batuGelap, roughness: 0.55, metalness: 0.16 },
  { nama: 'Menara beton',      facade: DINDING.betonHangat, glass: KACA.asap,      trim: DINDING.batuGelap, roughness: 0.78, metalness: 0.06 },
  { nama: 'Menara giok',       facade: DINDING.batuGelap,   glass: KACA.giok,      trim: DINDING.arang,     roughness: 0.62, metalness: 0.12 },
  { nama: 'Menara perunggu',   facade: DINDING.perunggu,    glass: KACA.tembaga,   trim: DINDING.arang,     roughness: 0.60, metalness: 0.18 }
];

/** Menara bernama. Tetap dibedakan satu sama lain, tetapi lewat nada dan
 *  kecerahan — bukan lewat warna merek. */
export const TEMA_LANDMARK: Record<string, TemaGedung> = {
  'Gedung Danantara':         { facade: DINDING.batuGelap,   glass: KACA.giok,      trim: DINDING.perunggu,  roughness: 0.62, metalness: 0.12 },
  'Bank Indonesia (BI)':      { facade: DINDING.batuKapur,   glass: KACA.perak,     trim: DINDING.betonAbu,  roughness: 0.70, metalness: 0.10 },
  'Menara BRI':               { facade: DINDING.betonAbu,    glass: KACA.abuBiru,   trim: DINDING.batuGelap, roughness: 0.64, metalness: 0.12 },
  'Plaza Mandiri':            { facade: DINDING.arang,       glass: KACA.batuTulis, trim: DINDING.betonAbu,  roughness: 0.55, metalness: 0.16 },
  'Wisma 46 (BNI 46)':        { facade: DINDING.betonHangat, glass: KACA.laut,      trim: DINDING.batuGelap, roughness: 0.60, metalness: 0.14 },
  'Menara BCA':               { facade: DINDING.batuGelap,   glass: KACA.abuBiru,   trim: DINDING.arang,     roughness: 0.56, metalness: 0.15 },
  'Gojek Tower':              { facade: DINDING.arang,       glass: KACA.giok,      trim: DINDING.batuGelap, roughness: 0.58, metalness: 0.14 },
  'Tokopedia Tower':          { facade: DINDING.betonAbu,    glass: KACA.giok,      trim: DINDING.batuGelap, roughness: 0.66, metalness: 0.10 },
  'Telkomsel Landmark Tower': { facade: DINDING.perunggu,    glass: KACA.tembaga,   trim: DINDING.arang,     roughness: 0.60, metalness: 0.18 }
};

/* --------------------------------------------------------------------------
   Peta lingkungan.

   Tanpa ini, `metalness: 0.65` berarti permukaan memantulkan ketiadaan dan
   hanya menampilkan warna dasarnya — persis yang membuat kota terlihat datar.
   Satu gradien langit yang dibakar ke PMREM sudah cukup; biayanya sekali di
   awal dan nol per frame.
   -------------------------------------------------------------------------- */

const petaCache = new Map<string, THREE.Texture>();

/** Gradien pantulan untuk ruang dalam: tidak ada langit di dalam gedung, jadi
 *  yang dipantulkan adalah langit-langit hangat dan lantai gelap. */
const GRADIEN_RUANG = { atas: 0x6b6256, tengah: 0x4a463f, bawah: 0x24221e };

export const buatPetaLingkungan = (
  renderer: THREE.WebGLRenderer,
  malam: boolean,
  zona: Zona = 'park'
): THREE.Texture => {
  const dalam = zona === 'museum' || zona === 'sanctum';
  const t = temaDunia(malam);
  const kunci = dalam ? 'ruang' : malam ? 'malam' : 'siang';
  const ada = petaCache.get(kunci);
  if (ada) return ada;

  const kanvas = document.createElement('canvas');
  kanvas.width = 16;
  kanvas.height = 128;
  const ctx = kanvas.getContext('2d')!;
  const atas = new THREE.Color(dalam ? GRADIEN_RUANG.atas : t.langitAtas);
  const bawah = new THREE.Color(dalam ? GRADIEN_RUANG.tengah : t.langitBawah);
  const tanah = new THREE.Color(dalam ? GRADIEN_RUANG.bawah : t.hemiBawah);
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, `#${atas.getHexString()}`);
  grad.addColorStop(0.46, `#${bawah.getHexString()}`);
  grad.addColorStop(0.54, `#${bawah.clone().lerp(tanah, 0.55).getHexString()}`);
  grad.addColorStop(1, `#${tanah.getHexString()}`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 128);

  const tekstur = new THREE.CanvasTexture(kanvas);
  tekstur.mapping = THREE.EquirectangularReflectionMapping;
  tekstur.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const hasil = pmrem.fromEquirectangular(tekstur).texture;
  pmrem.dispose();
  tekstur.dispose();

  petaCache.set(kunci, hasil);
  return hasil;
};

/** SATU-SATUNYA tempat yang menyetel latar, kabut, peta lingkungan, dan
 *  pajanan. Dipanggil saat dunia siap, setiap perpindahan zona, dan setiap
 *  pergantian siang-malam — selalu lewat jalur yang sama, supaya keadaan saat
 *  pertama masuk tidak pernah berbeda dari keadaan setelah keluar-masuk
 *  Monas.
 *
 *  Catatan: worldBuilder dulu memasang peta lingkungannya SENDIRI (langit
 *  cyan-hijau jenuh) sesudah fungsi ini berjalan, sehingga peta teredam di
 *  sini langsung tertimpa saat dunia dibangun dan baru pulih setelah
 *  perpindahan zona pertama. Itulah sebabnya dunia terlihat menyilaukan di
 *  awal lalu "tiba-tiba bagus" setelah keluar dari Monas. */
export const terapkanTataRupa = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  malam: boolean,
  zona: Zona = 'park'
) => {
  const t = temaDunia(malam);
  const dalam = zona === 'museum' || zona === 'sanctum';

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = t.pajanan;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  if (dalam) {
    // Ruang tertutup: tidak ada kabut jarak, latar gelap netral.
    scene.background = new THREE.Color(RUANG[zona as 'museum' | 'sanctum'].latar);
    scene.fog = null;
  } else {
    scene.background = new THREE.Color(t.langitBawah);
    scene.fog = new THREE.FogExp2(t.kabut, t.kabutRapat);
  }

  scene.environment = buatPetaLingkungan(renderer, malam, zona);
  // environmentIntensity tersedia sejak three r163; dijaga agar pantulan
  // menambah kedalaman tanpa mencuci bayangan.
  (scene as any).environmentIntensity = dalam ? 0.55 : t.lingkunganKuat;
};

/* --------------------------------------------------------------------------
   Pencahayaan per zona.

   Sebelum ini, intensitas lampu ditulis ulang dengan angka tetap di EMPAT
   tempat berbeda (pembuatan dunia, pengalih zona, efek siang-malam, dan
   pembangun interior) sehingga nilai mana pun yang dipasang akan dibatalkan
   oleh blok berikutnya. Itu sebabnya warna dunia berubah sendiri setelah
   masuk-keluar Monas: jalur keluar memakai angka yang berbeda dari jalur
   awal. Semua sekarang lewat satu pintu di bawah ini.
   -------------------------------------------------------------------------- */

export type Zona = 'park' | 'peak' | 'museum' | 'sanctum';

export interface CahayaRuang {
  latar: number;
  ambien: number;
  ambienKuat: number;
  hemiAtas: number;
  hemiBawah: number;
  hemiKuat: number;
  /** Matahari dimatikan di ruang dalam. */
  matahariKuat: number;
}

export const RUANG: Record<'museum' | 'sanctum', CahayaRuang> = {
  museum: {
    latar: 0x1a1d24,
    ambien: 0xfff4e6,
    ambienKuat: 0.3,
    hemiAtas: 0xfff0dc,
    hemiBawah: 0x8d8579,
    hemiKuat: 0.35,
    matahariKuat: 0
  },
  sanctum: {
    latar: 0x121620,
    ambien: 0xfff6ea,
    ambienKuat: 0.35,
    hemiAtas: 0xffeed6,
    hemiBawah: 0x7e8794,
    hemiKuat: 0.4,
    matahariKuat: 0
  }
};

export interface LampuDunia {
  ambient?: THREE.AmbientLight | null;
  hemi?: THREE.HemisphereLight | null;
  sun?: THREE.DirectionalLight | null;
}

/** Satu-satunya tempat yang boleh menyetel intensitas lampu utama. */
export const terapkanCahaya = (zona: Zona, malam: boolean, lampu: LampuDunia) => {
  const dalam = zona === 'museum' ? RUANG.museum : zona === 'sanctum' ? RUANG.sanctum : null;
  const t = temaDunia(malam);

  const ambienKuat = dalam ? dalam.ambienKuat : t.ambienKuat;
  const ambienWarna = dalam ? dalam.ambien : t.ambien;
  const hemiKuat = dalam ? dalam.hemiKuat : t.hemiKuat;
  const hemiAtas = dalam ? dalam.hemiAtas : t.hemiAtas;
  const hemiBawah = dalam ? dalam.hemiBawah : t.hemiBawah;
  const sunKuat = dalam ? dalam.matahariKuat : t.matahariKuat;

  if (lampu.ambient) {
    lampu.ambient.intensity = ambienKuat;
    lampu.ambient.color.setHex(ambienWarna);
  }
  if (lampu.hemi) {
    lampu.hemi.intensity = hemiKuat;
    lampu.hemi.color.setHex(hemiAtas);
    lampu.hemi.groundColor.setHex(hemiBawah);
  }
  if (lampu.sun) {
    lampu.sun.intensity = sunKuat;
    lampu.sun.color.setHex(t.matahari);
  }
};
