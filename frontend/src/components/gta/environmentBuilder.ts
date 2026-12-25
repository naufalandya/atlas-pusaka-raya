import * as THREE from 'three';
import { TEMA_GEDUNG, TEMA_LANDMARK, KACA, DINDING, type TemaGedung } from './visualStyle';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WorldCollider, StreetProp } from './types';
import { GtaWorldBuilder } from './worldBuilder';

export interface CulledObject {
  mesh: THREE.Object3D;
  box: THREE.Box3;
}

export interface RegionChunk {
  name: string;
  group: THREE.Group;
  centerX: number;
  centerZ: number;
  maxDist: number;
}

export interface GtaEnvironmentResult {
  culledObjects: CulledObject[];
  regionChunks: RegionChunk[];
}

export class GtaEnvironmentBuilder {
  private static commercialDoorTex: THREE.CanvasTexture | null = null;
  public static getCommercialDoorTexture(): THREE.CanvasTexture {
    if (this.commercialDoorTex) return this.commercialDoorTex;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Architectural tinted glass
      const gGrad = ctx.createLinearGradient(0, 0, 512, 512);
      gGrad.addColorStop(0, '#0c4a6e');
      gGrad.addColorStop(0.5, '#0369a1');
      gGrad.addColorStop(1, '#075985');
      ctx.fillStyle = gGrad;
      ctx.fillRect(0, 0, 512, 512);

      // Dark aluminum perimeter stile and rails
      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 16;
      ctx.strokeRect(8, 8, 496, 496);

      // Center split mullion between double doors
      ctx.fillStyle = '#18181b';
      ctx.fillRect(250, 0, 12, 512);

      // Stainless Steel Horizontal Panic Exit Bars & Vertical Pull Handles
      [-1, 1].forEach((dir) => {
        const dx = 256 + dir * 120;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(dx - 90, 260, 180, 16);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(dx - 88, 256, 176, 14);

        const hx = 256 + dir * 30;
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(hx - 6, 200, 12, 140);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(hx - 4, 200, 8, 140);
      });

      // Frosted safety decals (Modern Jakarta architectural line pattern)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(16, 220, 480, 12);
      ctx.fillRect(16, 290, 480, 12);

      // Bottom aluminum kickplate
      ctx.fillStyle = '#18181b';
      ctx.fillRect(16, 455, 480, 48);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(16, 455, 480, 48);
    }
    this.commercialDoorTex = new THREE.CanvasTexture(canvas);
    return this.commercialDoorTex;
  }
  /**
   * Spawns all realistic trees, vegetation, park furniture, warungs, lamps, and colossal skyscrapers
   * Returns a list of culled objects for camera frustum culling to eliminate lag.
   */
  public static buildEnvironment(
    scene: THREE.Scene,
    colliders: WorldCollider[],
    streetProps: StreetProp[],
    streetLamps: THREE.PointLight[],
    headlightCones: THREE.Mesh[],
    isNightMode: boolean,
    parentGroup?: THREE.Group
  ): GtaEnvironmentResult {
    const targetGroup = parentGroup || scene;
    const gltfLoader = new GLTFLoader();
    const culledObjects: CulledObject[] = [];

    // Helper to register an object for camera frustum culling
    const registerCull = (mesh: THREE.Object3D, extraPad: number = 2.0) => {
      const box = new THREE.Box3().setFromObject(mesh);
      box.expandByScalar(extraPad);
      culledObjects.push({ mesh, box });
    };

    // ------------------------------------------------------------------------
    // 1. COLOSSAL JAKARTA SKYSCRAPERS (140+ Dense Metropolitan Skyline Towers)
    // Towering 70m - 240m High-Rises creating a true bustling metropolitan horizon!
    // ------------------------------------------------------------------------
    // ------------------------------------------------------------------------
    // 1. COLOSSAL JAKARTA SKYSCRAPERS & ICONIC NATIONAL LANDMARKS (200+ METROPOLITAN TOWERS)
    // Towering 70m - 265m High-Rises creating a dense, gapless metropolitan skyline!
    // ------------------------------------------------------------------------
    interface BuildingDef {
      x: number;
      z: number;
      w: number;
      d: number;
      h: number;
      type: 'glass' | 'kenney';
      landmarkName?: string;
      customSign?: { text: string; bg: string; fg: string };
      customTheme?: TemaGedung;
    }

    const bPositions: BuildingDef[] = [];

    // ========================================================================
    // ICONIC INDONESIAN CORPORATE & TECH UNICORN MEGA-TOWERS (REQUESTED LANDMARKS)
    // ========================================================================
    // 1. Gedung Danantara (Badan Pengelola Investasi Daya Anagata Nusantara)
    bPositions.push({
      x: -85, z: 390, w: 46, d: 44, h: 260, type: 'glass',
      landmarkName: 'Gedung Danantara',
      customSign: { text: 'DANANTARA INDONESIA', bg: '#064e3b', fg: '#fde047' },
    });

    // 2. Bank Indonesia (BI) - Historic & Modern Tower on Merdeka Barat
    bPositions.push({
      x: -385, z: 0, w: 52, d: 48, h: 190, type: 'glass',
      landmarkName: 'Bank Indonesia (BI)',
      customSign: { text: 'BANK INDONESIA', bg: '#1e3a8a', fg: '#fef08a' },
    });

    // 3. Bank BRI (Menara BRI)
    bPositions.push({
      x: 85, z: 440, w: 44, d: 42, h: 230, type: 'glass',
      landmarkName: 'Menara BRI',
      customSign: { text: 'BANK BRI', bg: '#0369a1', fg: '#ffffff' },
    });

    // 4. Bank Mandiri (Plaza Mandiri)
    bPositions.push({
      x: -85, z: 480, w: 48, d: 46, h: 245, type: 'glass',
      landmarkName: 'Plaza Mandiri',
      customSign: { text: 'BANK MANDIRI', bg: '#172554', fg: '#facc15' },
    });

    // 5. Wisma 46 (Bank BNI - Iconic Sail-Shaped Skyscraper)
    bPositions.push({
      x: 90, z: 530, w: 46, d: 44, h: 265, type: 'glass',
      landmarkName: 'Wisma 46 (BNI 46)',
      customSign: { text: 'BNI 46', bg: '#ea580c', fg: '#ffffff' },
    });

    // 6. Menara BCA (Grand Indonesia / Bundaran HI)
    bPositions.push({
      x: -95, z: 620, w: 48, d: 46, h: 235, type: 'glass',
      landmarkName: 'Menara BCA',
      customSign: { text: 'MENARA BCA', bg: '#1e40af', fg: '#ffffff' },
    });

    // 7. Gojek Tower (Startup Unicorn Tech Hub)
    bPositions.push({
      x: 85, z: 360, w: 42, d: 40, h: 195, type: 'glass',
      landmarkName: 'Gojek Tower',
      customSign: { text: 'GOJEK INDONESIA', bg: '#15803d', fg: '#ffffff' },
    });

    // 8. Tokopedia Tower (Unicorn Tech Hub)
    bPositions.push({
      x: 90, z: 680, w: 44, d: 42, h: 215, type: 'glass',
      landmarkName: 'Tokopedia Tower',
      customSign: { text: 'TOKOPEDIA TOWER', bg: '#16a34a', fg: '#ffffff' },
    });

    // 9. Telkom Landmark Tower / Telkomsel (Twin Modern Towers)
    bPositions.push({
      x: -90, z: 680, w: 48, d: 46, h: 225, type: 'glass',
      landmarkName: 'Telkomsel Landmark Tower',
      customSign: { text: 'TELKOMSEL INDONESIA', bg: '#b91c1c', fg: '#ffffff' },
    });

    // ========================================================================
    // DENSE INFILL SKYSCRAPERS (5 FULL ROWS: ROWS 1-3 PLAYABLE, ROWS 4-5 BACKDROP)
    // ========================================================================
    // A. North Skyline Grid (Medan Merdeka Utara / Gambir Utara / Istana)
    // 5 dense rows: Rows 1-3 (z = -380, -440, -500), Rows 4-5 (z = -600, -670)
    [-380, -440, -500, -600, -670].forEach((rz, rowIdx) => {
      for (let i = -14; i <= 14; i++) {
        const x = i * 40;
        const w = 28 + (Math.abs(i + rowIdx) % 3) * 4;
        const d = 28 + (Math.abs(i) % 2) * 4;
        const h = 85 + (Math.abs(i * 3 + rowIdx) % 6) * 22;
        bPositions.push({ x, z: rz, w, d, h, type: (i + rowIdx) % 2 === 0 ? 'kenney' : 'glass' });
      }
    });

    // B. East Skyline Grid (Medan Merdeka Timur / Stasiun Gambir / Senen)
    // 5 dense columns: Rows 1-3 (x = 380, 440, 500), Rows 4-5 (x = 600, 670)
    [380, 440, 500, 600, 670].forEach((rx, colIdx) => {
      for (let i = -10; i <= 10; i++) {
        const z = i * 40;
        const w = 28 + (Math.abs(i + colIdx) % 3) * 4;
        const d = 28 + (Math.abs(i) % 2) * 4;
        const h = 90 + (Math.abs(i * 2 + colIdx) % 5) * 24;
        bPositions.push({ x: rx, z, w, d, h, type: 'glass' });
      }
    });

    // C. West Skyline Grid (Medan Merdeka Barat / Museum Gajah / Tanah Abang)
    // 5 dense columns: Rows 1-3 (x = -380, -440, -500), Rows 4-5 (x = -600, -670)
    [-380, -440, -500, -600, -670].forEach((rx, colIdx) => {
      for (let i = -10; i <= 10; i++) {
        const z = i * 40;
        // Skip slot occupied by Bank Indonesia at (-385, 0)
        if (rx === -380 && Math.abs(z) < 30) continue;
        const w = 28 + (Math.abs(i + colIdx) % 3) * 4;
        const d = 28 + (Math.abs(i) % 2) * 4;
        const h = 90 + (Math.abs(i * 2 + colIdx) % 5) * 24;
        bPositions.push({ x: rx, z, w, d, h, type: 'glass' });
      }
    });

    // D. South Sudirman - Thamrin CBD Mega-Corridor (Flanking Sudirman Avenue x in [-260, 260])
    // West Sudirman Corporate Towers (Rows 1 to 3)
    const sudirmanWestInfill = [
      { x: -140, z: 360, w: 38, d: 36, h: 175 },
      { x: -190, z: 360, w: 36, d: 34, h: 155 },
      { x: -240, z: 360, w: 40, d: 38, h: 165 },
      { x: -140, z: 420, w: 40, d: 38, h: 195 },
      { x: -190, z: 420, w: 38, d: 36, h: 175 },
      { x: -240, z: 420, w: 36, d: 34, h: 160 },
      { x: -140, z: 480, w: 42, d: 40, h: 215 },
      { x: -190, z: 480, w: 38, d: 36, h: 185 },
      { x: -240, z: 480, w: 36, d: 34, h: 170 },
      { x: -150, z: 540, w: 40, d: 38, h: 205 },
      { x: -200, z: 540, w: 38, d: 36, h: 180 },
      { x: -250, z: 540, w: 36, d: 34, h: 165 },
      { x: -150, z: 620, w: 44, d: 42, h: 220 }, // Grand Indonesia West
      { x: -200, z: 620, w: 40, d: 38, h: 190 },
      { x: -150, z: 700, w: 42, d: 40, h: 210 },
      { x: -200, z: 700, w: 38, d: 36, h: 175 },
      { x: -150, z: 760, w: 40, d: 38, h: 200 },
      { x: -200, z: 760, w: 36, d: 34, h: 170 }
    ];
    sudirmanWestInfill.forEach((st) => bPositions.push({ ...st, type: 'glass' }));

    // West Sudirman Backdrop Towers (Rows 4 & 5)
    const sudirmanWestBackdrop = [
      { x: -330, z: 360, w: 42, d: 40, h: 220 },
      { x: -400, z: 360, w: 40, d: 38, h: 200 },
      { x: -330, z: 420, w: 44, d: 42, h: 240 },
      { x: -400, z: 420, w: 42, d: 40, h: 210 },
      { x: -330, z: 480, w: 46, d: 44, h: 250 },
      { x: -400, z: 480, w: 44, d: 42, h: 225 },
      { x: -330, z: 540, w: 44, d: 42, h: 235 },
      { x: -400, z: 540, w: 42, d: 40, h: 215 },
      { x: -330, z: 620, w: 46, d: 44, h: 260 },
      { x: -400, z: 620, w: 44, d: 42, h: 230 },
      { x: -330, z: 700, w: 44, d: 42, h: 245 },
      { x: -400, z: 700, w: 42, d: 40, h: 220 },
      { x: -330, z: 760, w: 42, d: 40, h: 230 },
      { x: -400, z: 760, w: 40, d: 38, h: 205 }
    ];
    sudirmanWestBackdrop.forEach((st) => bPositions.push({ ...st, type: 'glass' }));

    // East Sudirman Corporate Towers (Rows 1 to 3)
    const sudirmanEastInfill = [
      { x: 140, z: 360, w: 38, d: 36, h: 170 },
      { x: 190, z: 360, w: 36, d: 34, h: 150 },
      { x: 240, z: 360, w: 40, d: 38, h: 160 },
      { x: 140, z: 420, w: 40, d: 38, h: 190 },
      { x: 190, z: 420, w: 38, d: 36, h: 175 },
      { x: 240, z: 420, w: 36, d: 34, h: 165 },
      { x: 140, z: 480, w: 42, d: 40, h: 210 },
      { x: 190, z: 480, w: 38, d: 36, h: 180 },
      { x: 240, z: 480, w: 36, d: 34, h: 165 },
      { x: 150, z: 540, w: 40, d: 38, h: 200 },
      { x: 200, z: 540, w: 38, d: 36, h: 175 },
      { x: 250, z: 540, w: 36, d: 34, h: 160 },
      { x: 150, z: 620, w: 44, d: 42, h: 225 }, // Plaza Indonesia East
      { x: 200, z: 620, w: 40, d: 38, h: 195 },
      { x: 150, z: 700, w: 42, d: 40, h: 215 },
      { x: 200, z: 700, w: 38, d: 36, h: 180 },
      { x: 150, z: 760, w: 40, d: 38, h: 195 },
      { x: 200, z: 760, w: 36, d: 34, h: 165 }
    ];
    sudirmanEastInfill.forEach((st) => bPositions.push({ ...st, type: 'glass' }));

    // East Sudirman Backdrop Towers (Rows 4 & 5)
    const sudirmanEastBackdrop = [
      { x: 330, z: 360, w: 42, d: 40, h: 215 },
      { x: 400, z: 360, w: 40, d: 38, h: 195 },
      { x: 330, z: 420, w: 44, d: 42, h: 235 },
      { x: 400, z: 420, w: 42, d: 40, h: 205 },
      { x: 330, z: 480, w: 46, d: 44, h: 255 },
      { x: 400, z: 480, w: 44, d: 42, h: 230 },
      { x: 330, z: 540, w: 44, d: 42, h: 240 },
      { x: 400, z: 540, w: 42, d: 40, h: 220 },
      { x: 330, z: 620, w: 46, d: 44, h: 265 },
      { x: 400, z: 620, w: 44, d: 42, h: 235 },
      { x: 330, z: 700, w: 44, d: 42, h: 250 },
      { x: 400, z: 700, w: 42, d: 40, h: 225 },
      { x: 330, z: 760, w: 42, d: 40, h: 235 },
      { x: 400, z: 760, w: 40, d: 38, h: 210 }
    ];
    sudirmanEastBackdrop.forEach((st) => bPositions.push({ ...st, type: 'glass' }));

    // South End Metropolitan Skyline Backdrop (Rows 4 and 5 beyond z = 835)
    [890, 960].forEach((sz, rIdx) => {
      for (let i = -7; i <= 7; i++) {
        const x = i * 40;
        const w = 32 + (Math.abs(i + rIdx) % 3) * 4;
        const d = 30 + (Math.abs(i) % 2) * 4;
        const h = 110 + (Math.abs(i * 3 + rIdx) % 6) * 25;
        bPositions.push({ x, z: sz, w, d, h, type: (i + rIdx) % 2 === 0 ? 'kenney' : 'glass' });
      }
    });

    // Palet menara tinggal di ./visualStyle bersama langit, kabut, dan
    // pencahayaan. Deretan panjang ini dulu memakai satu warna jenuh penuh per
    // gedung sehingga skyline terbaca seperti permen.
    const buildingThemes: TemaGedung[] = TEMA_GEDUNG;

    // Helper for glowing Jakarta rooftop corporate billboards
    const createBillboardTexture = (text: string, bgColor: string, textColor: string): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = textColor;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, 496, 112);
        ctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 256, 64);
      }
      return new THREE.CanvasTexture(c);
    };

    const billboardSigns = [
      { text: 'JAKARTA KOLABORASI', bg: '#0284c7', fg: '#ffffff' },
      { text: 'WONDERFUL INDONESIA', bg: '#dc2626', fg: '#fef08a' },
      { text: 'BANK MANDIRI', bg: '#064e3b', fg: '#fde047' },
      { text: 'BCA TOWER', bg: '#1e3a8a', fg: '#ffffff' },
      { text: 'SCBD METROPOLITAN', bg: '#18181b', fg: '#38bdf8' }
    ];

    const antennaMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9 });

    // ------------------------------------------------------------------------
    // REGIONAL CHUNKS FOR HIERARCHICAL DISTANCE CULLING (ZERO CPU OVERHEAD)
    // ------------------------------------------------------------------------
    const chunkNorth = new THREE.Group();
    const chunkEast = new THREE.Group();
    const chunkWest = new THREE.Group();
    const chunkSudirman = new THREE.Group();
    const chunkBackdrop = new THREE.Group();

    targetGroup.add(chunkNorth);
    targetGroup.add(chunkEast);
    targetGroup.add(chunkWest);
    targetGroup.add(chunkSudirman);
    targetGroup.add(chunkBackdrop);

    // Batched geometry collectors for all distant backdrop towers (Rows 4 & 5)
    // Entire backdrop of ~200 towers is merged into exactly 3 draw calls!
    const backdropFacadeGeos: THREE.BufferGeometry[] = [];
    const backdropGlassGeos: THREE.BufferGeometry[] = [];
    const backdropTrimGeos: THREE.BufferGeometry[] = [];

    // ------------------------------------------------------------------------
    // PROCEDURAL HIGH-FIDELITY JAKARTA ARCHITECTURAL SKYSCRAPERS
    // Every building features:
    // 1. Solid Facade Body in Corporate Themes (BCA, Mandiri, Plaza Indonesia, SCBD, Pertamina, Telkom)
    // 2. Contrasting Glass Windows (Reflective Cyan, Emerald, Gold, Midnight, Amber, Turquoise)
    // 3. Ground-Floor Glass Entrance Doors with Canopy & Pillars facing the street
    // 4. Horizontal Floor Division Stripes & Vertical Corner Mullion Fins
    // 5. Rooftop Crowns, Helipads with 'H', and Illuminated Corporate Billboards
    // ------------------------------------------------------------------------
    bPositions.forEach((bp, bIdx) => {
      // Register physics box collider
      colliders.push({
        type: 'box',
        minX: bp.x - bp.w / 2,
        maxX: bp.x + bp.w / 2,
        minZ: bp.z - bp.d / 2,
        maxZ: bp.z + bp.d / 2,
        minY: 0,
        maxY: bp.h + 20,
        isWalkableTop: false,
        name: bp.landmarkName || 'Gedung Pencakar Langit Jakarta'
      });

      // Menara bernama memakai tema khususnya; sisanya berputar pada tujuh
      // varian satu keluarga warna.
      const theme: TemaGedung =
        bp.customTheme ||
        (bp.landmarkName && TEMA_LANDMARK[bp.landmarkName]) ||
        buildingThemes[bIdx % buildingThemes.length];
      const archetype = bIdx % 4; // 0: Square Grid, 1: Slanted Curtain Wall, 2: Checkerboard, 3: Executive Bay with Louvers
      const towerGroup = new THREE.Group();

      const facadeMat = new THREE.MeshStandardMaterial({
        color: theme.facade,
        roughness: theme.roughness,
        metalness: theme.metalness
      });

      const glassMat = new THREE.MeshStandardMaterial({
        color: theme.glass,
        // Kaca memantulkan peta lingkungan langit; tanpa itu metalness tinggi
        // hanya menghasilkan bidang gelap.
        roughness: 0.16,
        metalness: 0.55,
        emissive: isNightMode ? new THREE.Color(theme.glass) : new THREE.Color(0x000000),
        emissiveIntensity: isNightMode ? 0.65 : 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -1.0,
        polygonOffsetUnits: -2.0
      });

      const trimMat = new THREE.MeshStandardMaterial({
        color: theme.trim,
        roughness: 0.3,
        metalness: 0.7
      });

      const doorFrameMat = new THREE.MeshStandardMaterial({
        color: 0x18181b,
        roughness: 0.4,
        metalness: 0.85
      });

      const doorGlassMat = new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        roughness: 0.05,
        metalness: 0.9,
        transparent: true,
        opacity: 0.8
      });

      const commDoorMat = new THREE.MeshStandardMaterial({
        map: GtaEnvironmentBuilder.getCommercialDoorTexture(),
        roughness: 0.18,
        metalness: 0.82
      });

      const floorH = 3.8;
      const numFloors = Math.floor(bp.h / floorH);

      // ----------------------------------------------------------------------
      // 1. COLLECT GEOMETRIES FOR ZERO-OVERHEAD DRAW CALL BATCHING
      // All building elements are pre-merged by material (facade, glass, trim)
      // dropping draw calls from ~350 per building to exactly 3!
      // ----------------------------------------------------------------------
      const facadeGeos: THREE.BufferGeometry[] = [];
      const glassGeos: THREE.BufferGeometry[] = [];
      const trimGeos: THREE.BufferGeometry[] = [];

      // ----------------------------------------------------------------------
      // Menara latar (baris 4-5) berjarak 600-900 m dari pemain. Sebelum ini
      // menara latar tetap dibangun dengan detail penuh — spandrel tiap lantai,
      // panel jendela, mahkota — lalu baru digabung. Hasilnya dua mesh raksasa
      // berisi 884.000 segitiga, yaitu 68% dari seluruh segitiga yang digambar
      // per frame, untuk detail yang lebih kecil dari satu piksel. Siluetnya
      // kini dibangun langsung: satu inti, satu kulit kaca, satu mahkota.
      // ----------------------------------------------------------------------
      const isBackdrop = !bp.landmarkName && (
        bp.z <= -580 ||
        bp.x >= 580 ||
        bp.x <= -580 ||
        bp.z >= 870 ||
        (Math.abs(bp.x) >= 320 && bp.z >= 340 && bp.z <= 780)
      );

      if (isBackdrop) {
        const intiGeo = new THREE.BoxGeometry(bp.w, bp.h, bp.d);
        intiGeo.translate(0, bp.h / 2, 0);
        facadeGeos.push(intiGeo);

        const kulitGeo = new THREE.BoxGeometry(bp.w + 0.7, bp.h - 8, bp.d + 0.7);
        kulitGeo.translate(0, bp.h / 2 + 2, 0);
        glassGeos.push(kulitGeo);

        const mahkotaGeo = new THREE.BoxGeometry(bp.w * 0.62, 4.5, bp.d * 0.62);
        mahkotaGeo.translate(0, bp.h + 2.25, 0);
        trimGeos.push(mahkotaGeo);
      } else if (archetype === 0) {
        // ====================================================================
        // ARCHETYPE 0: MODERN PUNCHED WINDOW GRID (360° ALL 4 FACES WITH WINDOWS)
        // ====================================================================
        const coreGeo = new THREE.BoxGeometry(bp.w, bp.h, bp.d);
        coreGeo.translate(0, bp.h / 2, 0);
        facadeGeos.push(coreGeo);

        const glassCoreGeo = new THREE.BoxGeometry(bp.w + 0.85, bp.h - 5, bp.d + 0.85);
        glassCoreGeo.translate(0, (bp.h + 5) / 2, 0);
        glassGeos.push(glassCoreGeo);

        // Horizontal floor spandrels & ledges on all 4 faces
        for (let f = 1; f < numFloors; f++) {
          const spandrelGeo = new THREE.BoxGeometry(bp.w + 0.65, 1.4, bp.d + 0.65);
          spandrelGeo.translate(0, f * floorH + 2.4, 0);
          facadeGeos.push(spandrelGeo);

          const fLedgeGeo = new THREE.BoxGeometry(bp.w + 1.05, 0.3, bp.d + 1.05);
          fLedgeGeo.translate(0, f * floorH + 3.1, 0);
          trimGeos.push(fLedgeGeo);
        }

        // Vertical columns forming a crisp, rhythmic grid of square windows on Front/Back & Left/Right
        const colSpacing = 3.2;
        const numColsX = Math.floor(bp.w / colSpacing);
        for (let c = -numColsX / 2; c <= numColsX / 2; c++) {
          const colXGeo = new THREE.BoxGeometry(0.8, bp.h - 5, bp.d + 0.72);
          colXGeo.translate(c * colSpacing, (bp.h + 5) / 2, 0);
          facadeGeos.push(colXGeo);
        }

        const numColsZ = Math.floor(bp.d / colSpacing);
        for (let c = -numColsZ / 2; c <= numColsZ / 2; c++) {
          const colZGeo = new THREE.BoxGeometry(bp.w + 0.72, bp.h - 5, 0.8);
          colZGeo.translate(0, (bp.h + 5) / 2, c * colSpacing);
          facadeGeos.push(colZGeo);
        }

      } else if (archetype === 1) {
        // ====================================================================
        // ARCHETYPE 1: MODERN JAKARTA PINSTRIPE FINANCIAL TOWER (ALL 4 SIDES)
        // Solid facade core with rhythmic horizontal floor spandrels, recessed
        // window ribbons on both front/back and left/right lateral faces!
        // ====================================================================
        const coreGeo = new THREE.BoxGeometry(bp.w, bp.h, bp.d);
        coreGeo.translate(0, bp.h / 2, 0);
        facadeGeos.push(coreGeo);

        for (let f = 1; f < numFloors; f++) {
          const floorY = f * floorH;

          // Horizontal floor spandrel band (Solid facade)
          const spandrelGeo = new THREE.BoxGeometry(bp.w + 0.50, 1.2, bp.d + 0.50);
          spandrelGeo.translate(0, floorY + 2.5, 0);
          facadeGeos.push(spandrelGeo);

          // Protruding thin architectural floor ledge (Garis tipis lantai)
          const ledgeGeo = new THREE.BoxGeometry(bp.w + 0.85, 0.24, bp.d + 0.85);
          ledgeGeo.translate(0, floorY + 3.2, 0);
          trimGeos.push(ledgeGeo);

          // Recessed Ribbon Window glass strips (Front & Back, Left & Right)
          const winXGeo = new THREE.BoxGeometry(bp.w + 0.30, 2.2, bp.d + 0.75);
          winXGeo.translate(0, floorY + 1.2, 0);
          glassGeos.push(winXGeo);

          const winZGeo = new THREE.BoxGeometry(bp.w + 0.75, 2.2, bp.d + 0.30);
          winZGeo.translate(0, floorY + 1.2, 0);
          glassGeos.push(winZGeo);

          // Thin horizontal transom mullion dividing upper & lower window pane
          const transomGeo = new THREE.BoxGeometry(bp.w + 0.65, 0.14, bp.d + 0.65);
          transomGeo.translate(0, floorY + 1.2, 0);
          trimGeos.push(transomGeo);
        }

        // Rhythmic Vertical Architectural Pinstripe Fins (Every 1.8m on all 4 faces!)
        const finSpacing = 1.8;
        const numFinsX = Math.floor(bp.w / finSpacing);
        for (let c = -numFinsX / 2; c <= numFinsX / 2; c++) {
          const finXGeo = new THREE.BoxGeometry(0.35, bp.h - 5, bp.d + 0.85);
          finXGeo.translate(c * finSpacing, (bp.h + 5) / 2, 0);
          trimGeos.push(finXGeo);
        }

        const numFinsZ = Math.floor(bp.d / finSpacing);
        for (let c = -numFinsZ / 2; c <= numFinsZ / 2; c++) {
          const finZGeo = new THREE.BoxGeometry(bp.w + 0.85, bp.h - 5, 0.35);
          finZGeo.translate(0, (bp.h + 5) / 2, c * finSpacing);
          trimGeos.push(finZGeo);
        }

      } else if (archetype === 2) {
        // ====================================================================
        // ARCHETYPE 2: CHECKERBOARD STAGGERED WINDOWS (FRONT, BACK, LEFT & RIGHT)
        // ====================================================================
        const coreGeo = new THREE.BoxGeometry(bp.w, bp.h, bp.d);
        coreGeo.translate(0, bp.h / 2, 0);
        facadeGeos.push(coreGeo);

        const winStep = 3.6;
        const countX = Math.floor(bp.w / winStep);
        const countZ = Math.floor(bp.d / winStep);

        for (let f = 1; f < numFloors; f++) {
          const fLedgeGeo = new THREE.BoxGeometry(bp.w + 0.65, 0.35, bp.d + 0.65);
          fLedgeGeo.translate(0, f * floorH + 2.65, 0);
          trimGeos.push(fLedgeGeo);

          for (let i = -countX / 2; i <= countX / 2; i++) {
            if ((Math.abs(Math.floor(i)) + f) % 2 === 0) {
              const winXGeo = new THREE.BoxGeometry(2.3, 2.3, bp.d + 0.55);
              winXGeo.translate(i * winStep, f * floorH + 1.2, 0);
              glassGeos.push(winXGeo);

              const trimXGeo = new THREE.BoxGeometry(2.5, 2.5, bp.d + 0.48);
              trimXGeo.translate(i * winStep, f * floorH + 1.2, 0);
              trimGeos.push(trimXGeo);
            }
          }

          for (let j = -countZ / 2; j <= countZ / 2; j++) {
            if ((Math.abs(Math.floor(j)) + f) % 2 === 1) {
              const winZGeo = new THREE.BoxGeometry(bp.w + 0.55, 2.3, 2.3);
              winZGeo.translate(0, f * floorH + 1.2, j * winStep);
              glassGeos.push(winZGeo);

              const trimZGeo = new THREE.BoxGeometry(bp.w + 0.48, 2.5, 2.5);
              trimZGeo.translate(0, f * floorH + 1.2, j * winStep);
              trimGeos.push(trimZGeo);
            }
          }
        }

      } else {
        // ====================================================================
        // ARCHETYPE 3: EXECUTIVE BAY WINDOWS WITH FULL 360° LATERAL WINDOWS & LOUVERS
        // ====================================================================
        const coreGeo = new THREE.BoxGeometry(bp.w, bp.h, bp.d);
        coreGeo.translate(0, bp.h / 2, 0);
        facadeGeos.push(coreGeo);

        const spineGeo = new THREE.BoxGeometry(bp.w * 0.18, bp.h, bp.d + 0.65);
        spineGeo.translate(0, bp.h / 2, 0);
        trimGeos.push(spineGeo);

        const sideSpineGeo = new THREE.BoxGeometry(bp.w + 0.65, bp.h, bp.d * 0.18);
        sideSpineGeo.translate(0, bp.h / 2, 0);
        trimGeos.push(sideSpineGeo);

        for (let f = 1; f < numFloors; f++) {
          // Front & Back Bay Windows
          const bayW = bp.w * 0.36;
          [-bp.w * 0.28, bp.w * 0.28].forEach((bx) => {
            const bayGeo = new THREE.BoxGeometry(bayW, 2.4, bp.d + 0.45);
            bayGeo.translate(bx, f * floorH + 1.2, 0);
            glassGeos.push(bayGeo);

            const louverGeo = new THREE.BoxGeometry(bayW + 0.4, 0.2, bp.d + 1.5);
            louverGeo.translate(bx, f * floorH + 2.5, 0);
            trimGeos.push(louverGeo);
          });

          // Left & Right Lateral Windows & Louvers (Sisi kiri dan kanan kini penuh jendela!)
          const sideBayD = bp.d * 0.36;
          [-bp.d * 0.28, bp.d * 0.28].forEach((bz) => {
            const sideBayGeo = new THREE.BoxGeometry(bp.w + 0.45, 2.4, sideBayD);
            sideBayGeo.translate(0, f * floorH + 1.2, bz);
            glassGeos.push(sideBayGeo);

            const sideLouverGeo = new THREE.BoxGeometry(bp.w + 1.5, 0.2, sideBayD + 0.4);
            sideLouverGeo.translate(0, f * floorH + 2.5, bz);
            trimGeos.push(sideLouverGeo);
          });
        }
      }

      // Corner accent columns
      [-bp.w / 2, bp.w / 2].forEach((cx) => {
        [-bp.d / 2, bp.d / 2].forEach((cz) => {
          const cornerColGeo = new THREE.BoxGeometry(1.0, bp.h, 1.0);
          cornerColGeo.translate(cx, bp.h / 2, cz);
          trimGeos.push(cornerColGeo);
        });
      });

      // ----------------------------------------------------------------------
      // 2. DIVERSE ROOFTOP SILHOUETTES & CROWNS
      // ----------------------------------------------------------------------
      if (isBackdrop) {
        // Siluet latar sudah lengkap; tidak ada mahkota detail.
      } else if (archetype === 0) {
        // Art Deco Stepped Ziggurat Crown
        [0.75, 0.52, 0.32].forEach((scale, tier) => {
          const tierGeo = new THREE.BoxGeometry(bp.w * scale, 3.2, bp.d * scale);
          tierGeo.translate(0, bp.h + tier * 3.2 + 1.6, 0);
          facadeGeos.push(tierGeo);

          const tierLedgeGeo = new THREE.BoxGeometry(bp.w * scale + 0.4, 0.3, bp.d * scale + 0.4);
          tierLedgeGeo.translate(0, bp.h + tier * 3.2 + 3.1, 0);
          trimGeos.push(tierLedgeGeo);
        });

        const spireGeo = new THREE.CylinderGeometry(0.3, 0.8, 16, 8);
        spireGeo.translate(0, bp.h + 18, 0);
        trimGeos.push(spireGeo);

      } else if (archetype === 1) {
        // 45-Degree Slanted Angled Crown (Puncak Miring Sudirman)
        const slantCrownGeo = new THREE.CylinderGeometry(0.2, bp.w * 0.45, 12.0, 4);
        slantCrownGeo.rotateY(Math.PI / 4);
        slantCrownGeo.translate(0, bp.h + 6.0, 0);
        trimGeos.push(slantCrownGeo);

        const spireGeo = new THREE.CylinderGeometry(0.25, 0.6, 18, 8);
        spireGeo.translate(0, bp.h + 18, 0);
        trimGeos.push(spireGeo);

      } else if (archetype === 2) {
        // Executive Flat Helipad Crown with markings
        const heliBaseGeo = new THREE.CylinderGeometry(bp.w * 0.34, bp.w * 0.34, 0.4, 16);
        heliBaseGeo.translate(0, bp.h + 0.2, 0);
        trimGeos.push(heliBaseGeo);

      } else {
        // Open Sky-Garden Terrace Crown
        const terraceRoofGeo = new THREE.BoxGeometry(bp.w * 0.8, 2.5, bp.d * 0.8);
        terraceRoofGeo.translate(0, bp.h + 1.25, 0);
        facadeGeos.push(terraceRoofGeo);

        const glassRailingGeo = new THREE.BoxGeometry(bp.w * 0.82, 1.2, bp.d * 0.82);
        glassRailingGeo.translate(0, bp.h + 3.1, 0);
        glassGeos.push(glassRailingGeo);

        const mastGeo = new THREE.CylinderGeometry(0.3, 0.7, 18, 8);
        mastGeo.translate(0, bp.h + 11.5, 0);
        trimGeos.push(mastGeo);
      }

      // ----------------------------------------------------------------------
      // 2B. BATCH DISTANT BACKDROP TOWERS INTO UNIFIED MESHES (ROWS 4 & 5)
      // Drops ~600 draw calls into exactly 3 calls for silky smooth 60 FPS!
      // ----------------------------------------------------------------------
      if (isBackdrop) {
        facadeGeos.forEach((g) => {
          g.translate(bp.x, 0, bp.z);
          backdropFacadeGeos.push(g);
        });
        glassGeos.forEach((g) => {
          g.translate(bp.x, 0, bp.z);
          backdropGlassGeos.push(g);
        });
        trimGeos.forEach((g) => {
          g.translate(bp.x, 0, bp.z);
          backdropTrimGeos.push(g);
        });
        return; // Backdrop building merged into unified mesh, skip individual group
      }

      // ----------------------------------------------------------------------
      // 3. MERGE BATCHED GEOMETRIES INTO EXACTLY 3 EFFICIENT MESHES
      // ----------------------------------------------------------------------
      if (facadeGeos.length > 0) {
        const mergedFacade = mergeGeometries(facadeGeos, false);
        if (mergedFacade) {
          const mesh = new THREE.Mesh(mergedFacade, facadeMat);
          mesh.receiveShadow = !!bp.landmarkName;
          mesh.matrixAutoUpdate = false;
          towerGroup.add(mesh);
        }
        facadeGeos.forEach((g) => g.dispose());
      }

      if (glassGeos.length > 0) {
        const mergedGlass = mergeGeometries(glassGeos, false);
        if (mergedGlass) {
          const mesh = new THREE.Mesh(mergedGlass, glassMat);
          mesh.matrixAutoUpdate = false;
          towerGroup.add(mesh);
        }
        glassGeos.forEach((g) => g.dispose());
      }

      if (trimGeos.length > 0) {
        const mergedTrim = mergeGeometries(trimGeos, false);
        if (mergedTrim) {
          const mesh = new THREE.Mesh(mergedTrim, trimMat);
          mesh.matrixAutoUpdate = false;
          towerGroup.add(mesh);
        }
        trimGeos.forEach((g) => g.dispose());
      }

      // Check if this building is on the front row (facing streets directly) or landmark
      const isFrontRow = !!bp.landmarkName || 
        (bp.z >= -400 && bp.z <= -360) || // North Row 1
        (bp.x >= 360 && bp.x <= 400) ||   // East Row 1
        (bp.x >= -400 && bp.x <= -360) ||  // West Row 1
        (Math.abs(bp.x) <= 120 && bp.z >= 330 && bp.z <= 800); // Sudirman Avenue front row

      // ----------------------------------------------------------------------
      // 4. DIVERSE GROUND-FLOOR ENTRANCE DESIGNS (ONLY FOR FRONT-ROW / LANDMARKS)
      // ----------------------------------------------------------------------
      if (isFrontRow) {
        let frontDir: 'south' | 'north' | 'east' | 'west' = 'south';
        if (bp.z < -90) frontDir = 'south';
        else if (bp.z > 90) frontDir = 'north';
        else if (bp.x > 90) frontDir = 'west';
        else frontDir = 'east';

        const entranceGroup = new THREE.Group();

        if (archetype === 0) {
          // Entrance 0: Grand Double-Height Atrium Lobby (Lobi 2 Lantai 6.2m)
          const lobbyWall = new THREE.Mesh(new THREE.BoxGeometry(11.0, 6.2, 0.5), doorGlassMat);
          lobbyWall.position.y = 3.1;
          lobbyWall.matrixAutoUpdate = false;
          lobbyWall.updateMatrix();
          entranceGroup.add(lobbyWall);

          const dFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.4, 0.35), doorFrameMat);
          dFrame.position.set(0, 2.2, 0.1);
          dFrame.matrixAutoUpdate = false;
          dFrame.updateMatrix();
          entranceGroup.add(dFrame);

          const revDoor = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.8, 16), doorGlassMat);
          revDoor.position.set(0, 1.9, 0.2);
          revDoor.matrixAutoUpdate = false;
          revDoor.updateMatrix();
          entranceGroup.add(revDoor);

          const canopy = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.5, 4.5), trimMat);
          canopy.position.set(0, 5.8, 2.25);
          canopy.matrixAutoUpdate = false;
          canopy.updateMatrix();
          entranceGroup.add(canopy);

          [-5.0, 5.0].forEach((px) => {
            const pil = new THREE.Mesh(new THREE.BoxGeometry(0.7, 5.8, 0.7), trimMat);
            pil.position.set(px, 2.9, 4.1);
            pil.matrixAutoUpdate = false;
            pil.updateMatrix();
            entranceGroup.add(pil);
          });

        } else if (archetype === 1) {
          // Entrance 1: Aerodynamic Cantilevered Wing Canopy (Kanopi Sayap Modern)
          const lobbyWall = new THREE.Mesh(new THREE.BoxGeometry(9.0, 4.5, 0.4), doorGlassMat);
          lobbyWall.position.y = 2.25;
          lobbyWall.matrixAutoUpdate = false;
          lobbyWall.updateMatrix();
          entranceGroup.add(lobbyWall);

          const dFrame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.4, 0.3), doorFrameMat);
          dFrame.position.set(0, 1.7, 0.1);
          dFrame.matrixAutoUpdate = false;
          dFrame.updateMatrix();
          entranceGroup.add(dFrame);

          const commDoor = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.1), commDoorMat);
          commDoor.position.set(0, 1.7, 0.26);
          commDoor.matrixAutoUpdate = false;
          commDoor.updateMatrix();
          entranceGroup.add(commDoor);

          const canopy = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.35, 5.5), trimMat);
          canopy.position.set(0, 4.4, 2.75);
          canopy.rotation.x = -0.06;
          canopy.matrixAutoUpdate = false;
          canopy.updateMatrix();
          entranceGroup.add(canopy);

          [-4.2, 4.2].forEach((cx) => {
            const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.8, 8), antennaMat);
            cable.position.set(cx, 6.2, 2.6);
            cable.rotation.x = 0.5;
            cable.matrixAutoUpdate = false;
            cable.updateMatrix();
            entranceGroup.add(cable);
          });

        } else if (archetype === 2) {
          // Entrance 2: Neoclassical Colonnade (Portiko 4 Pilar Bundar)
          const lobbyWall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 4.8, 0.4), doorGlassMat);
          lobbyWall.position.y = 2.4;
          lobbyWall.matrixAutoUpdate = false;
          lobbyWall.updateMatrix();
          entranceGroup.add(lobbyWall);

          const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.6, 4.2), trimMat);
          porticoRoof.position.set(0, 4.8, 2.1);
          porticoRoof.matrixAutoUpdate = false;
          porticoRoof.updateMatrix();
          entranceGroup.add(porticoRoof);

          [-4.5, -1.5, 1.5, 4.5].forEach((px) => {
            const col = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 4.8, 16), trimMat);
            col.position.set(px, 2.4, 3.8);
            col.matrixAutoUpdate = false;
            col.updateMatrix();
            entranceGroup.add(col);
          });

          const dFrame = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.4, 0.3), doorFrameMat);
          dFrame.position.set(0, 1.7, 0.1);
          dFrame.matrixAutoUpdate = false;
          dFrame.updateMatrix();
          entranceGroup.add(dFrame);

          const commDoor = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.1), commDoorMat);
          commDoor.position.set(0, 1.7, 0.26);
          commDoor.matrixAutoUpdate = false;
          commDoor.updateMatrix();
          entranceGroup.add(commDoor);

        } else {
          // Entrance 3: Circular Glass Rotunda (Rotunda Kaca Bundar)
          const rotunda = new THREE.Mesh(
            new THREE.CylinderGeometry(4.6, 4.6, 4.5, 24, 1, false, 0, Math.PI),
            doorGlassMat
          );
          rotunda.position.set(0, 2.25, 2.0);
          rotunda.matrixAutoUpdate = false;
          rotunda.updateMatrix();
          entranceGroup.add(rotunda);

          const rotundaRoof = new THREE.Mesh(
            new THREE.CylinderGeometry(5.0, 5.0, 0.45, 24, 1, false, 0, Math.PI),
            trimMat
          );
          rotundaRoof.position.set(0, 4.5, 2.0);
          rotundaRoof.matrixAutoUpdate = false;
          rotundaRoof.updateMatrix();
          entranceGroup.add(rotundaRoof);

          const dFrame = new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.2, 0.25), doorFrameMat);
          dFrame.position.set(0, 1.6, 4.2);
          dFrame.matrixAutoUpdate = false;
          dFrame.updateMatrix();
          entranceGroup.add(dFrame);
        }

        // Illuminated Entrance Lobby Sign
        const lobbySign = new THREE.Mesh(
          new THREE.BoxGeometry(5.5, 0.8, 0.2),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        lobbySign.position.set(0, 5.0, 0.3);
        lobbySign.matrixAutoUpdate = false;
        lobbySign.updateMatrix();
        entranceGroup.add(lobbySign);

        if (frontDir === 'south') {
          entranceGroup.position.set(0, 0, bp.d / 2);
        } else if (frontDir === 'north') {
          entranceGroup.position.set(0, 0, -bp.d / 2);
          entranceGroup.rotation.y = Math.PI;
        } else if (frontDir === 'west') {
          entranceGroup.position.set(-bp.w / 2, 0, 0);
          entranceGroup.rotation.y = -Math.PI / 2;
        } else {
          entranceGroup.position.set(bp.w / 2, 0, 0);
          entranceGroup.rotation.y = Math.PI / 2;
        }
        entranceGroup.matrixAutoUpdate = false;
        entranceGroup.updateMatrix();
        towerGroup.add(entranceGroup);
      }

      // Red Aviation Blinking Beacons (Front Row / Tall towers only)
      if (isFrontRow && bp.h > 70) {
        const beaconGeo = new THREE.SphereGeometry(1.4, 8, 6);
        const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff1e1e });
        const beacon = new THREE.Mesh(beaconGeo, beaconMat);
        beacon.position.set(0, bp.h + 21, 0);
        beacon.matrixAutoUpdate = false;
        beacon.updateMatrix();
        towerGroup.add(beacon);
      }

      // Rooftop Helipad with 'H' marking on selected tall towers
      if (isFrontRow && bp.h > 85 && bIdx % 3 === 0) {
        const heliGroup = new THREE.Group();
        const padRadius = Math.min(bp.w, bp.d) * 0.32;
        const heliBase = new THREE.Mesh(
          new THREE.CylinderGeometry(padRadius, padRadius, 0.4, 24),
          new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
        );
        heliBase.matrixAutoUpdate = false;
        heliBase.updateMatrix();
        heliGroup.add(heliBase);

        const heliRing = new THREE.Mesh(
          new THREE.RingGeometry(padRadius * 0.65, padRadius * 0.8, 24),
          new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
        );
        heliRing.rotateX(-Math.PI / 2);
        heliRing.position.y = 0.22;
        heliRing.matrixAutoUpdate = false;
        heliRing.updateMatrix();
        heliGroup.add(heliRing);

        const barW = padRadius * 0.16;
        const barH = padRadius * 0.85;
        [-padRadius * 0.25, padRadius * 0.25].forEach((hx) => {
          const hBar = new THREE.Mesh(new THREE.PlaneGeometry(barW, barH), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
          hBar.rotateX(-Math.PI / 2);
          hBar.position.set(hx, 0.23, 0);
          hBar.matrixAutoUpdate = false;
          hBar.updateMatrix();
          heliGroup.add(hBar);
        });

        const hCross = new THREE.Mesh(new THREE.PlaneGeometry(padRadius * 0.5, barW), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
        hCross.rotateX(-Math.PI / 2);
        hCross.position.set(0, 0.23, 0);
        hCross.matrixAutoUpdate = false;
        hCross.updateMatrix();
        heliGroup.add(hCross);

        heliGroup.position.set(0, bp.h + 5.2, 0);
        heliGroup.matrixAutoUpdate = false;
        heliGroup.updateMatrix();
        towerGroup.add(heliGroup);
      }

      // Rooftop Illuminated Neon Billboards on key skyline towers or dedicated landmarks
      if (isFrontRow && (bp.customSign || (bp.h > 90 && bIdx % 4 === 1))) {
        const signData = bp.customSign || billboardSigns[(bIdx / 4 | 0) % billboardSigns.length];
        const bbTex = createBillboardTexture(signData.text, signData.bg, signData.fg);
        const bbMat = new THREE.MeshBasicMaterial({ map: bbTex });

        const bbWidth = Math.min(bp.w * 0.85, 28);
        const bbHeight = 6.5;
        const bbMesh = new THREE.Mesh(new THREE.PlaneGeometry(bbWidth, bbHeight), bbMat);
        bbMesh.position.set(0, bp.h + 5.0, bp.d / 2 + 0.2);
        bbMesh.matrixAutoUpdate = false;
        bbMesh.updateMatrix();
        towerGroup.add(bbMesh);

        [-bbWidth * 0.45, bbWidth * 0.45].forEach((lx) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.0, 0.4), antennaMat);
          leg.position.set(lx, bp.h + 2.5, bp.d / 2);
          leg.matrixAutoUpdate = false;
          leg.updateMatrix();
          towerGroup.add(leg);
        });
      }

      towerGroup.position.set(bp.x, 0, bp.z);
      towerGroup.matrixAutoUpdate = false;
      towerGroup.updateMatrix();

      // Assign to regional chunk
      if (bp.z < -340) {
        chunkNorth.add(towerGroup);
      } else if (bp.x > 340) {
        chunkEast.add(towerGroup);
      } else if (bp.x < -340) {
        chunkWest.add(towerGroup);
      } else {
        chunkSudirman.add(towerGroup);
      }
    });

    // ------------------------------------------------------------------------
    // MERGE ALL BACKDROP TOWERS (ROWS 4 & 5) INTO 3 UNIFIED BUFFER MESHES
    // ------------------------------------------------------------------------
    if (backdropFacadeGeos.length > 0) {
      const mergedBF = mergeGeometries(backdropFacadeGeos, false);
      if (mergedBF) {
        const m = new THREE.Mesh(mergedBF, new THREE.MeshStandardMaterial({ color: DINDING.batuGelap, roughness: 0.72, metalness: 0.08 }));
        m.matrixAutoUpdate = false;
        chunkBackdrop.add(m);
      }
      backdropFacadeGeos.forEach((g) => g.dispose());
    }

    if (backdropGlassGeos.length > 0) {
      const mergedBG = mergeGeometries(backdropGlassGeos, false);
      if (mergedBG) {
        const m = new THREE.Mesh(mergedBG, new THREE.MeshStandardMaterial({
          color: KACA.abuBiru,
          roughness: 0.2,
          metalness: 0.5,
          emissive: isNightMode ? new THREE.Color(0xf4c98a) : new THREE.Color(0x000000),
          emissiveIntensity: isNightMode ? 0.32 : 0.0
        }));
        m.matrixAutoUpdate = false;
        chunkBackdrop.add(m);
      }
      backdropGlassGeos.forEach((g) => g.dispose());
    }

    if (backdropTrimGeos.length > 0) {
      const mergedBT = mergeGeometries(backdropTrimGeos, false);
      if (mergedBT) {
        const m = new THREE.Mesh(mergedBT, new THREE.MeshStandardMaterial({ color: DINDING.arang, roughness: 0.55, metalness: 0.15 }));
        m.matrixAutoUpdate = false;
        chunkBackdrop.add(m);
      }
      backdropTrimGeos.forEach((g) => g.dispose());
    }

    chunkNorth.matrixAutoUpdate = false;
    chunkNorth.updateMatrix();
    chunkEast.matrixAutoUpdate = false;
    chunkEast.updateMatrix();
    chunkWest.matrixAutoUpdate = false;
    chunkWest.updateMatrix();
    chunkSudirman.matrixAutoUpdate = false;
    chunkSudirman.updateMatrix();
    chunkBackdrop.matrixAutoUpdate = false;
    chunkBackdrop.updateMatrix();

    const regionChunks: RegionChunk[] = [
      { name: 'North Merdeka', group: chunkNorth, centerX: 0, centerZ: -460, maxDist: 1250 },
      { name: 'East Gambir', group: chunkEast, centerX: 460, centerZ: -100, maxDist: 1250 },
      { name: 'West Museum', group: chunkWest, centerX: -460, centerZ: -100, maxDist: 1250 },
      { name: 'Sudirman Thamrin', group: chunkSudirman, centerX: 0, centerZ: 580, maxDist: 1250 },
      { name: 'Backdrop Skyline', group: chunkBackdrop, centerX: 0, centerZ: 0, maxDist: 1600 }
    ];

    // ------------------------------------------------------------------------
    // 1B. INTER-BLOCK CITY STREETS & GREY SIDEWALKS (BETWEEN ROWS OF SKYSCRAPERS)
    // ------------------------------------------------------------------------
    const asphaltTex = GtaWorldBuilder.createAsphaltTexture();
    const interRoadMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      roughness: 0.85,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });

    const sidewalkTex = GtaWorldBuilder.createSidewalkTexture();
    const interSidewalkMat = new THREE.MeshStandardMaterial({
      map: sidewalkTex,
      roughness: 0.70,
      metalness: 0.08,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });

    const whiteLineMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      depthTest: true,
      depthWrite: false
    });

    interface InterStreetDef {
      x: number;
      z: number;
      w: number;
      d: number;
    }

    const interStreets: InterStreetDef[] = [
      // Streets between North Rows (Row 1: -380, Row 2: -440, Row 3: -500)
      { x: 0, z: -410, w: 1096, d: 16 }, // Street between Row 1 & Row 2
      { x: 0, z: -470, w: 1096, d: 16 }, // Street between Row 2 & Row 3
      { x: 0, z: -530, w: 1096, d: 14 }, // Perimeter service street inside boundary wall

      // Streets between East Columns (Row 1: 380, Row 2: 440, Row 3: 500)
      { x: 410, z: -100, w: 16, d: 880 }, // Street between Row 1 & Row 2
      { x: 470, z: -100, w: 16, d: 880 }, // Street between Row 2 & Row 3
      { x: 530, z: -100, w: 14, d: 880 }, // Perimeter service street inside boundary wall

      // Streets between West Columns (Row 1: -380, Row 2: -440, Row 3: -500)
      { x: -410, z: -100, w: 16, d: 880 }, // Street between Row 1 & Row 2
      { x: -470, z: -100, w: 16, d: 880 }, // Street between Row 2 & Row 3
      { x: -530, z: -100, w: 14, d: 880 }, // Perimeter service street inside boundary wall

      // Streets flanking Sudirman Corridor (West side)
      { x: -165, z: 580, w: 16, d: 500 }, // Street between Row 1 & Row 2
      { x: -215, z: 580, w: 16, d: 500 }, // Street between Row 2 & Row 3
      { x: -260, z: 580, w: 14, d: 500 }, // Perimeter service street

      // Streets flanking Sudirman Corridor (East side)
      { x: 165, z: 580, w: 16, d: 500 }, // Street between Row 1 & Row 2
      { x: 215, z: 580, w: 16, d: 500 }, // Street between Row 2 & Row 3
      { x: 260, z: 580, w: 14, d: 500 }, // Perimeter service street

      // South end boundary service street
      { x: 0, z: 818, w: 530, d: 16 },

      // Sudirman cross-streets connecting avenue to side blocks
      { x: -160, z: 410, w: 220, d: 14 },
      { x: 160, z: 410, w: 220, d: 14 },
      { x: -160, z: 500, w: 220, d: 14 },
      { x: 160, z: 500, w: 220, d: 14 },
      { x: -160, z: 620, w: 220, d: 14 },
      { x: 160, z: 620, w: 220, d: 14 },
      { x: -160, z: 740, w: 220, d: 14 },
      { x: 160, z: 740, w: 220, d: 14 }
    ];

    const streetRoadGeos: THREE.BufferGeometry[] = [];
    const streetSidewalkGeos: THREE.BufferGeometry[] = [];
    const streetDashGeos: THREE.BufferGeometry[] = [];

    interStreets.forEach((st) => {
      const isHoriz = st.w > st.d;

      // Dark asphalt roadway (elevated cleanly at y = 0.05m with isotropic UVs)
      const rGeo = new THREE.PlaneGeometry(st.w, st.d);
      const uvs = rGeo.attributes.uv;
      for (let i = 0; i < uvs.count; i++) {
        uvs.setXY(i, uvs.getX(i) * (st.w / 12), uvs.getY(i) * (st.d / 12));
      }
      rGeo.rotateX(-Math.PI / 2);
      rGeo.translate(st.x, 0.05, st.z);
      streetRoadGeos.push(rGeo);

      // PEDESTRIAN SIDEWALKS (TROTOAR KOTA WARNA ABU-ABU) FLANKING THE ROADWAY
      const swWidth = 5.0;
      const swOffset = isHoriz ? st.d / 2 + swWidth / 2 : st.w / 2 + swWidth / 2;

      [-swOffset, swOffset].forEach((off) => {
        const swW = isHoriz ? st.w : swWidth;
        const swD = isHoriz ? swWidth : st.d;
        const swGeo = new THREE.PlaneGeometry(swW, swD);
        const swUvs = swGeo.attributes.uv;
        for (let i = 0; i < swUvs.count; i++) {
          swUvs.setXY(i, swUvs.getX(i) * (swW / 6), swUvs.getY(i) * (swD / 6));
        }
        swGeo.rotateX(-Math.PI / 2);
        swGeo.translate(
          isHoriz ? st.x : st.x + off,
          0.14,
          isHoriz ? st.z + off : st.z
        );
        streetSidewalkGeos.push(swGeo);
      });

      // Center dashed dividing line (elevated at y = 0.08m)
      const lineLen = isHoriz ? st.w : st.d;
      const numDashes = Math.floor(lineLen / 8);
      for (let d = -numDashes / 2; d < numDashes / 2; d++) {
        const dGeo = new THREE.PlaneGeometry(isHoriz ? 4 : 0.4, isHoriz ? 0.4 : 4);
        dGeo.rotateX(-Math.PI / 2);
        dGeo.translate(
          isHoriz ? st.x + d * 8 : st.x,
          0.08,
          isHoriz ? st.z : st.z + d * 8
        );
        streetDashGeos.push(dGeo);
      }
    });

    if (streetRoadGeos.length > 0) {
      const mergedRoads = mergeGeometries(streetRoadGeos, false);
      if (mergedRoads) {
        const rMesh = new THREE.Mesh(mergedRoads, interRoadMat);
        rMesh.matrixAutoUpdate = false;
        targetGroup.add(rMesh);
      }
      streetRoadGeos.forEach((g) => g.dispose());
    }

    if (streetSidewalkGeos.length > 0) {
      const mergedSidewalks = mergeGeometries(streetSidewalkGeos, false);
      if (mergedSidewalks) {
        const swMesh = new THREE.Mesh(mergedSidewalks, interSidewalkMat);
        swMesh.matrixAutoUpdate = false;
        targetGroup.add(swMesh);
      }
      streetSidewalkGeos.forEach((g) => g.dispose());
    }

    if (streetDashGeos.length > 0) {
      const mergedDashes = mergeGeometries(streetDashGeos, false);
      if (mergedDashes) {
        const dMesh = new THREE.Mesh(mergedDashes, whiteLineMat);
        dMesh.matrixAutoUpdate = false;
        dMesh.renderOrder = 3;
        targetGroup.add(dMesh);
      }
      streetDashGeos.forEach((g) => g.dispose());
    }

    // ------------------------------------------------------------------------
    // 1C. PEMBATAS TERRAIN (JAKARTA EXPRESSWAY SOUND BARRIER WALL AT ROW 3)
    // Solid concrete base, steel posts, acoustic tinted glass panels & highway signs
    // ------------------------------------------------------------------------
    const barrierBaseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, metalness: 0.2 });
    const barrierGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.65,
      roughness: 0.15,
      metalness: 0.8
    });
    const barrierPostMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.85 });

    interface BarrierWallSegment {
      minX: number; maxX: number;
      minZ: number; maxZ: number;
      name: string;
    }

    const barrierWalls: BarrierWallSegment[] = [
      // North Wall behind Row 3 (z = -548)
      { minX: -548, maxX: 548, minZ: -550, maxZ: -546, name: 'Pembatas Tol Merdeka Utara' },
      // East Wall behind Row 3 (x = 548)
      { minX: 546, maxX: 550, minZ: -548, maxZ: 330, name: 'Pembatas Tol Merdeka Timur' },
      // West Wall behind Row 3 (x = -548)
      { minX: -550, maxX: -546, minZ: -548, maxZ: 330, name: 'Pembatas Tol Merdeka Barat' },
      // South-East Corner Connector
      { minX: 275, maxX: 548, minZ: 328, maxZ: 332, name: 'Pembatas Tol Sudirman Timur' },
      // South-West Corner Connector
      { minX: -548, maxX: -275, minZ: 328, maxZ: 332, name: 'Pembatas Tol Sudirman Barat' },
      // Sudirman East Flank behind Row 3 (x = 275)
      { minX: 273, maxX: 277, minZ: 330, maxZ: 835, name: 'Pembatas Tol Sudirman Sisi Timur' },
      // Sudirman West Flank behind Row 3 (x = -275)
      { minX: -277, maxX: -273, minZ: 330, maxZ: 835, name: 'Pembatas Tol Sudirman Sisi Barat' },
      // South Terminus Wall (z = 835)
      { minX: -275, maxX: 275, minZ: 833, maxZ: 837, name: 'Pembatas Tol Ujung Selatan Semanggi' }
    ];

    const barrierBaseGeos: THREE.BufferGeometry[] = [];
    const barrierGlassGeos: THREE.BufferGeometry[] = [];
    const barrierPostGeos: THREE.BufferGeometry[] = [];

    barrierWalls.forEach((bw) => {
      const lenX = Math.abs(bw.maxX - bw.minX);
      const lenZ = Math.abs(bw.maxZ - bw.minZ);
      const isX = lenX >= lenZ;
      const length = isX ? lenX : lenZ;
      const midX = (bw.minX + bw.maxX) / 2;
      const midZ = (bw.minZ + bw.maxZ) / 2;

      // Concrete Jersey barrier base (Height 1.4m, thickness 0.6m)
      const baseGeo = new THREE.BoxGeometry(isX ? length : 0.6, 1.4, isX ? 0.6 : length);
      baseGeo.translate(midX, 0.7, midZ);
      barrierBaseGeos.push(baseGeo);

      // Acoustic transparent tinted panel (Height 3.4m, y from 1.4m to 4.8m)
      const panelGeo = new THREE.BoxGeometry(isX ? length : 0.18, 3.4, isX ? 0.18 : length);
      panelGeo.translate(midX, 3.1, midZ);
      barrierGlassGeos.push(panelGeo);

      // Top steel rail capping
      const capGeo = new THREE.BoxGeometry(isX ? length : 0.35, 0.2, isX ? 0.35 : length);
      capGeo.translate(midX, 4.85, midZ);
      barrierPostGeos.push(capGeo);

      // Steel vertical support I-beams every 12m
      const numPosts = Math.floor(length / 12);
      for (let p = -numPosts / 2; p <= numPosts / 2; p++) {
        const postGeo = new THREE.BoxGeometry(0.35, 5.0, 0.35);
        postGeo.translate(
          isX ? midX + p * 12 : midX,
          2.5,
          isX ? midZ : midZ + p * 12
        );
        barrierPostGeos.push(postGeo);
      }

      // Solid physics box collider (Height 0m to 20m) - player and vehicles cannot cross!
      colliders.push({
        type: 'box',
        minX: bw.minX - 0.5,
        maxX: bw.maxX + 0.5,
        minZ: bw.minZ - 0.5,
        maxZ: bw.maxZ + 0.5,
        minY: 0,
        maxY: 20.0,
        isWalkableTop: false,
        name: bw.name
      });
    });

    if (barrierBaseGeos.length > 0) {
      const mergedBases = mergeGeometries(barrierBaseGeos, false);
      if (mergedBases) {
        const bMesh = new THREE.Mesh(mergedBases, barrierBaseMat);
        bMesh.matrixAutoUpdate = false;
        targetGroup.add(bMesh);
      }
      barrierBaseGeos.forEach((g) => g.dispose());
    }

    if (barrierGlassGeos.length > 0) {
      const mergedPanels = mergeGeometries(barrierGlassGeos, false);
      if (mergedPanels) {
        const pMesh = new THREE.Mesh(mergedPanels, barrierGlassMat);
        pMesh.matrixAutoUpdate = false;
        targetGroup.add(pMesh);
      }
      barrierGlassGeos.forEach((g) => g.dispose());
    }

    if (barrierPostGeos.length > 0) {
      const mergedPosts = mergeGeometries(barrierPostGeos, false);
      if (mergedPosts) {
        const postMesh = new THREE.Mesh(mergedPosts, barrierPostMat);
        postMesh.matrixAutoUpdate = false;
        targetGroup.add(postMesh);
      }
      barrierPostGeos.forEach((g) => g.dispose());
    }

    // Overhead highway directional portal gantries with signs
    const gantryPositions = [
      { x: 0, z: -540, rotY: 0, title: 'TOL LINGKAR LUAR JAKARTA' },
      { x: 0, z: 825, rotY: Math.PI, title: 'TOL DALAM KOTA - SENAYAN / TOMANG' }
    ];
    gantryPositions.forEach((gp) => {
      const gantryGroup = new THREE.Group();
      gantryGroup.position.set(gp.x, 0, gp.z);
      gantryGroup.rotation.y = gp.rotY;

      // Vertical truss columns
      [-14, 14].forEach((px) => {
        const pCol = new THREE.Mesh(new THREE.BoxGeometry(0.8, 8.5, 0.8), barrierPostMat);
        pCol.position.set(px, 4.25, 0);
        gantryGroup.add(pCol);
      });

      // Overhead cross beam
      const crossBeam = new THREE.Mesh(new THREE.BoxGeometry(29.6, 1.2, 1.0), barrierPostMat);
      crossBeam.position.set(0, 8.2, 0);
      gantryGroup.add(crossBeam);

      // Signboard
      const signCanvas = document.createElement('canvas');
      signCanvas.width = 1024;
      signCanvas.height = 256;
      const sctx = signCanvas.getContext('2d');
      if (sctx) {
        sctx.fillStyle = '#065f46'; // Indonesian highway green
        sctx.fillRect(0, 0, 1024, 256);
        sctx.strokeStyle = '#ffffff';
        sctx.lineWidth = 12;
        sctx.strokeRect(10, 10, 1004, 236);
        sctx.fillStyle = '#ffffff';
        sctx.font = 'bold 52px "Segoe UI", Arial, sans-serif';
        sctx.textAlign = 'center';
        sctx.textBaseline = 'middle';
        sctx.fillText(gp.title, 512, 90);
        sctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
        sctx.fillStyle = '#fde047';
        sctx.fillText('BATAS WILAYAH KOTA - BATAS KECEPATAN 100 KM/JAM', 512, 175);
      }
      const sTex = new THREE.CanvasTexture(signCanvas);
      const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 6.0), new THREE.MeshBasicMaterial({ map: sTex }));
      signMesh.position.set(0, 8.2, 0.55);
      gantryGroup.add(signMesh);

      gantryGroup.matrixAutoUpdate = false;
      gantryGroup.updateMatrix();
      targetGroup.add(gantryGroup);
    });

    // ------------------------------------------------------------------------
    // 2. TOWERING MATURE TROPICAL TREES (Scaled 10.5x to 13m height!)
    // Reduced to 12 spacious park trees (3 per quadrant) so the park is open,
    // airy, and not overcrowded ("pohonnya terlalu banyak tapi sudah benar")
    // ------------------------------------------------------------------------
    const natureTreeModels = ['tree_single_A', 'tree_single_B', 'trees_A_large', 'trees_B_large'];
    const treePositions = [
      // Northwest Quadrant (Lawn near playground)
      { x: -180, z: -180, model: 'trees_A_large' },
      { x: -220, z: -150, model: 'tree_single_A' },
      { x: -160, z: -220, model: 'tree_single_B' },
      { x: -245, z: -210, model: 'trees_A_large' },
      { x: -240, z: -105, model: 'tree_single_A' },
      // Northeast Quadrant (Lawn near campsite)
      { x: 180, z: -180, model: 'trees_B_large' },
      { x: 220, z: -150, model: 'tree_single_B' },
      { x: 160, z: -220, model: 'trees_A_large' },
      { x: 245, z: -210, model: 'trees_B_large' },
      { x: 240, z: -105, model: 'tree_single_B' },
      // Southwest Quadrant (Lawn near culinary village)
      { x: -180, z: 180, model: 'trees_A_large' },
      { x: -230, z: 200, model: 'tree_single_A' },
      { x: -160, z: 240, model: 'trees_B_large' },
      { x: -215, z: 255, model: 'tree_single_B' },
      // Southeast Quadrant (Lawn near fountain promenade)
      { x: 180, z: 180, model: 'trees_B_large' },
      { x: 230, z: 200, model: 'tree_single_B' },
      { x: 160, z: 240, model: 'tree_single_A' },
      { x: 215, z: 255, model: 'tree_single_A' }
    ];

    natureTreeModels.forEach((tm) => {
      gltfLoader.load(`/assets/models/kaykit/nature/${tm}.gltf`, (gltf) => {
        treePositions.filter((tp) => tp.model === tm).forEach((tp) => {
          const inst = gltf.scene.clone(true);
          // Scale 10.5x makes raw 1.2m model become 12.8m majestic tropical tree!
          inst.scale.set(10.5, 11.0, 10.5);
          inst.position.set(tp.x, 0, tp.z);
          inst.rotation.y = Math.random() * Math.PI * 2;
          inst.traverse((c) => {
            if ((c as THREE.Mesh).isMesh) {
              c.castShadow = true;
              c.receiveShadow = true;
            }
          });
          targetGroup.add(inst);
          registerCull(inst, 6);
        });
      });
    });

    treePositions.forEach((tp) => {
      colliders.push({
        type: 'circle',
        x: tp.x,
        z: tp.z,
        radius: 1.3,
        minY: 0,
        maxY: 13.0,
        isWalkableTop: false,
        name: 'Pohon Tropis Raksasa Monas'
      });
    });

    // ------------------------------------------------------------------------
    // 3. ROYAL PALM TREES (Majestic Palms along Main South/North Avenues)
    // ------------------------------------------------------------------------
    const palmCoords = [
      { x: -32, z: 180 }, { x: 32, z: 180 },
      { x: -32, z: 215 }, { x: 32, z: 215 },
      { x: -32, z: 250 }, { x: 32, z: 250 },
      { x: -32, z: 285 }, { x: 32, z: 285 },
      { x: -32, z: -180 }, { x: 32, z: -180 },
      { x: -32, z: -215 }, { x: 32, z: -215 },
      { x: -32, z: -250 }, { x: 32, z: -250 },
      { x: -32, z: -285 }, { x: 32, z: -285 }
    ];

    gltfLoader.load('/assets/models/nature/tree_palmDetailedTall.glb', (gltf) => {
      palmCoords.forEach((pc) => {
        const palm = gltf.scene.clone(true);
        palm.scale.set(10.5, 11.0, 10.5);
        palm.position.set(pc.x, 0, pc.z);
        palm.traverse((c) => {
          if ((c as THREE.Mesh).isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        targetGroup.add(palm);
        registerCull(palm, 6);

        colliders.push({
          type: 'circle',
          x: pc.x,
          z: pc.z,
          radius: 1.1,
          minY: 0,
          maxY: 13.0,
          isWalkableTop: false,
          name: 'Pohon Palem Raja Megah'
        });
      });
    });

    // ------------------------------------------------------------------------
    // 4. SCATTER 3D GRASS TUFTS (24 neatly spaced tufts for performance)
    // ------------------------------------------------------------------------
    gltfLoader.load('/assets/models/nature/grass_large.glb', (gltf) => {
      for (let g = 0; g < 24; g++) {
        const angle = (g / 24) * Math.PI * 2;
        const dist = 160 + (g % 4) * 25;
        const gx = Math.cos(angle) * dist;
        const gz = Math.sin(angle) * dist;

        const gMesh = gltf.scene.clone(true);
        gMesh.scale.set(3.2, 3.5, 3.2);
        gMesh.position.set(gx, 0.05, gz);
        gMesh.rotation.y = Math.random() * Math.PI * 2;
        targetGroup.add(gMesh);
      }
    });

    // ------------------------------------------------------------------------
    // 5. MOSSY BOULDERS (With Walkable Tops for 3D Parkour Jumping!)
    // ------------------------------------------------------------------------
    const mossRockMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 });
    const rockClusters = [
      { x: -220, z: -220, s: 2.8 },
      { x: -225, z: -210, s: 2.2 },
      { x: 220, z: -220, s: 2.6 },
      { x: 225, z: -210, s: 2.0 },
      { x: 220, z: 220, s: 2.8 },
      { x: -220, z: 220, s: 2.4 }
    ];

    rockClusters.forEach((rc) => {
      const rockGeo = new THREE.DodecahedronGeometry(rc.s, 0);
      const rock = new THREE.Mesh(rockGeo, mossRockMat);
      rock.position.set(rc.x, rc.s * 0.75, rc.z);
      rock.rotation.set(Math.random(), Math.random(), Math.random());
      rock.castShadow = true;
      rock.receiveShadow = true;
      targetGroup.add(rock);

      colliders.push({
        type: 'circle',
        x: rc.x,
        z: rc.z,
        radius: rc.s * 0.95,
        minY: 0,
        maxY: rc.s * 1.4,
        isWalkableTop: true,
        name: 'Batu Karang Taman'
      });
    });

    // ------------------------------------------------------------------------
    // 6. CAMPSITE API UNGGUN IN EAST PARK
    // ------------------------------------------------------------------------
    const campfireGroup = new THREE.Group();
    const stoneRingGeo = new THREE.DodecahedronGeometry(0.4, 0);
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(stoneRingGeo, mossRockMat);
      st.position.set(Math.cos(ang) * 1.6, 0.25, Math.sin(ang) * 1.6);
      campfireGroup.add(st);
    }
    const fireLight = new THREE.PointLight(0xf97316, isNightMode ? 1.8 : 0.0, 18);
    fireLight.position.y = 1.0;
    fireLight.visible = isNightMode;
    campfireGroup.add(fireLight);
    streetLamps.push(fireLight);
    campfireGroup.position.set(210, 0, -210);
    targetGroup.add(campfireGroup);

    // ------------------------------------------------------------------------
    // 7. STREET LAMPS WITH WARM LIGHTS ALONG ROADS
    // ------------------------------------------------------------------------
    const lampMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.2 });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const lampPositions = [
      // South Boulevard Sidewalk (z = 302)
      { x: -220, z: 302 }, { x: -110, z: 302 }, { x: 110, z: 302 }, { x: 220, z: 302 },
      // North Boulevard Sidewalk (z = -302)
      { x: -220, z: -302 }, { x: -110, z: -302 }, { x: 110, z: -302 }, { x: 220, z: -302 },
      // East Boulevard Sidewalk (x = 302)
      { x: 302, z: -180 }, { x: 302, z: 0 }, { x: 302, z: 180 },
      // West Boulevard Sidewalk (x = -302)
      { x: -302, z: -180 }, { x: -302, z: 0 }, { x: -302, z: 180 },
      // Sudirman Avenue Sidewalks (x = +- 28)
      { x: -28, z: 380 }, { x: 28, z: 380 },
      { x: -28, z: 460 }, { x: 28, z: 460 },
      { x: -28, z: 540 }, { x: 28, z: 540 },
      { x: -28, z: 620 }, { x: 28, z: 620 },
      { x: -28, z: 700 }, { x: 28, z: 700 },
      { x: -28, z: 780 }, { x: 28, z: 780 }
    ];

    lampPositions.forEach((lp) => {
      const lampGroup = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 6.0, 8), lampMat);
      post.position.y = 3.0;
      lampGroup.add(post);

      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.9), lampGlowMat);
      lantern.position.y = 6.2;
      lampGroup.add(lantern);

      lampGroup.position.set(lp.x, 0, lp.z);
      targetGroup.add(lampGroup);

      colliders.push({
        type: 'circle',
        x: lp.x,
        z: lp.z,
        radius: 0.5,
        minY: 0,
        maxY: 6.5,
        isWalkableTop: false,
        name: 'Tiang Lampu Jalan Klasik'
      });
    });

    // ------------------------------------------------------------------------
    // 8. BUSTLING ANGKRINGAN STREET FOOD VILLAGES (8 TRADITIONAL ANGKRINGAN CARTS)
    // Authentic Indonesian wooden carts with spoke wheels, curved canvas tarps,
    // hanging glowing Petromax lanterns, charcoal clay anglo stoves with steaming kettles,
    // trays of sate telur puyuh, sate usus, nasi kucing, and wooden lincak benches!
    // ------------------------------------------------------------------------
    const teakWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.75 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.8 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x271911, roughness: 0.85 });
    const clayAngloMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.85 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const kettleMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 });
    const foodTrayMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 });
    const sateMeatMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.7 });
    const bananaLeafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
    const glassCupMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65, roughness: 0.1 });
    const teaLiquidMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.3 });
    const petromaxBrassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9, roughness: 0.2 });
    const petromaxMantleMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const buildAngkringan = (
      ax: number,
      az: number,
      rotY: number,
      title: string,
      tarpColor: number
    ) => {
      const aGroup = new THREE.Group();

      // 1. Wooden Cart Frame (2.8m x 1.4m x 0.9m)
      const cartBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.75, 1.4), teakWoodMat);
      cartBody.position.y = 0.85;
      cartBody.castShadow = true;
      cartBody.receiveShadow = true;
      aGroup.add(cartBody);

      // Cart upper counter tabletop
      const counterTop = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.08, 1.55), darkWoodMat);
      counterTop.position.y = 1.25;
      counterTop.castShadow = true;
      counterTop.receiveShadow = true;
      aGroup.add(counterTop);

      // Glass display cabinet for sate & snacks on left half of counter
      const cabinetFrame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.65, 1.2), darkWoodMat);
      cabinetFrame.position.set(-0.7, 1.6, 0);
      cabinetFrame.castShadow = true;
      aGroup.add(cabinetFrame);

      // Food trays inside display: Sate Telur Puyuh & Usus
      const tray1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.45), foodTrayMat);
      tray1.position.set(-0.7, 1.4, 0.25);
      aGroup.add(tray1);
      for (let s = -3; s <= 3; s++) {
        const sate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.35), sateMeatMat);
        sate.position.set(-0.7 + s * 0.14, 1.45, 0.25);
        aGroup.add(sate);
      }

      // Nasi Kucing wrapped in banana leaves
      const tray2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.45), foodTrayMat);
      tray2.position.set(-0.7, 1.4, -0.25);
      aGroup.add(tray2);
      for (let n = -2; n <= 2; n++) {
        const nasi = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.14, 4), bananaLeafMat);
        nasi.position.set(-0.7 + n * 0.2, 1.48, -0.25);
        aGroup.add(nasi);
      }

      // 2. Anglo Arang (Charcoal Clay Brazier) & Steaming Teko Ceret on right half
      const anglo = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.4, 16), clayAngloMat);
      anglo.position.set(0.75, 1.45, 0);
      anglo.castShadow = true;
      aGroup.add(anglo);

      const ember = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 12), emberMat);
      ember.position.set(0.75, 1.64, 0);
      aGroup.add(ember);

      // Steaming Kettle (Ceret Air Panas)
      const kettleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.38, 16), kettleMat);
      kettleBody.position.set(0.75, 1.85, 0);
      kettleBody.castShadow = true;
      aGroup.add(kettleBody);

      const kettleSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.25, 8), kettleMat);
      kettleSpout.rotateZ(-Math.PI / 4);
      kettleSpout.position.set(0.98, 1.95, 0);
      aGroup.add(kettleSpout);

      // Glass Cups with Teh Nasgitel
      [-0.15, 0.15].forEach((gx) => {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.16, 10), glassCupMat);
        cup.position.set(0.75 + gx, 1.34, 0.5);
        aGroup.add(cup);
        const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.12, 10), teaLiquidMat);
        tea.position.set(0.75 + gx, 1.32, 0.5);
        aGroup.add(tea);
      });

      // 3. Dual Spoke Wooden Wheels (Diameter 1.1m)
      [-1.1, 1.1].forEach((wx) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.1, 16), wheelMat);
        wheel.rotateZ(Math.PI / 2);
        wheel.position.set(wx, 0.52, 0.76);
        wheel.castShadow = true;
        aGroup.add(wheel);

        const wheel2 = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.1, 16), wheelMat);
        wheel2.rotateZ(Math.PI / 2);
        wheel2.position.set(wx, 0.52, -0.76);
        wheel2.castShadow = true;
        aGroup.add(wheel2);
      });

      // 4. Bamboo Canopy Supports & Curved Tarp Cover
      const bambooMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.6 });
      const tarpMat = new THREE.MeshStandardMaterial({ color: tarpColor, roughness: 0.7, side: THREE.DoubleSide });

      const poleOffsets = [
        { x: -1.4, z: -0.7 }, { x: -1.4, z: 0.7 },
        { x: 1.4, z: -0.7 }, { x: 1.4, z: 0.7 }
      ];
      poleOffsets.forEach((po) => {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.7, 8), bambooMat);
        pole.position.set(po.x, 2.1, po.z);
        pole.castShadow = true;
        aGroup.add(pole);
      });

      // Curved canvas tarp roof
      const tarpRoof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 2.1), tarpMat);
      tarpRoof.position.set(0, 2.9, 0);
      tarpRoof.castShadow = true;
      aGroup.add(tarpRoof);

      // Flaps overhang
      const flapF = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 0.06), tarpMat);
      flapF.position.set(0, 2.7, 1.05);
      aGroup.add(flapF);
      const flapB = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 0.06), tarpMat);
      flapB.position.set(0, 2.7, -1.05);
      aGroup.add(flapB);

      // 5. Hanging Glowing Petromax Lantern (Lampu Gas Petromax Khas Angkringan)
      const petromaxGroup = new THREE.Group();
      const pTop = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.12, 12), petromaxBrassMat);
      pTop.position.y = 0.22;
      petromaxGroup.add(pTop);

      const pMantle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 12), petromaxMantleMat);
      pMantle.position.y = 0.08;
      petromaxGroup.add(pMantle);

      const pBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.14, 12), petromaxBrassMat);
      pBottom.position.y = -0.08;
      petromaxGroup.add(pBottom);

      const pLight = new THREE.PointLight(0xf59e0b, isNightMode ? 1.4 : 0.0, 10.0);
      pLight.position.y = 0.08;
      pLight.visible = isNightMode;
      petromaxGroup.add(pLight);
      streetLamps.push(pLight);

      petromaxGroup.position.set(0, 2.45, 0);
      aGroup.add(petromaxGroup);

      // 6. Long Wooden Lincak Benches on front and back
      [-1.4, 1.4].forEach((bz) => {
        const benchGroup = new THREE.Group();
        const bSeat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.45), teakWoodMat);
        bSeat.position.y = 0.45;
        bSeat.castShadow = true;
        benchGroup.add(bSeat);

        [-1.1, 1.1].forEach((lx) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.4), darkWoodMat);
          leg.position.set(lx, 0.225, 0);
          benchGroup.add(leg);
        });

        benchGroup.position.set(0, 0, bz);
        aGroup.add(benchGroup);
      });

      aGroup.position.set(ax, 0, az);
      aGroup.rotation.y = rotY;
      targetGroup.add(aGroup);

      // Physics colliders for cart and benches
      colliders.push({
        type: 'box',
        minX: ax - 1.7,
        maxX: ax + 1.7,
        minZ: az - 1.7,
        maxZ: az + 1.7,
        minY: 0,
        maxY: 3.1,
        isWalkableTop: true,
        name: title
      });
    };

    // Spawn 8 Authentic Angkringan Stalls across Southwest & Southeast Promenade Plazas
    // Southwest Angkringan Village (Lenggang Kuliner Barat)
    buildAngkringan(-165, 205, 0, 'Angkringan Kopi Joss Mas Gareng', 0x1d4ed8);
    buildAngkringan(-165, 225, 0, 'Angkringan Wedang Jahe Mbah Min', 0xea580c);
    buildAngkringan(-165, 245, 0, 'Angkringan Sate Telur Puyuh Cak Narto', 0x15803d);
    buildAngkringan(-165, 265, 0, 'Angkringan Nasi Kucing Mbak Sri', 0xb91c1c);

    // Southeast Angkringan Village (Lenggang Kuliner Timur)
    buildAngkringan(165, 205, Math.PI, 'Angkringan Teh Poci Nasgitel Pak Kumis', 0xf59e0b);
    buildAngkringan(165, 225, Math.PI, 'Angkringan Khas Solo Mas Joko', 0x0284c7);
    buildAngkringan(165, 245, Math.PI, 'Angkringan Sekar Wangi Yogyakarta', 0x16a34a);
    buildAngkringan(165, 265, Math.PI, 'Angkringan Nasi Liwet & Baceman Bu Endang', 0xd97706);

    // Complementary Traditional Festival Kiosks & Warung Tenda (Lenggang Jakarta)
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.7 });

    // A. Warung Kerak Telor Bang Udin (Merah-Putih)
    const warungUdin = new THREE.Group();
    const counterUdin = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.2, 2.0), woodMat);
    counterUdin.position.y = 0.6;
    counterUdin.castShadow = true;
    warungUdin.add(counterUdin);

    const awningUdin = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 2.6), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
    awningUdin.position.y = 2.8;
    awningUdin.rotation.x = 0.15;
    warungUdin.add(awningUdin);

    warungUdin.position.set(-195, 0, 215);
    targetGroup.add(warungUdin);
    colliders.push({
      type: 'box',
      minX: -198,
      maxX: -192,
      minZ: 213.5,
      maxZ: 216.5,
      minY: 0,
      maxY: 3.0,
      isWalkableTop: true,
      name: 'Warung Kerak Telor Bang Udin'
    });

    // B. Kedai Es Cendol Batavia (Hijau-Kuning)
    const kedaiCendol = new THREE.Group();
    const counterCendol = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.2, 2.0), woodMat);
    counterCendol.position.y = 0.6;
    counterCendol.castShadow = true;
    kedaiCendol.add(counterCendol);

    const awningCendol = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.35, 2.6), new THREE.MeshStandardMaterial({ color: 0x16a34a }));
    awningCendol.position.y = 2.8;
    awningCendol.rotation.x = 0.15;
    kedaiCendol.add(awningCendol);

    kedaiCendol.position.set(-195, 0, 235);
    targetGroup.add(kedaiCendol);
    colliders.push({
      type: 'box',
      minX: -198,
      maxX: -192,
      minZ: 233.5,
      maxZ: 236.5,
      minY: 0,
      maxY: 3.0,
      isWalkableTop: true,
      name: 'Kedai Es Cendol Durian'
    });

    // C. Kios Batik & Souvenir
    const kiosBatik = new THREE.Group();
    const counterBatik = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.2, 2.0), woodMat);
    counterBatik.position.y = 0.6;
    counterBatik.castShadow = true;
    kiosBatik.add(counterBatik);

    const awningBatik = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.35, 2.6), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
    awningBatik.position.y = 2.8;
    awningBatik.rotation.x = 0.15;
    kiosBatik.add(awningBatik);

    kiosBatik.position.set(-195, 0, 255);
    targetGroup.add(kiosBatik);
    colliders.push({
      type: 'box',
      minX: -198,
      maxX: -192,
      minZ: 253.5,
      maxZ: 256.5,
      minY: 0,
      maxY: 3.0,
      isWalkableTop: true,
      name: 'Kios Cinderamata & Batik Monas'
    });

    // Wooden Park Benches on open promenade
    const benchPositions = [
      { x: -188, z: 210, rot: 0 },
      { x: -188, z: 230, rot: 0 },
      { x: -188, z: 250, rot: 0 },
      { x: 188, z: 215, rot: Math.PI },
      { x: 188, z: 235, rot: Math.PI },
      { x: 188, z: 255, rot: Math.PI }
    ];
    benchPositions.forEach((bp) => {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.8), woodMat);
      seat.position.y = 0.45;
      bench.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.65, 0.14), woodMat);
      back.position.set(0, 0.8, -0.35);
      bench.add(back);
      bench.position.set(bp.x, 0, bp.z);
      bench.rotation.y = bp.rot;
      targetGroup.add(bench);

      colliders.push({
        type: 'box',
        minX: bp.x - 1.3,
        maxX: bp.x + 1.3,
        minZ: bp.z - 0.55,
        maxZ: bp.z + 0.55,
        minY: 0,
        maxY: 0.9,
        isWalkableTop: true,
        name: 'Bangku Taman Kayu'
      });
    });

    // ------------------------------------------------------------------------
    // 9. INTERACTIVE STREET PROPS (Traffic Cones & Oil Barrels)
    // ------------------------------------------------------------------------
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const coneWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6, roughness: 0.4 });

    const propCoords = [
      { type: 'cone', x: -8, z: 160 }, { type: 'cone', x: 0, z: 160 }, { type: 'cone', x: 8, z: 160 },
      { type: 'cone', x: -8, z: 170 }, { type: 'cone', x: 8, z: 170 },
      { type: 'barrel', x: -16, z: 162 }, { type: 'barrel', x: 16, z: 162 },
      { type: 'barrel', x: -16, z: 180 }, { type: 'barrel', x: 16, z: 180 }
    ];

    propCoords.forEach((p, idx) => {
      if (p.type === 'cone') {
        const coneGroup = new THREE.Group();
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 1.2), coneMat);
        base.position.y = 0.08;
        coneGroup.add(base);

        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.4, 12), coneMat);
        cone.position.y = 0.8;
        coneGroup.add(cone);

        const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.3, 12), coneWhiteMat);
        stripe.position.y = 0.75;
        coneGroup.add(stripe);

        coneGroup.position.set(p.x, 0, p.z);
        targetGroup.add(coneGroup);

        streetProps.push({
          id: `cone-${idx}`,
          mesh: coneGroup,
          x: p.x,
          y: 0,
          z: p.z,
          radius: 0.7,
          vx: 0,
          vy: 0,
          vz: 0,
          rotX: 0,
          rotY: 0,
          rotZ: 0,
          vRotX: 0,
          vRotY: 0,
          isHit: false,
          mass: 1.0
        });
      } else {
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.8, 16), barrelMat);
        barrel.position.set(p.x, 0.9, p.z);
        targetGroup.add(barrel);

        streetProps.push({
          id: `barrel-${idx}`,
          mesh: barrel,
          x: p.x,
          y: 0,
          z: p.z,
          radius: 0.85,
          vx: 0,
          vy: 0,
          vz: 0,
          rotX: 0,
          rotY: 0,
          rotZ: 0,
          vRotX: 0,
          vRotY: 0,
          isHit: false,
          mass: 2.5
        });
      }
    });

    // ------------------------------------------------------------------------
    // 9. URBAN CITY STREET FURNITURE: LAMPU JALAN PJU, BANGKU TROTOAR, & PEDAGANG KAKI LIMA (PKL)
    // ------------------------------------------------------------------------
    const urbanGroup = new THREE.Group();
    targetGroup.add(urbanGroup);

    // 9A. MODERN PJU HIGHWAY & BOULEVARD STREET LIGHTS (Batched for 60 FPS)
    const pjuPoleGeos: THREE.BufferGeometry[] = [];
    const pjuHeadGeos: THREE.BufferGeometry[] = [];
    const pjuPoleMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.75 });
    const pjuLensMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const pjuPositions: { x: number; z: number; rotY: number }[] = [
      // Sudirman Avenue Boulevard Flanks (x = ±29m)
      { x: -29, z: 370, rotY: Math.PI / 2 },
      { x: 29, z: 370, rotY: -Math.PI / 2 },
      { x: -29, z: 430, rotY: Math.PI / 2 },
      { x: 29, z: 430, rotY: -Math.PI / 2 },
      { x: -29, z: 490, rotY: Math.PI / 2 },
      { x: 29, z: 490, rotY: -Math.PI / 2 },
      { x: -29, z: 550, rotY: Math.PI / 2 },
      { x: 29, z: 550, rotY: -Math.PI / 2 },
      { x: -29, z: 690, rotY: Math.PI / 2 },
      { x: 29, z: 690, rotY: -Math.PI / 2 },
      { x: -29, z: 750, rotY: Math.PI / 2 },
      { x: 29, z: 750, rotY: -Math.PI / 2 },
      // South Ring Road (Jl. Merdeka Selatan)
      { x: -260, z: 356, rotY: 0 },
      { x: -180, z: 356, rotY: 0 },
      { x: -100, z: 356, rotY: 0 },
      { x: 100, z: 356, rotY: 0 },
      { x: 180, z: 356, rotY: 0 },
      { x: 260, z: 356, rotY: 0 }
    ];

    pjuPositions.forEach((pj, idx) => {
      // Main Vertical Pole (Height 8.5m)
      const pole = new THREE.CylinderGeometry(0.18, 0.24, 8.5, 10);
      pole.translate(0, 4.25, 0);

      // Cantilevered Angled Arm extending over road (3.2m long)
      const arm = new THREE.BoxGeometry(0.12, 0.12, 3.2);
      arm.rotateX(0.18);
      arm.translate(0, 8.5, 1.5);

      // Merge pole + arm
      const poleCombo = mergeGeometries([pole, arm]);
      pole.dispose();
      arm.dispose();
      if (poleCombo) {
        poleCombo.rotateY(pj.rotY);
        poleCombo.translate(pj.x, 0.14, pj.z);
        pjuPoleGeos.push(poleCombo);
      }

      // Aerodynamic LED Luminaire Fixture Head
      const head = new THREE.BoxGeometry(0.7, 0.22, 1.4);
      head.rotateX(0.18);
      head.rotateY(pj.rotY);
      const armOffsetZ = Math.cos(pj.rotY) * 2.9;
      const armOffsetX = Math.sin(pj.rotY) * 2.9;
      head.translate(pj.x + armOffsetX, 8.65, pj.z + armOffsetZ);
      pjuHeadGeos.push(head);

      // Warm Street Point Light (Active at night, zero overhead during daytime)
      if (idx % 2 === 0) {
        const pjuLight = new THREE.PointLight(0xfef08a, isNightMode ? 1.6 : 0.0, 32.0);
        pjuLight.position.set(pj.x + armOffsetX, 8.4, pj.z + armOffsetZ);
        pjuLight.visible = isNightMode;
        targetGroup.add(pjuLight);
        streetLamps.push(pjuLight);
      }
    });

    if (pjuPoleGeos.length > 0) {
      const mergedPoles = mergeGeometries(pjuPoleGeos);
      if (mergedPoles) {
        const poleMesh = new THREE.Mesh(mergedPoles, pjuPoleMat);
        poleMesh.matrixAutoUpdate = false;
        urbanGroup.add(poleMesh);
      }
      pjuPoleGeos.forEach((g) => g.dispose());
    }

    if (pjuHeadGeos.length > 0) {
      const mergedHeads = mergeGeometries(pjuHeadGeos);
      if (mergedHeads) {
        const headMesh = new THREE.Mesh(mergedHeads, pjuLensMat);
        headMesh.matrixAutoUpdate = false;
        urbanGroup.add(headMesh);
      }
      pjuHeadGeos.forEach((g) => g.dispose());
    }

    // 9B. MODERN PEDESTRIAN STREET BENCHES (TEMPAT DUDUK TROTOAR KOTA)
    const urbanBenchGeos: THREE.BufferGeometry[] = [];
    const urbanBenchMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.65 });
    const benchLegMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.85 });

    const urbanBenchPositions = [
      { x: -31, z: 390, rotY: Math.PI / 2 },
      { x: 31, z: 390, rotY: -Math.PI / 2 },
      { x: -31, z: 450, rotY: Math.PI / 2 },
      { x: 31, z: 450, rotY: -Math.PI / 2 },
      { x: -31, z: 520, rotY: Math.PI / 2 },
      { x: 31, z: 520, rotY: -Math.PI / 2 },
      { x: -31, z: 660, rotY: Math.PI / 2 },
      { x: 31, z: 660, rotY: -Math.PI / 2 },
      { x: -31, z: 720, rotY: Math.PI / 2 },
      { x: 31, z: 720, rotY: -Math.PI / 2 },
      { x: -140, z: 358, rotY: 0 },
      { x: 140, z: 358, rotY: 0 }
    ];

    urbanBenchPositions.forEach((ub) => {
      // Slatted Wooden Seat Planks (3 planks)
      for (let s = 0; s < 3; s++) {
        const plank = new THREE.BoxGeometry(2.4, 0.08, 0.22);
        plank.translate(0, 0.48, -0.25 + s * 0.25);
        plank.rotateY(ub.rotY);
        plank.translate(ub.x, 0.14, ub.z);
        urbanBenchGeos.push(plank);
      }
      // Wooden Backrest Planks (2 planks)
      for (let b = 0; b < 2; b++) {
        const backPlank = new THREE.BoxGeometry(2.4, 0.22, 0.08);
        backPlank.translate(0, 0.72 + b * 0.26, -0.38);
        backPlank.rotateY(ub.rotY);
        backPlank.translate(ub.x, 0.14, ub.z);
        urbanBenchGeos.push(backPlank);
      }

      // Cast-Iron Side Legs
      [-1.1, 1.1].forEach((lx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 0.75), benchLegMat);
        leg.position.set(lx, 0.38, 0);
        leg.rotation.y = ub.rotY;
        leg.position.set(
          ub.x + Math.cos(ub.rotY) * lx,
          0.14 + 0.38,
          ub.z - Math.sin(ub.rotY) * lx
        );
        urbanGroup.add(leg);
      });

      colliders.push({
        type: 'box',
        minX: ub.x - 1.4,
        maxX: ub.x + 1.4,
        minZ: ub.z - 0.7,
        maxZ: ub.z + 0.7,
        minY: 0,
        maxY: 1.2,
        isWalkableTop: true,
        name: 'Bangku Trotoar Kota'
      });
    });

    if (urbanBenchGeos.length > 0) {
      const mergedBenches = mergeGeometries(urbanBenchGeos);
      if (mergedBenches) {
        const bMesh = new THREE.Mesh(mergedBenches, urbanBenchMat);
        bMesh.matrixAutoUpdate = false;
        urbanGroup.add(bMesh);
      }
      urbanBenchGeos.forEach((g) => g.dispose());
    }

    // 9C. PEDAGANG KAKI LIMA (AUTHENTIC INDONESIAN ROADSIDE FOOD VENDORS)
    const buildStreetVendorCart = (
      x: number,
      z: number,
      rotY: number,
      title: string,
      tarpHex: number,
      cartType: 'bakso' | 'siomay' | 'cendol' | 'gorengan' | 'starling'
    ) => {
      const vGroup = new THREE.Group();
      vGroup.position.set(x, 0.14, z);
      vGroup.rotation.y = rotY;

      if (cartType === 'starling') {
        // Sepeda Kopi Keliling ("Starling" - Onthel Bicycle Coffee Vendor)
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.85, roughness: 0.3 });
        // Bicycle wheels
        [-0.85, 0.85].forEach((wx) => {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.08, 16), frameMat);
          w.rotateZ(Math.PI / 2);
          w.position.set(wx, 0.48, 0);
          vGroup.add(w);
        });
        // Frame tubing
        const bFrame = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.08), frameMat);
        bFrame.position.set(0, 0.65, 0);
        vGroup.add(bFrame);

        // Rear wooden cargo crate holding hot water thermoses & sachet display
        const crate = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.75, 0.85),
          new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 })
        );
        crate.position.set(-0.65, 0.95, 0);
        vGroup.add(crate);

        // Stainless steel thermos flasks
        [-0.25, 0.25].forEach((tx) => {
          const thermos = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.14, 0.55, 12),
            new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
          );
          thermos.position.set(-0.65 + tx, 1.45, 0);
          vGroup.add(thermos);
        });

        // Vertical display lattice of instant coffee sachets
        const rackCanvas = document.createElement('canvas');
        rackCanvas.width = 256;
        rackCanvas.height = 128;
        const rCtx = rackCanvas.getContext('2d');
        if (rCtx) {
          rCtx.fillStyle = '#dc2626';
          rCtx.fillRect(0, 0, 128, 128);
          rCtx.fillStyle = '#0f172a';
          rCtx.fillRect(128, 0, 128, 128);
          rCtx.fillStyle = '#fef08a';
          rCtx.font = 'bold 22px Arial';
          rCtx.fillText('KOPI STARLING', 30, 70);
        }
        const rackTex = new THREE.CanvasTexture(rackCanvas);
        const rackMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.5), new THREE.MeshBasicMaterial({ map: rackTex }));
        rackMesh.position.set(-0.65, 1.6, 0.44);
        vGroup.add(rackMesh);

      } else {
        // Standard Wooden 2-Wheeled Roadside Cart (Gerobak Kaki Lima)
        const cartMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.75 });
        const cart = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 1.3), cartMat);
        cart.position.set(0, 0.75, 0);
        vGroup.add(cart);

        // Big spoke wheels
        [-0.75, 0.75].forEach((wx) => {
          const w = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.42, 0.12, 16),
            new THREE.MeshStandardMaterial({ color: 0x271911, roughness: 0.9 })
          );
          w.rotateZ(Math.PI / 2);
          w.position.set(wx, 0.42, -0.72);
          vGroup.add(w);
        });

        // Glass Food Display / Aluminum Steamer Box on Top Counter
        const glassTop = new THREE.Mesh(
          new THREE.BoxGeometry(1.5, 0.85, 1.1),
          new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65, roughness: 0.1 })
        );
        glassTop.position.set(-0.35, 1.55, 0);
        vGroup.add(glassTop);

        // Stainless Pot / Steamer (Wok or Soup Kettle)
        const pot = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.35, 0.5, 16),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
        );
        pot.position.set(0.65, 1.38, 0);
        vGroup.add(pot);

        // Colorful Fabric Tarp Canopy Roof
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(2.7, 0.12, 1.6),
          new THREE.MeshStandardMaterial({ color: tarpHex, roughness: 0.7 })
        );
        canopy.position.set(0, 2.35, 0);
        canopy.rotation.x = 0.1;
        vGroup.add(canopy);

        // Canopy Corner Poles
        [-1.2, 1.2].forEach((px) => {
          [-0.65, 0.65].forEach((pz) => {
            const p = new THREE.Mesh(
              new THREE.CylinderGeometry(0.04, 0.04, 1.3, 8),
              new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 })
            );
            p.position.set(px, 1.75, pz);
            vGroup.add(p);
          });
        });

        // 2 Low Foldable Wooden Stools for Customers
        [-1.1, 1.1].forEach((bx) => {
          const stool = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.38, 0.55),
            new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 })
          );
          stool.position.set(bx, 0.19, 1.2);
          vGroup.add(stool);
        });

        // Banner Sign on Front of Cart
        const signCanvas = document.createElement('canvas');
        signCanvas.width = 512;
        signCanvas.height = 128;
        const sCtx = signCanvas.getContext('2d');
        if (sCtx) {
          sCtx.fillStyle = '#fef08a';
          sCtx.fillRect(0, 0, 512, 128);
          sCtx.strokeStyle = '#dc2626';
          sCtx.lineWidth = 6;
          sCtx.strokeRect(4, 4, 504, 120);
          sCtx.fillStyle = '#991b1b';
          sCtx.font = 'bold 34px sans-serif';
          sCtx.textAlign = 'center';
          sCtx.fillText(title, 256, 75);
        }
        const sTex = new THREE.CanvasTexture(signCanvas);
        const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.52), new THREE.MeshBasicMaterial({ map: sTex }));
        signMesh.position.set(0, 0.75, 0.67);
        vGroup.add(signMesh);
      }

      urbanGroup.add(vGroup);

      colliders.push({
        type: 'box',
        minX: x - 1.6,
        maxX: x + 1.6,
        minZ: z - 1.2,
        maxZ: z + 1.2,
        minY: 0,
        maxY: 2.6,
        isWalkableTop: true,
        name: `Pedagang Kaki Lima: ${title}`
      });
    };

    // Spawn 5 Diverse Street Food PKLs along Sudirman Boulevard Sidewalks
    buildStreetVendorCart(31, 415, -Math.PI / 2, 'BAKSO MALANG CAK TOTOK', 0x0284c7, 'bakso');
    buildStreetVendorCart(-31, 475, Math.PI / 2, 'SIOMAY & BATAGOR BANDUNG', 0x16a34a, 'siomay');
    buildStreetVendorCart(31, 545, -Math.PI / 2, 'ES CENDOL DAWET AYU', 0xd97706, 'cendol');
    buildStreetVendorCart(-31, 685, Math.PI / 2, 'KOPI STARLING MAS JOKO', 0x18181b, 'starling');
    buildStreetVendorCart(31, 745, -Math.PI / 2, 'GORENGAN CRISPY MAS AGUS', 0xeab308, 'gorengan');

    return {
      culledObjects,
      regionChunks
    };
  }
}
