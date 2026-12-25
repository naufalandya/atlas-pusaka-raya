import * as THREE from 'three';
import { ambilIndeks } from './spatialIndex';
import { PlayerState, VehicleState, MouseState } from './types';

export interface PlayerLimbs {
  head: THREE.Group;
  torso: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
}

export interface CharacterController {
  group: THREE.Group;
  update: (dt: number, isMoving: boolean, isSprinting: boolean, isGrounded: boolean) => void;
  playAction: (name: 'idle' | 'walk' | 'run' | 'jump' | 'wave') => void;
  setSkin: (skinId: string) => Promise<void>;
  currentSkin: string;
}

export interface RobloxCharacterResult {
  group: THREE.Group;
  limbs: PlayerLimbs;
  controller: CharacterController;
}

let sharedClipsCache: THREE.AnimationClip[] | null = null;
export async function loadSharedAnimationClips(): Promise<THREE.AnimationClip[]> {
  if (sharedClipsCache) return sharedClipsCache;
  try {
    const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync('/assets/models/characters/Casual.glb');
    sharedClipsCache = gltf.animations || [];
    return sharedClipsCache;
  } catch (e) {
    console.warn('Failed to load shared animation clips:', e);
    return [];
  }
}

export const CHARACTER_SKINS: Record<string, { name: string; desc: string; icon: string }> = {
  casual: {
    name: 'Pemuda Santai Batavia',
    desc: 'Hoodie streetwear ungu-cyan, celana denim, sneakers kets',
    icon: '🧢'
  },
  soldier: {
    name: 'Pasukan Pengawal Monas',
    desc: 'Seragam upacara merah-emas pengawal pusaka, sabuk garuda',
    icon: '🎖️'
  },
  suit: {
    name: 'Eksekutif Sudirman',
    desc: 'Setelan jas formal SCBD navy, dasi sutra merah, sepatu pantofel',
    icon: '💼'
  },
  worker: {
    name: 'Mandor Proyek Jakarta',
    desc: 'Rompi proyek safety neon, radio walkie-talkie, celana kargo',
    icon: '👷🏽'
  },
  woman: {
    name: 'Nona Manis Metropolitan',
    desc: 'Jaket kasual pastel dengan aksen batik nusantara modern',
    icon: '👒'
  }
};

export class GtaCharacterManager {
  private static readonly tempCamVec = new THREE.Vector3();
  /**
   * Generates expressive 2D canvas face texture for the Roblox/Lego head
   */
  public static createRobloxFaceTexture(skinId: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Skin tone background (warm peachy tone)
      ctx.fillStyle = skinId === 'soldier' ? '#e5b894' : skinId === 'worker' ? '#d4a373' : '#fed7aa';
      ctx.fillRect(0, 0, 256, 256);

      // Cute anime / Roblox eyes with dual sparkle highlights
      const eyeY = 110;
      [-42, 42].forEach((offset) => {
        const eyeX = 128 + offset;

        // Eye White (Sclera)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(eyeX, eyeY, 19, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Iris (Deep navy-slate or brown)
        ctx.fillStyle = skinId === 'woman' ? '#0284c7' : '#0f172a';
        ctx.beginPath();
        ctx.ellipse(eyeX, eyeY + 2, 12, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        // Primary sparkle catchlight (large white disc)
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(eyeX - 4, eyeY - 5, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Secondary subtle twinkle catchlight
        ctx.beginPath();
        ctx.arc(eyeX + 3, eyeY + 6, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Curved cheerful eyebrows
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY - 26, 16, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      });

      // Soft rosy cheeks (anime blush)
      ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
      ctx.beginPath();
      ctx.ellipse(82, 138, 14, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(174, 138, 14, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Confident friendly smile / smirk
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (skinId === 'soldier') {
        // Confident smirk
        ctx.moveTo(112, 160);
        ctx.quadraticCurveTo(128, 172, 146, 156);
      } else if (skinId === 'worker') {
        // Mustache + smile
        ctx.fillStyle = '#451a03';
        ctx.beginPath();
        ctx.ellipse(116, 154, 12, 6, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(140, 154, 12, 6, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(128, 160, 14, 0.1, Math.PI - 0.1);
      } else {
        // Cheerful open smile
        ctx.arc(128, 156, 16, 0.15, Math.PI - 0.15);
      }
      ctx.stroke();
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates stylish front & back graphic printed clothing texture for the Roblox torso
   */
  public static createRobloxTorsoTexture(skinId: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (skinId === 'soldier') {
        // Red & Gold Ceremonial Military Guard Uniform
        ctx.fillStyle = '#b91c1c'; // Imperial red
        ctx.fillRect(0, 0, 512, 512);

        // Gold collar band
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(156, 0, 200, 32);

        // Gold chest medals & epaulet cords
        ctx.fillStyle = '#facc15';
        ctx.fillRect(100, 80, 70, 30);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(100, 80, 22, 30);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(124, 80, 22, 30);

        // Gold brass double-breasted button rows
        for (let b = 0; b < 4; b++) {
          const by = 80 + b * 60;
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(206, by, 12, 0, Math.PI * 2);
          ctx.arc(306, by, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#b45309';
          ctx.lineWidth = 3;
          ctx.stroke();
        }

        // Center seam line
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(256, 32);
        ctx.lineTo(256, 420);
        ctx.stroke();

        // Ceremonial black leather belt with golden Garuda buckle
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 420, 512, 92);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(206, 426, 100, 80);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(226, 446, 60, 40);
      } else if (skinId === 'suit') {
        // SCBD Executive Suit: Navy Jacket, White Shirt, Red Silk Tie
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 512, 512);

        // White V-neck shirt triangle
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(256, 260);
        ctx.lineTo(156, 0);
        ctx.lineTo(356, 0);
        ctx.closePath();
        ctx.fill();

        // Red silk necktie
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(240, 40);
        ctx.lineTo(272, 40);
        ctx.lineTo(266, 280);
        ctx.lineTo(256, 310);
        ctx.lineTo(246, 280);
        ctx.closePath();
        ctx.fill();

        // Tie knot
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(242, 20, 28, 24);

        // Suit lapels
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(156, 0);
        ctx.lineTo(240, 260);
        ctx.lineTo(240, 420);
        ctx.moveTo(356, 0);
        ctx.lineTo(272, 260);
        ctx.lineTo(272, 420);
        ctx.stroke();

        // Belt & gold buckle
        ctx.fillStyle = '#09090b';
        ctx.fillRect(0, 430, 512, 82);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(216, 438, 80, 66);
      } else if (skinId === 'worker') {
        // Hi-Vis Construction Safety Vest over Denim Shirt
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, 0, 512, 512);

        // Fluorescent Neon Orange Safety Vest
        ctx.fillStyle = '#f97316';
        ctx.fillRect(60, 0, 392, 430);

        // Silver Reflective Safety Stripes
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(60, 160, 392, 40);
        ctx.fillRect(60, 320, 392, 40);
        ctx.fillRect(160, 0, 40, 430);
        ctx.fillRect(312, 0, 40, 430);

        // Heavy work belt with pouches
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, 430, 512, 82);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(226, 442, 60, 58);
      } else if (skinId === 'woman') {
        // Modern Metropolitan Jacket with Batik Trim
        ctx.fillStyle = '#0284c7'; // Sky teal jacket
        ctx.fillRect(0, 0, 512, 512);

        // Inner top
        ctx.fillStyle = '#fdf2f8';
        ctx.beginPath();
        ctx.arc(256, 0, 110, 0, Math.PI);
        ctx.fill();

        // Golden Batik trim along lapels
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(146, 0);
        ctx.lineTo(236, 240);
        ctx.lineTo(236, 420);
        ctx.moveTo(366, 0);
        ctx.lineTo(276, 240);
        ctx.lineTo(276, 420);
        ctx.stroke();

        // Stylish waist sash
        ctx.fillStyle = '#f43f5e';
        ctx.fillRect(0, 420, 512, 92);
      } else {
        // Default 'casual': Jakarta Streetwear Graphic Hoodie
        ctx.fillStyle = '#6366f1'; // Indigo purple hoodie
        ctx.fillRect(0, 0, 512, 512);

        // Drawstring hood collar
        ctx.fillStyle = '#4f46e5';
        ctx.beginPath();
        ctx.arc(256, 0, 100, 0, Math.PI);
        ctx.fill();

        // White hoodie cords
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(226, 80);
        ctx.lineTo(220, 200);
        ctx.moveTo(286, 80);
        ctx.lineTo(292, 200);
        ctx.stroke();

        // Metallic Center Zipper
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(256, 80);
        ctx.lineTo(256, 430);
        ctx.stroke();

        // Dual kangaroo pouch pockets
        ctx.fillStyle = '#4f46e5';
        ctx.fillRect(100, 280, 312, 120);
        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 4;
        ctx.strokeRect(100, 280, 312, 120);

        // "JAKARTA" Streetwear Chest Logo
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('JAKARTA', 256, 175);

        // Waist hem band
        ctx.fillStyle = '#3730a3';
        ctx.fillRect(0, 430, 512, 82);
      }
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates detailed pants & sneakers texture for the Roblox legs
   */
  public static createRobloxLegTexture(skinId: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Pants upper 75%
      if (skinId === 'soldier') {
        ctx.fillStyle = '#1e293b'; // Dark combat trousers
      } else if (skinId === 'suit') {
        ctx.fillStyle = '#0f172a'; // Suit slacks
      } else if (skinId === 'worker') {
        ctx.fillStyle = '#1e3a8a'; // Blue denim work jeans
      } else {
        ctx.fillStyle = '#1e40af'; // Classic denim jeans
      }
      ctx.fillRect(0, 0, 256, 380);

      // Jeans / Pants seam lines & pockets
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(10, 380);
      ctx.moveTo(246, 0);
      ctx.lineTo(246, 380);
      ctx.stroke();

      // Lower 25%: Trendy 3D Streetwear Sneakers / Shoes
      // Sneaker Upper (colored)
      ctx.fillStyle = skinId === 'soldier' ? '#0f172a' : skinId === 'suit' ? '#451a03' : '#dc2626';
      ctx.fillRect(0, 380, 256, 80);

      // Sneaker Laces
      if (skinId !== 'suit') {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        for (let l = 0; l < 3; l++) {
          const ly = 390 + l * 18;
          ctx.beginPath();
          ctx.moveTo(80, ly);
          ctx.lineTo(176, ly);
          ctx.stroke();
        }
      }

      // Thick White Rubber Sole Edge (classic Lego/Roblox sneaker base)
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 460, 256, 52);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 460, 256, 52);
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Builds an iconic custom-designed 3D Roblox / Lego avatar with expressive face,
   * graphic streetwear hoodie / uniform, cylindrical stud, C-clip hands, and lively procedural physics!
   */
  public static createCharacter(
    x: number = 0,
    y: number = 0,
    z: number = 175,
    initialSkin: string = 'casual'
  ): RobloxCharacterResult {
    const rootGroup = new THREE.Group();
    rootGroup.position.set(x, y, z);

    let currentSkinId = initialSkin;

    // Materials
    const skinToneColor = initialSkin === 'soldier' ? 0xe5b894 : initialSkin === 'worker' ? 0xd4a373 : 0xfed7aa;
    const skinToneMat = new THREE.MeshBasicMaterial({ color: skinToneColor });
    const studMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });

    // 1. Torso Group
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 1.35, 0);
    rootGroup.add(torsoGroup);

    let torsoTex = this.createRobloxTorsoTexture(initialSkin);
    const torsoMat = new THREE.MeshBasicMaterial({ map: torsoTex });
    const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.35, 0.65), torsoMat);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    torsoGroup.add(torsoMesh);

    // Neck Stud connecting Torso to Head
    const neckStud = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 16), skinToneMat);
    neckStud.position.set(0, 0.76, 0);
    torsoGroup.add(neckStud);

    // 3D Accessory: Streetwear 3D Backpack with Indonesian Flag Badge & Straps
    const backpackGroup = new THREE.Group();
    backpackGroup.position.set(0, 0, -0.40);
    const backpackBodyMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    const backpackPocketMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
    const backpackBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.92, 0.32), backpackBodyMat);
    backpackBody.castShadow = true;
    backpackGroup.add(backpackBody);

    const backpackPocket = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.42, 0.14), backpackPocketMat);
    backpackPocket.position.set(0, -0.16, -0.21);
    backpackPocket.castShadow = true;
    backpackGroup.add(backpackPocket);

    // Indonesian Flag Badge Pin (Merah Putih) on backpack pocket
    const flagRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.07, 0.02),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    flagRed.position.set(0, -0.125, -0.285);
    backpackGroup.add(flagRed);
    const flagWhite = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.07, 0.02),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc })
    );
    flagWhite.position.set(0, -0.195, -0.285);
    backpackGroup.add(flagWhite);

    // Backpack Shoulder Straps curving over torso
    [-0.34, 0.34].forEach((sx) => {
      const strap = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.25, 0.68),
        new THREE.MeshBasicMaterial({ color: 0x0f172a })
      );
      strap.position.set(sx, 0.05, 0.02);
      backpackGroup.add(strap);
    });
    torsoGroup.add(backpackGroup);

    // 3D Accessory: Stylish Wireless Neck Headphones with Glowing Cyan Earcups
    const hpGroup = new THREE.Group();
    hpGroup.position.set(0, 0.68, 0);
    const hpBandMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
    const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 8, 20, Math.PI), hpBandMat);
    hpBand.rotation.x = Math.PI / 2;
    hpGroup.add(hpBand);

    const hpCupMat = new THREE.MeshBasicMaterial({ color: 0x27272a });
    const hpGlowMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
    [-0.38, 0.38].forEach((hx) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 16), hpCupMat);
      cup.position.set(hx, -0.06, 0.08);
      cup.rotation.z = hx < 0 ? -0.2 : 0.2;
      hpGroup.add(cup);

      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 16), hpGlowMat);
      glowRing.position.set(hx, -0.06, 0.14);
      hpGroup.add(glowRing);
    });
    torsoGroup.add(hpGroup);

    // 3D Accessory: Metallic Belt & Buckle dividing Torso and Legs
    const beltMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
    const beltMesh = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.14, 0.67), beltMat);
    beltMesh.position.set(0, -0.61, 0);
    torsoGroup.add(beltMesh);

    const buckleMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const buckleMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.04), buckleMat);
    buckleMesh.position.set(0, -0.61, 0.35);
    torsoGroup.add(buckleMesh);

    // 2. Head Group (Parented to TorsoGroup so it naturally tilts with the spine & hunch!)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.0, 0);
    torsoGroup.add(headGroup);

    let faceTex = this.createRobloxFaceTexture(initialSkin);
    const faceMat = new THREE.MeshBasicMaterial({ map: faceTex });
    const headMaterials = [
      skinToneMat, // +X right
      skinToneMat, // -X left
      skinToneMat, // +Y top
      skinToneMat, // -Y bottom
      faceMat,     // +Z FRONT (Expressive Anime / Roblox Face!)
      skinToneMat  // -Z back
    ];
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.92), headMaterials);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Iconic Lego Cylindrical Stud on Top of Head
    const headStud = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.16, 16), skinToneMat);
    headStud.position.set(0, 0.54, 0);
    headStud.castShadow = true;
    headGroup.add(headStud);

    // 3D Accessory: Peci Cap / Anime Hair Blocks
    const peciMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
    const peciGoldMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const peciCap = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.40, 0.96), peciMat);
    peciCap.position.set(0, 0.55, 0);
    peciCap.castShadow = true;
    headGroup.add(peciCap);

    const peciGoldRim = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.06, 0.98), peciGoldMat);
    peciGoldRim.position.set(0, 0.36, 0);
    headGroup.add(peciGoldRim);

    // 3. Left & Right Arm Groups with Shoulder Pivots (Parented to TorsoGroup!)
    let legTex = this.createRobloxLegTexture(initialSkin);
    const legMat = new THREE.MeshBasicMaterial({ map: legTex });

    const createLegoArm = (isLeft: boolean) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(isLeft ? -0.78 : 0.78, 0.50, 0);

      // Arm Box
      const armBox = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.15, 0.38), torsoMat);
      armBox.position.set(0, -0.575, 0);
      armBox.castShadow = true;
      armGroup.add(armBox);

      // Smartwatch on Left Arm Wrist
      if (isLeft) {
        const watchBandMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
        const watchScreenMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
        const watchBand = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), watchBandMat);
        watchBand.position.set(0, -0.92, 0);
        armGroup.add(watchBand);

        const watchScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.18), watchScreenMat);
        watchScreen.position.set(-0.215, -0.92, 0);
        watchScreen.rotation.y = -Math.PI / 2;
        armGroup.add(watchScreen);
      }

      // Classic Lego Cupped / C-Clip Hand in Skin Tone
      const handGroup = new THREE.Group();
      const handCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.16, 12), skinToneMat);
      handCuff.position.set(0, -1.05, 0.06);
      handCuff.castShadow = true;
      handGroup.add(handCuff);

      const handGrip = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.04, 8, 16, Math.PI * 1.5), skinToneMat);
      handGrip.position.set(0, -1.15, 0.08);
      handGrip.rotation.y = isLeft ? Math.PI / 2 : -Math.PI / 2;
      handGroup.add(handGrip);

      armGroup.add(handGroup);
      torsoGroup.add(armGroup);
      return armGroup;
    };

    const leftArmGroup = createLegoArm(true);
    const rightArmGroup = createLegoArm(false);

    // 4. Left & Right Leg Groups with Hip Pivots (Parented to RootGroup at hips)
    const createLegoLeg = (isLeft: boolean) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(isLeft ? -0.32 : 0.32, 1.15, 0);

      const legBox = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.15, 0.48), legMat);
      legBox.position.set(0, -0.575, 0);
      legBox.castShadow = true;
      legBox.receiveShadow = true;
      legGroup.add(legBox);

      // 3D Sneaker Platform Sole & Rubber Toe Cap
      const shoeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.58), shoeMat);
      shoeSole.position.set(0, -1.08, 0.05);
      shoeSole.castShadow = true;
      legGroup.add(shoeSole);

      const shoeToe = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.20), shoeMat);
      shoeToe.position.set(0, -0.98, 0.28);
      shoeToe.castShadow = true;
      legGroup.add(shoeToe);

      rootGroup.add(legGroup);
      return legGroup;
    };

    const leftLegGroup = createLegoLeg(true);
    const rightLegGroup = createLegoLeg(false);

    // Animation & Stride Controller State
    let stepCount = 0;
    let currentActionName: 'idle' | 'walk' | 'run' | 'jump' | 'wave' = 'idle';

    const controller: CharacterController = {
      group: rootGroup,
      currentSkin: currentSkinId,
      update: (dt: number, isMoving: boolean, isSprinting: boolean, isGrounded: boolean) => {
        if (!isGrounded) {
          // Dynamic Action Jumping Pose: Arms raise forward-up, torso leans back slightly, legs tuck back
          currentActionName = 'jump';
          torsoGroup.position.y = 1.35;
          torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, -0.14, 0.22);
          torsoGroup.rotation.z = THREE.MathUtils.lerp(torsoGroup.rotation.z, 0, 0.22);
          torsoGroup.rotation.y = THREE.MathUtils.lerp(torsoGroup.rotation.y, 0, 0.22);

          headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, -0.15, 0.22);
          headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, 0, 0.22);

          leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, -1.25, 0.22);
          rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -1.15, 0.22);
          leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, 0.28, 0.22);
          rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, -0.28, 0.22);
          leftArmGroup.rotation.y = THREE.MathUtils.lerp(leftArmGroup.rotation.y, 0, 0.22);
          rightArmGroup.rotation.y = THREE.MathUtils.lerp(rightArmGroup.rotation.y, 0, 0.22);

          leftLegGroup.rotation.x = THREE.MathUtils.lerp(leftLegGroup.rotation.x, 0.58, 0.22);
          rightLegGroup.rotation.x = THREE.MathUtils.lerp(rightLegGroup.rotation.x, 0.42, 0.22);
          leftLegGroup.rotation.z = THREE.MathUtils.lerp(leftLegGroup.rotation.z, 0, 0.22);
          rightLegGroup.rotation.z = THREE.MathUtils.lerp(rightLegGroup.rotation.z, 0, 0.22);
        } else if (isMoving) {
          currentActionName = isSprinting ? 'run' : 'walk';

          if (isSprinting) {
            // SPRINTING / LARI: "kalau lari agak bungkuk", tangan mengayun kencang bertenaga!
            const strideSpeed = 22;
            stepCount += dt * strideSpeed;

            // Pronounced athletic forward hunch (agak bungkuk ke depan ~25 derajat)
            torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, 0.42, 0.20);

            // Head tilts upward to compensate for body hunch, looking straight forward at the path
            headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, -0.30, 0.20);

            // Dynamic athletic sprint roll & pelvic sway
            const sprintRoll = Math.sin(stepCount) * 0.12;
            torsoGroup.rotation.z = sprintRoll;
            torsoGroup.rotation.y = -Math.sin(stepCount) * 0.08;
            headGroup.rotation.z = -sprintRoll * 0.6;

            // Vigorous running arm pump with elbows bent
            const runSwing = Math.sin(stepCount) * 1.25;
            leftArmGroup.rotation.x = runSwing;
            rightArmGroup.rotation.x = -runSwing;
            leftArmGroup.rotation.z = 0.20;
            rightArmGroup.rotation.z = -0.20;
            leftArmGroup.rotation.y = 0.16;
            rightArmGroup.rotation.y = -0.16;

            // Energetic vertical stride bounce
            const runBob = Math.abs(Math.sin(stepCount)) * 0.14;
            torsoGroup.position.y = 1.35 + runBob;

            // High-stride leg kick & propulsion
            leftLegGroup.rotation.x = -runSwing * 0.95;
            rightLegGroup.rotation.x = runSwing * 0.95;
            leftLegGroup.rotation.z = sprintRoll * 0.35;
            rightLegGroup.rotation.z = sprintRoll * 0.35;
          } else {
            // WALKING / JALAN: "kalau jalan tangannya gerak terus badannya sedikit miring"
            const strideSpeed = 13.5;
            stepCount += dt * strideSpeed;

            // Slight natural forward posture when walking
            torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, 0.06, 0.18);

            // "badannya sedikit miring": weight-shift lateral tilt swaying left & right with every stride!
            const walkRoll = Math.sin(stepCount) * 0.095;
            torsoGroup.rotation.z = walkRoll;

            // Pelvic yaw twist opposite to swinging arms
            torsoGroup.rotation.y = -Math.sin(stepCount) * 0.065;

            // Head counter-balances so vision remains steady
            headGroup.rotation.z = -walkRoll * 0.75;
            headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, -0.02, 0.18);

            // "tangannya gerak": expressive natural arm swing with slight outward flare
            const walkSwing = Math.sin(stepCount) * 0.72;
            leftArmGroup.rotation.x = walkSwing;
            rightArmGroup.rotation.x = -walkSwing;
            leftArmGroup.rotation.z = 0.08 + Math.abs(walkSwing) * 0.04;
            rightArmGroup.rotation.z = -0.08 - Math.abs(walkSwing) * 0.04;
            leftArmGroup.rotation.y = 0;
            rightArmGroup.rotation.y = 0;

            // Bouncy stride bobbing
            const walkBob = Math.abs(Math.sin(stepCount)) * 0.07;
            torsoGroup.position.y = 1.35 + walkBob;

            // Counter leg strides
            leftLegGroup.rotation.x = -walkSwing;
            rightLegGroup.rotation.x = walkSwing;
            leftLegGroup.rotation.z = walkRoll * 0.28;
            rightLegGroup.rotation.z = walkRoll * 0.28;
          }
        } else {
          // IDLE: Living breathing stance with relaxed arm resting angles
          currentActionName = 'idle';
          stepCount += dt * 2.2;
          const breath = Math.sin(stepCount) * 0.02;

          torsoGroup.position.y = 1.35 + breath;
          torsoGroup.rotation.x = THREE.MathUtils.lerp(torsoGroup.rotation.x, 0, 0.14);
          torsoGroup.rotation.z = THREE.MathUtils.lerp(torsoGroup.rotation.z, 0, 0.14);
          torsoGroup.rotation.y = THREE.MathUtils.lerp(torsoGroup.rotation.y, 0, 0.14);

          headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, 0, 0.14);
          headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, 0, 0.14);

          const armBreath = Math.sin(stepCount) * 0.025;
          leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, armBreath, 0.14);
          rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -armBreath, 0.14);
          leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, 0.08, 0.14);
          rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, -0.08, 0.14);
          leftArmGroup.rotation.y = THREE.MathUtils.lerp(leftArmGroup.rotation.y, 0, 0.14);
          rightArmGroup.rotation.y = THREE.MathUtils.lerp(rightArmGroup.rotation.y, 0, 0.14);

          leftLegGroup.rotation.x = THREE.MathUtils.lerp(leftLegGroup.rotation.x, 0, 0.14);
          rightLegGroup.rotation.x = THREE.MathUtils.lerp(rightLegGroup.rotation.x, 0, 0.14);
          leftLegGroup.rotation.z = THREE.MathUtils.lerp(leftLegGroup.rotation.z, 0, 0.14);
          rightLegGroup.rotation.z = THREE.MathUtils.lerp(rightLegGroup.rotation.z, 0, 0.14);
        }
      },
      playAction: (name: 'idle' | 'walk' | 'run' | 'jump' | 'wave') => {
        currentActionName = name;
        if (name === 'wave') {
          rightArmGroup.rotation.x = -2.2;
          rightArmGroup.rotation.z = -0.4;
          setTimeout(() => {
            rightArmGroup.rotation.set(0, 0, 0);
          }, 1500);
        }
      },
      setSkin: async (skinId: string) => {
        currentSkinId = skinId;
        const newFaceTex = GtaCharacterManager.createRobloxFaceTexture(skinId);
        const newTorsoTex = GtaCharacterManager.createRobloxTorsoTexture(skinId);
        const newLegTex = GtaCharacterManager.createRobloxLegTexture(skinId);

        faceMat.map = newFaceTex;
        faceMat.needsUpdate = true;

        torsoMat.map = newTorsoTex;
        torsoMat.needsUpdate = true;

        legMat.map = newLegTex;
        legMat.needsUpdate = true;
      }
    };

    const dummyMesh = new THREE.Mesh();
    const limbs: PlayerLimbs = {
      head: headGroup,
      torso: torsoMesh,
      leftArm: leftArmGroup as any,
      rightArm: rightArmGroup as any,
      leftLeg: leftLegGroup as any,
      rightLeg: rightLegGroup as any
    };

    // Ensure character meshes are never frustum-culled when camera gets close or angles change
    rootGroup.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.frustumCulled = false;
      }
    });

    return {
      group: rootGroup,
      limbs,
      controller
    };
  }

  /**
   * Backward-compatible alias
   */
  public static createRobloxCharacter(
    x: number = 0,
    y: number = 0,
    z: number = 175
  ): RobloxCharacterResult {
    return GtaCharacterManager.createCharacter(x, y, z, 'casual');
  }

  /**
   * Updates Roblox character animations cleanly each frame
   */
  public static animateLimbs(
    controllerOrLimbs: any,
    isMoving: boolean,
    isSprinting: boolean,
    stepCount: number,
    pitchAngle: number = 0,
    dt: number = 0.016,
    isGrounded: boolean = true
  ) {
    if (controllerOrLimbs && typeof controllerOrLimbs.update === 'function') {
      controllerOrLimbs.update(dt, isMoving, isSprinting, isGrounded);
    }
  }

  /**
   * Dynamic Camera Controller: Follows 3D Roblox character on-foot, bajaj in vehicle mode,
   * interior camera in museum, and panoramic camera on 265m observation deck.
   * Full 180° vertical tilt allowing player to gaze all the way up into the sky!
   */
  /** Jarak terakhir yang dipakai kamera orang-ketiga. Disimpan supaya kamera
   *  bisa maju-mundur dengan halus, bukan melompat setiap kali ada tiang
   *  melintas di belakang pemain. */
  private static jarakKamera = 6.0;

  /* ------------------------------------------------------------------------
     Penyelidik tumbukan kamera.

     Sebelum ini kamera hanya diuji terhadap kotak ruangan yang ditulis tangan
     untuk museum dan sanctum. Di luar ruangan tidak ada pengujian sama sekali,
     sehingga kamera menembus pagar, tembok, dan truk — layar tertutup
     geometri dan pemain kehilangan arah. Penyelidik ini menelusuri sinar ke
     belakang dan berhenti di penghalang padat pertama.
     ------------------------------------------------------------------------ */
  private static jarakBebas(
    pivotX: number,
    pivotY: number,
    pivotZ: number,
    backX: number,
    backY: number,
    backZ: number,
    jarakMaks: number
  ): number {
    const indeks = ambilIndeks();
    if (!indeks) return jarakMaks;


    const BANTAL = 0.3; // jari-jari semu kamera
    const LANGKAH = 0.5;
    const jumlah = Math.max(2, Math.ceil(jarakMaks / LANGKAH));

    for (let i = 1; i <= jumlah; i++) {
      const t = (i / jumlah) * jarakMaks;
      const px = pivotX + backX * t;
      const py = pivotY + backY * t;
      const pz = pivotZ + backZ * t;

      const kandidat = indeks.kueriTitik(px, pz, BANTAL);
      for (let n = 0; n < kandidat.length; n++) {
        const c = kandidat[n];
        // Lantai, tangga, dan teras adalah permukaan pijak — bukan penghalang
        // pandangan. Nama-nama ini sama dengan yang dilewati oleh fisika.
        if (c.isWalkableTop) continue;
        if (
          c.name?.includes('Tangga') ||
          c.name?.includes('Teras') ||
          c.name?.includes('Pelataran') ||
          c.name?.includes('Panggung') ||
          c.name?.includes('Dais') ||
          c.name?.includes('Plinth') ||
          c.name?.includes('Podium') ||
          c.name?.includes('Undakan')
        ) {
          continue;
        }

        const cMinY = c.minY ?? 0;
        const cMaxY = c.maxY ?? 500;
        if (py < cMinY - BANTAL || py > cMaxY + BANTAL) continue;

        let kena = false;
        if (c.type === 'box') {
          kena =
            px > (c.minX ?? 0) - BANTAL &&
            px < (c.maxX ?? 0) + BANTAL &&
            pz > (c.minZ ?? 0) - BANTAL &&
            pz < (c.maxZ ?? 0) + BANTAL;
        } else if (c.type === 'circle') {
          const dx = px - (c.x ?? 0);
          const dz = pz - (c.z ?? 0);
          kena = dx * dx + dz * dz < ((c.radius ?? 0) + BANTAL) * ((c.radius ?? 0) + BANTAL);
        }

        if (kena) return Math.max(0, t - LANGKAH);
      }
    }

    return jarakMaks;
  }

  public static updateCamera(
    camera: THREE.PerspectiveCamera,
    p: PlayerState,
    v: VehicleState,
    mouse: MouseState,
    showObservationTelescope: boolean = false,
    telescopeAngle: number = 0,
    telescopeZoom: number = 1,
    isSprinting: boolean = false
  ) {
    if (showObservationTelescope) {
      // 265m Peak Deck Panoramic Observation Telescope
      // Position camera along the outer balcony balustrade in the exact viewing direction
      // Completely eliminates blocking walls/elevator pavilion, providing an unobstructed 360° Jakarta panorama!
      const rad = (telescopeAngle * Math.PI) / 180;
      const dirX = Math.sin(rad);
      const dirZ = -Math.cos(rad);

      // Balcony half-width is 13.5m; placing camera at 13.6m places it just over the glass railing facing outward
      const W = 13.6;
      const scale = Math.min(
        Math.abs(dirX) > 0.0001 ? W / Math.abs(dirX) : 9999,
        Math.abs(dirZ) > 0.0001 ? W / Math.abs(dirZ) : 9999
      );

      const camX = dirX * scale;
      const camZ = dirZ * scale;
      const camY = 266.5; // Tourist telescope eyepiece height (1.5m above 265m deck)

      GtaCharacterManager.tempCamVec.set(camX, camY, camZ);
      if (camera.position.distanceTo(GtaCharacterManager.tempCamVec) > 10.0) {
        camera.position.copy(GtaCharacterManager.tempCamVec);
      } else {
        camera.position.lerp(GtaCharacterManager.tempCamVec, 0.45);
      }

      // Look Target: 650m out with gentle -2.4° downward tilt to frame skyline, Monas park, and streets below
      const lookDist = 650;
      const lookX = camX + dirX * lookDist;
      const lookY = camY - 26; // Frames both sky/clouds and city metropolitan landscape
      const lookZ = camZ + dirZ * lookDist;

      camera.lookAt(lookX, lookY, lookZ);

      // Crisp optical zoom (1x: 52°, 2x: 26°, 4x: 13°)
      const targetFov = 52 / (telescopeZoom || 1);
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.25);
      camera.updateProjectionMatrix();
      return;
    }

    if (p.inVehicle) {
      // Vehicle Follow Camera: Sporty close-follow framing that NEVER drops far behind at high speeds!
      const camDist = 6.8;
      const camHeight = 2.6;
      const hDist = camDist * Math.cos(mouse.pitch * 0.7);
      const vDist = camDist * Math.sin(mouse.pitch * 0.7);

      const camTargetX = v.x - Math.sin(v.rotY) * hDist;
      const camTargetZ = v.z - Math.cos(v.rotY) * hDist;
      const camTargetY = Math.max(v.y + 0.8, v.y + camHeight - vDist);

      // Fast, responsive position tracking (0.36) so the camera stays close to the car even in nitro boost
      GtaCharacterManager.tempCamVec.set(camTargetX, camTargetY, camTargetZ);
      camera.position.lerp(GtaCharacterManager.tempCamVec, 0.36);

      const lookY = v.y + 1.6 + Math.sin(mouse.pitch) * 8.0;
      camera.lookAt(v.x, lookY, v.z);

      // Controlled cinematic FOV expansion (Max 65 instead of 73+)
      const targetFov = 56 + (Math.abs(v.speed) / v.maxSpeed) * (v.boostTimer > 0 ? 9 : 6);
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.15);
      camera.updateProjectionMatrix();
    } else {
      // On-foot 3rd Person Follow Camera tailored to 3D Roblox character
      const isSanctum = p.y < -120;
      const isMuseum = p.y < -30 && !isSanctum;
      const isPeak = p.y > 150;

      // Check if player is standing near the outer balcony perimeter railing (balcony bounds are 27m x 27m)
      const isAtBalconyEdge = isPeak && (Math.abs(p.x) > 10.2 || Math.abs(p.z) > 10.2);

      // Pitch clamping: allow deep over-the-edge vertigo plunge ONLY when physically at the edge railing!
      // In the middle of the balcony, keep comfortable gentle pitch so the player never stares at the floor!
      const clampedPitch = (isMuseum || isSanctum)
        ? THREE.MathUtils.clamp(mouse.pitch, -0.75, 0.95)
        : isAtBalconyEdge
        ? THREE.MathUtils.clamp(mouse.pitch, -1.45, 1.25)
        : THREE.MathUtils.clamp(mouse.pitch, -0.65, 1.15);

      if (isAtBalconyEdge && clampedPitch < -0.35) {
        // Balcony Over-The-Edge Look Down (Only triggers when at the railing looking over to the ground below!)
        const downBlend = Math.min(1.0, Math.abs(clampedPitch + 0.35) / 0.85);
        const forwardX = Math.sin(mouse.yaw) * downBlend * 6.5;
        const forwardZ = Math.cos(mouse.yaw) * downBlend * 6.5;
        const edgeCamX = p.x + forwardX;
        const edgeCamZ = p.z + forwardZ;
        const edgeCamY = p.y + 2.6 + downBlend * 1.0;

        camera.position.set(edgeCamX, edgeCamY, edgeCamZ);

        // Ground target looking down to the park and base 265m below
        const groundTargetX = edgeCamX + Math.sin(mouse.yaw) * 45.0 * (1 - downBlend * 0.75);
        const groundTargetZ = edgeCamZ + Math.cos(mouse.yaw) * 45.0 * (1 - downBlend * 0.75);
        const groundTargetY = THREE.MathUtils.lerp(p.y, 7.0, downBlend);

        camera.lookAt(groundTargetX, groundTargetY, groundTargetZ);

        const targetFov = isSprinting ? 60 : 55;
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.1);
          camera.updateProjectionMatrix();
        }
        return;
      }

      // Minecraft F5-Style Adaptive 3rd-Person Follow Camera
      // Origin pivot at Roblox avatar's head/eyes:
      const pivotX = p.x;
      const pivotY = p.y + 1.55;
      const pivotZ = p.z;

      // Base target follow distance
      // Avatar bergaya Roblox ini tinggi dan lebar; pada 6 m tubuhnya menutupi
      // sepertiga layar. Jarak dasar dinaikkan, ruang dalam tetap lebih rapat.
      // Aula museum berukuran 126 x 126 m dan lobi sanctum juga lapang, jadi
      // tidak ada alasan kamera di dalam ruangan harus lebih rapat daripada di
      // luar; penyelidik dinding yang memendekkannya saat masuk lorong sempit.
      const camTargetDist = isSanctum ? 6.6 : isMuseum ? 7.0 : isPeak ? 6.6 : 7.4;

      // Forward aim unit vector from yaw & pitch
      const cosP = Math.cos(clampedPitch);
      const fwdX = Math.sin(mouse.yaw) * cosP;
      const fwdY = Math.sin(clampedPitch);
      const fwdZ = Math.cos(mouse.yaw) * cosP;

      // Backward ray unit vector pointing towards camera position
      const backX = -fwdX;
      const backY = -fwdY;
      const backZ = -fwdZ;

      // Ray-cast collision probe to test distance against room boundaries (floor, ceiling, walls)
      let maxDist = camTargetDist;

      // 1. Floor distance probe
      const groundMinY = isSanctum ? -179.3 : isMuseum ? -48.8 : p.y + 0.35;
      if (backY < -0.001) {
        const dFloor = (groundMinY - (pivotY + 0.35)) / backY;
        if (dFloor > 0) maxDist = Math.min(maxDist, dFloor);
      }

      // 2. Ceiling distance probe
      const ceilingMaxY = isSanctum ? -170.2 : isMuseum ? -33.5 : 9999;
      if (backY > 0.001 && ceilingMaxY < 9000) {
        const dCeil = (ceilingMaxY - (pivotY + 0.35)) / backY;
        if (dCeil > 0) maxDist = Math.min(maxDist, dCeil);
      }

      // 3. Wall distance probe
      if (isMuseum) {
        // Museum hall: x in [-56, 56], z in [-56, 56]
        if (backX > 0.001) maxDist = Math.min(maxDist, (56.0 - pivotX) / backX);
        else if (backX < -0.001) maxDist = Math.min(maxDist, (-56.0 - pivotX) / backX);

        if (backZ > 0.001) maxDist = Math.min(maxDist, (56.0 - pivotZ) / backZ);
        else if (backZ < -0.001) maxDist = Math.min(maxDist, (-56.0 - pivotZ) / backZ);
      } else if (isSanctum) {
        // Sanctum zones: Grand Lobby, Promenade corridor, or Bilik wings
        let roomMinX = -56.5;
        let roomMaxX = 56.5;
        let roomMinZ = -236.0;
        let roomMaxZ = 14.0;

        if (pivotZ > -15.0) {
          roomMinX = -20.5; roomMaxX = 20.5; roomMinZ = -15.0; roomMaxZ = 14.0;
        } else if (pivotZ < -186.0) {
          roomMinX = -36.5; roomMaxX = 36.5; roomMinZ = -236.0; roomMaxZ = -186.0;
        } else if (Math.abs(pivotX) <= 7.2) {
          roomMinX = -7.2; roomMaxX = 7.2; roomMinZ = -186.0; roomMaxZ = -15.0;
        } else if (pivotX < -7.2) {
          roomMinX = -56.5; roomMaxX = -8.2;
          if (pivotZ >= -68.0) { roomMinZ = -67.0; roomMaxZ = -15.0; }
          else if (pivotZ >= -128.0) { roomMinZ = -127.0; roomMaxZ = -69.0; }
          else { roomMinZ = -186.0; roomMaxZ = -129.0; }
        } else {
          roomMinX = 8.2; roomMaxX = 56.5;
          if (pivotZ >= -68.0) { roomMinZ = -67.0; roomMaxZ = -15.0; }
          else if (pivotZ >= -128.0) { roomMinZ = -127.0; roomMaxZ = -69.0; }
          else { roomMinZ = -186.0; roomMaxZ = -129.0; }
        }

        if (backX > 0.001) maxDist = Math.min(maxDist, (roomMaxX - pivotX) / backX);
        else if (backX < -0.001) maxDist = Math.min(maxDist, (roomMinX - pivotX) / backX);

        if (backZ > 0.001) maxDist = Math.min(maxDist, (roomMaxZ - pivotZ) / backZ);
        else if (backZ < -0.001) maxDist = Math.min(maxDist, (roomMinZ - pivotZ) / backZ);
      }

      // Penghalang padat dunia (pagar, tembok, kendaraan) ikut memendekkan
      // jarak kamera; di luar ruangan dulu tidak ada pengujian sama sekali.
      maxDist = Math.min(
        maxDist,
        GtaCharacterManager.jarakBebas(pivotX, pivotY + 0.35, pivotZ, backX, backY, backZ, camTargetDist)
      );

      // Jarak minimum. Di ruang dalam yang padat perabot, penyelidik tumbukan
      // sering memendekkan jarak sampai batas bawah; pada 2.2 m kepala avatar
      // seukuran ini sudah memenuhi layar, jadi batasnya dinaikkan di dalam
      // ruangan.
      const jarakMinimum = isMuseum || isSanctum ? 4.0 : 2.6;
      const jarakTarget = Math.max(jarakMinimum, Math.min(camTargetDist, maxDist - 0.25));

      // Mendekat cepat saat terhalang, menjauh pelan saat jalan kembali
      // terbuka. Tanpa pembedaan ini kamera berdenyut maju-mundur setiap kali
      // melewati tiang.
      const laju = jarakTarget < GtaCharacterManager.jarakKamera ? 0.55 : 0.12;
      GtaCharacterManager.jarakKamera = THREE.MathUtils.lerp(
        GtaCharacterManager.jarakKamera,
        jarakTarget,
        laju
      );
      const actualDist = GtaCharacterManager.jarakKamera;

      // Geser bahu: tubuh pemain duduk sedikit di kiri bingkai sehingga arah
      // jalan di depan tidak tertutup punggungnya sendiri.
      const geserBahu = Math.min(0.85, actualDist * 0.15);
      const bahuX = Math.cos(mouse.yaw) * geserBahu;
      const bahuZ = -Math.sin(mouse.yaw) * geserBahu;

      // Saat kamera terpaksa mendekat (pintu, lorong, perabot di belakang),
      // ia diangkat dan ditundukkan. Tanpa ini pemain hanya melihat belakang
      // kepalanya sendiri dari jarak satu lengan.
      const himpit = 1 - Math.min(1, actualDist / camTargetDist);
      const angkat = himpit * 1.35;

      const camX = pivotX + backX * actualDist + bahuX;
      const camY = Math.max(
        groundMinY,
        Math.min(ceilingMaxY, pivotY + 0.35 + backY * actualDist + angkat)
      );
      const camZ = pivotZ + backZ * actualDist + bahuZ;

      GtaCharacterManager.tempCamVec.set(camX, camY, camZ);
      if (camera.position.distanceTo(GtaCharacterManager.tempCamVec) > 15.0) {
        camera.position.copy(GtaCharacterManager.tempCamVec);
      } else {
        // Ultra-responsive rotational tracking (0.92): completely eliminates left/right camera lag & drag
        camera.position.lerp(GtaCharacterManager.tempCamVec, 0.92);
      }

      // Look Target: Casts forward along view vector, perfectly framing player in lower third of screen
      const lookDist = 50.0;
      const lookTargetX = camera.position.x + fwdX * lookDist;
      const lookTargetY = camera.position.y + fwdY * lookDist - 0.20 - himpit * 6.0;
      const lookTargetZ = camera.position.z + fwdZ * lookDist;

      camera.lookAt(lookTargetX, lookTargetY, lookTargetZ);

      const targetFov = isSprinting ? 60 : 55;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.1);
        camera.updateProjectionMatrix();
      }
    }
  }
}
