import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { loadSharedAnimationClips } from './characterManager';
import {
  CollectibleCoin,
  CollectibleGem,
  JumpPad,
  SpeedBoostPad,
  StreetProp,
  NpcEntity,
  WorldCollider,
  PlayerState,
  VehicleState
} from './types';

export interface SpawedCollectiblesResult {
  coins: CollectibleCoin[];
  gems: CollectibleGem[];
  jumpPads: JumpPad[];
  speedBoostPads: SpeedBoostPad[];
  timeTrialRings: THREE.Mesh[];
  npcs: NpcEntity[];
  streetProps: StreetProp[];
}

export class GtaCollectiblesManager {
  /**
   * Spawns all interactive items: Gold Rupiah coins, Zamrud gems, Jump Trampolines, Speed pads, NPCs, Street props
   */
  public static spawnAll(
    scene: THREE.Scene,
    colliders: WorldCollider[]
  ): SpawedCollectiblesResult {
    const coins: CollectibleCoin[] = [];
    const gems: CollectibleGem[] = [];
    const jumpPads: JumpPad[] = [];
    const speedBoostPads: SpeedBoostPad[] = [];
    const timeTrialRings: THREE.Mesh[] = [];
    const npcs: NpcEntity[] = [];
    const streetProps: StreetProp[] = [];

    // ------------------------------------------------------------------------
    // 1. GOLD RUPIAH COINS (Colossal Golden Medallions with Glowing Aura)
    // ------------------------------------------------------------------------
    const coinGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.22, 16);
    coinGeo.rotateX(Math.PI / 2);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0xd97706,
      emissiveIntensity: 0.65
    });

    const auraRingGeo = new THREE.RingGeometry(0.5, 1.4, 16);
    auraRingGeo.rotateX(-Math.PI / 2);
    const auraRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45
    });

    const coinPositions = [
      // 1. Trail ascending the South Grand Stairs safely above stone treads (y=1.5 to 7.8)
      { x: 0, y: 2.2, z: 142 },
      { x: 0, y: 3.6, z: 134 },
      { x: 0, y: 5.0, z: 126 },
      { x: 0, y: 6.4, z: 118 },
      { x: 0, y: 8.2, z: 110 },
      // 2. On the Colossal Monas Plaza Terrace Base 1 (Elevated above terrace surface y = 7.0)
      { x: -45, y: 8.5, z: 95 },
      { x: 45, y: 8.5, z: 95 },
      { x: -85, y: 8.5, z: 60 },
      { x: 85, y: 8.5, z: 60 },
      { x: -95, y: 8.5, z: 0 },
      { x: 95, y: 8.5, z: 0 },
      { x: -85, y: 8.5, z: -60 },
      { x: 85, y: 8.5, z: -60 },
      { x: 0, y: 8.5, z: -95 },
      // 3. South Lawn Promenade & Cultural Plaza
      { x: 0, y: 1.85, z: 175 },
      { x: 0, y: 1.85, z: 210 },
      { x: 0, y: 1.85, z: 250 },
      { x: -195, y: 5.2, z: 215 }, // Above Warung Bang Udin roof
      { x: 85, y: 4.5, z: 220 },   // Near Ondel-Ondel
      // 4. Sudirman Avenue & Bundaran HI
      { x: 0, y: 1.85, z: 360 },
      { x: 0, y: 1.85, z: 440 },
      { x: 0, y: 1.85, z: 520 },
      { x: 0, y: 4.8, z: 620 },    // Bundaran HI fountain crest
      { x: 36, y: 1.85, z: 620 },
      { x: -36, y: 1.85, z: 620 },
      // 5. Grand Ring Boulevards (330m)
      { x: 90, y: 1.85, z: 330 },
      { x: -90, y: 1.85, z: 330 },
      { x: 330, y: 1.85, z: 90 },
      { x: -330, y: 1.85, z: 90 }
    ];

    coinPositions.forEach((cp, idx) => {
      const cGroup = new THREE.Group();
      const coinMesh = new THREE.Mesh(coinGeo, coinMat);
      coinMesh.castShadow = true;
      cGroup.add(coinMesh);

      // Shimmering Golden Ground Aura Ring
      const aura = new THREE.Mesh(auraRingGeo, auraRingMat);
      aura.position.y = -0.7;
      cGroup.add(aura);

      cGroup.position.set(cp.x, cp.y, cp.z);
      scene.add(cGroup);

      coins.push({
        id: `coin-${idx}`,
        mesh: cGroup,
        x: cp.x,
        y: cp.y,
        z: cp.z,
        baseY: cp.y,
        collected: false,
        value: 1000
      });
    });

    // ------------------------------------------------------------------------
    // 2. RARE ZAMRUD KHATULISTIWA GEMS
    // ------------------------------------------------------------------------
    const gemGeo = new THREE.OctahedronGeometry(0.85, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.85,
      roughness: 0.1,
      emissive: 0x0284c7,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.95
    });

    const gemSpots = [
      { id: 'gem-monas', x: 0, y: 9.5, z: 114, title: 'Zamrud Tangga Agung Monas' },
      { id: 'gem-warung', x: -195, y: 5.5, z: 215, title: 'Zamrud Lenggang Jakarta' },
      { id: 'gem-hi', x: 0, y: 19.5, z: 620, title: 'Zamrud Patung Selamat Datang' },
      { id: 'gem-peak', x: 0, y: 198.5, z: 0, title: 'Zamrud Puncak Monas 115m' }
    ];

    gemSpots.forEach((gs) => {
      const gMesh = new THREE.Mesh(gemGeo, gemMat);
      gMesh.position.set(gs.x, gs.y, gs.z);
      gMesh.castShadow = true;
      scene.add(gMesh);

      gems.push({
        id: gs.id,
        mesh: gMesh,
        x: gs.x,
        y: gs.y,
        z: gs.z,
        baseY: gs.y,
        collected: false,
        title: gs.title,
        value: 5000
      });
    });

    // ------------------------------------------------------------------------
    // 3. BOUNCY SPRING JUMP PADS (Trampolin Pelompat)
    // ------------------------------------------------------------------------
    const padMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 });
    const padSpringMat = new THREE.MeshStandardMaterial({ color: 0x09090b });

    const jumpPadCoords = [
      { x: -190, z: 225, force: 0.88 }, // Near Lenggang Jakarta
      { x: 0, z: 150, force: 0.95 },    // In front of South Grand Stairs
      { x: 0, z: 345, force: 0.85 },    // Near Sudirman entrance
      { x: 160, z: -160, force: 0.85 }  // Northeast Park
    ];

    jumpPadCoords.forEach((jp) => {
      const padGroup = new THREE.Group();
      const pBase = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.5, 0.2, 16), padSpringMat);
      pBase.position.y = 0.1;
      padGroup.add(pBase);

      const pTop = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.25, 16), padMat);
      pTop.position.y = 0.3;
      padGroup.add(pTop);

      padGroup.position.set(jp.x, 0, jp.z);
      scene.add(padGroup);

      jumpPads.push({
        x: jp.x,
        z: jp.z,
        mesh: padGroup,
        launchForce: jp.force
      });
    });

    // ------------------------------------------------------------------------
    // 4. NITRO SPEED BOOST STRIPS
    // ------------------------------------------------------------------------
    const boostMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
    const boostCoords = [
      { x: 0, z: 360 }, { x: 0, z: 440 }, { x: 0, z: 520 }, { x: 0, z: 580 },
      { x: 80, z: 330 }, { x: -80, z: 330 }
    ];

    boostCoords.forEach((bc) => {
      const bGroup = new THREE.Group();
      const chevron = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2), boostMat);
      chevron.rotation.x = -Math.PI / 2;
      chevron.position.y = 0.11;
      bGroup.add(chevron);
      bGroup.position.set(bc.x, 0, bc.z);
      scene.add(bGroup);

      speedBoostPads.push({
        x: bc.x,
        z: bc.z,
        mesh: bGroup
      });
    });

    // ------------------------------------------------------------------------
    // 5. STUNT WOODEN RAMPS
    // ------------------------------------------------------------------------
    const rampMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 });
    const ramp1 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.4, 4.0), rampMat);
    ramp1.position.set(0, 0.7, 160);
    ramp1.rotation.x = -0.3;
    scene.add(ramp1);

    const ramp2 = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.4, 4.0), rampMat);
    ramp2.position.set(160, 0.7, 0);
    ramp2.rotation.z = 0.3;
    scene.add(ramp2);

    // ------------------------------------------------------------------------
    // 6. TIME TRIAL CHECKPOINT RINGS (660m Protocol Ring Boulevards at +-330)
    // ------------------------------------------------------------------------
    const ringGeo = new THREE.TorusGeometry(4.5, 0.3, 8, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
    const ringCoords = [
      { x: 0, y: 4.5, z: 330, rotY: 0 },
      { x: 330, y: 4.5, z: 0, rotY: Math.PI / 2 },
      { x: 0, y: 4.5, z: -330, rotY: 0 },
      { x: -330, y: 4.5, z: 0, rotY: Math.PI / 2 }
    ];

    ringCoords.forEach((rc) => {
      const rMesh = new THREE.Mesh(ringGeo, ringMat.clone());
      rMesh.position.set(rc.x, rc.y, rc.z);
      rMesh.rotation.y = rc.rotY;
      rMesh.visible = false;
      scene.add(rMesh);
      timeTrialRings.push(rMesh);
    });

    // ------------------------------------------------------------------------
    // 7. CULTURAL NPCS (Bang Udin, Mbak Siti, Pak Hendra & Ondel-Ondel)
    // 100% Real 3D Humanoid Models Loaded Online with Skeletal Idle & Wave!
    // ------------------------------------------------------------------------
    const gltfLoader = new GLTFLoader();

    // Bang Udin (Blocky Humanoid - Master Chef Kerak Telor Betawi at Lenggang Jakarta)
    const udinGroup = new THREE.Group();
    udinGroup.position.set(-195, 0, 215);
    udinGroup.rotation.y = Math.PI / 2;
    scene.add(udinGroup);

    const udinModel = GtaCollectiblesManager.buildBlockyHumanoidNpc('udin');
    udinGroup.add(udinModel);

    const udinNpc: NpcEntity = {
      id: 'npc-udin',
      name: 'Bang Udin',
      role: 'Koki Legenda Kerak Telor Betawi',
      x: -195,
      z: 215,
      mesh: udinGroup,
      avatar: '👨🏽‍🍳',
      dialogue: [
        'Assalamu alaikum! Selamat datang di kawasan Lenggang Jakarta Monas, Juragan!',
        'Kerak Telor pulen buatan aye resep warisan engkong asli tahun 1928, pake ebi Cirebon gurih & kelapa sangrai.',
        'Nah, kunci Bajaj Oranye ude aye taroh di samping. Kalo berani, uji nyali kelilingin ring Merdeka 4 putaran!'
      ]
    };
    npcs.push(udinNpc);

    // Mbak Siti (Blocky Humanoid - Tourist Guide at Monas South Promenade)
    const sitiGroup = new THREE.Group();
    sitiGroup.position.set(65, 0, 220);
    sitiGroup.rotation.y = -Math.PI / 4;
    scene.add(sitiGroup);

    const sitiModel = GtaCollectiblesManager.buildBlockyHumanoidNpc('siti');
    sitiGroup.add(sitiModel);

    const sitiNpc: NpcEntity = {
      id: 'npc-siti',
      name: 'Mbak Siti',
      role: 'Pemandu Wisata Budaya Monas',
      x: 65,
      z: 220,
      mesh: sitiGroup,
      avatar: '👩🏻‍💼',
      dialogue: [
        'Halo selamat datang di Monas! Hari yang cerah sekali untuk menjelajahi ibu kota.',
        'Tahukah kamu? Museum Ruang Kemerdekaan di dalam Monas menyimpan Naskah Asli Proklamasi 1945 tulisan tangan Bung Karno!',
        'Kamu bisa naik lift ke dek puncak 115m untuk melihat pemandangan 360° seluruh Jakarta.'
      ]
    };
    npcs.push(sitiNpc);

    // Pak Hendra (Blocky Humanoid - Business Executive in Batik at Sudirman Crossing)
    const hendraGroup = new THREE.Group();
    hendraGroup.position.set(-28, 0, 335);
    hendraGroup.rotation.y = Math.PI / 6;
    scene.add(hendraGroup);

    const hendraModel = GtaCollectiblesManager.buildBlockyHumanoidNpc('hendra');
    hendraGroup.add(hendraModel);

    const hendraNpc: NpcEntity = {
      id: 'npc-hendra',
      name: 'Pak Hendra',
      role: 'Eksekutif Bisnis Sudirman',
      x: -28,
      z: 335,
      mesh: hendraGroup,
      avatar: '👨🏻‍💼',
      dialogue: [
        'Selamat siang! Koridor Sudirman-Thamrin sekarang megah sekali ya dengan deretan gedung pencakar langit baru.',
        'Kalau kamu mau keliling cepat, cobalah kendarai Bajaj Oranye atau gunakan nitro boost di jalan utama.',
        'Di ujung selatan jalan ini ada Bundaran HI yang air mancurnya indah sekali saat malam hari.'
      ]
    };
    npcs.push(hendraNpc);

    // Ondel-Ondel Betawi (Enhanced Authentic Cultural Puppet)
    const ondelGroup = new THREE.Group();
    const ondelBodyMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
    const ondelBody = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 3.8, 16), ondelBodyMat);
    ondelBody.position.y = 1.9;
    ondelBody.castShadow = true;
    ondelGroup.add(ondelBody);

    // Traditional Kain Sarung Kotak-Kotak Betawi
    const sarungMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.7 });
    const sarung = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.62, 2.0, 16), sarungMat);
    sarung.position.y = 1.0;
    ondelGroup.add(sarung);

    // Red Betawi Mask Face
    const faceMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
    const face = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 16), faceMat);
    face.position.set(0, 4.0, 0);
    face.scale.set(1.0, 1.25, 0.9);
    ondelGroup.add(face);

    // Iconic Giant Moustache
    const kumisMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.9 });
    const kumis = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.4), kumisMat);
    kumis.position.set(0, 3.75, 0.85);
    ondelGroup.add(kumis);

    // Round Big Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    [-0.38, 0.38].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), eyeMat);
      eye.position.set(ex, 4.15, 0.82);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), pupilMat);
      pupil.position.set(ex, 4.15, 0.98);
      ondelGroup.add(eye, pupil);
    });

    // Golden Crown with 16 Colorful Kembang Kelapa Spikes
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 });
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.05, 0.6, 16), crownMat);
    crown.position.y = 4.8;
    ondelGroup.add(crown);

    const spikeColors = [0xef4444, 0x3b82f6, 0x10b981, 0xfacc15, 0xa855f7];
    for (let s = 0; s < 16; s++) {
      const sAng = (s / 16) * Math.PI * 2;
      const sMat = new THREE.MeshStandardMaterial({ color: spikeColors[s % spikeColors.length], roughness: 0.5 });
      const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.6, 6), sMat);
      spike.position.set(Math.cos(sAng) * 0.95, 5.5, Math.sin(sAng) * 0.95);
      spike.rotation.z = Math.cos(sAng) * 0.35;
      spike.rotation.x = Math.sin(sAng) * 0.35;
      ondelGroup.add(spike);
    }

    ondelGroup.position.set(85, 0, 220);
    scene.add(ondelGroup);

    npcs.push({
      id: 'npc-ondel',
      name: 'Ondel-Ondel Betawi',
      role: 'Boneka Penolak Bala Budaya',
      x: 85,
      z: 220,
      mesh: ondelGroup,
      avatar: '🎭',
      dialogue: [
        'Teng nong-nong teng nong! Halo sohib budaya!',
        'Aye Ondel-Ondel Betawi, boneka megah pengawal pesta rakyat Jakarta sejak abad ke-16.',
        'Tahukah lu, topeng merah melambangkan keberanian laki-laki, sedang topeng putih melambangkan kebaikan hati perempuan!'
      ]
    });

    // ------------------------------------------------------------------------
    // 8. BUMPABLE STREET PROPS (Traffic Cones & Steel Barrels)
    // ------------------------------------------------------------------------
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const whiteStripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6, roughness: 0.3 });

    const coneCoords = [
      { x: 12, z: 80 }, { x: 18, z: 80 }, { x: 24, z: 80 },
      { x: -12, z: 80 }, { x: -18, z: 80 },
      { x: 4, z: 120 }, { x: -4, z: 120 },
      { x: 6, z: 145 }, { x: -6, z: 145 },
      { x: -40, z: 38 }, { x: -42, z: 42 },
      { x: 80, z: 12 }, { x: 80, z: 18 }
    ];

    coneCoords.forEach((c, idx) => {
      const coneGroup = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 0.9), coneMat);
      base.position.y = 0.05;
      base.castShadow = true;
      coneGroup.add(base);

      const coneBody = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.2, 10), coneMat);
      coneBody.position.y = 0.65;
      coneBody.castShadow = true;
      coneGroup.add(coneBody);

      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.25, 10), whiteStripeMat);
      stripe.position.y = 0.55;
      coneGroup.add(stripe);

      coneGroup.position.set(c.x, 0, c.z);
      scene.add(coneGroup);

      streetProps.push({
        id: `cone-${idx}`,
        mesh: coneGroup,
        x: c.x,
        y: 0,
        z: c.z,
        vx: 0,
        vy: 0,
        vz: 0,
        rotX: 0,
        rotY: Math.random() * Math.PI,
        rotZ: 0,
        vRotX: 0,
        vRotY: 0,
        radius: 0.6,
        isHit: false
      });
    });

    const barrelCoords = [
      { x: -78, z: 10 }, { x: -78, z: 14 },
      { x: 78, z: -10 }, { x: 78, z: -14 },
      { x: -2, z: 165 }, { x: 2, z: 165 }
    ];

    barrelCoords.forEach((b, idx) => {
      const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.4, 16), barrelMat);
      bMesh.position.set(b.x, 0.7, b.z);
      bMesh.castShadow = true;
      scene.add(bMesh);

      streetProps.push({
        id: `barrel-${idx}`,
        mesh: bMesh,
        x: b.x,
        y: 0,
        z: b.z,
        vx: 0,
        vy: 0,
        vz: 0,
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        vRotX: 0,
        vRotY: 0,
        radius: 0.9,
        isHit: false
      });
    });

    return {
      coins,
      gems,
      jumpPads,
      speedBoostPads,
      timeTrialRings,
      npcs,
      streetProps
    };
  }

  /**
   * Animates floating & rotating coins & gems
   */
  public static updateCollectiblesAnimation(
    coins: CollectibleCoin[],
    gems: CollectibleGem[],
    stepCount: number
  ) {
    const coinFloat = Math.sin(stepCount * 4) * 0.1;
    coins.forEach((c) => {
      if (!c.collected) {
        c.mesh.rotation.y += 0.04;
        c.mesh.position.y = c.baseY + coinFloat;
      }
    });

    const gemFloat = Math.cos(stepCount * 3) * 0.2;
    gems.forEach((g) => {
      if (!g.collected) {
        g.mesh.rotation.y += 0.03;
        g.mesh.position.y = g.baseY + gemFloat;
      }
    });
  }

  /**
   * Renders circular GTA radar minimap onto HTML5 canvas
   */
  public static drawMinimap(
    canvas: HTMLCanvasElement,
    p: PlayerState,
    v: VehicleState,
    timeTrialTimer: number | null,
    timeTrialCheckpoint: number,
    timeTrialRings: THREE.Mesh[]
  ) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, 144, 144);
    const rRadius = 66;
    const rCenterX = 72;
    const rCenterY = 72;
    const worldScale = 0.11;
    const currentPos = p.inVehicle ? v : p;

    ctx.save();
    ctx.beginPath();
    ctx.arc(rCenterX, rCenterY, rRadius, 0, Math.PI * 2);
    ctx.clip();

    // Latar radar: kertas, bukan biru malam. Radar adalah satu-satunya panel
    // HUD yang isinya digambar di kanvas, jadi paletnya ditulis di sini agar
    // sejalan dengan panel kertas di sekelilingnya.
    ctx.fillStyle = '#F6F2E9';
    ctx.fillRect(0, 0, 144, 144);

    // Cincin jarak
    ctx.strokeStyle = 'rgba(22, 53, 125, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(rCenterX, rCenterY, 22, 0, Math.PI * 2);
    ctx.arc(rCenterX, rCenterY, 44, 0, Math.PI * 2);
    ctx.stroke();

    // Taman Monas
    ctx.fillStyle = 'rgba(22, 107, 76, 0.18)';
    const parkScreenSize = 600 * worldScale;
    ctx.fillRect(
      rCenterX + (-currentPos.x - 300) * worldScale,
      rCenterY + (-currentPos.z - 300) * worldScale,
      parkScreenSize,
      parkScreenSize
    );

    // Center Monas Blip (Colossal base at 0, 0)
    const monasScrX = rCenterX + (0 - currentPos.x) * worldScale;
    const monasScrY = rCenterY + (0 - currentPos.z) * worldScale;
    ctx.fillStyle = '#A8471B';
    ctx.beginPath();
    ctx.arc(monasScrX, monasScrY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Bundaran HI Blip at (0, 620)
    const hiScrX = rCenterX + (0 - currentPos.x) * worldScale;
    const hiScrY = rCenterY + (620 - currentPos.z) * worldScale;
    ctx.fillStyle = '#16357D';
    ctx.beginPath();
    ctx.arc(hiScrX, hiScrY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Sanctum Narnia Dimension Pavilion Blip at (185, -85) - Purple Mystic Portal
    const sanctumScrX = rCenterX + (185.0 - currentPos.x) * worldScale;
    const sanctumScrY = rCenterY + (-85.0 - currentPos.z) * worldScale;
    ctx.fillStyle = '#B8810F';
    ctx.beginPath();
    ctx.arc(sanctumScrX, sanctumScrY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Time Trial Checkpoint Blip
    if (timeTrialTimer !== null) {
      const tr = timeTrialRings[timeTrialCheckpoint];
      if (tr) {
        const trScrX = rCenterX + (tr.position.x - currentPos.x) * worldScale;
        const trScrY = rCenterY + (tr.position.z - currentPos.z) * worldScale;
        ctx.fillStyle = '#166B4C';
        ctx.beginPath();
        ctx.arc(trScrX, trScrY, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw Player Arrow
    ctx.save();
    ctx.translate(rCenterX, rCenterY);
    ctx.rotate(-(p.inVehicle ? v.rotY : p.rotY));
    ctx.fillStyle = p.inVehicle ? '#A8471B' : '#16357D';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(5, 5);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  /**
   * Spawns fully-scaled, authentic Roblox blocky humanoid characters matching
   * the player character scale (2.25m tall, 1.22m wide) with Indonesian outfits!
   */
  public static buildBlockyHumanoidNpc(type: 'udin' | 'hendra' | 'siti'): THREE.Group {
    const root = new THREE.Group();

    const skinToneColor = type === 'udin' ? 0xd4a373 : type === 'siti' ? 0xffedd5 : 0xfed7aa;
    const skinMat = new THREE.MeshStandardMaterial({ color: skinToneColor, roughness: 0.5 });

    // 1. Torso Group (y = 1.35m)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 1.35, 0);
    root.add(torsoGroup);

    // Torso Texture Canvas
    const tCanvas = document.createElement('canvas');
    tCanvas.width = 256;
    tCanvas.height = 256;
    const tCtx = tCanvas.getContext('2d');
    if (tCtx) {
      if (type === 'udin') {
        // Baju Sadariah Putih Betawi with gold buttons & red cukin sash
        tCtx.fillStyle = '#f8fafc';
        tCtx.fillRect(0, 0, 256, 256);
        // Gold buttons
        tCtx.fillStyle = '#f59e0b';
        for (let b = 40; b < 220; b += 45) {
          tCtx.beginPath();
          tCtx.arc(128, b, 6, 0, Math.PI * 2);
          tCtx.fill();
        }
        // Red Betawi checkered cukin sash draped over shoulder
        tCtx.fillStyle = '#dc2626';
        tCtx.fillRect(20, 0, 60, 256);
        // Checkered stripes
        tCtx.strokeStyle = '#facc15';
        tCtx.lineWidth = 4;
        for (let y = 0; y < 256; y += 24) {
          tCtx.beginPath();
          tCtx.moveTo(20, y);
          tCtx.lineTo(80, y);
          tCtx.stroke();
        }
      } else if (type === 'siti') {
        // Mbak Siti: Toska Batik Kebaya Encim with floral motifs & golden brooch
        tCtx.fillStyle = '#0d9488';
        tCtx.fillRect(0, 0, 256, 256);
        // Floral vine embroidery
        tCtx.strokeStyle = '#fef08a';
        tCtx.lineWidth = 3;
        for (let y = 30; y < 240; y += 40) {
          tCtx.beginPath();
          tCtx.arc(100, y, 10, 0, Math.PI * 2);
          tCtx.stroke();
          tCtx.beginPath();
          tCtx.arc(156, y + 15, 10, 0, Math.PI * 2);
          tCtx.stroke();
        }
        // Gold Brooch Pin
        tCtx.fillStyle = '#f59e0b';
        tCtx.beginPath();
        tCtx.arc(128, 80, 14, 0, Math.PI * 2);
        tCtx.fill();
      } else {
        // Pak Hendra: Batik Parang Rusak Emas & Cokelat Sutra
        tCtx.fillStyle = '#451a03';
        tCtx.fillRect(0, 0, 256, 256);
        // Batik Gold Parang diagonal flourishes
        tCtx.strokeStyle = '#f59e0b';
        tCtx.lineWidth = 8;
        for (let d = -256; d < 512; d += 36) {
          tCtx.beginPath();
          tCtx.moveTo(d, 0);
          tCtx.lineTo(d + 128, 256);
          tCtx.stroke();
        }
        // Formal collar & tie
        tCtx.fillStyle = '#0f172a';
        tCtx.fillRect(116, 20, 24, 160);
      }
    }
    const tTex = new THREE.CanvasTexture(tCanvas);
    const torsoMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 1.35, 0.65),
      new THREE.MeshStandardMaterial({ map: tTex, roughness: 0.55 })
    );
    torsoMesh.castShadow = true;
    torsoGroup.add(torsoMesh);

    // 2. Head (y = 2.42m)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.42, 0);
    root.add(headGroup);

    const fCanvas = document.createElement('canvas');
    fCanvas.width = 256;
    fCanvas.height = 256;
    const fCtx = fCanvas.getContext('2d');
    if (fCtx) {
      fCtx.fillStyle = type === 'udin' ? '#d4a373' : type === 'siti' ? '#ffedd5' : '#fed7aa';
      fCtx.fillRect(0, 0, 256, 256);

      // Eyes
      fCtx.fillStyle = '#0f172a';
      fCtx.fillRect(65, 85, 24, 28);
      fCtx.fillRect(167, 85, 24, 28);
      // Highlights
      fCtx.fillStyle = '#ffffff';
      fCtx.fillRect(70, 88, 8, 8);
      fCtx.fillRect(172, 88, 8, 8);

      if (type === 'udin') {
        // Iconic Betawi curved thick black moustache
        fCtx.fillStyle = '#18181b';
        fCtx.beginPath();
        fCtx.ellipse(128, 145, 48, 14, 0, 0, Math.PI * 2);
        fCtx.fill();
        // Warm smile
        fCtx.strokeStyle = '#18181b';
        fCtx.lineWidth = 4;
        fCtx.beginPath();
        fCtx.arc(128, 165, 24, 0.1 * Math.PI, 0.9 * Math.PI);
        fCtx.stroke();
      } else if (type === 'siti') {
        // Friendly bright eyelashes & gentle red lipstick
        fCtx.fillStyle = '#e11d48';
        fCtx.beginPath();
        fCtx.arc(128, 160, 16, 0.1 * Math.PI, 0.9 * Math.PI);
        fCtx.fill();
      } else {
        // Pak Hendra: Executive wireframe glasses & friendly smile
        fCtx.strokeStyle = '#0f172a';
        fCtx.lineWidth = 5;
        fCtx.strokeRect(52, 75, 48, 44);
        fCtx.strokeRect(156, 75, 48, 44);
        fCtx.beginPath();
        fCtx.moveTo(100, 95);
        fCtx.lineTo(156, 95);
        fCtx.stroke();

        fCtx.strokeStyle = '#18181b';
        fCtx.lineWidth = 4;
        fCtx.beginPath();
        fCtx.arc(128, 168, 22, 0.15 * Math.PI, 0.85 * Math.PI);
        fCtx.stroke();
      }
    }
    const fTex = new THREE.CanvasTexture(fCanvas);
    const headMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.85, 24),
      new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.5 })
    );
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Head Stud
    const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.16, 16), skinMat);
    stud.position.set(0, 0.5, 0);
    headGroup.add(stud);

    // Hair or Peci Hat
    if (type === 'udin') {
      // Peci Hitam Beludru Khas Betawi
      const peci = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.45, 24),
        new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
      );
      peci.position.set(0, 0.44, 0);
      peci.scale.set(1.0, 1.0, 1.15);
      headGroup.add(peci);
    } else if (type === 'siti') {
      // Traditional Sanggul / Hair Bun with Jasmine Hairpin
      const hair = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.38, 24),
        new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 })
      );
      hair.position.set(0, 0.42, 0);
      headGroup.add(hair);

      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 }));
      bun.position.set(0, 0.35, -0.52);
      headGroup.add(bun);

      const jasmine = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), new THREE.MeshStandardMaterial({ color: 0xfef08a }));
      jasmine.position.set(0.28, 0.45, -0.4);
      headGroup.add(jasmine);
    } else {
      // Executive parted black hair
      const hair = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.35, 24),
        new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6 })
      );
      hair.position.set(0, 0.42, 0);
      hair.scale.set(1.02, 1.0, 1.08);
      headGroup.add(hair);
    }

    // 3. Arms (y = 1.35m)
    const armMat = new THREE.MeshStandardMaterial({
      color: type === 'udin' ? 0xf8fafc : type === 'siti' ? 0x0d9488 : 0x78350f,
      roughness: 0.6
    });
    [-1, 1].forEach((side) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.82, 1.85, 0);
      root.add(armGroup);

      const armBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.0, 0.44), armMat);
      armBox.position.set(0, -0.5, 0);
      armBox.castShadow = true;
      armGroup.add(armBox);

      // Hand
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), skinMat);
      hand.position.set(0, -1.05, 0);
      armGroup.add(hand);

      if (type === 'hendra' && side === -1) {
        // Gold Executive Watch
        const watch = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
        );
        watch.position.set(0, -0.92, 0);
        armGroup.add(watch);
      }
    });

    // 4. Legs (y = 0.62m)
    const legColor = type === 'udin' ? 0x18181b : type === 'siti' ? 0x78350f : 0x1e293b;
    const legMat = new THREE.MeshStandardMaterial({ color: legColor, roughness: 0.7 });
    [-1, 1].forEach((side) => {
      const legMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.25, 0.52), legMat);
      legMesh.position.set(side * 0.32, 0.62, 0);
      legMesh.castShadow = true;
      root.add(legMesh);

      // Shoes
      const shoeMat = new THREE.MeshStandardMaterial({
        color: type === 'udin' ? 0x3d200e : 0x09090b,
        roughness: 0.4
      });
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.22, 0.68), shoeMat);
      shoe.position.set(side * 0.32, 0.11, 0.08);
      root.add(shoe);
    });

    return root;
  }
}
