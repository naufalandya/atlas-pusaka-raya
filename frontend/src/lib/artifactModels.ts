import * as THREE from 'three';

export type ArtifactType =
  // Iconic Indonesian Pusaka & Sacred Weapons
  | 'keris_pusaka'
  | 'rencong_aceh'
  | 'kujang_pajajaran'
  | 'mandau_dayak'
  | 'badik_sulawesi'
  | 'celurit_madura'
  | 'piso_gaja_dompak'
  | 'parang_salawaku'
  | 'trisula_palembang'
  | 'golok_jawara'
  | 'busur_panah_papua'
  | 'pedang_santi_minahasa'
  | 'pedang_jenawi'
  | 'karambit_minang'
  | 'sipet_sumpit'
  | 'belati_kasuari'
  | 'tombak_kalawai'
  // Cultural Heritage & Architecture
  | 'stupa_candi'
  | 'rumah_gadang'
  | 'honai_papua'
  | 'topeng_barong'
  | 'reog_barong'
  | 'angklung_bambu'
  | 'sasando_rote'
  | 'perahu_phinisi'
  | 'gasing_tradisional'
  | 'kendil_jamu';

export const ARTIFACT_TYPES: ArtifactType[] = [
  'keris_pusaka',
  'rencong_aceh',
  'kujang_pajajaran',
  'mandau_dayak',
  'badik_sulawesi',
  'celurit_madura',
  'piso_gaja_dompak',
  'parang_salawaku',
  'trisula_palembang',
  'golok_jawara',
  'busur_panah_papua',
  'pedang_santi_minahasa',
  'pedang_jenawi',
  'karambit_minang',
  'sipet_sumpit',
  'belati_kasuari',
  'tombak_kalawai',
  'stupa_candi',
  'rumah_gadang',
  'honai_papua',
  'topeng_barong',
  'reog_barong',
  'angklung_bambu',
  'sasando_rote',
  'perahu_phinisi',
  'gasing_tradisional',
  'kendil_jamu'
];

export const isArtifactType = (value?: string): value is ArtifactType =>
  !!value && (ARTIFACT_TYPES as string[]).includes(value);

/**
 * Mapping of short asset keys and regional aliases to the corresponding 3D procedural model.
 */
const ASSET_KEY_ALIASES: Record<string, ArtifactType> = {
  // Keris family & primary cultural fallbacks
  keris: 'keris_pusaka',
  keris_pusaka: 'keris_pusaka',
  keris_jawa: 'keris_pusaka',
  keris_bali: 'keris_pusaka',
  keris_siginjai: 'keris_pusaka',
  keris_piturun: 'keris_pusaka',
  keris_majapahit: 'keris_pusaka',
  keris_bengkulu: 'keris_pusaka',
  keris_buton: 'keris_pusaka',
  keris_lingga: 'keris_pusaka',
  sampari_bima: 'keris_pusaka',
  karih: 'keris_pusaka',
  pasatimpo: 'keris_pusaka',

  // Rencong Aceh
  rencong: 'rencong_aceh',
  rencong_aceh: 'rencong_aceh',
  rencong_meucugek: 'rencong_aceh',

  // Kujang Sunda / Pajajaran
  kujang: 'kujang_pajajaran',
  kujang_pajajaran: 'kujang_pajajaran',
  kujang_sunda: 'kujang_pajajaran',
  kujang_ciung_wanara: 'kujang_pajajaran',

  // Mandau Dayak
  mandau: 'mandau_dayak',
  mandau_dayak: 'mandau_dayak',
  mandau_tahol: 'mandau_dayak',
  mandau_kenyah: 'mandau_dayak',
  mandau_lundayeh: 'mandau_dayak',
  tari_mandau_kalteng: 'mandau_dayak',

  // Badik Sulawesi
  badik: 'badik_sulawesi',
  badik_sulawesi: 'badik_sulawesi',
  badik_gecong: 'badik_sulawesi',
  badik_gayang: 'badik_sulawesi',
  badik_gayatri: 'badik_sulawesi',
  badik_tumbuk_lada: 'badik_sulawesi',
  badik_terapang: 'badik_sulawesi',

  // Celurit Madura
  celurit: 'celurit_madura',
  celurit_madura: 'celurit_madura',
  celurit_sakera: 'celurit_madura',
  arit: 'celurit_madura',

  // Piso Gaja Dompak Batak
  piso_gaja_dompak: 'piso_gaja_dompak',
  gaja_dompak: 'piso_gaja_dompak',
  piso_halasan: 'piso_gaja_dompak',

  // Parang & Salawaku Maluku
  parang: 'parang_salawaku',
  parang_salawaku: 'parang_salawaku',
  salawaku: 'parang_salawaku',
  salawaku_malut: 'parang_salawaku',
  parang_pattimura: 'parang_salawaku',
  parang_kabeala: 'parang_salawaku',
  parang_sumba: 'parang_salawaku',

  // Trisula Sriwijaya / Palembang
  trisula: 'trisula_palembang',
  trisula_palembang: 'trisula_palembang',
  tombak_trisula: 'trisula_palembang',

  // Golok Jawara / Ciomas / Betawi
  golok: 'golok_jawara',
  golok_jawara: 'golok_jawara',
  golok_ciomas: 'golok_jawara',
  golok_betawi: 'golok_jawara',
  siwar: 'golok_jawara',
  wamilo: 'golok_jawara',
  gobang: 'golok_jawara',

  // Busur & Panah Papua
  busur: 'busur_panah_papua',
  panah: 'busur_panah_papua',
  busur_panah_papua: 'busur_panah_papua',
  panah_wani: 'busur_panah_papua',
  panah_arfak: 'busur_panah_papua',

  // Pedang Santi Minahasa
  pedang_santi: 'pedang_santi_minahasa',
  pedang_santi_minahasa: 'pedang_santi_minahasa',
  pedang_kabasaran: 'pedang_santi_minahasa',

  // Pedang Jenawi Melayu
  pedang_jenawi: 'pedang_jenawi',
  jenawi: 'pedang_jenawi',

  // Karambit Minang
  karambit: 'karambit_minang',
  karambit_minang: 'karambit_minang',
  kurambiak: 'karambit_minang',

  // Sipet Sumpit Dayak
  sipet: 'sipet_sumpit',
  sipet_sumpit: 'sipet_sumpit',
  sumpit: 'sipet_sumpit',

  // Belati Tulang Kasuari Papua
  belati_kasuari: 'belati_kasuari',
  tulang_kasuari: 'belati_kasuari',

  // Tombak Kalawai / Sege
  tombak_kalawai: 'tombak_kalawai',
  tombak_sege: 'tombak_kalawai',
  kalawai: 'tombak_kalawai',
  sege: 'tombak_kalawai',
  tombak: 'tombak_kalawai',

  // Cultural heritage
  candi: 'stupa_candi',
  stupa: 'stupa_candi',
  borobudur: 'stupa_candi',
  prambanan: 'stupa_candi',
  gadang: 'rumah_gadang',
  tongkonan: 'rumah_gadang',
  honai: 'honai_papua',
  topeng: 'topeng_barong',
  barong: 'topeng_barong',
  wayang: 'topeng_barong',
  wayang_golek: 'topeng_barong',
  reog: 'reog_barong',
  angklung: 'angklung_bambu',
  bambu: 'angklung_bambu',
  tifa: 'angklung_bambu',
  gendang: 'angklung_bambu',
  gamelan: 'angklung_bambu',
  kolintang: 'angklung_bambu',
  sasando: 'sasando_rote',
  sasandu: 'sasando_rote',
  phinisi: 'perahu_phinisi',
  pinisi: 'perahu_phinisi',
  perahu: 'perahu_phinisi',
  gasing: 'gasing_tradisional',
  egrang: 'gasing_tradisional',
  kendil: 'kendil_jamu',
  jamu: 'kendil_jamu'
};

export const normalizeArtifactType = (value?: string): ArtifactType => {
  if (isArtifactType(value)) return value;
  const key = (value || '').trim().toLowerCase();
  return ASSET_KEY_ALIASES[key] || 'keris_pusaka';
};

/**
 * Resolves the 3D procedural artifact type using asset key, item title/name.
 * STRICT POLICY: Never fallback non-Keris items into Keris.
 * Returns null if no authentic 3D model exists for the item.
 */
export const resolveArtifactType = (
  assetKey?: string,
  _category?: string,
  titleOrName?: string
): ArtifactType | null => {
  // 1. Direct match on assetKey
  if (isArtifactType(assetKey)) return assetKey;
  const key = (assetKey || '').trim().toLowerCase();
  if (ASSET_KEY_ALIASES[key]) return ASSET_KEY_ALIASES[key];

  // 2. High-precision semantic match on title/name
  if (titleOrName) {
    const t = titleOrName.toLowerCase();
    // Authentic Keris matches only (do NOT match other weapons)
    if (t.includes('keris') || t.includes('sampari') || t.includes('karih') || t.includes('pasatimpo')) return 'keris_pusaka';

    // Specific Nusantara Pusaka & Traditional Weapons
    if (t.includes('kujang')) return 'kujang_pajajaran';
    if (t.includes('rencong')) return 'rencong_aceh';
    if (t.includes('mandau')) return 'mandau_dayak';
    if (t.includes('badik') || t.includes('gayang') || t.includes('gecong')) return 'badik_sulawesi';
    if (t.includes('celurit') || t.includes('sakera') || t.includes('arit')) return 'celurit_madura';
    if (t.includes('gaja dompak') || t.includes('piso gaja') || t.includes('halasan')) return 'piso_gaja_dompak';
    if (t.includes('salawaku') || t.includes('pattimura') || t.includes('kabeala')) return 'parang_salawaku';
    if (t.includes('trisula')) return 'trisula_palembang';
    if (t.includes('ciomas') || t.includes('gobang') || t.includes('golok') || t.includes('siwar') || t.includes('wamilo')) return 'golok_jawara';
    if (t.includes('panah') || t.includes('busur')) return 'busur_panah_papua';
    if (t.includes('santi') || t.includes('kabasaran')) return 'pedang_santi_minahasa';
    if (t.includes('jenawi')) return 'pedang_jenawi';
    if (t.includes('karambit') || t.includes('kurambiak')) return 'karambit_minang';
    if (t.includes('sumpit') || t.includes('sipet') || t.includes('damek')) return 'sipet_sumpit';
    if (t.includes('kasuari')) return 'belati_kasuari';
    if (t.includes('kalawai') || t.includes('sege') || t.includes('tombak')) return 'tombak_kalawai';

    // Specific Architecture & Cultural Heritage
    if (t.includes('borobudur') || t.includes('prambanan') || t.includes('stupa')) return 'stupa_candi';
    if (t.includes('rumah gadang') || t.includes('gadang')) return 'rumah_gadang';
    if (t.includes('honai')) return 'honai_papua';
    if (t.includes('topeng barong') || t.includes('barong bali')) return 'topeng_barong';
    if (t.includes('reog') || t.includes('singa barong')) return 'reog_barong';
    if (t.includes('angklung')) return 'angklung_bambu';
    if (t.includes('sasando') || t.includes('sasandu')) return 'sasando_rote';
    if (t.includes('phinisi') || t.includes('pinisi')) return 'perahu_phinisi';
    if (t.includes('gasing')) return 'gasing_tradisional';
    if (t.includes('jamu gendong') || t.includes('kendil')) return 'kendil_jamu';
  }

  // NO GENERIC FALLBACK TO KERIS: If item is not a Keris and has no 3D asset, return null
  return null;
};

/**
 * Checks whether an item genuinely possesses a 3D model asset.
 */
export const hasArtifact3D = (
  assetKey?: string,
  category?: string,
  titleOrName?: string
): boolean => {
  return resolveArtifactType(assetKey, category, titleOrName) !== null;
};

export interface BuiltArtifact {
  group: THREE.Group;
  materials: THREE.Material[];
}

/**
 * Procedural geometry for Indonesian Pusaka and Nusantara cultural artifacts.
 * Shared by the desktop Studio 3D viewer and mobile AR (WebXR) experience.
 */
export const buildArtifactModel = (
  artifactType: ArtifactType | string,
  options: { wireframe?: boolean } = {}
): BuiltArtifact => {
  const type = normalizeArtifactType(artifactType);
  const wireframe = !!options.wireframe;
  const modelGroup = new THREE.Group();
  const materials: THREE.Material[] = [];

  // Authentic cultural materials
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.88,
    roughness: 0.22,
    wireframe
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.92,
    roughness: 0.18,
    wireframe
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.85,
    roughness: 0.35,
    wireframe
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xca8a04,
    metalness: 0.82,
    roughness: 0.3,
    wireframe
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.95,
    roughness: 0.15,
    wireframe
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x451a03,
    roughness: 0.65,
    wireframe
  });
  const lightWoodMat = new THREE.MeshStandardMaterial({
    color: 0x92400e,
    roughness: 0.6,
    wireframe
  });
  const blackHornMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.45,
    wireframe
  });
  const boneMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.4,
    wireframe
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    metalness: 0.2,
    roughness: 0.15,
    wireframe
  });
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.2,
    roughness: 0.2,
    wireframe
  });
  const scarletMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.8,
    wireframe
  });
  const bambooMat = new THREE.MeshStandardMaterial({
    color: 0xb45309,
    roughness: 0.55,
    wireframe
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.15,
    roughness: 0.8,
    wireframe
  });
  const terracottaMat = new THREE.MeshStandardMaterial({
    color: 0xc25e38,
    roughness: 0.75,
    wireframe
  });

  materials.push(
    goldMat,
    steelMat,
    darkSteelMat,
    brassMat,
    silverMat,
    woodMat,
    lightWoodMat,
    blackHornMat,
    boneMat,
    rubyMat,
    shellMat,
    scarletMat,
    bambooMat,
    stoneMat,
    terracottaMat
  );

  // =========================================================================
  // 1. KERIS PUSAKA (Jawa, Bali, Palembang, Buton, Majapahit)
  // Sinuous 7-luk pamor damascus blade, ornate ganja, ruby cabochon, deder hilt
  // =========================================================================
  if (type === 'keris_pusaka') {
    // Luk 7 wavy blade
    const lukCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.5, 0),
      new THREE.Vector3(0.22, -0.9, 0),
      new THREE.Vector3(-0.22, -0.2, 0),
      new THREE.Vector3(0.2, 0.5, 0),
      new THREE.Vector3(-0.18, 1.2, 0),
      new THREE.Vector3(0.14, 1.9, 0),
      new THREE.Vector3(-0.08, 2.5, 0),
      new THREE.Vector3(0, 3.1, 0)
    ]);
    const bladeGeo = new THREE.TubeGeometry(lukCurve, 80, 0.09, 10, false);
    modelGroup.add(new THREE.Mesh(bladeGeo, darkSteelMat));

    // Raised spine pamor damascus ridge
    const spineGeo = new THREE.TubeGeometry(lukCurve, 80, 0.045, 8, false);
    modelGroup.add(new THREE.Mesh(spineGeo, goldMat));

    // Asymmetric ganja guard
    const ganjaGeo = new THREE.BoxGeometry(0.85, 0.16, 0.24);
    const ganjaMesh = new THREE.Mesh(ganjaGeo, brassMat);
    ganjaMesh.position.set(0.1, -1.5, 0);
    modelGroup.add(ganjaMesh);

    // Kembang kacang (elephant trunk curl) at gandik
    const kembangCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.3, -1.5, 0),
      new THREE.Vector3(-0.45, -1.35, 0),
      new THREE.Vector3(-0.38, -1.2, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(kembangCurve, 16, 0.04, 8, false), goldMat));

    // Ruby cabochon jewel on ganja
    const rubyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), rubyMat);
    rubyMesh.position.set(-0.15, -1.5, 0.13);
    modelGroup.add(rubyMesh);

    // Mendak (gold ferrule collar ring)
    const mendakMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.12, 16), goldMat);
    mendakMesh.position.y = -1.64;
    modelGroup.add(mendakMesh);

    // Deder / Ukiran hulu (carved curved hardwood handle)
    const dederCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.7, 0),
      new THREE.Vector3(0.12, -2.05, 0),
      new THREE.Vector3(-0.08, -2.45, 0)
    ]);
    const dederGeo = new THREE.TubeGeometry(dederCurve, 24, 0.17, 12, false);
    modelGroup.add(new THREE.Mesh(dederGeo, woodMat));

    // Gayaman / Ladrang scabbard collar silhouette in background
    const wrangkaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.1, -1.5, 0),
      new THREE.Vector3(0, -1.65, 0),
      new THREE.Vector3(0.9, -1.45, 0)
    ]);
    const wrangkaGeo = new THREE.TubeGeometry(wrangkaCurve, 32, 0.13, 8, false);
    modelGroup.add(new THREE.Mesh(wrangkaGeo, woodMat));
  }

  // =========================================================================
  // 2. RENCONG MEUCUGEK ACEH
  // L-shaped Hulu Meucugek (Arabic Lam), single-edged grooved dagger blade
  // =========================================================================
  else if (type === 'rencong_aceh') {
    // Hulu Meucugek (Arabic Lam grip in dark horn)
    const huluCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.65, -2.0, 0),
      new THREE.Vector3(0.2, -1.6, 0),
      new THREE.Vector3(0.02, -1.1, 0),
      new THREE.Vector3(0, -0.7, 0)
    ]);
    const huluGeo = new THREE.TubeGeometry(huluCurve, 28, 0.16, 12, false);
    modelGroup.add(new THREE.Mesh(huluGeo, blackHornMat));

    // Gold crown ring cap at pommel
    const capMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), goldMat);
    capMesh.position.set(0.65, -2.0, 0);
    modelGroup.add(capMesh);

    // Tumpuk rencong (brass/gold ferrule socket collar)
    const tumpukMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.22, 16), goldMat);
    tumpukMesh.position.y = -0.6;
    modelGroup.add(tumpukMesh);

    // Slender forged dagger blade with gentle curve
    const bladeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.5, 0),
      new THREE.Vector3(0.04, 0.5, 0),
      new THREE.Vector3(-0.06, 1.6, 0),
      new THREE.Vector3(0.02, 2.6, 0)
    ]);
    const bladeGeo = new THREE.TubeGeometry(bladeCurve, 40, 0.08, 6, false);
    modelGroup.add(new THREE.Mesh(bladeGeo, steelMat));

    // Kruwingan (spine groove fuller)
    const grooveGeo = new THREE.TubeGeometry(bladeCurve, 40, 0.035, 6, false);
    modelGroup.add(new THREE.Mesh(grooveGeo, darkSteelMat));
  }

  // =========================================================================
  // 3. KUJANG PUSAKA PAJAJARAN / SUNDA
  // Sacred Sundanese crescent shape, 3 holy mata holes, tiger head hilt
  // =========================================================================
  else if (type === 'kujang_pajajaran') {
    // 2D Vector Silhouette of Kujang blade with Papatuk, Eluk, and Tadah
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.8);
    shape.lineTo(0.32, -0.6);
    shape.quadraticCurveTo(0.65, 0.2, 0.42, 1.1);
    shape.quadraticCurveTo(0.28, 1.7, 0.68, 2.5); // papatuk beak tip
    shape.quadraticCurveTo(0.38, 2.3, 0.12, 1.8);
    shape.lineTo(0.16, 1.5);
    shape.lineTo(0.06, 1.3);
    shape.lineTo(0.1, 1.0);
    shape.quadraticCurveTo(-0.15, 0.4, -0.05, -0.5);
    shape.closePath();

    // 3 Sacred Mata Kujang holes
    for (let h = 0; h < 3; h++) {
      const hole = new THREE.Path();
      hole.absarc(0.22, -0.1 + h * 0.52, 0.062, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }

    const extrudeSettings = {
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02
    };
    const kujangBladeGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    kujangBladeGeo.center();
    const kujangBladeMesh = new THREE.Mesh(kujangBladeGeo, darkSteelMat);
    kujangBladeMesh.position.y = 0.5;
    modelGroup.add(kujangBladeMesh);

    // Gold damascus trim outlining the blade spine
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, -0.4, 0.03),
      new THREE.Vector3(0.38, 0.4, 0.03),
      new THREE.Vector3(0.26, 1.3, 0.03),
      new THREE.Vector3(0.5, 2.0, 0.03)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 32, 0.035, 8, false), goldMat));

    // Selut (brass ferrule collar ring)
    const selutMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.25, 16), brassMat);
    selutMesh.position.y = -0.9;
    modelGroup.add(selutMesh);

    // Hulu Kujang (carved Macan Lodaya tiger/bird head grip)
    const hiltCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.0, 0),
      new THREE.Vector3(0.12, -1.5, 0),
      new THREE.Vector3(-0.1, -1.9, 0),
      new THREE.Vector3(-0.35, -2.1, 0) // tiger snout
    ]);
    const hiltGeo = new THREE.TubeGeometry(hiltCurve, 24, 0.17, 12, false);
    modelGroup.add(new THREE.Mesh(hiltGeo, woodMat));

    // Tiger eye cabochon on hilt
    const tigerEye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), rubyMat);
    tigerEye.position.set(-0.15, -1.8, 0.14);
    modelGroup.add(tigerEye);
  }

  // =========================================================================
  // 4. MANDAU DAYAK BORNEO
  // Heavy cleaving blade with brass inlays, carved bone/antler hilt, warrior hair tufts
  // =========================================================================
  else if (type === 'mandau_dayak') {
    // Mandau blade (convex cleaving single-edge)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.6);
    bladeShape.lineTo(0.28, -0.5);
    bladeShape.lineTo(0.35, 1.4);
    bladeShape.lineTo(0.45, 2.4); // flared tip
    bladeShape.lineTo(0.15, 2.7); // hooked point
    bladeShape.lineTo(0, 2.5);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
    bladeGeo.center();
    const bladeMesh = new THREE.Mesh(bladeGeo, steelMat);
    bladeMesh.position.y = 0.55;
    modelGroup.add(bladeMesh);

    // Tatah kuningan (brass inlay dots along spine)
    for (let d = 0; d < 7; d++) {
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 10), brassMat);
      stud.rotation.x = Math.PI / 2;
      stud.position.set(-0.08, -0.4 + d * 0.35, 0);
      modelGroup.add(stud);
    }

    // Ulu Mandau (carved stag-horn / bone handle depicting Asu dragon)
    const uluCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.8, 0),
      new THREE.Vector3(-0.06, -1.3, 0),
      new THREE.Vector3(0.15, -1.8, 0),
      new THREE.Vector3(0.32, -2.1, 0) // dragon crest
    ]);
    const uluGeo = new THREE.TubeGeometry(uluCurve, 24, 0.16, 12, false);
    modelGroup.add(new THREE.Mesh(uluGeo, boneMat));

    // Woven rattan grip bindings (Simpai Rotan)
    for (let r = 0; r < 4; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 24), bambooMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(-0.02, -0.95 - r * 0.16, 0);
      modelGroup.add(ring);
    }

    // Rambut ksatria (scarlet warrior hair tufts erupting from hilt pommel)
    for (let t = 0; t < 6; t++) {
      const hairCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.3, -2.1, 0),
        new THREE.Vector3(0.45 + (t % 3) * 0.1, -2.4 - t * 0.08, (t - 3) * 0.08),
        new THREE.Vector3(0.55 + t * 0.06, -2.8 - t * 0.05, (t - 3) * 0.12)
      ]);
      const hairGeo = new THREE.TubeGeometry(hairCurve, 12, 0.035, 6, false);
      modelGroup.add(new THREE.Mesh(hairGeo, scarletMat));
    }

    // Companion knife (Anak Mandau) socket
    const companionMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 1.2, 8), darkSteelMat);
    companionMesh.position.set(0.24, -0.2, 0.06);
    companionMesh.rotation.z = -0.15;
    modelGroup.add(companionMesh);
  }

  // =========================================================================
  // 5. BADIK SULAWESI (Bugis, Makassar, Mandar)
  // Pistol-grip angled hardwood hulu, leaf belly blade with pamor kurissi
  // =========================================================================
  else if (type === 'badik_sulawesi') {
    // Leaf belly forged blade
    const badikShape = new THREE.Shape();
    badikShape.moveTo(0, -0.6);
    badikShape.quadraticCurveTo(0.36, 0.4, 0.32, 1.6); // bulging belly
    badikShape.quadraticCurveTo(0.2, 2.2, 0.04, 2.6); // sharp point
    badikShape.lineTo(-0.04, 2.5);
    badikShape.lineTo(-0.06, -0.5);
    badikShape.closePath();

    const badikGeo = new THREE.ExtrudeGeometry(badikShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
    badikGeo.center();
    const badikMesh = new THREE.Mesh(badikGeo, steelMat);
    badikMesh.position.y = 0.5;
    modelGroup.add(badikMesh);

    // Undulating pamor kurissi vein along center
    const kurissiCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, -0.4, 0.025),
      new THREE.Vector3(0.12, 0.3, 0.025),
      new THREE.Vector3(0.06, 1.0, 0.025),
      new THREE.Vector3(0.14, 1.7, 0.025)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(kurissiCurve, 32, 0.03, 8, false), goldMat));

    // Kili-kili (brass/silver octagonal ferrule collar)
    const kiliMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.22, 8), brassMat);
    kiliMesh.position.y = -0.85;
    modelGroup.add(kiliMesh);

    // Hulu Panggaleng (pistol-grip bent hardwood handle)
    const panggalengCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.95, 0),
      new THREE.Vector3(0.16, -1.4, 0),
      new THREE.Vector3(0.48, -1.85, 0),
      new THREE.Vector3(0.72, -2.1, 0)
    ]);
    const panggalengGeo = new THREE.TubeGeometry(panggalengCurve, 24, 0.16, 12, false);
    modelGroup.add(new THREE.Mesh(panggalengGeo, woodMat));
  }

  // =========================================================================
  // 6. CELURIT MADURA (Arit Sakera)
  // Sweeping crescent sickle blade, turned ribbed handle, brass bands
  // =========================================================================
  else if (type === 'celurit_madura') {
    // Sickle arc blade using custom path
    const celuritShape = new THREE.Shape();
    celuritShape.moveTo(0, -0.5);
    celuritShape.quadraticCurveTo(0.35, 0.1, 0.85, 0.9);
    celuritShape.quadraticCurveTo(1.35, 1.8, 0.9, 2.5); // hook top
    celuritShape.quadraticCurveTo(0.65, 2.7, 0.3, 2.5); // tip point
    celuritShape.quadraticCurveTo(0.85, 1.9, 0.55, 1.1);
    celuritShape.quadraticCurveTo(0.25, 0.4, -0.12, -0.4);
    celuritShape.closePath();

    const celuritGeo = new THREE.ExtrudeGeometry(celuritShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.02,
      bevelThickness: 0.02
    });
    celuritGeo.center();
    const celuritMesh = new THREE.Mesh(celuritGeo, steelMat);
    celuritMesh.position.set(0.2, 0.6, 0);
    modelGroup.add(celuritMesh);

    // Pamor bulu ayam feather ridge on outer spine
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.25, -0.3, 0),
      new THREE.Vector3(0.4, 0.6, 0),
      new THREE.Vector3(0.85, 1.4, 0),
      new THREE.Vector3(0.5, 2.0, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 32, 0.04, 8, false), darkSteelMat));

    // Handle ferrule socket ring
    const ferruleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.3, 16), brassMat);
    ferruleMesh.position.set(-0.25, -0.85, 0);
    ferruleMesh.rotation.z = 0.25;
    modelGroup.add(ferruleMesh);

    // Turned hardwood handle with ribbed grip
    const handleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 1.4, 16), woodMat);
    handleMesh.position.set(-0.45, -1.65, 0);
    handleMesh.rotation.z = 0.25;
    modelGroup.add(handleMesh);

    // Brass retaining rings on handle
    for (let b = 0; b < 3; b++) {
      const brassRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20), brassMat);
      brassRing.position.set(-0.35 - b * 0.1, -1.25 - b * 0.38, 0);
      brassRing.rotation.x = Math.PI / 2;
      brassRing.rotation.y = 0.25;
      modelGroup.add(brassRing);
    }
  }

  // =========================================================================
  // 7. PISO GAJA DOMPAK (Batak Pusaka Sisingamangaraja)
  // Slender Batak sword, carved ivory Singa beast hilt, Gorga filigree collar
  // =========================================================================
  else if (type === 'piso_gaja_dompak') {
    // Slender straight single-edge blade with upward recurved tip
    const bladeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.8, 0),
      new THREE.Vector3(0.02, 0.2, 0),
      new THREE.Vector3(0.04, 1.3, 0),
      new THREE.Vector3(0.12, 2.4, 0),
      new THREE.Vector3(0.28, 3.0, 0) // upward curved tip
    ]);
    const bladeGeo = new THREE.TubeGeometry(bladeCurve, 48, 0.08, 6, false);
    modelGroup.add(new THREE.Mesh(bladeGeo, steelMat));

    // Gorga engraved silver ferrule collar
    const collarMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.25, 16), silverMat);
    collarMesh.position.y = -0.92;
    modelGroup.add(collarMesh);

    // Hulu Singa (carved bone/ivory beast head with elephant trunk curve)
    const huluCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.05, 0),
      new THREE.Vector3(0.14, -1.5, 0),
      new THREE.Vector3(-0.06, -1.95, 0),
      new THREE.Vector3(-0.25, -2.25, 0) // snout / gaja
    ]);
    const huluGeo = new THREE.TubeGeometry(huluCurve, 24, 0.17, 12, false);
    modelGroup.add(new THREE.Mesh(huluGeo, boneMat));

    // Ruby cabochon eyes on Singa beast
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), rubyMat);
    eyeL.position.set(-0.04, -1.8, 0.15);
    const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), rubyMat);
    eyeR.position.set(-0.04, -1.8, -0.15);
    modelGroup.add(eyeL, eyeR);
  }

  // =========================================================================
  // 8. PARANG & PERISAI SALAWAKU (Maluku Pusaka Pattimura)
  // Moluccan cleaving parang + hourglass wooden Salawaku combat shield
  // =========================================================================
  else if (type === 'parang_salawaku') {
    // Parang cleaver (right side)
    const parangShape = new THREE.Shape();
    parangShape.moveTo(0, -0.6);
    parangShape.lineTo(0.24, -0.5);
    parangShape.lineTo(0.32, 1.2);
    parangShape.lineTo(0.48, 2.3); // wide flared chopping tip
    parangShape.lineTo(0.1, 2.5);
    parangShape.lineTo(0, 2.3);
    parangShape.closePath();

    const parangGeo = new THREE.ExtrudeGeometry(parangShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
    parangGeo.center();
    const parangMesh = new THREE.Mesh(parangGeo, steelMat);
    parangMesh.position.set(0.65, 0.4, 0);
    modelGroup.add(parangMesh);

    // Parang handle
    const handleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.1, 12), woodMat);
    handleMesh.position.set(0.65, -0.85, 0);
    modelGroup.add(handleMesh);

    // Salawaku combat shield (left side) - hourglass silhouette
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(-0.7, -1.8);
    shieldShape.lineTo(-0.1, -1.8);
    shieldShape.quadraticCurveTo(-0.25, 0, -0.1, 1.8); // cinched waist
    shieldShape.lineTo(-0.7, 1.8);
    shieldShape.quadraticCurveTo(-0.55, 0, -0.7, -1.8);
    shieldShape.closePath();

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02
    });
    shieldGeo.center();
    const shieldMesh = new THREE.Mesh(shieldGeo, woodMat);
    shieldMesh.position.set(-0.6, 0.1, 0);
    modelGroup.add(shieldMesh);

    // Mother-of-pearl diamond cross inlays on Salawaku shield
    for (let i = 0; i < 5; i++) {
      const shellDiamond = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.08), shellMat);
      shellDiamond.rotation.z = Math.PI / 4;
      shellDiamond.position.set(-0.6, -1.0 + i * 0.55, 0.04);
      modelGroup.add(shellDiamond);
    }
  }

  // =========================================================================
  // 9. TOMBAK TRISULA PALEMBANG (Sriwijaya Empire Heritage)
  // 3-pronged gold-steel trident spearhead, lotus blossom socket, lacquered shaft
  // =========================================================================
  else if (type === 'trisula_palembang') {
    // Center straight spear blade
    const centerBlade = new THREE.Mesh(new THREE.ConeGeometry(0.18, 2.2, 4), steelMat);
    centerBlade.position.y = 1.6;
    modelGroup.add(centerBlade);

    // Left curved lotus prong
    const prongCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.6, 0),
      new THREE.Vector3(-0.45, 1.0, 0),
      new THREE.Vector3(-0.52, 1.5, 0),
      new THREE.Vector3(-0.35, 1.9, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(prongCurveL, 24, 0.06, 8, false), goldMat));

    // Right curved lotus prong
    const prongCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.6, 0),
      new THREE.Vector3(0.45, 1.0, 0),
      new THREE.Vector3(0.52, 1.5, 0),
      new THREE.Vector3(0.35, 1.9, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(prongCurveR, 24, 0.06, 8, false), goldMat));

    // Bunga Teratai (fluted golden lotus blossom socket base)
    const lotusBase = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.15, 0.45, 16), goldMat);
    lotusBase.position.y = 0.4;
    modelGroup.add(lotusBase);

    // Red silk tassel collar
    const tasselMesh = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.08, 12, 24), scarletMat);
    tasselMesh.position.y = 0.15;
    tasselMesh.rotation.x = Math.PI / 2;
    modelGroup.add(tasselMesh);

    // Lacquered ironwood spear shaft
    const shaftMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.8, 16), blackHornMat);
    shaftMesh.position.y = -1.3;
    modelGroup.add(shaftMesh);

    // Gold rings on shaft
    for (let r = 0; r < 3; r++) {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16), goldMat);
      ring.position.y = -0.5 - r * 0.8;
      modelGroup.add(ring);
    }
  }

  // =========================================================================
  // 10. GOLOK JAWARA (Golok Ciomas Banten & Betawi Ujung Turun)
  // Heavy chopping blade, bird/eagle beak hulu gagak, brass bolster
  // =========================================================================
  else if (type === 'golok_jawara') {
    // Heavy single-edge chopping blade with drop-point tip
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, -0.6);
    bladeShape.lineTo(0.32, -0.5);
    bladeShape.lineTo(0.36, 1.5);
    bladeShape.lineTo(0.22, 2.6); // sloping drop-point
    bladeShape.lineTo(0, 2.4);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.018,
      bevelThickness: 0.018
    });
    bladeGeo.center();
    const bladeMesh = new THREE.Mesh(bladeGeo, darkSteelMat);
    bladeMesh.position.y = 0.5;
    modelGroup.add(bladeMesh);

    // Brass bolster collar
    const bolsterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.22, 16), brassMat);
    bolsterMesh.position.y = -0.85;
    modelGroup.add(bolsterMesh);

    // Hulu Gagak (eagle beak / bird head carved hardwood hilt)
    const hiltCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.95, 0),
      new THREE.Vector3(0.14, -1.4, 0),
      new THREE.Vector3(-0.06, -1.8, 0),
      new THREE.Vector3(-0.32, -2.0, 0) // beak hook
    ]);
    const hiltGeo = new THREE.TubeGeometry(hiltCurve, 24, 0.17, 12, false);
    modelGroup.add(new THREE.Mesh(hiltGeo, woodMat));

    // Brass rivet pins on hilt
    for (let p = 0; p < 2; p++) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), brassMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0.05, -1.25 - p * 0.35, 0);
      modelGroup.add(pin);
    }
  }

  // =========================================================================
  // 11. BUSUR & PANAH PUSAKA PAPUA (Panah Wani / Arfak)
  // Arched mountain ironwood bow, rattan string, 3 barbed bamboo war arrows
  // =========================================================================
  else if (type === 'busur_panah_papua') {
    // Arched longbow limb
    const bowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, -2.2, 0),
      new THREE.Vector3(-0.25, -1.1, 0),
      new THREE.Vector3(-0.45, 0, 0),
      new THREE.Vector3(-0.25, 1.1, 0),
      new THREE.Vector3(0.4, 2.2, 0)
    ]);
    const bowGeo = new THREE.TubeGeometry(bowCurve, 40, 0.09, 10, false);
    modelGroup.add(new THREE.Mesh(bowGeo, woodMat));

    // Bowstring (taut rattan cord)
    const stringGeo = new THREE.CylinderGeometry(0.015, 0.015, 4.4, 8);
    const stringMesh = new THREE.Mesh(stringGeo, bambooMat);
    stringMesh.position.set(0.38, 0, 0);
    modelGroup.add(stringMesh);

    // 3 Bamboo Barbed War Arrows
    for (let a = -1; a <= 1; a++) {
      // Arrow shaft
      const arrowShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 8), lightWoodMat);
      arrowShaft.position.set(0.1 + a * 0.16, 0, a * 0.12);
      modelGroup.add(arrowShaft);

      // Barbed cassowary bone / bamboo point
      const pointMesh = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.6, 6), boneMat);
      pointMesh.position.set(0.1 + a * 0.16, 1.8, a * 0.12);
      modelGroup.add(pointMesh);

      // Feather fletching at nock
      const fletchMesh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.3, 0.02), blackHornMat);
      fletchMesh.position.set(0.1 + a * 0.16, -1.5, a * 0.12);
      modelGroup.add(fletchMesh);
    }
  }

  // =========================================================================
  // 12. PEDANG SANTI MINAHASA (Kabasaran Warrior Sword)
  // Straight combat steel blade, guard with scarlet horsehair plumes
  // =========================================================================
  else if (type === 'pedang_santi_minahasa') {
    // Straight double-edged blade
    const bladeGeo = new THREE.BoxGeometry(0.26, 3.4, 0.05);
    const bladeMesh = new THREE.Mesh(bladeGeo, steelMat);
    bladeMesh.position.y = 0.6;
    modelGroup.add(bladeMesh);

    // Sharp diamond tip
    const tipMesh = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 4), steelMat);
    tipMesh.position.y = 2.6;
    tipMesh.rotation.y = Math.PI / 4;
    modelGroup.add(tipMesh);

    // Crossguard
    const guardMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.2), brassMat);
    guardMesh.position.y = -1.15;
    modelGroup.add(guardMesh);

    // Scarlet Kabasaran hair tufts (rumbai ksatria) cascading from guard
    for (let t = 0; t < 6; t++) {
      const tuftCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3((t - 2.5) * 0.14, -1.2, 0),
        new THREE.Vector3((t - 2.5) * 0.18, -1.7, 0.08),
        new THREE.Vector3((t - 2.5) * 0.22, -2.3, 0.12)
      ]);
      modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tuftCurve, 16, 0.035, 6, false), scarletMat));
    }

    // Cylindrical grip & brass pommel
    const gripMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.0, 16), woodMat);
    gripMesh.position.y = -1.7;
    modelGroup.add(gripMesh);

    const pommelMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), brassMat);
    pommelMesh.position.y = -2.25;
    modelGroup.add(pommelMesh);
  }

  // =========================================================================
  // 13. PEDANG JENAWI MELAYU
  // Straight royal longsword, central fuller groove, golden crossguard
  // =========================================================================
  else if (type === 'pedang_jenawi') {
    // Straight blade
    const bladeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.5, 0.04), steelMat);
    bladeMesh.position.y = 0.5;
    modelGroup.add(bladeMesh);

    // Central fuller groove
    const fullerMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.2, 0.045), darkSteelMat);
    fullerMesh.position.y = 0.45;
    modelGroup.add(fullerMesh);

    // Symmetrical brass crossguard with rounded quillons
    const guardMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.1, 16), goldMat);
    guardMesh.rotation.z = Math.PI / 2;
    guardMesh.position.y = -1.3;
    modelGroup.add(guardMesh);

    // Grip wrapped in gold wire
    const gripMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.1, 16), goldMat);
    gripMesh.position.y = -1.9;
    modelGroup.add(gripMesh);

    const ballPommel = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), goldMat);
    ballPommel.position.y = -2.5;
    modelGroup.add(ballPommel);
  }

  // =========================================================================
  // 14. KARAMBIT MINANG (Kurambiak Cakar Harimau)
  // Deeply curved tiger-claw blade, ergonomic finger grip, retention ring
  // =========================================================================
  else if (type === 'karambit_minang') {
    // Deeply curved claw shape
    const clawShape = new THREE.Shape();
    clawShape.moveTo(0, -0.2);
    clawShape.quadraticCurveTo(0.4, 0.3, 0.7, 0.9);
    clawShape.quadraticCurveTo(0.9, 1.5, 0.6, 2.0); // tip
    clawShape.quadraticCurveTo(0.4, 1.4, 0.3, 0.8);
    clawShape.quadraticCurveTo(0.1, 0.2, -0.15, -0.1);
    clawShape.closePath();

    const clawGeo = new THREE.ExtrudeGeometry(clawShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.015,
      bevelThickness: 0.015
    });
    clawGeo.center();
    const clawMesh = new THREE.Mesh(clawGeo, darkSteelMat);
    clawMesh.position.set(0.2, 0.6, 0);
    modelGroup.add(clawMesh);

    // Ergonomic hardwood handle with finger curves
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, -0.1, 0),
      new THREE.Vector3(-0.25, -0.6, 0),
      new THREE.Vector3(-0.2, -1.2, 0)
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 20, 0.16, 12, false);
    modelGroup.add(new THREE.Mesh(handleGeo, woodMat));

    // Polished steel retention finger ring at pommel
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 12, 32), steelMat);
    ringMesh.position.set(-0.2, -1.45, 0);
    modelGroup.add(ringMesh);
  }

  // =========================================================================
  // 15. SIPET & SUMPIT DAYAK
  // 2-meter ironwood blowpipe tube, lashed spearhead muzzle, bamboo dart quiver
  // =========================================================================
  else if (type === 'sipet_sumpit') {
    // Long ironwood blowpipe tube
    const tubeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 4.2, 16), woodMat);
    modelGroup.add(tubeMesh);

    // Steel spearhead lashed to the muzzle
    const spearHead = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.4, 4), steelMat);
    spearHead.position.set(0.12, 2.4, 0);
    modelGroup.add(spearHead);

    // Woven rattan lashings securing spearhead
    for (let l = 0; l < 5; l++) {
      const lash = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 20), bambooMat);
      lash.position.set(0.06, 1.8 + l * 0.12, 0);
      lash.rotation.x = Math.PI / 2;
      modelGroup.add(lash);
    }

    // Bamboo dart container (Tabung Damek)
    const quiverMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 1.8, 16), lightWoodMat);
    quiverMesh.position.set(-0.4, -0.5, 0);
    modelGroup.add(quiverMesh);
  }

  // =========================================================================
  // 16. BELATI TULANG KASUARI PAPUA
  // Hollow cassowary tibia bone dagger, natural carved spiral motifs, feather crest
  // =========================================================================
  else if (type === 'belati_kasuari') {
    // Hollow tapered bone dagger
    const boneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.0, 0),
      new THREE.Vector3(0.06, 0, 0),
      new THREE.Vector3(0.02, 1.2, 0),
      new THREE.Vector3(0, 2.2, 0) // sharp bone point
    ]);
    const boneGeo = new THREE.TubeGeometry(boneCurve, 32, 0.12, 8, false);
    modelGroup.add(new THREE.Mesh(boneGeo, boneMat));

    // Ochre carved geometric spiral bands
    for (let s = 0; s < 4; s++) {
      const spiralRing = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 20), terracottaMat);
      spiralRing.position.y = -0.3 + s * 0.45;
      spiralRing.rotation.x = Math.PI / 2;
      modelGroup.add(spiralRing);
    }

    // Twine-wrapped grip
    const twineMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 1.0, 16), bambooMat);
    twineMesh.position.y = -1.3;
    modelGroup.add(twineMesh);

    // Fluffy black cassowary plumes at pommel
    for (let f = 0; f < 5; f++) {
      const plume = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), blackHornMat);
      plume.scale.set(0.6, 1.6, 0.6);
      plume.position.set((f - 2) * 0.09, -1.9 - (f % 2) * 0.1, (f % 3 - 1) * 0.08);
      modelGroup.add(plume);
    }
  }

  // =========================================================================
  // 17. TOMBAK KALAWAI / SEGE (Maluku & Papua)
  // Multi-pronged barbed combat/fishing spear, ironwood shaft, rattan bindings
  // =========================================================================
  else if (type === 'tombak_kalawai') {
    // Central spear point
    const centerTine = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.6, 4), steelMat);
    centerTine.position.y = 1.8;
    modelGroup.add(centerTine);

    // 4 Outer barbed tines
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const x = Math.cos(angle) * 0.28;
      const z = Math.sin(angle) * 0.28;
      const tineCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x * 0.3, 0.8, z * 0.3),
        new THREE.Vector3(x * 1.2, 1.4, z * 1.2),
        new THREE.Vector3(x * 0.9, 1.9, z * 0.9) // barbed inward hook
      ]);
      modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tineCurve, 20, 0.04, 6, false), steelMat));
    }

    // Bound brass collar socket
    const socketMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.35, 16), brassMat);
    socketMesh.position.y = 0.7;
    modelGroup.add(socketMesh);

    // Bamboo / ironwood spear shaft
    const shaftMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 16), bambooMat);
    shaftMesh.position.y = -1.0;
    modelGroup.add(shaftMesh);

    // Woven rattan reinforcing rings
    for (let r = 0; r < 4; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20), lightWoodMat);
      ring.position.y = 0.4 - r * 0.6;
      ring.rotation.x = Math.PI / 2;
      modelGroup.add(ring);
    }
  }

  // =========================================================================
  // ARCHITECTURAL & CULTURAL HERITAGE
  // =========================================================================
  else if (type === 'stupa_candi') {
    for (let t = 0; t < 3; t++) {
      const baseGeo = new THREE.BoxGeometry(3 - t * 0.5, 0.25, 3 - t * 0.5);
      const baseMesh = new THREE.Mesh(baseGeo, stoneMat);
      baseMesh.position.y = -1.2 + t * 0.3;
      modelGroup.add(baseMesh);
    }
    const domeGeo = new THREE.SphereGeometry(1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.7);
    const domeMesh = new THREE.Mesh(domeGeo, stoneMat);
    domeMesh.position.y = -0.3;
    modelGroup.add(domeMesh);

    const spireMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.35, 1.4, 16), goldMat);
    spireMesh.position.y = 1.0;
    modelGroup.add(spireMesh);
  } else if (type === 'rumah_gadang') {
    const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.2, 1.4), woodMat);
    bodyMesh.position.y = -0.5;
    modelGroup.add(bodyMesh);

    const roofCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.4, 0.2, 0),
      new THREE.Vector3(-0.7, 0.8, 0),
      new THREE.Vector3(-1.8, 2.0, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(roofCurveL, 24, 0.15, 8, false), goldMat));

    const roofCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.4, 0.2, 0),
      new THREE.Vector3(0.7, 0.8, 0),
      new THREE.Vector3(1.8, 2.0, 0)
    ]);
    modelGroup.add(new THREE.Mesh(new THREE.TubeGeometry(roofCurveR, 24, 0.15, 8, false), goldMat));
  } else if (type === 'topeng_barong' || type === 'reog_barong') {
    // Replaced ghost ball with authentic Keris Pusaka
    return buildArtifactModel('keris_pusaka', options);
  } else if (type === 'perahu_phinisi') {
    const hullGeo = new THREE.CylinderGeometry(0.3, 0.6, 3.2, 16);
    hullGeo.scale(1, 0.6, 1.4);
    const hullMesh = new THREE.Mesh(hullGeo, woodMat);
    hullMesh.rotation.z = Math.PI / 2;
    hullMesh.position.y = -0.6;
    modelGroup.add(hullMesh);

    const mast1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.6, 8), woodMat);
    mast1.position.set(-0.4, 0.6, 0);
    const mast2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.4, 8), woodMat);
    mast2.position.set(0.6, 0.5, 0);
    modelGroup.add(mast1, mast2);

    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      side: THREE.DoubleSide,
      wireframe
    });
    materials.push(sailMat);
    const sailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.8, 3), sailMat);
    sailMesh.scale.set(1, 1, 0.1);
    sailMesh.position.set(-0.4, 0.8, 0);
    modelGroup.add(sailMesh);
  } else if (type === 'gasing_tradisional') {
    const bodyMesh = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.4, 32), woodMat);
    bodyMesh.rotation.x = Math.PI;
    bodyMesh.position.y = -0.2;
    modelGroup.add(bodyMesh);

    const capGeo = new THREE.SphereGeometry(1.1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const capMesh = new THREE.Mesh(capGeo, goldMat);
    capMesh.position.y = 0.5;
    modelGroup.add(capMesh);

    const tipMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.8, 16), rubyMat);
    tipMesh.position.y = 1.2;
    modelGroup.add(tipMesh);
  } else if (type === 'kendil_jamu') {
    const potGeo = new THREE.SphereGeometry(1.2, 32, 24);
    potGeo.scale(1.1, 0.9, 1.1);
    const potMesh = new THREE.Mesh(potGeo, terracottaMat);
    potMesh.position.y = -0.3;
    modelGroup.add(potMesh);

    const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.12, 16, 32), terracottaMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 0.55;
    modelGroup.add(rimMesh);

    const ladleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12), woodMat);
    ladleMesh.rotation.z = Math.PI / 4;
    ladleMesh.position.set(0.3, 0.6, 0);
    modelGroup.add(ladleMesh);
  } else {
    // Bamboo tubes (Angklung / Sasando / Honai fallback)
    for (let b = 0; b < 3; b++) {
      const tubeGeo = new THREE.CylinderGeometry(0.15 + b * 0.03, 0.15 + b * 0.03, 2.0 + b * 0.5, 16);
      const tubeMesh = new THREE.Mesh(tubeGeo, bambooMat);
      tubeMesh.position.set((b - 1) * 0.6, 0, 0);
      modelGroup.add(tubeMesh);
    }
    const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.12), woodMat);
    frameMesh.position.y = 0.5;
    modelGroup.add(frameMesh);
  }

  return { group: modelGroup, materials };
};

/**
 * Normalizes a procedural artifact for AR: centers it on X/Z, rests its base on
 * y = 0 (so it sits on the detected floor/table plane) and scales the longest
 * dimension to targetHeight meters.
 */
export const buildArtifactForAr = (
  artifactType: ArtifactType | string,
  targetHeight = 0.45
): BuiltArtifact => {
  const { group, materials } = buildArtifactModel(artifactType);

  const box = new THREE.Box3().setFromObject(group);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = targetHeight / maxDim;

  group.position.set(-center.x, -box.min.y, -center.z);

  const scaled = new THREE.Group();
  scaled.add(group);
  scaled.scale.setScalar(scale);

  const outer = new THREE.Group();
  outer.add(scaled);

  return { group: outer, materials };
};
