import * as THREE from 'three';
import { temaDunia } from './visualStyle';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { WorldCollider, DioramaItem, CloudItem, SanctumArtifactItem } from './types';
import { DIORAMA_LIST } from './constants/gameData';

export class GtaWorldBuilder {
  /**
   * Generates a high-resolution procedural grass texture with alternating mowed lawn stripes
   */
  public static createGrassTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#2d6a36';
      ctx.fillRect(0, 0, 1024, 1024);

      // Alternating mowed lawn stripes
      const stripeW = 64;
      for (let x = 0; x < 1024; x += stripeW * 2) {
        ctx.fillStyle = 'rgba(56, 142, 60, 0.22)';
        ctx.fillRect(x, 0, stripeW, 1024);
      }

      // 25,000 grass blades
      const bladeColors = ['#1b4d24', '#2e7d32', '#388e3c', '#4caf50', '#81c784', '#143d1c'];
      for (let i = 0; i < 25000; i++) {
        const bx = Math.random() * 1024;
        const by = Math.random() * 1024;
        const bLen = 2 + Math.random() * 5;
        const bCol = bladeColors[Math.floor(Math.random() * bladeColors.length)];

        ctx.strokeStyle = bCol;
        ctx.lineWidth = 1 + Math.random() * 0.8;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + (Math.random() - 0.5) * 2, by - bLen);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    return tex;
  }

  /**
   * Generates a PMREM PBR Sky Environment Map for console-quality reflections on cars, chrome, glass & gold
   */

  /**
   * Spawns 3D Procedural Fluffy White Cumulus Clouds drifting across the Jakarta sky
   * Geometries are pre-merged per cloud (1 draw call per cloud cluster!)
   */
  public static createClouds(
    scene: THREE.Scene,
    isNightMode: boolean
  ): CloudItem[] {
    const cloudList: CloudItem[] = [];
    const cloudsRootGroup = new THREE.Group();
    scene.add(cloudsRootGroup);

    const cloudMat = new THREE.MeshLambertMaterial({
      color: isNightMode ? 0x334155 : 0xffffff,
      transparent: false
    });

    // Spawn 85 voluminous cumulus cloud clusters high in the stratospheric sky (>340m, above Monas 285m)
    const numClouds = 85;
    for (let c = 0; c < numClouds; c++) {
      const cGroup = new THREE.Group();

      // Cloud position: altitude y between 340m and 480m (well above Monas peak!), spread over x: [-1200, 1200], z: [-1200, 1200]
      const cx = (Math.random() - 0.5) * 2400;
      const cy = 345 + Math.random() * 125;
      const cz = (Math.random() - 0.5) * 2400;
      cGroup.position.set(cx, cy, cz);

      // Cloud cluster scale (radii 14m to 38m for colossal, majestic sky volume)
      const cloudScale = 14 + Math.random() * 24;
      const numPuffs = 6 + Math.floor(Math.random() * 6); // 6 to 11 puffs per cloud
      const puffGeos: THREE.BufferGeometry[] = [];

      // Central puff
      const centerPuffGeo = new THREE.DodecahedronGeometry(1, 1);
      centerPuffGeo.scale(cloudScale, cloudScale * 0.65, cloudScale * 0.9);
      puffGeos.push(centerPuffGeo);

      // Satellite overlapping puffs forming organic cumulus billowing shape
      for (let p = 0; p < numPuffs; p++) {
        const pScale = cloudScale * (0.45 + Math.random() * 0.45);
        const px = (Math.random() - 0.5) * cloudScale * 1.8;
        const py = (Math.random() - 0.3) * cloudScale * 0.45;
        const pz = (Math.random() - 0.5) * cloudScale * 1.4;

        const puffGeo = new THREE.DodecahedronGeometry(1, 1);
        puffGeo.scale(pScale, pScale * 0.65, pScale * 0.85);
        puffGeo.translate(px, py, pz);
        puffGeos.push(puffGeo);
      }

      const mergedCloudGeo = mergeGeometries(puffGeos, false);
      puffGeos.forEach((g) => g.dispose());

      if (mergedCloudGeo) {
        const cloudMesh = new THREE.Mesh(mergedCloudGeo, cloudMat);
        cloudMesh.matrixAutoUpdate = false;
        cloudMesh.updateMatrix();
        cGroup.add(cloudMesh);
      }

      cloudsRootGroup.add(cGroup);

      cloudList.push({
        group: cGroup,
        speed: 0.02 + Math.random() * 0.035, // Gentle tropical drift speed
        baseY: cy,
        phase: Math.random() * Math.PI * 2
      });
    }

    return cloudList;
  }

  /**
   * Spawns a radiant, realistic 3D Tropical Sun (or Glowing Silver Moon at night)
   * in the high Jakarta sky with multi-layered solar corona and starburst god-rays
   */
  /**
   * Spawns a radiant, realistic 3D Tropical Sun (or Glowing Silver Moon at night)
   * in the high Jakarta sky. Built with 100% camera-facing spherical Sprites
   * (eliminates any Saturn-like planar slicing or ring artifacts).
   */
  public static createSunOrMoon(
    scene: THREE.Scene,
    isNightMode: boolean
  ): THREE.Group {
    const celestialGroup = new THREE.Group();
    // Positioned high in the stratosphere (y = 750m, far above Monas 280m peak!)
    celestialGroup.position.set(380, 750, 260);

    if (!isNightMode) {
      // 1. Brilliant White-Hot Solar Core (Sprite: always faces camera as a perfect radiant orb)
      const coreCanvas = document.createElement('canvas');
      coreCanvas.width = 256;
      coreCanvas.height = 256;
      const coreCtx = coreCanvas.getContext('2d');
      if (coreCtx) {
        const grad = coreCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
        grad.addColorStop(0.55, 'rgba(255, 255, 255, 1.0)');
        grad.addColorStop(0.75, 'rgba(254, 240, 138, 0.95)'); // Warm sunny edge
        grad.addColorStop(0.92, 'rgba(251, 191, 36, 0.35)');
        grad.addColorStop(1.0, 'rgba(245, 158, 11, 0.0)');
        coreCtx.fillStyle = grad;
        coreCtx.fillRect(0, 0, 256, 256);
      }
      const coreTex = new THREE.CanvasTexture(coreCanvas);
      const coreMat = new THREE.SpriteMaterial({
        map: coreTex,
        transparent: true,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const sunCore = new THREE.Sprite(coreMat);
      sunCore.scale.set(60, 60, 1);
      celestialGroup.add(sunCore);

      // 2. Solar Corona Bloom (Warm golden halo with smooth radial falloff)
      const coronaCanvas = document.createElement('canvas');
      coronaCanvas.width = 256;
      coronaCanvas.height = 256;
      const cctx = coronaCanvas.getContext('2d');
      if (cctx) {
        const grad = cctx.createRadialGradient(128, 128, 8, 128, 128, 128);
        grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(0.20, 'rgba(254, 240, 138, 0.80)');
        grad.addColorStop(0.48, 'rgba(245, 158, 11, 0.35)');
        grad.addColorStop(0.78, 'rgba(234, 88, 12, 0.12)');
        grad.addColorStop(1.0, 'rgba(234, 88, 12, 0.0)');
        cctx.fillStyle = grad;
        cctx.fillRect(0, 0, 256, 256);
      }
      const coronaTex = new THREE.CanvasTexture(coronaCanvas);
      const coronaMat = new THREE.SpriteMaterial({
        map: coronaTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.92,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const sunCorona = new THREE.Sprite(coronaMat);
      sunCorona.scale.set(115, 115, 1);
      celestialGroup.add(sunCorona);

      // 3. Wide Atmospheric Solar Glare (Gentle tropical sunlight flooding the sky)
      const glareCanvas = document.createElement('canvas');
      glareCanvas.width = 256;
      glareCanvas.height = 256;
      const gctx = glareCanvas.getContext('2d');
      if (gctx) {
        const grad = gctx.createRadialGradient(128, 128, 10, 128, 128, 128);
        grad.addColorStop(0.0, 'rgba(255, 250, 235, 0.38)');
        grad.addColorStop(0.35, 'rgba(254, 243, 199, 0.18)');
        grad.addColorStop(0.68, 'rgba(253, 230, 138, 0.06)');
        grad.addColorStop(1.0, 'rgba(245, 158, 11, 0.0)');
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, 256, 256);
      }
      const glareTex = new THREE.CanvasTexture(glareCanvas);
      const glareMat = new THREE.SpriteMaterial({
        map: glareTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.26,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const sunGlare = new THREE.Sprite(glareMat);
      sunGlare.scale.set(190, 190, 1);
      celestialGroup.add(sunGlare);

      // 4. Subtle Starburst God-Rays Flare (8-point soft radial streaks facing camera)
      const flareCanvas = document.createElement('canvas');
      flareCanvas.width = 512;
      flareCanvas.height = 512;
      const fctx = flareCanvas.getContext('2d');
      if (fctx) {
        fctx.translate(256, 256);
        for (let i = 0; i < 8; i++) {
          fctx.rotate(Math.PI / 4);
          const rayGrad = fctx.createLinearGradient(0, 0, 0, -240);
          rayGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.25)');
          rayGrad.addColorStop(0.3, 'rgba(254, 240, 138, 0.12)');
          rayGrad.addColorStop(0.7, 'rgba(245, 158, 11, 0.03)');
          rayGrad.addColorStop(1.0, 'rgba(245, 158, 11, 0.0)');
          fctx.fillStyle = rayGrad;
          fctx.beginPath();
          const halfWidth = i % 2 === 0 ? 10 : 6;
          const length = i % 2 === 0 ? 240 : 180;
          fctx.moveTo(-halfWidth, 0);
          fctx.lineTo(0, -length);
          fctx.lineTo(halfWidth, 0);
          fctx.closePath();
          fctx.fill();
        }
      }
      const flareTex = new THREE.CanvasTexture(flareCanvas);
      const flareMat = new THREE.SpriteMaterial({
        map: flareTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.35,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const sunFlare = new THREE.Sprite(flareMat);
      sunFlare.name = 'sunRaysDisc';
      sunFlare.scale.set(140, 140, 1);
      celestialGroup.add(sunFlare);

    } else {
      // NIGHT: Glowing Silver Moon with Maria Craters & Pale Blue Aura
      const moonCanvas = document.createElement('canvas');
      moonCanvas.width = 256;
      moonCanvas.height = 256;
      const mctx = moonCanvas.getContext('2d');
      if (mctx) {
        const grad = mctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0.0, '#f8fafc');
        grad.addColorStop(0.7, '#e2e8f0');
        grad.addColorStop(0.85, '#cbd5e1');
        grad.addColorStop(0.96, '#94a3b8');
        grad.addColorStop(1.0, 'rgba(148, 163, 184, 0.0)');
        mctx.fillStyle = grad;
        mctx.beginPath();
        mctx.arc(128, 128, 120, 0, Math.PI * 2);
        mctx.fill();

        // Subtle lunar maria (craters)
        const craters = [
          { x: 90, y: 100, r: 24, a: 0.18 },
          { x: 140, y: 80, r: 32, a: 0.16 },
          { x: 160, y: 140, r: 28, a: 0.15 },
          { x: 105, y: 155, r: 22, a: 0.14 },
          { x: 125, y: 125, r: 18, a: 0.12 }
        ];
        craters.forEach(c => {
          mctx.fillStyle = `rgba(100, 116, 139, ${c.a})`;
          mctx.beginPath();
          mctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          mctx.fill();
        });
      }
      const moonTex = new THREE.CanvasTexture(moonCanvas);
      const moonMat = new THREE.SpriteMaterial({
        map: moonTex,
        transparent: true,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const moonSprite = new THREE.Sprite(moonMat);
      moonSprite.scale.set(38, 38, 1);
      celestialGroup.add(moonSprite);

      // Moonlight Pale Blue Halo
      const moonGlowCanvas = document.createElement('canvas');
      moonGlowCanvas.width = 256;
      moonGlowCanvas.height = 256;
      const mgctx = moonGlowCanvas.getContext('2d');
      if (mgctx) {
        const mgrad = mgctx.createRadialGradient(128, 128, 8, 128, 128, 128);
        mgrad.addColorStop(0.0, 'rgba(224, 242, 254, 0.70)');
        mgrad.addColorStop(0.32, 'rgba(56, 189, 248, 0.32)');
        mgrad.addColorStop(0.68, 'rgba(14, 165, 233, 0.08)');
        mgrad.addColorStop(1.0, 'rgba(2, 6, 23, 0.0)');
        mgctx.fillStyle = mgrad;
        mgctx.fillRect(0, 0, 256, 256);
      }
      const moonGlowTex = new THREE.CanvasTexture(moonGlowCanvas);
      const moonGlowMat = new THREE.SpriteMaterial({
        map: moonGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.85,
        fog: false,
        depthWrite: false,
        depthTest: true
      });
      const moonGlow = new THREE.Sprite(moonGlowMat);
      moonGlow.scale.set(110, 110, 1);
      celestialGroup.add(moonGlow);
    }

    return celestialGroup;
  }

  /**
   * Generates a high-resolution Carrara Marble texture with rich natural veins,
   * running-bond stone block seams, contrasting mortar grooves, and block-by-block tone variation.
   * Uses warm ivory-slate tones (#cbd5e1 to #94a3b8) to prevent blinding white washout under sunlight!
   */
  public static createMarbleTexture(isShaft: boolean = false): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Base warm Italian Carrara marble tone with natural tonal depth (not pure white)
      const baseGrad = ctx.createLinearGradient(0, 0, 1024, 1024);
      baseGrad.addColorStop(0.0, '#cbd5e1'); // Slate-ivory
      baseGrad.addColorStop(0.4, '#e2e8f0'); // Warm ivory
      baseGrad.addColorStop(0.7, '#cbd5e1'); // Mid stone
      baseGrad.addColorStop(1.0, '#94a3b8'); // Soft slate shadow tone
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1024, 1024);

      // Fine stone grain micro-noise
      for (let i = 0; i < 22000; i++) {
        const nx = Math.random() * 1024;
        const ny = Math.random() * 1024;
        const nAlpha = 0.03 + Math.random() * 0.06;
        ctx.fillStyle = Math.random() > 0.5 ? `rgba(255, 255, 255, ${nAlpha})` : `rgba(51, 65, 85, ${nAlpha})`;
        ctx.fillRect(nx, ny, 1.8, 1.8);
      }

      // Elegant organic Carrara marble veining (prominent contrasting veins)
      const veinColors = [
        'rgba(30, 41, 59, 0.45)',
        'rgba(51, 65, 85, 0.38)',
        'rgba(71, 85, 105, 0.28)',
        'rgba(15, 23, 42, 0.50)'
      ];
      for (let v = 0; v < 18; v++) {
        ctx.strokeStyle = veinColors[v % veinColors.length];
        ctx.lineWidth = 1.4 + Math.random() * 3.2;
        ctx.beginPath();
        let sx = Math.random() * 1024;
        let sy = Math.random() * 1024;
        ctx.moveTo(sx, sy);
        for (let seg = 0; seg < 4; seg++) {
          const cpx = sx + (Math.random() - 0.5) * 260;
          const cpy = sy + (Math.random() - 0.5) * 260;
          sx = sx + (Math.random() - 0.5) * 320;
          sy = sy + (Math.random() - 0.5) * 320;
          ctx.quadraticCurveTo(cpx, cpy, sx, sy);
        }
        ctx.stroke();
      }

      // Rectangular Stone Slabs / Marble Block Seams (Susunan Blok Marmer Carrara)
      const blockH = isShaft ? 64 : 128; // Tighter vertical block courses on shaft
      const blockW = isShaft ? 256 : 256;
      const numRows = Math.floor(1024 / blockH);

      for (let r = 0; r <= numRows; r++) {
        const y = r * blockH;

        // Subtle randomized tonal variation per block
        const xOffset = (r % 2) * (blockW / 2);
        for (let x = xOffset - blockW; x < 1024 + blockW; x += blockW) {
          const blockShade = (Math.sin(r * 12.3 + x * 0.17) * 0.08);
          if (blockShade > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${blockShade})`;
          } else {
            ctx.fillStyle = `rgba(15, 23, 42, ${-blockShade})`;
          }
          ctx.fillRect(Math.max(0, x), y, Math.min(1024, blockW), blockH);
        }

        // Deep recessed mortar shadow under each stone block course
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, y + 1);
        ctx.lineTo(1024, y + 1);
        ctx.stroke();

        // Dark grooved mortar joint line
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.90)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();

        // Top highlight bevel (catches sunlight with high contrast)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, y - 1);
        ctx.lineTo(1024, y - 1);
        ctx.stroke();

        // Staggered vertical joints (running-bond pattern)
        for (let x = xOffset; x < 1024; x += blockW) {
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.70)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + blockH);
          ctx.stroke();

          // Left bevel highlight
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(x - 1, y);
          ctx.lineTo(x - 1, y + blockH);
          ctx.stroke();
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(isShaft ? 2 : 4, isShaft ? 12 : 3);
    return tex;
  }

  /**
   * Generates a matching Marble Bump Map for tactile stone block joints
   */
  public static createMarbleBumpMap(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, 512, 512);

      // Deep recessed mortar lines
      const blockH = 64;
      const blockW = 128;
      for (let r = 0; r <= 8; r++) {
        const y = r * blockH;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, y - 1, 512, 3);

        const xOffset = (r % 2) * (blockW / 2);
        for (let x = xOffset; x < 512; x += blockW) {
          ctx.fillRect(x - 1, y, 3, blockH);
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  /**
   * Generates dark volcanic andesite stone texture for historical relief plinths and Base 2
   */
  public static createAndesiteReliefTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0.0, '#334155');
      grad.addColorStop(0.5, '#1e293b');
      grad.addColorStop(1.0, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Andesite volcanic grain noise
      for (let i = 0; i < 15000; i++) {
        const nx = Math.random() * 512;
        const ny = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(100, 116, 139, 0.15)' : 'rgba(2, 6, 23, 0.25)';
        ctx.fillRect(nx, ny, 2, 2);
      }

      // Horizontal relief carved grooves
      for (let y = 16; y < 512; y += 32) {
        ctx.strokeStyle = 'rgba(2, 6, 23, 0.65)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(0, y - 1);
        ctx.lineTo(512, y - 1);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 2);
    return tex;
  }

  /**
   * Generates realistic procedural dark asphalt street texture with micro-gravel grain, tar seams & tire wear
   */
  public static createAsphaltTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep uniform Jakarta protocol asphalt slate tone
      ctx.fillStyle = '#22272e';
      ctx.fillRect(0, 0, 512, 512);

      // Multi-scale soft bitumen & aggregate grain (natural, non-aliasing soft noise)
      const tones = ['#1a1f26', '#282e38', '#1c2128', '#252c36', '#2d333f'];
      for (let i = 0; i < 4000; i++) {
        const gx = Math.random() * 512;
        const gy = Math.random() * 512;
        const sz = 1.5 + Math.random() * 2.5;
        ctx.fillStyle = tones[Math.floor(Math.random() * tones.length)];
        ctx.globalAlpha = 0.35 + Math.random() * 0.3;
        ctx.fillRect(gx, gy, sz, sz);
      }
      ctx.globalAlpha = 1.0;

      // Fine micro-aggregate speckling
      ctx.fillStyle = '#333b47';
      for (let i = 0; i < 3000; i++) {
        const gx = Math.random() * 512;
        const gy = Math.random() * 512;
        ctx.fillRect(gx, gy, 1.2, 1.2);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    tex.repeat.set(1, 1);
    return tex;
  }

  /**
   * Generates bright architectural pedestrian sidewalk paver brick texture (#e2e8f0 / #cbd5e1)
   * High-contrast interlocking brick pattern with dark recessed grout lines separating trotoar from road!
   */
  public static createSidewalkTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Medium architectural concrete/granite slate-grey paver base
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 0, 512, 512);

      // Interlocking running-bond paving bricks (64px wide x 32px high)
      const brickW = 64;
      const brickH = 32;
      const rows = 512 / brickH;

      for (let r = 0; r <= rows; r++) {
        const y = r * brickH;
        const xOffset = (r % 2) * (brickW / 2);

        // Brick variation & stone speckling in refined grey tones
        for (let x = xOffset - brickW; x < 512 + brickW; x += brickW) {
          const shade = ((r * 7 + x * 13) % 5) * 0.05 - 0.10;
          ctx.fillStyle = shade > 0 ? `rgba(148, 163, 184, ${shade * 1.4})` : `rgba(30, 41, 59, ${-shade * 1.6})`;
          ctx.fillRect(Math.max(0, x), y, Math.min(512, brickW), brickH);

          // 3D Bevel Highlight on top/left of each paver brick
          ctx.fillStyle = 'rgba(203, 213, 225, 0.45)';
          ctx.fillRect(x + 1, y + 1, brickW - 2, 2);
          ctx.fillRect(x + 1, y + 1, 2, brickH - 2);

          // Dark groove shadow on bottom/right of each paver brick
          ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
          ctx.fillRect(x + 1, y + brickH - 2, brickW - 2, 2);
          ctx.fillRect(x + brickW - 2, y + 1, 2, brickH - 2);
        }

        // Deep recessed grout lines between rows
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }

      // Vertical grout lines
      for (let r = 0; r <= rows; r++) {
        const y = r * brickH;
        const xOffset = (r % 2) * (brickW / 2);
        for (let x = xOffset; x <= 512; x += brickW) {
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + brickH);
          ctx.stroke();
        }
      }

      // Granite mineral aggregate flecks
      for (let i = 0; i < 9000; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(203, 213, 225, 0.35)' : 'rgba(15, 23, 42, 0.35)';
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.6, 1.6);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    tex.repeat.set(1, 1);
    return tex;
  }

  /**
   * Generates iconic 3D Roblox/Lego-style beveled stud & tile floor texture!
   * Features crisp geometric square tile grid, 3D beveled seams, and embossed circular Roblox studs.
   */
  public static createRobloxTileTexture(theme: 'plaza' | 'museum' | 'deck'): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const tileSize = 64; // 8x8 grid of tiles per texture repeat
      const tilesPerRow = 512 / tileSize;

      for (let r = 0; r < tilesPerRow; r++) {
        for (let c = 0; c < tilesPerRow; c++) {
          const tx = c * tileSize;
          const ty = r * tileSize;
          const isAlt = (r + c) % 2 === 1;

          // Tile Base Color
          if (theme === 'plaza') {
            // Monas Base 1: Alternating Carrara Ivory & Warm Sandstone Slate
            ctx.fillStyle = isAlt ? '#cbd5e1' : '#f8fafc';
          } else if (theme === 'museum') {
            // Museum Hall: Polished Nero Marquina Dark Charcoal & Slate
            ctx.fillStyle = isAlt ? '#1e293b' : '#0f172a';
          } else {
            // Peak Observation Deck: High-tech Non-slip Charcoal Slate
            ctx.fillStyle = isAlt ? '#334155' : '#1e293b';
          }
          ctx.fillRect(tx, ty, tileSize, tileSize);

          // Fine polished stone speckles
          for (let p = 0; p < 35; p++) {
            ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.2)';
            ctx.fillRect(tx + Math.random() * tileSize, ty + Math.random() * tileSize, 1.8, 1.8);
          }

          // 3D Beveled Tile Edges (Roblox / Lego crisp beveling)
          // Top & Left highlight
          ctx.fillStyle = theme === 'museum' ? 'rgba(245, 158, 11, 0.45)' : 'rgba(255, 255, 255, 0.75)';
          ctx.fillRect(tx + 2, ty + 2, tileSize - 4, 3);
          ctx.fillRect(tx + 2, ty + 2, 3, tileSize - 4);

          // Bottom & Right shadow
          ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
          ctx.fillRect(tx + 2, ty + tileSize - 5, tileSize - 4, 3);
          ctx.fillRect(tx + tileSize - 5, ty + 2, 3, tileSize - 4);

          // Deep recessed grout perimeter line
          ctx.strokeStyle = theme === 'museum' ? 'rgba(217, 119, 6, 0.8)' : 'rgba(15, 23, 42, 0.9)';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(tx + 1, ty + 1, tileSize - 2, tileSize - 2);

          // Iconic Central Embossed Roblox / Lego Stud (Circle with 3D bevel)
          const centerX = tx + tileSize / 2;
          const centerY = ty + tileSize / 2;
          const studRadius = 14;

          // Outer shadow ring
          ctx.fillStyle = 'rgba(15, 23, 42, 0.45)';
          ctx.beginPath();
          ctx.arc(centerX + 1, centerY + 1.5, studRadius, 0, Math.PI * 2);
          ctx.fill();

          // Main stud circle
          ctx.fillStyle = isAlt ? (theme === 'museum' ? '#334155' : '#94a3b8') : (theme === 'museum' ? '#1e293b' : '#e2e8f0');
          ctx.beginPath();
          ctx.arc(centerX, centerY, studRadius, 0, Math.PI * 2);
          ctx.fill();

          // Top-left crescent highlight on stud
          ctx.strokeStyle = theme === 'museum' ? 'rgba(251, 191, 36, 0.65)' : 'rgba(255, 255, 255, 0.85)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(centerX, centerY, studRadius - 1.5, Math.PI * 0.75, Math.PI * 1.75);
          ctx.stroke();

          // Bottom-right crescent shadow on stud
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(centerX, centerY, studRadius - 1.5, Math.PI * 1.75, Math.PI * 0.75);
          ctx.stroke();
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(theme === 'deck' ? 4 : 8, theme === 'deck' ? 4 : 8);
    return tex;
  }

  /**
   * Generates ultra-high-definition 2048x2048 luxury architectural observation deck floor texture for Monas Peak (265m)
   * Eliminates plainness with:
   * 1. Dual-tone high-contrast luxury paving: Polished volcanic andesite stone & Imperial Carrara marble with fine marble veins and micro-speckling
   * 2. Deep 3D beveled paver relief with crisp mortar seams (4px)
   * 3. Four Monumental Viewing Concourse Rosettes (North, South, East, West) with 8-point gold compass stars and engraved landmark plaques
   * 4. Double polished brass guideway ribbons & Indonesian Batik Kawung geometric medallion frieze along the viewing walkways
   * 5. Perimeter diagonal yellow-and-black safety caution hazard chevrons next to glass balustrades
   * 6. Tourist photo viewing footprints at binocular stations
   */
  public static createPeakDeckTileTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // 1. Deep Midnight Basalt Foundation
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, 2048, 2048);

      // 2. High-contrast 32x32 paver grid (each paver 64x64px = 0.84m world scale)
      const paverSize = 64;
      const paverCount = 2048 / paverSize; // 32

      for (let r = 0; r < paverCount; r++) {
        for (let c = 0; c < paverCount; c++) {
          const px = c * paverSize;
          const py = r * paverSize;
          const isAlt = (r + c) % 2 === 1;

          // High-contrast alternating tiles:
          // Tile A: Deep Indonesian volcanic andesite (#1e293b to #0f172a)
          // Tile B: Warm polished Imperial Carrara marble (#f8fafc to #e2e8f0 with warm honey marble veins)
          if (isAlt) {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(px + 2, py + 2, paverSize - 4, paverSize - 4);

            // Subtle dark volcanic basalt texture specks
            for (let s = 0; s < 6; s++) {
              ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(2, 6, 23, 0.35)';
              ctx.fillRect(px + 4 + Math.random() * (paverSize - 8), py + 4 + Math.random() * (paverSize - 8), 2, 2);
            }
          } else {
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(px + 2, py + 2, paverSize - 4, paverSize - 4);

            // Delicate marble veining (soft grey & golden amber)
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.7)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(px + 6, py + paverSize - 8);
            ctx.bezierCurveTo(px + 20, py + 30, px + 40, py + 15, px + paverSize - 6, py + 8);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(217, 119, 6, 0.18)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(px + 8, py + 12);
            ctx.bezierCurveTo(px + 28, py + 24, px + 36, py + 48, px + paverSize - 10, py + paverSize - 6);
            ctx.stroke();
          }

          // 3D Chiseled Bevel Highlight (Top & Left)
          ctx.fillStyle = isAlt ? 'rgba(255, 255, 255, 0.32)' : 'rgba(255, 255, 255, 0.85)';
          ctx.fillRect(px + 2, py + 2, paverSize - 4, 2.5);
          ctx.fillRect(px + 2, py + 2, 2.5, paverSize - 4);

          // 3D Chiseled Bevel Shadow (Bottom & Right)
          ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
          ctx.fillRect(px + 2, py + paverSize - 4.5, paverSize - 4, 2.5);
          ctx.fillRect(px + paverSize - 4.5, py + 2, 2.5, paverSize - 4);

          // Deep recessed mortar grout seam (3px)
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(px + 1, py + 1, paverSize - 2, paverSize - 2);
        }
      }

      // 3. Polished Brass Concourse Framing Guideway Ribbons
      // Frames the viewing walkways around the central elevator pavilion
      const brassRibbonW = 12;
      const walkwayMin = 360;
      const walkwayMax = 1688;

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = brassRibbonW;
      ctx.strokeRect(walkwayMin, walkwayMin, walkwayMax - walkwayMin, walkwayMax - walkwayMin);

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.strokeRect(walkwayMin + 4, walkwayMin + 4, walkwayMax - walkwayMin - 8, walkwayMax - walkwayMin - 8);

      // Inner elevator pavilion surround ribbon
      const pavMin = 740;
      const pavMax = 1308;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = brassRibbonW;
      ctx.strokeRect(pavMin, pavMin, pavMax - pavMin, pavMax - pavMin);

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.strokeRect(pavMin + 4, pavMin + 4, pavMax - pavMin - 8, pavMax - pavMin - 8);

      // 4. Four Monumental Viewing Concourse Rosettes (North, South, East, West)
      // Placed right on the visitor concourses so they are 100% visible and spectacular!
      const rosettes = [
        { cx: 1024, cy: 540, letter: 'U', heading: '0° UTARA', landmark: 'TELUK JAKARTA & KOTA TUA' },
        { cx: 1024, cy: 1508, letter: 'S', heading: '180° SELATAN', landmark: 'BUNDARAN HI & SUDIRMAN' },
        { cx: 1508, cy: 1024, letter: 'T', heading: '90° TIMUR', landmark: 'STASIUN GAMBIR & ISTIQLAL' },
        { cx: 540, cy: 1024, letter: 'B', heading: '270° BARAT', landmark: 'MUSEUM NASIONAL (GAJAH)' }
      ];

      const drawConcourseRosette = (
        cx: number,
        cy: number,
        letter: string,
        heading: string,
        landmark: string
      ) => {
        const R = 185;

        // Circular Medallion Plinth (Deep obsidian stone inlay)
        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.arc(cx, cy, R + 14, 0, Math.PI * 2);
        ctx.fill();

        // Outer Polished Brass Ring
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 6, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary Inlaid Gold Ring
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, R - 24, 0, Math.PI * 2);
        ctx.stroke();

        // 8-Point Monumental Faceted Compass Star
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          const isCardinal = i % 2 === 0;
          const len = isCardinal ? R * 0.72 : R * 0.48;
          const wid = isCardinal ? 24 : 14;

          // Highlight blade (right)
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(wid, -len * 0.35);
          ctx.lineTo(0, -len);
          ctx.closePath();
          ctx.fillStyle = isCardinal ? '#fde047' : '#fef08a';
          ctx.fill();
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Shadow blade (left)
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-wid, -len * 0.35);
          ctx.lineTo(0, -len);
          ctx.closePath();
          ctx.fillStyle = isCardinal ? '#b45309' : '#92400e';
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Center Polished Brass Boss Dome
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(cx - 5, cy - 5, 8, 0, Math.PI * 2);
        ctx.fill();

        // Large Cardinal Letter (U, S, T, B)
        ctx.font = '900 48px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 6;
        ctx.strokeText(letter, cx, cy - R + 52);
        ctx.fillText(letter, cx, cy - R + 52);

        // Heading & Landmark Plaque Banner
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 160, cy + R - 58, 320, 26);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 160, cy + R - 58, 320, 26);

        ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = '#fef08a';
        ctx.fillText(heading, cx, cy + R - 45);

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(cx - 170, cy + R - 28, 340, 24);
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cx - 170, cy + R - 28, 340, 24);

        ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText(landmark, cx, cy + R - 16);
      };

      rosettes.forEach((r) => {
        drawConcourseRosette(r.cx, r.cy, r.letter, r.heading, r.landmark);
      });

      // 5. Perimeter Diagonal Safety Caution Chevron Strip (Width 64px along all 4 outer edges)
      const borderW = 64;
      const drawCautionBorder = (x: number, y: number, w: number, h: number) => {
        ctx.fillStyle = '#eab308';
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#09090b';
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();
        for (let i = -2048; i < 4096; i += 32) {
          ctx.beginPath();
          ctx.moveTo(i, y);
          ctx.lineTo(i + 18, y);
          ctx.lineTo(i + 18 - h, y + h);
          ctx.lineTo(i - h, y + h);
          ctx.fill();
        }
        ctx.restore();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, w, h);
      };

      drawCautionBorder(0, 0, 2048, borderW); // North
      drawCautionBorder(0, 2048 - borderW, 2048, borderW); // South
      drawCautionBorder(0, borderW, borderW, 2048 - borderW * 2); // West
      drawCautionBorder(2048 - borderW, borderW, borderW, 2048 - borderW * 2); // East

      // 6. Inlaid Visitor Viewing Stand Footprint Decals at Binocular Stations
      const footprintStations = [
        { x: 540, y: 1940 }, { x: 1508, y: 1940 }, // South
        { x: 540, y: 108 }, { x: 1508, y: 108 },   // North
        { x: 1940, y: 540 }, { x: 1940, y: 1508 }, // East
        { x: 108, y: 540 }, { x: 108, y: 1508 }    // West
      ];

      footprintStations.forEach((fs) => {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(fs.x - 45, fs.y - 18, 90, 36);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.strokeRect(fs.x - 45, fs.y - 18, 90, 36);

        ctx.font = 'bold 11px "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = '#fef08a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👁️ FOKUS 360°', fs.x, fs.y);
      });
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Generates matching 2048x2048 bump map providing physical 3D relief for pavers, mortar seams, and brass rosettes
   */
  public static createPeakDeckBumpTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // 1. Deep recessed base
      ctx.fillStyle = '#101010';
      ctx.fillRect(0, 0, 2048, 2048);

      const paverSize = 64;
      const paverCount = 2048 / paverSize;

      for (let r = 0; r < paverCount; r++) {
        for (let c = 0; c < paverCount; c++) {
          const px = c * paverSize;
          const py = r * paverSize;
          const isAlt = (r + c) % 2 === 1;

          // Mid-gray paver tops
          ctx.fillStyle = isAlt ? '#606060' : '#888888';
          ctx.fillRect(px + 2, py + 2, paverSize - 4, paverSize - 4);

          // Top/Left bevel highlight
          ctx.fillStyle = '#b8b8b8';
          ctx.fillRect(px + 2, py + 2, paverSize - 4, 3);
          ctx.fillRect(px + 2, py + 2, 3, paverSize - 4);

          // Bottom/Right bevel shadow
          ctx.fillStyle = '#202020';
          ctx.fillRect(px + 2, py + paverSize - 5, paverSize - 4, 3);
          ctx.fillRect(px + paverSize - 5, py + 2, 3, paverSize - 4);

          // Deep recessed grout
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3;
          ctx.strokeRect(px + 1, py + 1, paverSize - 2, paverSize - 2);
        }
      }

      // Raised Brass Framing Guideway Ribbons
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 14;
      ctx.strokeRect(360, 360, 1328, 1328);
      ctx.strokeRect(740, 740, 568, 568);

      // Raised Rosette Discs & Stars
      const rosettes = [
        { cx: 1024, cy: 540 },
        { cx: 1024, cy: 1508 },
        { cx: 1508, cy: 1024 },
        { cx: 540, cy: 1024 }
      ];

      rosettes.forEach((r) => {
        ctx.fillStyle = '#d0d0d0';
        ctx.beginPath();
        ctx.arc(r.cx, r.cy, 185, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(r.cx, r.cy, 185, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.cx, r.cy, 28, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Generates high-res ceremonial bronze & brass portal door texture for Monas
   */
  public static createBronzePortalDoorTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep weathered bronze gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 512, 512);
      bgGrad.addColorStop(0, '#2e1908');
      bgGrad.addColorStop(0.5, '#451a03');
      bgGrad.addColorStop(1, '#1c1917');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 512, 512);

      // Bronze micro-patina noise
      for (let i = 0; i < 8000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        ctx.fillStyle = Math.random() > 0.4 ? 'rgba(217, 119, 6, 0.08)' : 'rgba(15, 23, 42, 0.12)';
        ctx.fillRect(x, y, 2, 2);
      }

      // Outer Bronze Frame with double bevel
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 12;
      ctx.strokeRect(6, 6, 500, 500);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.strokeRect(14, 14, 484, 484);

      // Center astragal dividing the two door leaves
      ctx.fillStyle = '#78350f';
      ctx.fillRect(250, 6, 12, 500);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(251, 6, 10, 500);

      // 8 Deep Coffered Recessed Panels (4 rows x 2 cols)
      const cols = [24, 272];
      const panelW = 216;
      const rows = [24, 142, 260, 378];
      const panelH = 104;

      cols.forEach((px) => {
        rows.forEach((py, rIdx) => {
          // Panel bevel shadow
          ctx.fillStyle = '#1c1917';
          ctx.fillRect(px, py, panelW, panelH);

          // Inset panel face
          const pGrad = ctx.createLinearGradient(px, py, px + panelW, py + panelH);
          pGrad.addColorStop(0, '#592508');
          pGrad.addColorStop(0.5, '#451a03');
          pGrad.addColorStop(1, '#2e1908');
          ctx.fillStyle = pGrad;
          ctx.fillRect(px + 6, py + 6, panelW - 12, panelH - 12);

          // Panel golden moulding border
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 3;
          ctx.strokeRect(px + 6, py + 6, panelW - 12, panelH - 12);

          // Relief Emblem inside each panel
          const cx = px + panelW / 2;
          const cy = py + panelH / 2;

          if (rIdx === 0 || rIdx === 2) {
            // Surya Majapahit Sunburst Relief in Bronze & Gold
            ctx.fillStyle = '#d97706';
            ctx.beginPath();
            ctx.arc(cx, cy, 18, 0, Math.PI * 2);
            ctx.fill();
            for (let ray = 0; ray < 8; ray++) {
              const ang = (ray * Math.PI) / 4;
              ctx.strokeStyle = '#f59e0b';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(cx + Math.cos(ang) * 18, cy + Math.sin(ang) * 18);
              ctx.lineTo(cx + Math.cos(ang) * 32, cy + Math.sin(ang) * 32);
              ctx.stroke();
            }
          } else {
            // Traditional Batik Kawung Floral Medallion
            ctx.strokeStyle = '#d97706';
            ctx.lineWidth = 2.5;
            [-14, 14].forEach((ox) => {
              ctx.beginPath();
              ctx.ellipse(cx + ox, cy, 14, 20, 0, 0, Math.PI * 2);
              ctx.stroke();
            });
            [-14, 14].forEach((oy) => {
              ctx.beginPath();
              ctx.ellipse(cx, cy + oy, 20, 14, 0, 0, Math.PI * 2);
              ctx.stroke();
            });
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.arc(cx, cy, 6, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });

      // Heavy Bronze Kickplate with Rivets at bottom
      ctx.fillStyle = '#261205';
      ctx.fillRect(16, 450, 480, 52);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 3;
      ctx.strokeRect(16, 450, 480, 52);
      for (let rv = 30; rv < 490; rv += 36) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(rv, 476, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vertical Bronze Bar Pull Handles (Left and Right)
      [-1, 1].forEach((dir) => {
        const hx = 256 + dir * 42;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(hx - 8, 160, 16, 170); // Drop shadow
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(hx - 6, 155, 12, 170); // Brass handle bar
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(hx, 155, 12, 0, Math.PI * 2);
        ctx.arc(hx, 325, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates rich carved Jepara teak wood double door texture for Museum Ruang Kemerdekaan South Exit
   */
  public static createTeakCarvedDoorTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep lustrous polished teak wood gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 512, 512);
      bgGrad.addColorStop(0, '#2d1810');
      bgGrad.addColorStop(0.5, '#3e1f13');
      bgGrad.addColorStop(1, '#1b0e08');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 512, 512);

      // Natural teak wood grain streaks
      for (let y = 0; y < 512; y += 4) {
        ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(78, 38, 22, 0.4)' : 'rgba(20, 10, 5, 0.5)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(0, y + (Math.sin(y * 0.05) * 6));
        ctx.lineTo(512, y + (Math.cos(y * 0.03) * 6));
        ctx.stroke();
      }

      // Heavy Carved Teak Frame
      ctx.strokeStyle = '#633019';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, 498, 498);
      ctx.strokeStyle = '#f59e0b'; // Gold leaf inlay moulding
      ctx.lineWidth = 2.5;
      ctx.strokeRect(16, 16, 480, 480);

      // Center Wood Meeting Stile
      ctx.fillStyle = '#221008';
      ctx.fillRect(248, 7, 16, 498);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(250, 7, 12, 498);

      // 6 Coffered Carved Panels (3 rows x 2 cols)
      const cols = [26, 274];
      const pW = 212;
      const rows = [28, 185, 342];
      const pH = 140;

      cols.forEach((px) => {
        rows.forEach((py) => {
          // Recessed shadow
          ctx.fillStyle = '#140a05';
          ctx.fillRect(px, py, pW, pH);

          // Inset carved teak face
          ctx.fillStyle = '#3a1c10';
          ctx.fillRect(px + 8, py + 8, pW - 16, pH - 16);

          // Gold leaf floral border
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(px + 8, py + 8, pW - 16, pH - 16);

          // Elaborate Jepara Baroque Leaf Carving
          const cx = px + pW / 2;
          const cy = py + pH / 2;
          ctx.fillStyle = '#78350f';
          ctx.beginPath();
          ctx.ellipse(cx, cy, 32, 22, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 18, 0, Math.PI * 2);
          ctx.stroke();

          // Gold rosette studs at panel corners
          [[px + 14, py + 14], [px + pW - 14, py + 14], [px + 14, py + pH - 14], [px + pW - 14, py + pH - 14]].forEach(([rx, ry]) => {
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.arc(rx, ry, 5, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      });

      // Massive Brass Lion-Head Knockers & Rings (Left & Right)
      [-1, 1].forEach((dir) => {
        const kx = 256 + dir * 45;
        const ky = 250;

        // Brass backplate
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(kx, ky, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Hanging knocker ring
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(kx, ky + 24, 18, 0, Math.PI * 2);
        ctx.stroke();
      });
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates brushed stainless steel high-speed observation deck elevator door texture
   */
  public static createElevatorDoorTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Brushed stainless steel metallic base
      const bgGrad = ctx.createLinearGradient(0, 0, 512, 0);
      bgGrad.addColorStop(0, '#64748b');
      bgGrad.addColorStop(0.25, '#94a3b8');
      bgGrad.addColorStop(0.5, '#cbd5e1');
      bgGrad.addColorStop(0.75, '#94a3b8');
      bgGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 512, 512);

      // Fine vertical brushed steel grain
      for (let x = 0; x < 512; x += 2) {
        ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(255, 255, 255, 0.22)' : 'rgba(15, 23, 42, 0.18)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 512);
        ctx.stroke();
      }

      // Satin perimeter frame
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, 502, 502);

      // Center sliding door split seam with black safety rubber gasket
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(253, 0, 6, 512);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(252, 0, 8, 512);

      // Dual Safety Observation Glass Porters (Narrow vertical vision slots)
      [-1, 1].forEach((dir) => {
        const vx = 256 + dir * 85;
        // Window chrome bezel
        ctx.fillStyle = '#334155';
        ctx.fillRect(vx - 24, 70, 48, 220);
        ctx.strokeStyle = '#f1f5f9';
        ctx.lineWidth = 3;
        ctx.strokeRect(vx - 24, 70, 48, 220);

        // Tinted glass
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(vx - 20, 74, 40, 212);

        // Safety dot grid pattern on glass
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        for (let dy = 88; dy < 280; dy += 16) {
          ctx.beginPath();
          ctx.arc(vx, dy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Bottom Safety Threshold Plate (Yellow & Black diagonal warning chevrons)
      const chevh = 38;
      const chevy = 512 - chevh - 5;
      ctx.fillStyle = '#eab308';
      ctx.fillRect(10, chevy, 492, chevh);
      ctx.fillStyle = '#0f172a';
      for (let cx = 10; cx < 500; cx += 32) {
        ctx.beginPath();
        ctx.moveTo(cx, chevy);
        ctx.lineTo(cx + 16, chevy);
        ctx.lineTo(cx, chevy + chevh);
        ctx.lineTo(cx - 16, chevy + chevh);
        ctx.closePath();
        ctx.fill();
      }
    }
    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates rich 1024x640 procedural museum canvas artwork for each historical diorama.
   * Guarantees the 3D screens are NEVER blank, even before or if online images fail/CORS.
   */
  public static createHistoricalDioramaArt(dio: DioramaItem): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return canvas;

    if (dio.id === 'sangiran') {
      // Warm Earthy Prehistoric Ochre & Ancient Strata
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#1c1007');
      grad.addColorStop(0.35, '#5c2b09');
      grad.addColorStop(0.65, '#9a3412');
      grad.addColorStop(0.85, '#431407');
      grad.addColorStop(1, '#180c06');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Prehistoric sun orb
      const sunGrad = ctx.createRadialGradient(720, 260, 10, 720, 260, 220);
      sunGrad.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
      sunGrad.addColorStop(0.3, 'rgba(245, 158, 11, 0.45)');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(720, 260, 220, 0, Math.PI * 2);
      ctx.fill();

      // Ancient Mountain Ridge (Gunung Lawu purba)
      ctx.fillStyle = '#291104';
      ctx.beginPath();
      ctx.moveTo(0, 420);
      ctx.lineTo(240, 310);
      ctx.lineTo(460, 390);
      ctx.lineTo(720, 290);
      ctx.lineTo(950, 380);
      ctx.lineTo(1024, 340);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();

      // Geological Strata Layers (Pucangan & Kabuh formations)
      const strata = ['#7c2d12', '#451a03', '#9a3412', '#291307', '#3f1a08'];
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = strata[i];
        ctx.beginPath();
        const yBase = 460 + i * 36;
        ctx.moveTo(0, yBase);
        ctx.bezierCurveTo(300, yBase - 15, 650, yBase + 15, 1024, yBase);
        ctx.lineTo(1024, yBase + 40);
        ctx.lineTo(0, yBase + 40);
        ctx.closePath();
        ctx.fill();
      }

      // Prehistoric Stegodon (Elephant) Silhouette
      ctx.fillStyle = '#110702';
      ctx.beginPath();
      ctx.ellipse(320, 440, 85, 55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(245, 425, 40, 0, Math.PI * 2);
      ctx.fill();

      // Stegodon Curved Tusks
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(225, 435);
      ctx.quadraticCurveTo(170, 445, 160, 390);
      ctx.stroke();

      // Trunk & Legs
      ctx.strokeStyle = '#110702';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(235, 440);
      ctx.quadraticCurveTo(205, 485, 220, 520);
      ctx.stroke();
      [270, 305, 355, 385].forEach((lx) => {
        ctx.fillRect(lx - 12, 470, 24, 65);
      });

      // Homo erectus hunter with spear
      ctx.fillStyle = '#110702';
      ctx.beginPath();
      ctx.arc(680, 410, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(672, 426, 16, 45);
      ctx.fillRect(665, 470, 12, 50);
      ctx.fillRect(682, 470, 12, 50);

      // Spear
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(630, 340);
      ctx.lineTo(730, 510);
      ctx.stroke();

      // UNESCO World Heritage Seal
      ctx.fillStyle = 'rgba(217, 119, 6, 0.25)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(880, 140, 55, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UNESCO', 880, 130);
      ctx.font = 'bold 10px "Segoe UI", Arial, sans-serif';
      ctx.fillText('WARISAN DUNIA', 880, 145);
      ctx.fillText('SANGIRAN 1996', 880, 160);

    } else if (dio.id === 'borobudur') {
      // Golden Sunrise over Mount Merapi & Borobudur
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.25, '#4c0519');
      grad.addColorStop(0.55, '#991b1b');
      grad.addColorStop(0.78, '#d97706');
      grad.addColorStop(0.92, '#f59e0b');
      grad.addColorStop(1, '#fef08a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Radiating Dawn Sun Rays
      ctx.save();
      ctx.translate(512, 330);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.08)';
      for (let i = 0; i < 24; i++) {
        ctx.rotate((Math.PI * 2) / 24);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-35, -500);
        ctx.lineTo(35, -500);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Glowing Sunrise Orb
      const sunGrad = ctx.createRadialGradient(512, 330, 20, 512, 330, 260);
      sunGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      sunGrad.addColorStop(0.25, 'rgba(254, 240, 138, 0.85)');
      sunGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.4)');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(512, 330, 260, 0, Math.PI * 2);
      ctx.fill();

      // Distant Volcanic Mountains
      ctx.fillStyle = '#3b0716';
      ctx.beginPath();
      ctx.moveTo(0, 420);
      ctx.lineTo(180, 280);
      ctx.lineTo(360, 410);
      ctx.lineTo(820, 260);
      ctx.lineTo(1024, 400);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();

      // Candi Borobudur Monumental Silhouette
      ctx.fillStyle = '#1c0a00';
      ctx.fillRect(160, 440, 704, 30);
      ctx.fillRect(200, 410, 624, 30);
      ctx.fillRect(250, 380, 524, 30);
      ctx.fillRect(310, 350, 404, 30);

      // Stupas on Circular Terraces
      const stupaPositions = [280, 340, 400, 460, 564, 624, 684, 744];
      stupaPositions.forEach((sx) => {
        ctx.beginPath();
        ctx.ellipse(sx, 345, 16, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(sx - 3, 318, 6, 12);
      });

      // Great Central Main Stupa (Stupa Induk)
      ctx.beginPath();
      ctx.ellipse(512, 320, 55, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(502, 280);
      ctx.lineTo(512, 210);
      ctx.lineTo(522, 280);
      ctx.closePath();
      ctx.fill();

      // Golden Lotus Finial
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(512, 210, 6, 0, Math.PI * 2);
      ctx.fill();

      // Foreground Landscape
      ctx.fillStyle = '#0f0500';
      ctx.fillRect(0, 470, 1024, 170);

    } else if (dio.id === 'majapahit') {
      // Royal Imperial Majapahit Terracotta & Surya Majapahit
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#3f0b0b');
      grad.addColorStop(0.35, '#7f1d1d');
      grad.addColorStop(0.7, '#b91c1c');
      grad.addColorStop(0.9, '#b45309');
      grad.addColorStop(1, '#451a03');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Surya Majapahit 8-Pointed Emblem
      ctx.save();
      ctx.translate(512, 230);
      const sGrad = ctx.createRadialGradient(0, 0, 20, 0, 0, 160);
      sGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      sGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.5)');
      sGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      for (let i = 0; i < 8; i++) {
        ctx.rotate((Math.PI * 2) / 8);
        ctx.beginPath();
        ctx.moveTo(0, -90);
        ctx.lineTo(-18, -35);
        ctx.lineTo(18, -35);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -40);
        ctx.quadraticCurveTo(24, -65, 30, -95);
        ctx.stroke();
      }

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      // Silhouette of Candi Bajang Ratu Gate
      ctx.fillStyle = '#1c0505';
      ctx.fillRect(412, 360, 200, 160);
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.arc(512, 450, 40, Math.PI, 0);
      ctx.lineTo(552, 520);
      ctx.lineTo(472, 520);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1c0505';
      ctx.fillRect(432, 320, 160, 40);
      ctx.fillRect(462, 285, 100, 35);
      ctx.fillRect(487, 260, 50, 25);

      ctx.fillRect(0, 440, 412, 80);
      ctx.fillRect(612, 440, 412, 80);
      ctx.fillRect(0, 510, 1024, 130);

    } else if (dio.id === 'diponegoro') {
      // Raden Saleh 1857 Masterpiece Homage (Emerald, Prussian Blue & Dramatic Spotlight)
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#061325');
      grad.addColorStop(0.3, '#064e3b');
      grad.addColorStop(0.65, '#78350f');
      grad.addColorStop(0.9, '#451a03');
      grad.addColorStop(1, '#1c0d02');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Theatrical Spotlight Beam
      ctx.save();
      const beamGrad = ctx.createRadialGradient(420, 340, 30, 420, 340, 300);
      beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
      beamGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.3)');
      beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.arc(420, 340, 300, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Mountain Ridges (Gunung Menoreh)
      ctx.fillStyle = '#062016';
      ctx.beginPath();
      ctx.moveTo(0, 380);
      ctx.lineTo(210, 260);
      ctx.lineTo(440, 360);
      ctx.lineTo(680, 240);
      ctx.lineTo(1024, 380);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();

      // Pangeran Diponegoro on Rearing Horse Silhouette
      ctx.fillStyle = '#0c0702';
      ctx.beginPath();
      ctx.ellipse(390, 420, 60, 40, -Math.PI / 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(370, 390);
      ctx.lineTo(330, 320);
      ctx.lineTo(355, 310);
      ctx.lineTo(410, 380);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0c0702';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(345, 380);
      ctx.lineTo(300, 340);
      ctx.lineTo(290, 365);
      ctx.stroke();

      // White Robe & Turban
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(395, 320);
      ctx.lineTo(370, 385);
      ctx.lineTo(435, 385);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(400, 310, 16, 0, Math.PI * 2);
      ctx.fill();

      // Raised Keris Kyai Nogo Siluman
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(415, 325);
      ctx.lineTo(470, 260);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(470, 260);
      ctx.lineTo(485, 240);
      ctx.lineTo(495, 235);
      ctx.lineTo(515, 210);
      ctx.stroke();

      ctx.fillStyle = '#060301';
      ctx.fillRect(0, 490, 1024, 150);

    } else if (dio.id === 'budi_utomo') {
      // Vintage Archival Sepia Tone & Gedung STOVIA Batavia Facade
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#1c120c');
      grad.addColorStop(0.35, '#451a03');
      grad.addColorStop(0.7, '#78350f');
      grad.addColorStop(0.9, '#a16207');
      grad.addColorStop(1, '#fef3c7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Gedung STOVIA Facade Silhouette
      ctx.fillStyle = '#180d06';
      ctx.fillRect(262, 280, 500, 220);

      // Triangular Pediment
      ctx.beginPath();
      ctx.moveTo(362, 280);
      ctx.lineTo(512, 190);
      ctx.lineTo(662, 280);
      ctx.closePath();
      ctx.fill();

      // Clock
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(512, 245, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#180d06';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Arched Colonnade
      ctx.fillStyle = '#fde68a';
      for (let col = 0; col < 8; col++) {
        const cx = 300 + col * 58;
        ctx.fillRect(cx, 320, 22, 160);
        ctx.beginPath();
        ctx.arc(cx + 11, 320, 14, Math.PI, 0);
        ctx.fill();
      }

      ctx.fillStyle = '#180d06';
      ctx.fillRect(60, 340, 202, 160);
      ctx.fillRect(762, 340, 202, 160);

      // Ribbon
      ctx.fillStyle = 'rgba(254, 243, 199, 0.9)';
      ctx.fillRect(160, 480, 704, 34);
      ctx.fillStyle = '#451a03';
      ctx.font = 'bold 15px Georgia, "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('GEDUNG STOVIA BATAVIA • KEBANGKITAN NASIONAL 20 MEI 1908', 512, 503);

    } else if (dio.id === 'proklamasi_dio') {
      // Detik-Detik Proklamasi 1945 (Merah-Putih Archival Split)
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#500724');
      grad.addColorStop(0.42, '#991b1b');
      grad.addColorStop(0.48, '#e2e8f0');
      grad.addColorStop(0.85, '#f8fafc');
      grad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Golden Garuda Pancasila
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(512, 85, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GARUDA', 512, 84);
      ctx.fillText('1945', 512, 98);

      // Klad Manuscript Facsimile
      ctx.fillStyle = 'rgba(153, 27, 27, 0.20)';
      ctx.font = 'italic 25px "Brush Script MT", "Segoe Script", cursive, Georgia';
      ctx.textAlign = 'center';
      ctx.fillText('Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia.', 512, 155);
      ctx.fillText('Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan', 512, 195);
      ctx.fillText('dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja.', 512, 235);

      // Bung Karno & Bung Hatta Silhouettes on Verandah
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 260, 1024, 30);
      ctx.fillRect(140, 290, 30, 250);
      ctx.fillRect(854, 290, 30, 250);

      // Bung Karno with Peci
      ctx.beginPath();
      ctx.arc(430, 320, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#020617';
      ctx.fillRect(418, 302, 24, 15);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(412, 340, 36, 120);

      // Sheet of Paper
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(425, 355);
      ctx.lineTo(470, 365);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(465, 350, 24, 32);

      // Bung Hatta
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(360, 326, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(344, 344, 32, 116);

      // Microphone
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(505, 490);
      ctx.lineTo(505, 350);
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(505, 346, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 480, 1024, 160);
    } else {
      // Regional Pavilion & Cultural Heritage Rich Procedural Canvas
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#0c1222');
      grad.addColorStop(0.35, '#1e1b4b');
      grad.addColorStop(0.7, '#312e81');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);

      // Central Cultural Sun Radiance
      const cGrad = ctx.createRadialGradient(512, 280, 20, 512, 280, 240);
      cGrad.addColorStop(0, 'rgba(251, 191, 36, 0.9)');
      cGrad.addColorStop(0.4, 'rgba(217, 119, 6, 0.4)');
      cGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(512, 280, 240, 0, Math.PI * 2);
      ctx.fill();

      // Golden Nusantara Cultural Crest Emblem
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(512, 260, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Title & Subtitle
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 36px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText(dio.title || 'Paviliun Budaya Nusantara', 512, 380);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '20px "Segoe UI", Arial, sans-serif';
      ctx.fillText(dio.era || 'Warisan Budaya Nusantara', 512, 420);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(0, 490, 1024, 150);
    }

    // Outer Dark Vignette Frame
    const vigGrad = ctx.createRadialGradient(512, 320, 280, 512, 320, 560);
    vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vigGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.45)');
    vigGrad.addColorStop(1, 'rgba(0, 0, 0, 0.88)');
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, 1024, 640);

    // Double Gilded Border
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 5;
    ctx.strokeRect(18, 18, 988, 604);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(26, 26, 972, 588);

    // Corner Ornaments
    const corners = [
      [26, 26],
      [998, 26],
      [26, 614],
      [998, 614]
    ];
    ctx.fillStyle = '#f59e0b';
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top Header Banner
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(36, 36, 952, 42);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 36, 952, 42);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 14px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('🏛️ MUSEUM SEJARAH NASIONAL • MONAS RUANG KEMERDEKAAN', 52, 63);

    // Era Badge
    ctx.fillStyle = 'rgba(217, 119, 6, 0.35)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    if (typeof (ctx as any).roundRect === 'function') {
      ctx.beginPath();
      (ctx as any).roundRect(790, 42, 185, 30, 15);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillRect(790, 42, 185, 30);
      ctx.strokeRect(790, 42, 185, 30);
    }

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`ERA: ${dio.era}`, 882, 62);

    // Bottom Exhibition Title Plaque
    ctx.fillStyle = 'rgba(12, 10, 9, 0.92)';
    ctx.fillRect(36, 524, 952, 80);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 524, 952, 80);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 28px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'left';
    ctx.fillText(dio.title, 56, 560);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '14px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`Pusaka: ${dio.artifact}`, 56, 588);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('TEKAN [E] AMATI & TEMPEL GAMBAR', 970, 572);

    return canvas;
  }

  /**
   * Generates a 512x128 inscribed museum brass plaque texture for each diorama base
   */
  public static createPlaqueTexture(dio: DioramaItem): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 128);
      grad.addColorStop(0, '#78350f');
      grad.addColorStop(0.2, '#b45309');
      grad.addColorStop(0.5, '#d97706');
      grad.addColorStop(0.8, '#b45309');
      grad.addColorStop(1, '#78350f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 128);

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.strokeRect(6, 6, 500, 116);
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, 492, 108);

      ctx.fillStyle = '#451a03';
      [[16, 16], [496, 16], [16, 112], [496, 112]].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#1c0a00';
      ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MUSEUM SEJARAH NASIONAL • MONUMEN NASIONAL', 256, 32);

      ctx.font = 'bold 22px Georgia, "Times New Roman", serif';
      ctx.fillText(dio.title.toUpperCase(), 256, 66);

      ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
      ctx.fillText(`Era: ${dio.era}  |  Pusaka: ${dio.artifact}`, 256, 96);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /**
   * Builds the core city terrain, roads, Indonesian perimeter fence, colossal Monas, museum interior, and Bundaran HI
   */

  /**
   * Builds the traditional Indonesian Royal Pavilion (Sanctum Narnia Exterior) in Monas Park lawn
   * Location: Northeast park lawn (x = 185, z = -85), well away from Monas obelisk (204m away)
   */
  public static buildSanctumExteriorPavilion(
    parkWorldGroup: THREE.Group,
    colliders: WorldCollider[]
  ): void {
    const pavGroup = new THREE.Group();
    pavGroup.position.set(185.0, 0, -85.0);

    const markStatic = (_mesh: THREE.Object3D) => {
      // Keep matrixAutoUpdate true so parent sanctumGroup hierarchy applies correctly
    };

    const andesiteMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.8,
      metalness: 0.2
    });
    const teakMat = new THREE.MeshStandardMaterial({
      color: 0x3d2417,
      roughness: 0.45,
      metalness: 0.15
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.22,
      metalness: 0.88,
      roughness: 0.22
    });
    const roofShingleMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.7,
      metalness: 0.1
    });

    // 1. Raised Stepped Volcanic Andesite Terrace Plinth (20m x 16m x 1.2m)
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(20, 1.2, 16), andesiteMat);
    plinth.position.y = 0.6;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    markStatic(plinth);
    pavGroup.add(plinth);

    // Front Access Steps (6m wide, projecting forward from z = 8 to z = 11)
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.4, 1.4), andesiteMat);
    step1.position.set(0, 0.2, 9.1);
    markStatic(step1);
    pavGroup.add(step1);
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 1.2), andesiteMat);
    step2.position.set(0, 0.6, 8.4);
    markStatic(step2);
    pavGroup.add(step2);

    // Stone perimeter balustrades
    const bSideGeo = new THREE.BoxGeometry(0.4, 0.6, 16);
    [-9.8, 9.8].forEach((bx) => {
      const bSide = new THREE.Mesh(bSideGeo, andesiteMat);
      bSide.position.set(bx, 1.5, 0);
      markStatic(bSide);
      pavGroup.add(bSide);
    });

    // 2. 4 Carved Stone Lantern Pillars at 4 corners (Shared Geometries)
    const lBaseGeo = new THREE.BoxGeometry(0.8, 1.6, 0.8);
    const lCupGeo = new THREE.CylinderGeometry(0.65, 0.35, 0.6, 8);
    const flameGeo = new THREE.DodecahedronGeometry(0.25, 0);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });

    const lanternCoords = [
      { x: -9.2, z: -7.2 },
      { x: 9.2, z: -7.2 },
      { x: -9.2, z: 7.2 },
      { x: 9.2, z: 7.2 }
    ];
    lanternCoords.forEach((lc) => {
      const lBase = new THREE.Mesh(lBaseGeo, andesiteMat);
      lBase.position.set(lc.x, 1.8, lc.z);
      markStatic(lBase);
      pavGroup.add(lBase);

      const lCup = new THREE.Mesh(lCupGeo, andesiteMat);
      lCup.position.set(lc.x, 2.8, lc.z);
      markStatic(lCup);
      pavGroup.add(lCup);

      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(lc.x, 3.2, lc.z);
      markStatic(flame);
      pavGroup.add(flame);

      const lLight = new THREE.PointLight(0xf59e0b, 0.6, 14);
      lLight.position.set(lc.x, 3.2, lc.z);
      pavGroup.add(lLight);
    });

    // 3. 12 Carved Dark Teakwood Pillars (Soko Guru) - Shared Geometries
    const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 5.8, 16);
    const ringGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.2, 16);

    const pillarPositions = [
      { x: -7.5, z: -5.5 }, { x: -2.5, z: -5.5 }, { x: 2.5, z: -5.5 }, { x: 7.5, z: -5.5 },
      { x: -7.5, z: 0.0 },  { x: -2.5, z: 0.0 },  { x: 2.5, z: 0.0 },  { x: 7.5, z: 0.0 },
      { x: -7.5, z: 5.5 },  { x: -2.5, z: 5.5 },  { x: 2.5, z: 5.5 },  { x: 7.5, z: 5.5 }
    ];
    pillarPositions.forEach((pp) => {
      const col = new THREE.Mesh(pillarGeo, teakMat);
      col.position.set(pp.x, 4.1, pp.z);
      col.castShadow = true;
      markStatic(col);
      pavGroup.add(col);

      [2.2, 5.6].forEach((ry) => {
        const ring = new THREE.Mesh(ringGeo, goldMat);
        ring.position.set(pp.x, ry, pp.z);
        markStatic(ring);
        pavGroup.add(ring);
      });
    });

    // 4. Carved Teakwood Walls (Gebyok Jati) enclosing back and sides
    const buildGebyokWall = (wx: number, wz: number, w: number, d: number) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 4.2, d), teakMat);
      wall.position.set(wx, 3.3, wz);
      wall.castShadow = true;
      markStatic(wall);
      pavGroup.add(wall);
    };
    buildGebyokWall(0, -6.5, 16.5, 0.4); // Back wall
    buildGebyokWall(-8.0, -0.5, 0.4, 12.0); // West wall
    buildGebyokWall(8.0, -0.5, 0.4, 12.0);  // East wall

    // Front Wall with Doorway Opening
    buildGebyokWall(-5.5, 3.8, 5.0, 0.4); // Front left wing
    buildGebyokWall(5.5, 3.8, 5.0, 0.4);  // Front right wing

    // 5. Multi-Tiered Joglo-Tongkonan Sweeping Roof (Atap Tumpang Kencana)
    const roofTier1 = new THREE.Mesh(new THREE.ConeGeometry(14, 3.8, 4), roofShingleMat);
    roofTier1.position.y = 8.2;
    roofTier1.rotation.y = Math.PI / 4;
    roofTier1.scale.set(1.4, 1.0, 1.15);
    roofTier1.castShadow = true;
    markStatic(roofTier1);
    pavGroup.add(roofTier1);

    const roofTier2 = new THREE.Mesh(new THREE.ConeGeometry(9.5, 3.2, 4), roofShingleMat);
    roofTier2.position.y = 11.2;
    roofTier2.rotation.y = Math.PI / 4;
    roofTier2.scale.set(1.3, 1.0, 1.1);
    roofTier2.castShadow = true;
    markStatic(roofTier2);
    pavGroup.add(roofTier2);

    const roofTier3 = new THREE.Mesh(new THREE.ConeGeometry(5.2, 3.2, 4), roofShingleMat);
    roofTier3.position.y = 14.0;
    roofTier3.rotation.y = Math.PI / 4;
    roofTier3.castShadow = true;
    markStatic(roofTier3);
    pavGroup.add(roofTier3);

    // Gilded Finial Spire (Mustaka Kencana Emas)
    const mustaka = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.8, 2.4, 12), goldMat);
    mustaka.position.y = 16.8;
    markStatic(mustaka);
    pavGroup.add(mustaka);

    // 6. Sky Beacon Light Beam (Ascending from Mustaka 120m into the sky!)
    const beaconBeamGeo = new THREE.CylinderGeometry(0.65, 2.2, 120, 16, 1, true);
    const beaconBeamMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const beaconBeam = new THREE.Mesh(beaconBeamGeo, beaconBeamMat);
    beaconBeam.position.y = 76.0;
    pavGroup.add(beaconBeam);

    // 7. The Narnia Carved Door ("Pintu Narnia Pusaka")
    const doorGroup = new THREE.Group();
    doorGroup.position.set(0, 1.2, 3.8);

    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.4, 0.5), teakMat);
    doorFrame.position.y = 2.2;
    doorGroup.add(doorFrame);

    const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 0.15), teakMat);
    doorLeft.position.set(-0.8, 1.8, 0.25);
    doorLeft.rotation.y = -0.38; // Cracked open!
    doorGroup.add(doorLeft);

    const doorRight = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 0.15), teakMat);
    doorRight.position.set(0.8, 1.8, 0.25);
    doorRight.rotation.y = 0.38; // Cracked open!
    doorGroup.add(doorRight);

    // Mystical Ethereal Portal Light leaking from the door crack!
    const portalCrack = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 3.4),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      })
    );
    portalCrack.position.set(0, 1.8, 0.1);
    doorGroup.add(portalCrack);

    const portalAmberCore = new THREE.Mesh(
      new THREE.PlaneGeometry(0.8, 3.0),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide
      })
    );
    portalAmberCore.position.set(0, 1.8, 0.12);
    doorGroup.add(portalAmberCore);

    const doorLight = new THREE.PointLight(0x34d399, 1.2, 12);
    doorLight.position.set(0, 2.0, 1.0);
    doorGroup.add(doorLight);

    // Dimensional Seal Mandala on Porch Floor
    const magicSeal = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 2.0, 32),
      new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      })
    );
    magicSeal.rotation.x = -Math.PI / 2;
    magicSeal.position.set(0, 0.04, 1.6);
    doorGroup.add(magicSeal);

    // Carved Signboard above Door
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 1024;
    signCanvas.height = 180;
    const sctx = signCanvas.getContext('2d');
    if (sctx) {
      sctx.fillStyle = '#1c1917';
      sctx.fillRect(0, 0, 1024, 180);
      sctx.strokeStyle = '#d97706';
      sctx.lineWidth = 8;
      sctx.strokeRect(6, 6, 1012, 168);
      sctx.fillStyle = '#fef08a';
      sctx.font = 'bold 44px "Segoe UI", serif';
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';
      sctx.fillText('⛩️ GERBANG DIMENSI PUSAKA (SANCTUM NARNIA) ⛩️', 512, 90);
    }
    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 0.95),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signMesh.position.set(0, 4.75, 0.35);
    doorGroup.add(signMesh);

    pavGroup.add(doorGroup);
    parkWorldGroup.add(pavGroup);

    // Register World Colliders for Exterior Pavilion
    // Front access steps & terrace height are handled seamlessly by GtaPhysics.getGroundY!
    // No horizontal box colliders here to ensure 100% effortless, snag-free climbing onto the pavilion.

    // Flanking Left & Right Solid Walls for Pavilion (leaves 4.0m doorway at x in [183, 187] for seamless entry)
    colliders.push({
      type: 'box',
      minX: 185 - 8.5,
      maxX: 185 - 2.0,
      minZ: -85 - 7.0,
      maxZ: -85 + 3.0,
      minY: 1.2,
      maxY: 10.0,
      isWalkableTop: false,
      name: 'Dinding Kiri Paviliun Pusaka Narnia'
    });
    colliders.push({
      type: 'box',
      minX: 185 + 2.0,
      maxX: 185 + 8.5,
      minZ: -85 - 7.0,
      maxZ: -85 + 3.0,
      minY: 1.2,
      maxY: 10.0,
      isWalkableTop: false,
      name: 'Dinding Kanan Paviliun Pusaka Narnia'
    });
    colliders.push({
      type: 'box',
      minX: 185 - 8.5,
      maxX: 185 + 8.5,
      minZ: -85 - 8.0,
      maxZ: -85 - 6.5,
      minY: 1.2,
      maxY: 10.0,
      isWalkableTop: false,
      name: 'Dinding Belakang Paviliun Pusaka Narnia'
    });
  }

  /**
   * Builds the secret interior world (Sanctum Bilik Dimensi Pusaka)
   * Completely isolated at world elevation y = -180.0
   */
/**
   * Generates a 1024x1024 luxury Italian Carrara white marble tile texture with gold geometric star inlays
   */
  public static createLuxuryPalaceMarbleTexture(): THREE.CanvasTexture {
    const cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = 1024;
    const ctx = cv.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 1024, 1024);

      // Organic marble veins
      const veins = [
        { x0: 0, y0: 120, x1: 520, y1: 440, x2: 1024, y2: 380, col: 'rgba(203, 213, 225, 0.45)' },
        { x0: 240, y0: 0, x1: 680, y1: 620, x2: 820, y2: 1024, col: 'rgba(226, 232, 240, 0.6)' },
        { x0: 0, y0: 780, x1: 440, y1: 820, x2: 1024, y2: 910, col: 'rgba(203, 213, 225, 0.35)' },
        { x0: 512, y0: 180, x1: 720, y1: 340, x2: 1024, y2: 260, col: 'rgba(217, 119, 6, 0.12)' },
        { x0: 120, y0: 520, x1: 380, y1: 740, x2: 840, y2: 780, col: 'rgba(217, 119, 6, 0.14)' }
      ];
      veins.forEach((v) => {
        ctx.strokeStyle = v.col;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(v.x0, v.y0);
        ctx.bezierCurveTo(v.x1 - 80, v.y1 - 60, v.x1 + 60, v.y1 + 80, v.x2, v.y2);
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
        ctx.stroke();
      });

      // 4x4 Large Royal Slabs (256px each)
      const slabSize = 256;
      for (let x = 0; x < 1024; x += slabSize) {
        for (let y = 0; y < 1024; y += slabSize) {
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.75)';
          ctx.lineWidth = 6;
          ctx.strokeRect(x + 3, y + 3, slabSize - 6, slabSize - 6);

          ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 7, y + 7, slabSize - 14, slabSize - 14);

          const cx = x + slabSize / 2;
          const cy = y + slabSize / 2;
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
          ctx.beginPath();
          for (let p = 0; p < 8; p++) {
            const rad = (p / 8) * Math.PI * 2;
            const r = p % 2 === 0 ? 28 : 12;
            const px = cx + Math.cos(rad) * r;
            const py = cy + Math.sin(rad) * r;
            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 8);
    return tex;
  }

  /**
   * Generates a 1024x1024 luxury 2-tone palace wall texture:
   * Lower andesite wainscoting, gold frieze moulding, and upper relief-carved teak paneling
   */
  public static createLuxuryCarvedWallTexture(): THREE.CanvasTexture {
    const cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = 1024;
    const ctx = cv.getContext('2d');
    if (ctx) {
      // 1. Upper Wall Paneling: Radiant Palace Ivory Alabaster / Palace Cream Marble (y = 0 to 700)
      const wallGrad = ctx.createLinearGradient(0, 0, 0, 700);
      wallGrad.addColorStop(0, '#ffffff');
      wallGrad.addColorStop(0.25, '#fdfbf7');
      wallGrad.addColorStop(0.7, '#f8fafc');
      wallGrad.addColorStop(1, '#f1f5f9');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(0, 0, 1024, 700);

      // Fine silk plaster relief lines
      ctx.fillStyle = 'rgba(217, 119, 6, 0.04)';
      for (let x = 0; x < 1024; x += 16) {
        ctx.fillRect(x, 0, 1, 700);
      }

      // 4 Carved Classical Gilded Relief Panels across width
      for (let i = 0; i < 4; i++) {
        const px = i * 256;
        // Outer rich gold frame moulding
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 8;
        ctx.strokeRect(px + 16, 24, 224, 640);

        // Inner bright gold filigree bevel
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(px + 24, 32, 208, 624);

        // Highlight inner edge
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 28, 36, 200, 616);

        // Center Medallion
        ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
        ctx.beginPath();
        ctx.arc(px + 128, 340, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Star rosette in medallion
        ctx.fillStyle = '#f59e0b';
        for (let p = 0; p < 8; p++) {
          const rad = (p / 8) * Math.PI * 2;
          const r = 36;
          ctx.beginPath();
          ctx.arc(px + 128 + Math.cos(rad) * r, 340 + Math.sin(rad) * r, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Middle Gold Relief Frieze Moulding (y = 700 to 740)
      const goldFrieze = ctx.createLinearGradient(0, 700, 0, 740);
      goldFrieze.addColorStop(0, '#f59e0b');
      goldFrieze.addColorStop(0.3, '#fef08a');
      goldFrieze.addColorStop(0.7, '#d97706');
      goldFrieze.addColorStop(1, '#b45309');
      ctx.fillStyle = goldFrieze;
      ctx.fillRect(0, 700, 1024, 40);

      ctx.fillStyle = '#78350f';
      for (let bx = 0; bx < 1024; bx += 24) {
        ctx.beginPath();
        ctx.arc(bx + 12, 720, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Lower Wainscoting: Polished Imperial Slate Marble with Gold Trim (y = 740 to 1024)
      const slateGrad = ctx.createLinearGradient(0, 740, 0, 1024);
      slateGrad.addColorStop(0, '#3a332c');
      slateGrad.addColorStop(0.5, '#2a241f');
      slateGrad.addColorStop(1, '#3a332c');
      ctx.fillStyle = slateGrad;
      ctx.fillRect(0, 740, 1024, 284);

      // Gold base moulding divider
      ctx.strokeStyle = '#a8894e';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 740, 1024, 284);
      [835, 930].forEach((my) => {
        ctx.strokeStyle = 'rgba(168, 137, 78, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, my);
        ctx.lineTo(1024, my);
        ctx.stroke();
      });
      for (let sx = 0; sx < 1024; sx += 170) {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, 740);
        ctx.lineTo(sx, 1024);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(4, 1);
    return tex;
  }

  /**
   * Generates a 512x1024 Royal Ceremonial Batik Runner Carpet Texture
   */
  public static createRoyalBatikCarpetTexture(): THREE.CanvasTexture {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 1024;
    const ctx = cv.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(0, 0, 512, 1024);

      const napGrad = ctx.createLinearGradient(0, 0, 512, 0);
      napGrad.addColorStop(0, 'rgba(0,0,0,0.4)');
      napGrad.addColorStop(0.15, 'rgba(0,0,0,0)');
      napGrad.addColorStop(0.85, 'rgba(0,0,0,0)');
      napGrad.addColorStop(1, 'rgba(0,0,0,0.4)');
      ctx.fillStyle = napGrad;
      ctx.fillRect(0, 0, 512, 1024);

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(14, 0, 16, 1024);
      ctx.fillRect(482, 0, 16, 1024);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(36, 0, 6, 1024);
      ctx.fillRect(470, 0, 6, 1024);

      // Parang Barong Gold Diagonal Motifs
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 8;
      for (let y = -200; y < 1200; y += 80) {
        ctx.beginPath();
        ctx.moveTo(70, y);
        ctx.lineTo(442, y + 160);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(256, y + 80, 18, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.6)';
        ctx.fill();
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 14);
    return tex;
  }

  /**
   * Generates a 1024x640 museum oil painting canvas with classical frame and gold title plate
   */
  public static createHistoricalPaintingCanvas(
    title: string,
    artist: string,
    year: string,
    theme: string
  ): HTMLCanvasElement {
    const cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = 640;
    const ctx = cv.getContext('2d');
    if (!ctx) return cv;

    const bg = ctx.createLinearGradient(0, 0, 0, 640);
    if (theme === 'diponegoro') {
      bg.addColorStop(0, '#1e293b');
      bg.addColorStop(0.3, '#78350f');
      bg.addColorStop(0.6, '#b45309');
      bg.addColorStop(0.85, '#d97706');
      bg.addColorStop(1, '#1c1917');
    } else if (theme === 'hunt') {
      bg.addColorStop(0, '#0f172a');
      bg.addColorStop(0.35, '#831843');
      bg.addColorStop(0.65, '#b91c1c');
      bg.addColorStop(0.9, '#f59e0b');
      bg.addColorStop(1, '#291307');
    } else if (theme === 'pinisi_storm') {
      bg.addColorStop(0, '#020617');
      bg.addColorStop(0.4, '#0f172a');
      bg.addColorStop(0.7, '#0e7490');
      bg.addColorStop(0.9, '#155e75');
      bg.addColorStop(1, '#082f49');
    } else if (theme === 'bali_legong') {
      bg.addColorStop(0, '#431407');
      bg.addColorStop(0.4, '#9a3412');
      bg.addColorStop(0.7, '#ea580c');
      bg.addColorStop(0.9, '#f59e0b');
      bg.addColorStop(1, '#451a03');
    } else if (theme === 'revolusi') {
      bg.addColorStop(0, '#450a0a');
      bg.addColorStop(0.3, '#991b1b');
      bg.addColorStop(0.65, '#dc2626');
      bg.addColorStop(0.85, '#fef08a');
      bg.addColorStop(1, '#1c1917');
    } else {
      bg.addColorStop(0, '#1e1b4b');
      bg.addColorStop(0.4, '#312e81');
      bg.addColorStop(0.7, '#6366f1');
      bg.addColorStop(0.9, '#fbcfe8');
      bg.addColorStop(1, '#18181b');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    // Landscape / Figure elements
    if (theme === 'diponegoro' || theme === 'hunt') {
      ctx.fillStyle = '#0c0a09';
      ctx.beginPath();
      ctx.moveTo(100, 480);
      ctx.lineTo(440, 220);
      ctx.lineTo(600, 290);
      ctx.lineTo(920, 520);
      ctx.lineTo(1024, 520);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();

      const sGrad = ctx.createRadialGradient(720, 190, 10, 720, 190, 140);
      sGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      sGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.4)');
      sGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.arc(720, 190, 140, 0, Math.PI * 2);
      ctx.fill();

      // Horse & Leader
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.ellipse(480, 410, 80, 45, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(460, 315, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(445, 335, 30, 50);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(435, 345);
      ctx.quadraticCurveTo(370, 350, 350, 390);
      ctx.lineTo(435, 385);
      ctx.closePath();
      ctx.fill();
    } else if (theme === 'pinisi_storm') {
      ctx.fillStyle = '#082f49';
      ctx.beginPath();
      ctx.moveTo(0, 460);
      ctx.bezierCurveTo(240, 410, 400, 520, 680, 440);
      ctx.bezierCurveTo(800, 400, 950, 470, 1024, 430);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.moveTo(340, 440);
      ctx.lineTo(640, 440);
      ctx.lineTo(590, 480);
      ctx.lineTo(390, 480);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(430, 220, 8, 220);
      ctx.fillRect(520, 200, 8, 240);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(438, 240);
      ctx.lineTo(495, 320);
      ctx.lineTo(438, 350);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(528, 220);
      ctx.lineTo(600, 310);
      ctx.lineTo(528, 345);
      ctx.closePath();
      ctx.fill();
    } else if (theme === 'bali_legong') {
      ctx.fillStyle = '#291307';
      ctx.fillRect(280, 200, 80, 320);
      ctx.fillRect(260, 240, 120, 30);
      ctx.fillRect(240, 300, 160, 30);
      ctx.fillRect(664, 200, 80, 320);
      ctx.fillRect(644, 240, 120, 30);
      ctx.fillRect(624, 300, 160, 30);

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(512, 230);
      ctx.lineTo(535, 270);
      ctx.lineTo(489, 270);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(512, 285, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(502, 301, 20, 75);
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.arc(555, 310, 26, -0.6, 1.2);
      ctx.lineTo(555, 310);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(0, 460);
      ctx.bezierCurveTo(300, 380, 700, 480, 1024, 420);
      ctx.lineTo(1024, 640);
      ctx.lineTo(0, 640);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(512, 360, 75, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(504, 245, 16, 45);
    }

    // Heavy Gilded Baroque Frame & Museum Vignette
    const vig = ctx.createRadialGradient(512, 320, 260, 512, 320, 540);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(0.7, 'rgba(0,0,0,0.4)');
    vig.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 1024, 640);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 1004, 620);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 984, 600);

    [[20, 20], [1004, 20], [20, 620], [1004, 620]].forEach(([cx, cy]) => {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    // Inscribed Golden Brass Title Plaque
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(140, 540, 744, 68);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.strokeRect(140, 540, 744, 68);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 22px "Times New Roman", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${title} • ${artist} (${year})`, 512, 570);

    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
    ctx.fillText('MAHAKARYA KLASIK • KHASANAH BUDAYA NASIONAL INDONESIA', 512, 594);

    return cv;
  }

public static buildSanctumInteriorRoom(
    scene: THREE.Scene,
    colliders: WorldCollider[]
  ): {
    sanctumGroup: THREE.Group;
    sanctumLights: THREE.Light[];
    sanctumArtifacts: SanctumArtifactItem[];
  } {
    const sanctumGroup = new THREE.Group();
    sanctumGroup.position.set(0, -180.0, 0);
    sanctumGroup.visible = false;
    scene.add(sanctumGroup);

    const sanctumLights: THREE.Light[] = [];

    // Grand Overhead Warm Architectural Directional Lights Illuminating Entire Palace
    // Glorious Palace Interior Ambient & Fill Illumination (Guarantees no dark or brown void)
    // ULTRA-BRIGHT Grand Gallery Illumination (emissive + ambient + fill = zero dark zones)
    // Sebelumnya ambient 3.5 + hemi 2.5 + dua directional 3.0/2.8 = ~11.8
    // satuan cahaya pada unit fisik three.js r155+, jadi setiap permukaan
    // terdorong ke putih dan ruangan menyilaukan. Diturunkan ke nilai yang
    // masih terang untuk ruang pamer tetapi menyisakan gelap-terang.
    const sanctumAmbient = new THREE.AmbientLight(0xfff4e6, 0.3);
    sanctumGroup.add(sanctumAmbient);
    sanctumLights.push(sanctumAmbient);

    const sanctumHemi = new THREE.HemisphereLight(0xfff0dc, 0x8a8275, 0.35);
    sanctumHemi.position.set(0, 35, -100);
    sanctumGroup.add(sanctumHemi);
    sanctumLights.push(sanctumHemi);

    const sanctumMainLight = new THREE.DirectionalLight(0xfff0d8, 0.95);
    sanctumMainLight.position.set(0, 50, -100);
    sanctumMainLight.target.position.set(0, 0, -100);
    sanctumGroup.add(sanctumMainLight);
    sanctumGroup.add(sanctumMainLight.target);
    sanctumLights.push(sanctumMainLight);

    const sanctumLobbyFill = new THREE.DirectionalLight(0xdfe6f0, 0.35);
    sanctumLobbyFill.position.set(0, 40, 10);
    sanctumLobbyFill.target.position.set(0, 0, 0);
    sanctumGroup.add(sanctumLobbyFill);
    sanctumGroup.add(sanctumLobbyFill.target);
    sanctumLights.push(sanctumLobbyFill);

    // Additional fill lights along the grand promenade corridor for zero dark spots
    const fillPositions = [-30, -70, -110, -150, -190];
    fillPositions.forEach((fz) => {
      const fLight = new THREE.PointLight(0xfff2e2, 0.95, 58);
      fLight.position.set(0, 10, fz);
      sanctumGroup.add(fLight);
      sanctumLights.push(fLight);
    });

    // Wing fill lights (west and east wings)
    [-40, -100, -160].forEach((fz) => {
      [-33, 33].forEach((fx) => {
        const wLight = new THREE.PointLight(0xfff2e2, 0.6, 44);
        wLight.position.set(fx, 9, fz);
        sanctumGroup.add(wLight);
        sanctumLights.push(wLight);
      });
    });
    const sanctumArtifacts: SanctumArtifactItem[] = [];

    // --- High-Fidelity Textures & Architectural Materials ---
    const palaceMarbleTex = GtaWorldBuilder.createLuxuryPalaceMarbleTexture();
    const palaceMarbleMat = new THREE.MeshStandardMaterial({
      map: palaceMarbleTex,
      color: 0xdcd6c8,
      roughness: 0.72,
      metalness: 0.04
    });

    const royalCarpetTex = GtaWorldBuilder.createRoyalBatikCarpetTexture();
    const royalCarpetMat = new THREE.MeshStandardMaterial({
      map: royalCarpetTex,
      color: 0xb08476,
      roughness: 0.95,
      metalness: 0.0
    });

    const palaceWallTex = GtaWorldBuilder.createLuxuryCarvedWallTexture();
    const palaceWallMat = new THREE.MeshStandardMaterial({
      map: palaceWallTex,
      color: 0xd8d1c1,
      roughness: 0.8,
      metalness: 0.03
    });

    // Radiant Palace Ivory / Cream Marble Material for Ceilings & Architectural Details
    const galleryIvoryMat = new THREE.MeshStandardMaterial({
      color: 0xd9d2c3,
      roughness: 0.78,
      metalness: 0.02
    });
    const darkTeakMat = new THREE.MeshStandardMaterial({
      color: 0x4a3626,
      roughness: 0.68,
      metalness: 0.05
    });
    const carvedTeakMat = new THREE.MeshStandardMaterial({
      color: 0x9c6a3a,
      roughness: 0.62,
      metalness: 0.08
    });
    const marblePlinthMat = new THREE.MeshStandardMaterial({
      color: 0x5b6472,
      roughness: 0.55,
      metalness: 0.1
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xb08a4a,
      roughness: 0.38,
      metalness: 0.65
    });
    const stoneMonolithMat = new THREE.MeshStandardMaterial({
      color: 0x9b9589,
      roughness: 0.85,
      metalness: 0.02
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0x8d6a42,
      roughness: 0.45,
      metalness: 0.6
    });
    const glassVitrineMat = new THREE.MeshStandardMaterial({
      color: 0xaebfc9,
      roughness: 0.1,
      metalness: 0.2,
      transparent: true,
      opacity: 0.28
    });
    const thatchRoofMat = new THREE.MeshStandardMaterial({
      color: 0xa07c48,
      roughness: 0.9,
      metalness: 0.0
    });
    const ulinTimberMat = new THREE.MeshStandardMaterial({
      color: 0x33241a,
      roughness: 0.8,
      metalness: 0.03
    });

    const markStatic = (_mesh: THREE.Object3D) => {
      // Keep matrixAutoUpdate true so parent sanctumGroup hierarchy applies correctly
    };

    // Helper: Canvas Text Signboard (Flipped horizontally so text renders forwards on Three.js planes)
    const createSignboardTexture = (text: string, bgColor: string = '#451a03', borderColor: string = '#f59e0b') => {
      const cv = document.createElement('canvas');
      cv.width = 1024;
      cv.height = 256;
      const ctx = cv.getContext('2d');
      if (ctx) {
        ctx.save();
        ctx.translate(1024, 0);
        ctx.scale(-1, 1);
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 1024, 256);
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, 1004, 236);
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 22, 980, 212);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 48px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 512, 128);
        ctx.restore();
      }
      return new THREE.CanvasTexture(cv);
    };

    // ==========================================
    // 1. FLOORS & FOUNDATIONS (Y = 0)
    // ==========================================
    // Grand Lobby Floor (x in [-22, 22], z in [16, -15]) - Luxury Carrara Marble
    const lobbyFloor = new THREE.Mesh(new THREE.BoxGeometry(44, 1, 31), palaceMarbleMat);
    lobbyFloor.position.set(0, -0.5, 0.5);
    lobbyFloor.receiveShadow = true;
    markStatic(lobbyFloor);
    sanctumGroup.add(lobbyFloor);

    // Central Grand Boulevard Runner Carpet (6.4m wide, z in [-15, -188]) - Royal Batik
    const runnerCarpet = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.08, 173), royalCarpetMat);
    runnerCarpet.position.set(0, 0.04, -101.5);
    runnerCarpet.receiveShadow = true;
    markStatic(runnerCarpet);
    sanctumGroup.add(runnerCarpet);

    // Gold borders along runner carpet
    [-3.25, 3.25].forEach((gx) => {
      const gBorder = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 173), goldMat);
      gBorder.position.set(gx, 0.05, -101.5);
      markStatic(gBorder);
      sanctumGroup.add(gBorder);
    });

    // Central Promenade Polished Marble Floor (x in [-8, 8], z in [-15, -188])
    const corridorParquet = new THREE.Mesh(new THREE.BoxGeometry(16, 0.98, 173), palaceMarbleMat);
    corridorParquet.position.set(0, -0.49, -101.5);
    corridorParquet.receiveShadow = true;
    markStatic(corridorParquet);
    sanctumGroup.add(corridorParquet);

    // West Wing Floor (x in [-58, -8], z in [-15, -188]) - Luxury Carrara Marble
    const westWingFloor = new THREE.Mesh(new THREE.BoxGeometry(50, 0.96, 173), palaceMarbleMat);
    westWingFloor.position.set(-33, -0.48, -101.5);
    westWingFloor.receiveShadow = true;
    markStatic(westWingFloor);
    sanctumGroup.add(westWingFloor);

    // East Wing Floor (x in [8, 58], z in [-15, -188]) - Luxury Carrara Marble
    const eastWingFloor = new THREE.Mesh(new THREE.BoxGeometry(50, 0.96, 173), palaceMarbleMat);
    eastWingFloor.position.set(33, -0.48, -101.5);
    eastWingFloor.receiveShadow = true;
    markStatic(eastWingFloor);
    sanctumGroup.add(eastWingFloor);

    // Bilik 7 Papua Apex Floor (x in [-38, 38], z in [-188, -238]) - Luxury Carrara Marble
    const apexFloor = new THREE.Mesh(new THREE.BoxGeometry(76, 0.98, 50), palaceMarbleMat);
    apexFloor.position.set(0, -0.49, -213);
    apexFloor.receiveShadow = true;
    markStatic(apexFloor);
    sanctumGroup.add(apexFloor);

    // ==========================================
    // 2. CEILINGS & ROOF STRUCTURES
    // ==========================================
    // Grand Lobby Joglo Coffered Ceiling (at y = 12.0)
    const lobbyCeiling = new THREE.Mesh(new THREE.BoxGeometry(44, 1, 31), darkTeakMat);
    lobbyCeiling.position.set(0, 12.0, 0.5);
    markStatic(lobbyCeiling);
    sanctumGroup.add(lobbyCeiling);

    // Lobby Tumpangsari Tiered Beams
    [1, 2, 3].forEach((lvl) => {
      const s = 1.0 - lvl * 0.16;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(34 * s, 0.4, 24 * s), goldMat);
      beam.position.set(0, 12.0 - lvl * 0.4, 0.5);
      markStatic(beam);
      sanctumGroup.add(beam);
    });

    // Grand Crystal-Brass Chandelier in Lobby
    const lobbyChandelier = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 1.2, 2.5, 16), goldMat);
    lobbyChandelier.position.set(0, 10.2, 0.5);
    markStatic(lobbyChandelier);
    sanctumGroup.add(lobbyChandelier);

    const lobbyChLight = new THREE.PointLight(0xf2d79a, 1.1, 42);
    lobbyChLight.position.set(0, 9.0, 0.5);
    // lobbyChLight.castShadow = true; (Disabled for 60 FPS performance)
    // lobbyChLight visible controlled by sanctumLights array
    sanctumLights.push(lobbyChLight);
    sanctumGroup.add(lobbyChLight);

    const lobbyAmbLight = new THREE.PointLight(0xe8cf9e, 0.6, 40);
    lobbyAmbLight.position.set(0, 6.0, 0.5);
    // lobbyAmbLight visible controlled by sanctumLights array
    sanctumLights.push(lobbyAmbLight);
    sanctumGroup.add(lobbyAmbLight);

    // Grand Promenade Ceiling (at y = 11.5)
    const corridorCeiling = new THREE.Mesh(new THREE.BoxGeometry(16.5, 1, 173), darkTeakMat);
    corridorCeiling.position.set(0, 11.5, -101.5);
    markStatic(corridorCeiling);
    sanctumGroup.add(corridorCeiling);

    // West Wing Ceilings (at y = 11.0)
    const westCeiling = new THREE.Mesh(new THREE.BoxGeometry(50, 1, 173), darkTeakMat);
    westCeiling.position.set(-33, 11.0, -101.5);
    markStatic(westCeiling);
    sanctumGroup.add(westCeiling);

    // East Wing Ceilings (at y = 11.0)
    const eastCeiling = new THREE.Mesh(new THREE.BoxGeometry(50, 1, 173), darkTeakMat);
    eastCeiling.position.set(33, 11.0, -101.5);
    markStatic(eastCeiling);
    sanctumGroup.add(eastCeiling);

    // Bilik 7 Papua Honai Colossal Dome (diameter 36m, height 15m)
    const honaiDome = new THREE.Mesh(
      new THREE.ConeGeometry(22, 15, 24, 1, true),
      thatchRoofMat
    );
    honaiDome.position.set(0, 14.5, -213);
    markStatic(honaiDome);
    sanctumGroup.add(honaiDome);

    const honaiLight = new THREE.PointLight(0xc9913f, 0.85, 46);
    honaiLight.position.set(0, 10.0, -213);
    // honaiLight.castShadow = true; (Disabled for 60 FPS performance)
    // honaiLight visible controlled by sanctumLights array
    sanctumLights.push(honaiLight);
    sanctumGroup.add(honaiLight);

    // ==========================================
    // 3. WALLS & PARTITIONS (Using palaceWallMat)
    // ==========================================
    const buildWall = (x: number, y: number, z: number, w: number, h: number, d: number, mat: THREE.Material = palaceWallMat, name: string = 'Dinding Istana Sanctum') => {
      const wm = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      wm.position.set(x, y, z);
      wm.receiveShadow = true;
      markStatic(wm);
      sanctumGroup.add(wm);

      colliders.push({
        type: 'box',
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        minY: -180.0,
        maxY: -180.0 + h,
        isWalkableTop: false,
        name
      });
      return wm;
    };

    // South Lobby Entrance Wall (z = 15.5)
    buildWall(0, 5.5, 15.5, 44, 12, 1, palaceWallMat);
    // East & West Lobby Side Walls
    buildWall(-22.0, 5.5, 0.5, 1, 12, 31, palaceWallMat);
    buildWall(22.0, 5.5, 0.5, 1, 12, 31, palaceWallMat);

    // West Outer Palace Wall (x = -58.5, z in [-15, -188])
    buildWall(-58.5, 5.5, -101.5, 1, 11, 173, palaceWallMat);
    // East Outer Palace Wall (x = 58.5, z in [-15, -188])
    buildWall(58.5, 5.5, -101.5, 1, 11, 173, palaceWallMat);

    // Bilik 7 Papua Perimeter Walls
    buildWall(0, 5.5, -238.5, 76, 11, 1, ulinTimberMat);
    buildWall(-38.5, 5.5, -213.0, 1, 11, 51, ulinTimberMat);
    buildWall(38.5, 5.5, -213.0, 1, 11, 51, ulinTimberMat);

    // Inter-Bilik Transverse Divider Walls
    buildWall(-33.0, 5.5, -68.0, 50, 11, 1.2, palaceWallMat);
    buildWall(-33.0, 5.5, -128.0, 50, 11, 1.2, palaceWallMat);
    buildWall(-33.0, 5.5, -188.0, 50, 11, 1.2, palaceWallMat);

    buildWall(33.0, 5.5, -68.0, 50, 11, 1.2, palaceWallMat);
    buildWall(33.0, 5.5, -128.0, 50, 11, 1.2, palaceWallMat);
    buildWall(33.0, 5.5, -188.0, 50, 11, 1.2, palaceWallMat);

    // Promenade Longitudinal Partition Walls (x = -8.0 and x = 8.0)
    // Left (West) corridor segments with 10m gaps for Gapura at z = -40, -100, -160
    buildWall(-8.0, 5.5, -25.0, 0.8, 11, 20, palaceWallMat);
    buildWall(-8.0, 5.5, -70.0, 0.8, 11, 50, palaceWallMat);
    buildWall(-8.0, 5.5, -130.0, 0.8, 11, 50, palaceWallMat);
    buildWall(-8.0, 5.5, -174.0, 0.8, 11, 28, palaceWallMat);

    // Right (East) corridor segments with 10m gaps for Gapura at z = -40, -100, -160
    buildWall(8.0, 5.5, -25.0, 0.8, 11, 20, palaceWallMat);
    buildWall(8.0, 5.5, -70.0, 0.8, 11, 50, palaceWallMat);
    buildWall(8.0, 5.5, -130.0, 0.8, 11, 50, palaceWallMat);
    buildWall(8.0, 5.5, -174.0, 0.8, 11, 28, palaceWallMat);

    // ==========================================
    // 4. GAPURA PADURAKSA ARCHWAYS
    // ==========================================
    const buildGapura = (gx: number, gz: number, rotY: number, title: string) => {
      const gGroup = new THREE.Group();
      gGroup.position.set(gx, 0, gz);
      gGroup.rotation.y = rotY;

      const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8.5, 1.2), carvedTeakMat);
      p1.position.set(-4.6, 4.25, 0);
      p1.castShadow = true;
      gGroup.add(p1);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 8.5, 1.2), carvedTeakMat);
      p2.position.set(4.6, 4.25, 0);
      p2.castShadow = true;
      gGroup.add(p2);

      [-4.6, 4.6].forEach((px) => {
        const pl = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.8, 1.5), goldMat);
        pl.position.set(px, 0.4, 0);
        gGroup.add(pl);
        const cp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 1.6), goldMat);
        cp.position.set(px, 8.2, 0);
        gGroup.add(cp);
      });

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(11.2, 1.2, 1.4), darkTeakMat);
      lintel.position.set(0, 8.8, 0);
      gGroup.add(lintel);

      const pediment = new THREE.Mesh(new THREE.ConeGeometry(5.8, 1.8, 4), goldMat);
      pediment.rotation.y = Math.PI / 4;
      pediment.position.set(0, 10.1, 0);
      gGroup.add(pediment);

      const signTex = createSignboardTexture(title, '#3b1204', '#fbbf24');
      const signMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(8.2, 1.8),
        new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
      );
      signMesh.position.set(0, 7.6, 0);
      gGroup.add(signMesh);

      markStatic(gGroup);
      sanctumGroup.add(gGroup);

      // Add solid box colliders for Gapura side pillars
      if (Math.abs(rotY) > 0.1) {
        colliders.push({
          type: 'box',
          minX: gx - 0.7, maxX: gx + 0.7,
          minZ: gz - 5.2, maxZ: gz - 4.0,
          minY: -180, maxY: -171,
          isWalkableTop: false,
          name: `Pilar Kiri Gapura ${title}`
        });
        colliders.push({
          type: 'box',
          minX: gx - 0.7, maxX: gx + 0.7,
          minZ: gz + 4.0, maxZ: gz + 5.2,
          minY: -180, maxY: -171,
          isWalkableTop: false,
          name: `Pilar Kanan Gapura ${title}`
        });
      } else {
        colliders.push({
          type: 'box',
          minX: gx - 5.2, maxX: gx - 4.0,
          minZ: gz - 0.7, maxZ: gz + 0.7,
          minY: -180, maxY: -171,
          isWalkableTop: false,
          name: `Pilar Kiri Gapura ${title}`
        });
        colliders.push({
          type: 'box',
          minX: gx + 4.0, maxX: gx + 5.2,
          minZ: gz - 0.7, maxZ: gz + 0.7,
          minY: -180, maxY: -171,
          isWalkableTop: false,
          name: `Pilar Kanan Gapura ${title}`
        });
      }
    };

    buildGapura(-8.0, -40, Math.PI / 2, 'BILIK I • SUMATERA & ACEH');
    buildGapura(8.0, -40, -Math.PI / 2, 'BILIK II • KEAGUNGAN JAWA & SUNDA');
    buildGapura(-8.0, -100, Math.PI / 2, 'BILIK III • RIMBA KHASANAH KALIMANTAN');
    buildGapura(8.0, -100, -Math.PI / 2, 'BILIK IV • EKSOTISME BALI & NUSA TENGGARA');
    buildGapura(-8.0, -160, Math.PI / 2, 'BILIK V • BAHARI SULAWESI');
    buildGapura(8.0, -160, -Math.PI / 2, 'BILIK VI • KEPULAUAN REMPAH MALUKU');
    buildGapura(0, -188, 0, 'PAVILIUN PUNCAK VII • PAPUA & CENDERAWASIH');

    // ==========================================
    // 5. PROMENADE SOKO GURU PILLARS & LANTERNS
    // ==========================================
    const pillarGeo = new THREE.BoxGeometry(0.85, 11.5, 0.85);
    const lanternGeo = new THREE.DodecahedronGeometry(0.35, 0);
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    const pillarZCoords = [-20, -35, -55, -75, -95, -115, -135, -155, -175];
    pillarZCoords.forEach((pz, idx) => {
      [-7.5, 7.5].forEach((px) => {
        const pillar = new THREE.Mesh(pillarGeo, darkTeakMat);
        pillar.position.set(px, 5.75, pz);
        pillar.castShadow = true;
        markStatic(pillar);
        sanctumGroup.add(pillar);

        const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 1.2), goldMat);
        pCap.position.set(px, 11.0, pz);
        markStatic(pCap);
        sanctumGroup.add(pCap);

        const lantern = new THREE.Mesh(lanternGeo, lanternMat);
        lantern.position.set(px > 0 ? px - 0.6 : px + 0.6, 5.2, pz);
        markStatic(lantern);
        sanctumGroup.add(lantern);

        // Solid circle collider for each Soko Guru pillar!
        colliders.push({
          type: 'circle',
          x: px,
          z: pz,
          radius: 0.95,
          minY: -180,
          maxY: -168,
          isWalkableTop: false,
          name: 'Pilar Soko Guru'
        });
      });

      if (idx % 2 === 0) {
        const hLight = new THREE.PointLight(0xf2d79a, 0.5, 28);
        hLight.position.set(0, 5.5, pz);
        hLight.visible = false;
        sanctumLights.push(hLight);
        sanctumGroup.add(hLight);
      }
    });

    // ==========================================
    // 6. 18 GRAND GILDED MASTERPIECE PAINTINGS
    // ==========================================
    const buildHallwayPainting = (
      px: number,
      pz: number,
      rotY: number,
      title: string,
      artist: string,
      year: string,
      theme: string
    ) => {
      const pGroup = new THREE.Group();
      pGroup.position.set(px, 4.5, pz);
      pGroup.rotation.y = rotY;

      // Heavy Gilded Baroque Frame (4m wide, 2.8m high)
      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(4.0, 2.8, 0.25),
        carvedTeakMat
      );
      frameMesh.castShadow = true;
      pGroup.add(frameMesh);

      const frameGoldTrim = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 3.0, 0.12),
        goldMat
      );
      frameGoldTrim.position.z = -0.06;
      pGroup.add(frameGoldTrim);

      // Canvas Plane
      const canvasArt = GtaWorldBuilder.createHistoricalPaintingCanvas(title, artist, year, theme);
      const canvasTex = new THREE.CanvasTexture(canvasArt);
      canvasTex.colorSpace = THREE.SRGBColorSpace;
      const canvasMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 2.4),
        new THREE.MeshBasicMaterial({ map: canvasTex })
      );
      canvasMesh.position.z = 0.13;
      pGroup.add(canvasMesh);

      // Overhead Brass Picture Spotlight
      // Dulu setiap lukisan membawa lampu titiknya sendiri — 18 lampu hanya
      // untuk koridor ini, ditambah 8 lagi untuk ceruk diorama. Di three.js
      // setiap lampu dihitung ulang untuk SETIAP piksel yang tersinari, jadi
      // 26 lampu dekoratif membebani seluruh ruangan sementara kanvas
      // lukisannya sendiri memang sudah material tanpa pencahayaan (selalu
      // terbaca terang). Lampunya dihapus; penerangan koridor yang bekerja.

      markStatic(pGroup);
      sanctumGroup.add(pGroup);

      // Solid collider for painting
      const isWest = px < 0;
      colliders.push({
        type: 'box',
        minX: isWest ? px - 0.5 : px - 0.2,
        maxX: isWest ? px + 0.2 : px + 0.5,
        minZ: pz - 2.1,
        maxZ: pz + 2.1,
        minY: -180,
        maxY: -172,
        isWalkableTop: false,
        name: `Lukisan: ${title}`
      });
    };

    // 18 Grand Masterpiece Paintings lining the Promenade Walls
    // West Wall (facing East towards corridor, rotY = Math.PI / 2)
    buildHallwayPainting(-7.5, -25, Math.PI / 2, 'Penangkapan Pangeran Diponegoro', 'Raden Saleh', '1857', 'diponegoro');
    buildHallwayPainting(-7.5, -45, Math.PI / 2, 'Perburuan Banteng (The Bull Hunt)', 'Raden Saleh', '1851', 'hunt');
    buildHallwayPainting(-7.5, -60, Math.PI / 2, 'Prajurit Mataram Menyerang Batavia', 'S. Sudjojono', '1944', 'revolusi');
    buildHallwayPainting(-7.5, -80, Math.PI / 2, 'Kawan-Kawan Revolusi', 'S. Sudjojono', '1947', 'revolusi');
    buildHallwayPainting(-7.5, -105, Math.PI / 2, 'Badai Laut Jawa (The Great Storm)', 'Raden Saleh', '1840', 'pinisi_storm');
    buildHallwayPainting(-7.5, -120, Math.PI / 2, 'Perahu Pinisi Menerjang Badai', 'Affandi', '1965', 'pinisi_storm');
    buildHallwayPainting(-7.5, -140, Math.PI / 2, 'Lansekap Gunung Merapi Meletus', 'Raden Saleh', '1865', 'diponegoro');
    buildHallwayPainting(-7.5, -165, Math.PI / 2, 'Upacara Adat Rambu Solo Toraja', 'Hendra Gunawan', '1972', 'hunt');
    buildHallwayPainting(-7.5, -180, Math.PI / 2, 'Prajurit Dayak Rimba Borneo', 'Hendra Gunawan', '1975', 'hunt');

    // East Wall (facing West towards corridor, rotY = -Math.PI / 2)
    buildHallwayPainting(7.5, -25, -Math.PI / 2, 'Tari Legong Keraton Bali', 'Basoeki Abdullah', '1952', 'bali_legong');
    buildHallwayPainting(7.5, -45, -Math.PI / 2, 'Gadis Bali Membawa Sesajen', 'Basoeki Abdullah', '1950', 'bali_legong');
    buildHallwayPainting(7.5, -60, -Math.PI / 2, 'Candi Prambanan di Senja Hari', 'Basoeki Abdullah', '1960', 'general');
    buildHallwayPainting(7.5, -80, -Math.PI / 2, 'Pasukan Gerilya Merdeka di Hutan', 'Dullah', '1949', 'revolusi');
    buildHallwayPainting(7.5, -105, -Math.PI / 2, 'Pesta Panen Raya Minangkabau', 'Wakidi', '1938', 'general');
    buildHallwayPainting(7.5, -120, -Math.PI / 2, 'Lembah Ngarai Sianok Sumatera', 'Wakidi', '1940', 'general');
    buildHallwayPainting(7.5, -140, -Math.PI / 2, 'Kapitan Pattimura Membela Maluku', 'Basoeki Abdullah', '1954', 'revolusi');
    buildHallwayPainting(7.5, -165, -Math.PI / 2, 'Pahlawan Lembah Baliem Papua', 'Dullah', '1968', 'hunt');
    buildHallwayPainting(7.5, -180, -Math.PI / 2, 'Detik-Detik Proklamasi Kemerdekaan', 'Frans Mendur', '1945', 'revolusi');

    // ==========================================
    // 7. 8 SPECIALIZED EXHIBITION DIORAMA ALCOVES
    // ==========================================
    const buildDioramaAlcove = (
      ax: number,
      az: number,
      rotY: number,
      title: string,
      theme: string
    ) => {
      const aGroup = new THREE.Group();
      aGroup.position.set(ax, 0, az);
      aGroup.rotation.y = rotY;

      // Solid Mahogany Pedestal Base (5m wide, 1.4m high, 2.5m deep)
      const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.4, 2.5), carvedTeakMat);
      baseMesh.position.y = 0.7;
      baseMesh.castShadow = true;
      aGroup.add(baseMesh);

      // Gold Trim Edge
      const gTrim = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 2.7), goldMat);
      gTrim.position.y = 1.42;
      aGroup.add(gTrim);

      // Glass Vitrine Showcase (height 3.0m)
      const glassMesh = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.0, 2.3), glassVitrineMat);
      glassMesh.position.y = 2.92;
      aGroup.add(glassMesh);

      // Internal Diorama Stage Backdrop
      const artCanvas = GtaWorldBuilder.createHistoricalPaintingCanvas(title, 'Diorama Mahakarya', 'Koleksi Museum', theme);
      const stageMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 2.6),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(artCanvas) })
      );
      stageMesh.position.set(0, 2.9, -1.05);
      aGroup.add(stageMesh);

      // Dedicated Internal Warm Showcase Spotlight
      // Lampu ceruk dihapus bersama lampu per-lukisan; lihat catatan di atas.

      markStatic(aGroup);
      sanctumGroup.add(aGroup);

      // Solid physical collider
      colliders.push({
        type: 'box',
        minX: ax - 2.6, maxX: ax + 2.6,
        minZ: az - 1.4, maxZ: az + 1.4,
        minY: -180, maxY: -174,
        isWalkableTop: false,
        name: `Diorama Alcove: ${title}`
      });
    };

    // Place the 8 specialized diorama alcoves
    buildDioramaAlcove(-13.0, -10.0, 0, 'Diorama Sumpah Palapa Majapahit', 'revolusi');
    buildDioramaAlcove(13.0, -10.0, 0, 'Diorama Kongres Pemuda 1928', 'revolusi');
    buildDioramaAlcove(-48.0, -55.0, 0, 'Diorama Armada Bahari Sriwijaya', 'pinisi_storm');
    buildDioramaAlcove(48.0, -55.0, 0, 'Diorama Perang Jawa Goa Selarong', 'diponegoro');
    buildDioramaAlcove(-48.0, -115.0, 0, 'Diorama Rumah Betang Dayak', 'hunt');
    buildDioramaAlcove(48.0, -115.0, 0, 'Diorama Upacara Sakral Ngaben Bali', 'bali_legong');
    buildDioramaAlcove(-48.0, -175.0, 0, 'Diorama Pelaut Ulung Bugis Makassar', 'pinisi_storm');
    buildDioramaAlcove(48.0, -175.0, 0, 'Diorama Benteng Rempah Maluku', 'general');

    // ==========================================
    // 8. ENTRANCE LOBBY ATRIUM & MONAS PORTAL
    // ==========================================
    const daisGroup = new THREE.Group();
    daisGroup.position.set(0, 0, -4.0);

    const daisPlinth = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.2, 0.8, 16), marblePlinthMat);
    daisPlinth.position.y = 0.4;
    daisPlinth.castShadow = true;
    daisGroup.add(daisPlinth);

    const daisGoldRing = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.15, 16), goldMat);
    daisGoldRing.position.y = 0.82;
    daisGroup.add(daisGoldRing);

    const garudaMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 0.4), goldMat);
    garudaMesh.position.set(0, 2.8, 0);
    garudaMesh.castShadow = true;
    daisGroup.add(garudaMesh);

    const wingGeo = new THREE.ConeGeometry(1.8, 3.0, 4);
    const leftWing = new THREE.Mesh(wingGeo, goldMat);
    leftWing.position.set(-2.2, 2.9, 0);
    leftWing.rotation.z = Math.PI / 4;
    daisGroup.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, goldMat);
    rightWing.position.set(2.2, 2.9, 0);
    rightWing.rotation.z = -Math.PI / 4;
    daisGroup.add(rightWing);

    const bannerTex = createSignboardTexture('BHINNEKA TUNGGAL IKA', '#7f1d1d', '#fef08a');
    const bannerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.1),
      new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.DoubleSide })
    );
    bannerMesh.position.set(0, 0.9, 1.8);
    daisGroup.add(bannerMesh);

    markStatic(daisGroup);
    sanctumGroup.add(daisGroup);

    // Dais Walkable Step (Handled dynamically by GtaPhysics; no blocking box collider)

    // Monumental Atrium Header Sign above Dais (z = -14.5)
    const atriumSignTex = createSignboardTexture('🏛️ BALAI PUSAKA AGUNG NUSANTARA • DARI SABANG SAMPAI MERAUKE', '#1e140f', '#f59e0b');
    const atriumSign = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 2.4),
      new THREE.MeshBasicMaterial({ map: atriumSignTex, side: THREE.DoubleSide })
    );
    atriumSign.position.set(0, 9.5, -14.2);
    markStatic(atriumSign);
    sanctumGroup.add(atriumSign);

    // Reception & Cultural Guide Desk (Polished Teak Wood with Gold Trim at x = -15, z = 2)
    const deskMesh = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.2, 1.6), darkTeakMat);
    deskMesh.position.set(-15, 0.6, 2);
    deskMesh.castShadow = true;
    markStatic(deskMesh);
    sanctumGroup.add(deskMesh);

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.1, 1.8), goldMat);
    deskTop.position.set(-15, 1.25, 2);
    markStatic(deskTop);
    sanctumGroup.add(deskTop);

    colliders.push({
      type: 'box',
      minX: -17.5, maxX: -12.5,
      minZ: 1.0, maxZ: 3.0,
      minY: -180, maxY: -178.5,
      isWalkableTop: false,
      name: 'Meja Resepsionis Lobby'
    });

    // Grand Archipelago Cultural Map Board (Framed Teak Board with Gold Rim at x = 15, z = 2)
    const mapBoard = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.2, 0.4), darkTeakMat);
    mapBoard.position.set(15, 2.2, 2);
    mapBoard.castShadow = true;
    markStatic(mapBoard);
    sanctumGroup.add(mapBoard);

    const mapBoardFrame = new THREE.Mesh(new THREE.BoxGeometry(6.7, 3.4, 0.35), goldMat);
    mapBoardFrame.position.set(15, 2.2, 1.95);
    markStatic(mapBoardFrame);
    sanctumGroup.add(mapBoardFrame);

    const mapTex = createSignboardTexture('🗺️ PETA KULTUR & KHASANAH ADILUHUNG NUSANTARA', '#064e3b', '#34d399');
    const mapPlane = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 2.9), new THREE.MeshBasicMaterial({ map: mapTex, side: THREE.DoubleSide }));
    mapPlane.position.set(15, 2.2, 2.22);
    markStatic(mapPlane);
    sanctumGroup.add(mapPlane);

    colliders.push({
      type: 'box',
      minX: 11.5, maxX: 18.5,
      minZ: 1.5, maxZ: 2.5,
      minY: -180, maxY: -176.0,
      isWalkableTop: false,
      name: 'Papan Peta Budaya'
    });

    // South Exit Doorway (Return to Medan Merdeka Monas) at z = 14.8
    const exitDoorGroup = new THREE.Group();
    exitDoorGroup.position.set(0, 0, 14.8);

    const exFrame = new THREE.Mesh(new THREE.BoxGeometry(5.0, 5.5, 0.6), darkTeakMat);
    exFrame.position.y = 2.75;
    exitDoorGroup.add(exFrame);

    const exPortal = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 4.5),
      new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        side: THREE.DoubleSide
      })
    );
    exPortal.position.set(0, 2.3, -0.1);
    exitDoorGroup.add(exPortal);

    const exSignTex = createSignboardTexture('🚪 PINTU KELUAR • KEMBALI KE TAMAN MEDAN MERDEKA MONAS', '#064e3b', '#34d399');
    const exSign = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 1.2), new THREE.MeshBasicMaterial({ map: exSignTex }));
    exSign.position.set(0, 5.8, -0.2);
    exitDoorGroup.add(exSign);

    const exLight = new THREE.PointLight(0x8fb0d8, 0.45, 13);
    exLight.position.set(0, 2.5, -1.0);
    exitDoorGroup.add(exLight);

    markStatic(exitDoorGroup);
    sanctumGroup.add(exitDoorGroup);

    // ==========================================
    // 9. 7 MAIN REGIONAL DIORAMA WALLS
    // ==========================================
    const buildDioramaWall = (
      dioId: string,
      x: number,
      z: number,
      rotY: number
    ) => {
      const dioGroup = new THREE.Group();
      dioGroup.position.set(x, 0, z);
      dioGroup.rotation.y = rotY;

      const dioData = DIORAMA_LIST.find((d) => d.id === dioId);

      const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(11.2, 7.2, 0.5), carvedTeakMat);
      frameMesh.position.set(0, 5.0, -0.2);
      frameMesh.castShadow = true;
      dioGroup.add(frameMesh);

      const frameGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(11.5, 7.5, 0.2), goldMat);
      frameGoldTrim.position.set(0, 5.0, -0.3);
      dioGroup.add(frameGoldTrim);

      let screenTex: THREE.Texture;
      if (dioData) {
        const artCanvas = GtaWorldBuilder.createHistoricalDioramaArt(dioData as any);
        screenTex = new THREE.CanvasTexture(artCanvas);
      } else {
        screenTex = createSignboardTexture(`DIORAMA: ${dioId}`, '#1e293b', '#f59e0b');
      }

      const dioScreenMat = new THREE.MeshBasicMaterial({
        map: screenTex,
        side: THREE.DoubleSide
      });

      (window as any).__gtaDioramaMaterials = (window as any).__gtaDioramaMaterials || {};
      (window as any).__gtaDioramaMaterials[dioId] = dioScreenMat;

      if (dioData?.imageUrl) {
        const tLoader = new THREE.TextureLoader();
        tLoader.load(
          dioData.imageUrl,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            dioScreenMat.map = tex;
            dioScreenMat.needsUpdate = true;
          },
          undefined,
          () => {
            const img = new Image();
            img.onload = () => {
              const tex = new THREE.Texture(img);
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.needsUpdate = true;
              dioScreenMat.map = tex;
              dioScreenMat.needsUpdate = true;
            };
            img.src = dioData.imageUrl!;
          }
        );
      }

      const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(10.2, 6.2),
        dioScreenMat
      );
      screenMesh.position.set(0, 5.0, 0.1);
      dioGroup.add(screenMesh);

      const plaqueCanvas = document.createElement('canvas');
      plaqueCanvas.width = 512;
      plaqueCanvas.height = 128;
      const pctx = plaqueCanvas.getContext('2d');
      if (pctx) {
        pctx.fillStyle = '#78350f';
        pctx.fillRect(0, 0, 512, 128);
        pctx.strokeStyle = '#fde68a';
        pctx.lineWidth = 6;
        pctx.strokeRect(6, 6, 500, 116);
        pctx.fillStyle = '#fef08a';
        pctx.font = 'bold 22px "Georgia", serif';
        pctx.textAlign = 'center';
        pctx.fillText(dioData ? dioData.title : dioId, 256, 50);
        pctx.font = 'bold 16px "Segoe UI", Arial, sans-serif';
        pctx.fillText('TEKAN [E] BUKA GALERI • [Z/X] GANTI FOTO', 256, 90);
      }
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 0.95),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(plaqueCanvas) })
      );
      plaqueMesh.position.set(0, 1.2, 0.1);
      dioGroup.add(plaqueMesh);

      const dioSpot = new THREE.PointLight(0xf2d79a, 0.7, 25);
      dioSpot.position.set(0, 8.5, 4.0);
      dioSpot.castShadow = true;
      dioSpot.visible = true;
      sanctumLights.push(dioSpot);
      dioGroup.add(dioSpot);

      markStatic(dioGroup);
      sanctumGroup.add(dioGroup);

      // Solid Box Collider for Diorama Wall
      if (Math.abs(rotY) > 0.1) {
        colliders.push({
          type: 'box',
          minX: x - 0.8, maxX: x + 0.8,
          minZ: z - 5.8, maxZ: z + 5.8,
          minY: -180, maxY: -170,
          isWalkableTop: false,
          name: `Dinding Diorama ${dioId}`
        });
      } else {
        colliders.push({
          type: 'box',
          minX: x - 5.8, maxX: x + 5.8,
          minZ: z - 0.8, maxZ: z + 0.8,
          minY: -180, maxY: -170,
          isWalkableTop: false,
          name: `Dinding Diorama ${dioId}`
        });
      }
    };

    buildDioramaWall('dio_sumatera', -57.5, -40.0, Math.PI / 2);
    buildDioramaWall('dio_jawa', 57.5, -40.0, -Math.PI / 2);
    buildDioramaWall('dio_kalimantan', -57.5, -100.0, Math.PI / 2);
    buildDioramaWall('dio_bali_nusa', 57.5, -100.0, -Math.PI / 2);
    buildDioramaWall('dio_sulawesi', -57.5, -160.0, Math.PI / 2);
    buildDioramaWall('dio_maluku', 57.5, -160.0, -Math.PI / 2);
    buildDioramaWall('dio_papua', 0, -237.5, 0);

    // ==========================================
    // 10. 16 SACRED NUSANTARA ARTIFACTS
    // ==========================================
    const createAura = (radius: number, color: number) => {
      return new THREE.Mesh(
        new THREE.SphereGeometry(radius, 16, 16),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.38,
          blending: THREE.AdditiveBlending,
          wireframe: true
        })
      );
    };

    const buildPedestal = (px: number, pz: number, h: number = 1.2, r: number = 0.8) => {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, h, 16), marblePlinthMat);
      ped.position.set(px, h / 2, pz);
      ped.castShadow = true;
      markStatic(ped);
      sanctumGroup.add(ped);

      const trim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.9, 0.1, 16), goldMat);
      trim.position.set(px, h + 0.05, pz);
      markStatic(trim);
      sanctumGroup.add(trim);

      // Solid circle collider for pedestal!
      colliders.push({
        type: 'circle',
        x: px,
        z: pz,
        radius: r + 0.25,
        minY: -180,
        maxY: -178,
        isWalkableTop: false,
        name: `Pedestal Pusaka (${px}, ${pz})`
      });
    };

    // --- BILIK I: SUMATERA & ACEH ---
    const b1Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b1Light.position.set(-33, 8.5, -40);
    // b1Light.castShadow = true; (Disabled for 60 FPS performance)
    b1Light.visible = false;
    sanctumLights.push(b1Light);
    sanctumGroup.add(b1Light);

    // 1. Prasasti Kedukan Bukit Sriwijaya (-33, -40)
    buildPedestal(-33, -40, 1.2, 1.1);
    const kedukanGroup = new THREE.Group();
    kedukanGroup.position.set(-33, 2.7, -40);
    const kSlab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.8, 0.4), stoneMonolithMat);
    kSlab.castShadow = true;
    kedukanGroup.add(kSlab);
    for (let i = 0; i < 6; i++) {
      const rline = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.04), new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide }));
      rline.position.set(0, 0.5 - i * 0.2, 0.21);
      kedukanGroup.add(rline);
    }
    const kAura = createAura(1.2, 0x34d399);
    kedukanGroup.add(kAura);
    sanctumGroup.add(kedukanGroup);
    sanctumArtifacts.push({
      id: 'prasasti_kedukan_bukit',
      name: 'Prasasti Kedukan Bukit Sriwijaya',
      mesh: kedukanGroup,
      aura: kAura,
      baseY: -177.3,
      x: -33,
      z: -40
    });

    // 2. Rencong Meucugek Emas Aceh (-33, -28)
    buildPedestal(-33, -28, 1.2, 0.8);
    const rencongGroup = new THREE.Group();
    rencongGroup.position.set(-33, 2.65, -28);
    const rBlade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.3, 5), goldMat);
    rBlade.rotation.z = Math.PI * 0.9;
    rencongGroup.add(rBlade);
    const rHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.4, 8), carvedTeakMat);
    rHilt.position.set(0.15, 0.75, 0);
    rHilt.rotation.z = -0.4;
    rencongGroup.add(rHilt);
    const rAura = createAura(0.85, 0xf59e0b);
    rencongGroup.add(rAura);
    sanctumGroup.add(rencongGroup);
    sanctumArtifacts.push({
      id: 'rencong_aceh',
      name: 'Rencong Meucugek Emas Aceh',
      mesh: rencongGroup,
      aura: rAura,
      baseY: -177.35,
      x: -33,
      z: -28
    });

    // --- BILIK II: JAWA & SUNDA ---
    const b2Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b2Light.position.set(33, 8.5, -40);
    // b2Light.castShadow = true; (Disabled for 60 FPS performance)
    b2Light.visible = false;
    sanctumLights.push(b2Light);
    sanctumGroup.add(b2Light);

    // 3. Keris Naga Sasra Emas (33, -40)
    buildPedestal(33, -40, 1.2, 0.8);
    const kerisGroup = new THREE.Group();
    kerisGroup.position.set(33, 2.7, -40);
    const kerisBlade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.6, 6), goldMat);
    kerisBlade.rotation.z = Math.PI;
    kerisGroup.add(kerisBlade);
    const kerisHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.45, 8), darkTeakMat);
    kerisHilt.position.y = 0.95;
    kerisGroup.add(kerisHilt);
    const kerisAura = createAura(0.9, 0xfbbf24);
    kerisGroup.add(kerisAura);
    sanctumGroup.add(kerisGroup);
    sanctumArtifacts.push({
      id: 'keris_nagasasra',
      name: 'Keris Kyai Naga Sasra Emas',
      mesh: kerisGroup,
      aura: kerisAura,
      baseY: -177.3,
      x: 33,
      z: -40
    });

    // 4. Mahkota Kencana Hayam Wuruk (33, -28)
    buildPedestal(33, -28, 1.2, 0.8);
    const crownGroup = new THREE.Group();
    crownGroup.position.set(33, 2.65, -28);
    const cRing = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.44, 0.35, 16, 1, true), goldMat);
    crownGroup.add(cRing);
    for (let cp = 0; cp < 8; cp++) {
      const cAng = (cp / 8) * Math.PI * 2;
      const cPeak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.4, 4), goldMat);
      cPeak.position.set(Math.cos(cAng) * 0.45, 0.35, Math.sin(cAng) * 0.45);
      crownGroup.add(cPeak);
    }
    const crownAura = createAura(0.75, 0xf59e0b);
    crownGroup.add(crownAura);
    sanctumGroup.add(crownGroup);
    sanctumArtifacts.push({
      id: 'mahkota_hayam_wuruk',
      name: 'Mahkota Kencana Hayam Wuruk',
      mesh: crownGroup,
      aura: crownAura,
      baseY: -177.35,
      x: 33,
      z: -28
    });

    // 5. Prasasti Kuno Batutulis Sunda (33, -52)
    buildPedestal(33, -52, 1.2, 0.9);
    const batuGroup = new THREE.Group();
    batuGroup.position.set(33, 2.7, -52);
    const bSlab = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.35), stoneMonolithMat);
    bSlab.castShadow = true;
    batuGroup.add(bSlab);
    for (let r = 0; r < 5; r++) {
      const rl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.04), new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide }));
      rl.position.set(0, 0.4 - r * 0.2, 0.18);
      batuGroup.add(rl);
    }
    const batuAura = createAura(0.85, 0x10b981);
    batuGroup.add(batuAura);
    sanctumGroup.add(batuGroup);
    sanctumArtifacts.push({
      id: 'prasasti_batutulis',
      name: 'Prasasti Kuno Batutulis Sunda',
      mesh: batuGroup,
      aura: batuAura,
      baseY: -177.3,
      x: 33,
      z: -52
    });

    // 6. Gong Pusaka Kyai Guntur Madu (46, -40)
    const gongGroup = new THREE.Group();
    gongGroup.position.set(46, 2.4, -40);
    const gf1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.2, 0.25), darkTeakMat);
    gf1.position.set(0, 0, -1.3);
    gongGroup.add(gf1);
    const gf2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.2, 0.25), darkTeakMat);
    gf2.position.set(0, 0, 1.3);
    gongGroup.add(gf2);
    const gTop = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 2.8), goldMat);
    gTop.position.set(0, 1.5, 0);
    gongGroup.add(gTop);
    const gongDisk = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.15, 24), bronzeMat);
    gongDisk.rotation.z = Math.PI / 2;
    gongDisk.position.set(0, 0.2, 0);
    gongGroup.add(gongDisk);
    const pencon = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), goldMat);
    pencon.position.set(-0.1, 0.2, 0);
    gongGroup.add(pencon);
    const gongAura = createAura(1.4, 0xfbbf24);
    gongAura.position.set(0, 0.2, 0);
    gongGroup.add(gongAura);
    sanctumGroup.add(gongGroup);
    sanctumArtifacts.push({
      id: 'gamelan_guntur_madu',
      name: 'Gong Pusaka Kyai Guntur Madu',
      mesh: gongGroup,
      aura: gongAura,
      baseY: -177.6,
      x: 46,
      z: -40
    });
    colliders.push({
      type: 'circle',
      x: 46, z: -40,
      radius: 1.6,
      minY: -180, maxY: -175,
      isWalkableTop: false,
      name: 'Stand Gong Kyai Guntur Madu'
    });

    // --- BILIK III: KALIMANTAN / BORNEO ---
    const b3Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b3Light.position.set(-33, 8.5, -100);
    // b3Light.castShadow = true; (Disabled for 60 FPS performance)
    b3Light.visible = false;
    sanctumLights.push(b3Light);
    sanctumGroup.add(b3Light);

    // 7. Prasasti Yupa Kutai (-33, -100)
    buildPedestal(-33, -100, 1.2, 1.0);
    const yupaGroup = new THREE.Group();
    yupaGroup.position.set(-33, 2.7, -100);
    const yCol = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 2.2, 8), stoneMonolithMat);
    yCol.castShadow = true;
    yupaGroup.add(yCol);
    for (let y = 0; y < 6; y++) {
      const yline = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.04), new THREE.MeshBasicMaterial({ color: 0xfde047, side: THREE.DoubleSide }));
      yline.position.set(0, 0.6 - y * 0.25, 0.48);
      yupaGroup.add(yline);
    }
    const yupaAura = createAura(1.2, 0xf59e0b);
    yupaGroup.add(yupaAura);
    sanctumGroup.add(yupaGroup);
    sanctumArtifacts.push({
      id: 'prasasti_yupa',
      name: 'Prasasti Yupa Kutai Martadipura',
      mesh: yupaGroup,
      aura: yupaAura,
      baseY: -177.3,
      x: -33,
      z: -100
    });

    // 8. Mandau & Talawang Dayak (-33, -88)
    buildPedestal(-33, -88, 1.2, 0.8);
    const mandauGroup = new THREE.Group();
    mandauGroup.position.set(-33, 2.65, -88);
    const mShield = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.4, 0.1), carvedTeakMat);
    mandauGroup.add(mShield);
    const mBlade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.3, 4), goldMat);
    mBlade.rotation.z = Math.PI * 0.85;
    mBlade.position.set(0.2, 0.1, 0.1);
    mandauGroup.add(mBlade);
    const mandauAura = createAura(0.9, 0xd97706);
    mandauGroup.add(mandauAura);
    sanctumGroup.add(mandauGroup);
    sanctumArtifacts.push({
      id: 'mandau_talawang',
      name: 'Mandau Pusaka & Talawang Dayak',
      mesh: mandauGroup,
      aura: mandauAura,
      baseY: -177.35,
      x: -33,
      z: -88
    });

    // --- BILIK IV: BALI & NUSA TENGGARA ---
    const b4Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b4Light.position.set(33, 8.5, -100);
    // b4Light.castShadow = true; (Disabled for 60 FPS performance)
    b4Light.visible = false;
    sanctumLights.push(b4Light);
    sanctumGroup.add(b4Light);

    // 9. Topeng Barong Ket Sakral (33, -100)
    buildPedestal(33, -100, 1.2, 0.85);
    const barongGroup = new THREE.Group();
    barongGroup.position.set(33, 2.65, -100);
    const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 12), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 }));
    barongGroup.add(bHead);
    const bMane = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.22, 8, 16), goldMat);
    bMane.position.set(0, 0, -0.1);
    barongGroup.add(bMane);
    const barongAura = createAura(0.85, 0xef4444);
    barongGroup.add(barongAura);
    sanctumGroup.add(barongGroup);
    sanctumArtifacts.push({
      id: 'barong_ket',
      name: 'Topeng Sakral Barong Ket Bali',
      mesh: barongGroup,
      aura: barongAura,
      baseY: -177.35,
      x: 33,
      z: -100
    });

    // 10. Sasando Rote Daun Lontar (33, -88)
    buildPedestal(33, -88, 1.2, 0.8);
    const sasandoGroup = new THREE.Group();
    sasandoGroup.position.set(33, 2.65, -88);
    const sBowl = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16, 0, Math.PI), thatchRoofMat);
    sBowl.rotation.x = Math.PI / 2;
    sasandoGroup.add(sBowl);
    const sStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 8), darkTeakMat);
    sStem.position.y = 0.2;
    sasandoGroup.add(sStem);
    const sasandoAura = createAura(0.8, 0xfde68a);
    sasandoGroup.add(sasandoAura);
    sanctumGroup.add(sasandoGroup);
    sanctumArtifacts.push({
      id: 'sasando_rote',
      name: 'Alat Musik Sasando Rote Daun Lontar',
      mesh: sasandoGroup,
      aura: sasandoAura,
      baseY: -177.35,
      x: 33,
      z: -88
    });

    // --- BILIK V: SULAWESI ---
    const b5Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b5Light.position.set(-33, 8.5, -160);
    // b5Light.castShadow = true; (Disabled for 60 FPS performance)
    b5Light.visible = false;
    sanctumLights.push(b5Light);
    sanctumGroup.add(b5Light);

    // 11. Kapal Layar Tradisional Pinisi Bugis (-33, -160)
    buildPedestal(-33, -160, 1.2, 1.3);
    const pinisiGroup = new THREE.Group();
    pinisiGroup.position.set(-33, 2.7, -160);
    const pHull = new THREE.Mesh(new THREE.ConeGeometry(0.65, 2.6, 5), darkTeakMat);
    pHull.rotation.z = Math.PI / 2;
    pHull.rotation.y = Math.PI / 2;
    pHull.castShadow = true;
    pinisiGroup.add(pHull);
    [-0.5, 0.4].forEach((mx) => {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 8), darkTeakMat);
      mast.position.set(mx, 0.9, 0);
      pinisiGroup.add(mast);
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), new THREE.MeshStandardMaterial({ color: 0xf8fafc, side: THREE.DoubleSide }));
      sail.position.set(mx + 0.25, 0.9, 0);
      sail.rotation.y = 0.2;
      pinisiGroup.add(sail);
    });
    const pinisiAura = createAura(1.4, 0x38bdf8);
    pinisiGroup.add(pinisiAura);
    sanctumGroup.add(pinisiGroup);
    sanctumArtifacts.push({
      id: 'pinisi_sulawesi',
      name: 'Kapal Layar Tradisional Pinisi Bugis',
      mesh: pinisiGroup,
      aura: pinisiAura,
      baseY: -177.3,
      x: -33,
      z: -160
    });

    // 12. Badik Gecong Bugis (-33, -148)
    buildPedestal(-33, -148, 1.2, 0.75);
    const badikGroup = new THREE.Group();
    badikGroup.position.set(-33, 2.65, -148);
    const bBlade = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.1, 4), goldMat);
    bBlade.rotation.z = Math.PI * 0.88;
    badikGroup.add(bBlade);
    const badikAura = createAura(0.75, 0xf59e0b);
    badikGroup.add(badikAura);
    sanctumGroup.add(badikGroup);
    sanctumArtifacts.push({
      id: 'badik_gecong',
      name: 'Badik Pusaka Gecong Bugis',
      mesh: badikGroup,
      aura: badikAura,
      baseY: -177.35,
      x: -33,
      z: -148
    });

    // --- BILIK VI: MALUKU ---
    const b6Light = new THREE.PointLight(0xf2d79a, 0.7, 38);
    b6Light.position.set(33, 8.5, -160);
    // b6Light.castShadow = true; (Disabled for 60 FPS performance)
    b6Light.visible = false;
    sanctumLights.push(b6Light);
    sanctumGroup.add(b6Light);

    // 13. Perahu Kora-Kora Rempah Maluku (33, -160)
    buildPedestal(33, -160, 1.2, 1.2);
    const koraGroup = new THREE.Group();
    koraGroup.position.set(33, 2.7, -160);
    const kHull = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.8, 8), darkTeakMat);
    kHull.rotation.x = Math.PI / 2;
    kHull.castShadow = true;
    koraGroup.add(kHull);
    [-0.7, 0.7].forEach((ox) => {
      const outrig = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), goldMat);
      outrig.rotation.x = Math.PI / 2;
      outrig.position.set(ox, -0.1, 0);
      koraGroup.add(outrig);
    });
    const koraAura = createAura(1.3, 0x06b6d4);
    koraGroup.add(koraAura);
    sanctumGroup.add(koraGroup);
    sanctumArtifacts.push({
      id: 'perahu_kora_kora',
      name: 'Perahu Kora-Kora Rempah Maluku',
      mesh: koraGroup,
      aura: koraAura,
      baseY: -177.3,
      x: 33,
      z: -160
    });

    // --- BILIK VII: PAPUA & CENDERAWASIH ---
    // 14. Mahkota Pusaka Burung Cenderawasih (0, -213)
    buildPedestal(0, -213, 1.4, 1.2);
    const cendeGroup = new THREE.Group();
    cendeGroup.position.set(0, 2.85, -213);
    const cRingMesh = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 8, 24), goldMat);
    cRingMesh.rotation.x = Math.PI / 2;
    cendeGroup.add(cRingMesh);
    for (let f = 0; f < 7; f++) {
      const fAng = (f / 7) * Math.PI * 2;
      const feather = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.9, 4), goldMat);
      feather.position.set(Math.cos(fAng) * 0.45, 0.5, Math.sin(fAng) * 0.45);
      feather.rotation.z = Math.cos(fAng) * 0.35;
      feather.rotation.x = Math.sin(fAng) * 0.35;
      cendeGroup.add(feather);
    }
    const cendeAura = createAura(1.1, 0xfbbf24);
    cendeGroup.add(cendeAura);
    sanctumGroup.add(cendeGroup);
    sanctumArtifacts.push({
      id: 'cenderawasih_emas',
      name: 'Mahkota Pusaka Burung Cenderawasih',
      mesh: cendeGroup,
      aura: cendeAura,
      baseY: -177.35,
      x: 0,
      z: -213
    });

    // 15. Tiang Totem Mbis Asmat (-14, -213)
    const mbisGroup = new THREE.Group();
    mbisGroup.position.set(-14, 3.2, -213);
    const mbisPole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 5.5, 8), ulinTimberMat);
    mbisPole.castShadow = true;
    mbisGroup.add(mbisPole);
    const copenWing = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.8, 1.2), carvedTeakMat);
    copenWing.position.set(0, 2.9, 0.5);
    mbisGroup.add(copenWing);
    const mbisAura = createAura(1.5, 0xef4444);
    mbisAura.position.set(0, 1.0, 0);
    mbisGroup.add(mbisAura);
    sanctumGroup.add(mbisGroup);
    sanctumArtifacts.push({
      id: 'totem_mbis_asmat',
      name: 'Tiang Totem Mbis Sakral Suku Asmat',
      mesh: mbisGroup,
      aura: mbisAura,
      baseY: -176.8,
      x: -14,
      z: -213
    });
    colliders.push({
      type: 'circle',
      x: -14, z: -213,
      radius: 1.1,
      minY: -180, maxY: -172,
      isWalkableTop: false,
      name: 'Tiang Totem Mbis Asmat'
    });

    // 16. Tas Noken Kulit Kayu Papua (14, -213)
    buildPedestal(14, -213, 1.2, 0.8);
    const nokenGroup = new THREE.Group();
    nokenGroup.position.set(14, 2.65, -213);
    const nBag = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 12), thatchRoofMat);
    nBag.scale.set(0.8, 1.3, 0.5);
    nokenGroup.add(nBag);
    const nStrap = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 16), goldMat);
    nStrap.position.set(0, 0.6, 0);
    nokenGroup.add(nStrap);
    const nokenAura = createAura(0.8, 0x10b981);
    nokenGroup.add(nokenAura);
    sanctumGroup.add(nokenGroup);
    sanctumArtifacts.push({
      id: 'noken_papua',
      name: 'Tas Noken Anyaman Kulit Kayu Papua',
      mesh: nokenGroup,
      aura: nokenAura,
      baseY: -177.35,
      x: 14,
      z: -213
    });

    // ==========================================
    // 11. SEALED BOUNDARY & PARTITION COLLIDERS
    // ==========================================
    // Outer Bounds Colliders
    colliders.push({
      type: 'box',
      minX: -60, maxX: 60,
      minZ: 15, maxZ: 17,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Selatan Sanctum'
    });
    colliders.push({
      type: 'box',
      minX: -40, maxX: 40,
      minZ: -241, maxZ: -238,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Utara Sanctum Apex'
    });
    colliders.push({
      type: 'box',
      minX: -60, maxX: -58,
      minZ: -190, maxZ: 16,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Barat Sanctum'
    });
    colliders.push({
      type: 'box',
      minX: 58, maxX: 60,
      minZ: -190, maxZ: 16,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Timur Sanctum'
    });

    // Bilik 7 Side Walls
    colliders.push({
      type: 'box',
      minX: -40, maxX: -38,
      minZ: -240, maxZ: -188,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Barat Bilik Papua'
    });
    colliders.push({
      type: 'box',
      minX: 38, maxX: 40,
      minZ: -240, maxZ: -188,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Dinding Timur Bilik Papua'
    });

    // Inter-Bilik Transverse Walls Colliders
    colliders.push({
      type: 'box',
      minX: -59, maxX: -8,
      minZ: -69, maxZ: -67,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 1 & 3'
    });
    colliders.push({
      type: 'box',
      minX: -59, maxX: -8,
      minZ: -129, maxZ: -127,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 3 & 5'
    });
    colliders.push({
      type: 'box',
      minX: -59, maxX: -8,
      minZ: -189, maxZ: -187,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 5 & 7'
    });

    colliders.push({
      type: 'box',
      minX: 8, maxX: 59,
      minZ: -69, maxZ: -67,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 2 & 4'
    });
    colliders.push({
      type: 'box',
      minX: 8, maxX: 59,
      minZ: -129, maxZ: -127,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 4 & 6'
    });
    colliders.push({
      type: 'box',
      minX: 8, maxX: 59,
      minZ: -189, maxZ: -187,
      minY: -185, maxY: -165,
      isWalkableTop: false,
      name: 'Pemisah Bilik 6 & 7'
    });

    // Corridor Partition Walls Colliders (Between Promenade & Bilik)
    // Left (West) Corridor Walls with gaps at -40, -100, -160
    colliders.push({ type: 'box', minX: -8.5, maxX: -7.5, minZ: -35, maxZ: -15, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Barat 1' });
    colliders.push({ type: 'box', minX: -8.5, maxX: -7.5, minZ: -95, maxZ: -45, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Barat 2' });
    colliders.push({ type: 'box', minX: -8.5, maxX: -7.5, minZ: -155, maxZ: -105, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Barat 3' });
    colliders.push({ type: 'box', minX: -8.5, maxX: -7.5, minZ: -188, maxZ: -165, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Barat 4' });

    // Right (East) Corridor Walls with gaps at -40, -100, -160
    colliders.push({ type: 'box', minX: 7.5, maxX: 8.5, minZ: -35, maxZ: -15, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Timur 1' });
    colliders.push({ type: 'box', minX: 7.5, maxX: 8.5, minZ: -95, maxZ: -45, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Timur 2' });
    colliders.push({ type: 'box', minX: 7.5, maxX: 8.5, minZ: -155, maxZ: -105, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Timur 3' });
    colliders.push({ type: 'box', minX: 7.5, maxX: 8.5, minZ: -188, maxZ: -165, minY: -185, maxY: -168, isWalkableTop: false, name: 'Tembok Lorong Timur 4' });

    return {
      sanctumGroup,
      sanctumLights,
      sanctumArtifacts
    };
  }


  public static buildWorld(
    scene: THREE.Scene,
    colliders: WorldCollider[],
    isNightMode: boolean,
    renderer?: THREE.WebGLRenderer
  ): {
    monasFlameLight: THREE.PointLight;
    sunLight: THREE.DirectionalLight;
    ambientLight: THREE.AmbientLight;
    hemiLight: THREE.HemisphereLight;
    dioramas: DioramaItem[];
    parkWorldGroup: THREE.Group;
    museumGroup: THREE.Group;
    clouds: CloudItem[];
    sunGroup: THREE.Group;
    museumLights: THREE.Light[];
    sanctumGroup: THREE.Group;
    sanctumLights: THREE.Light[];
    sanctumArtifacts: SanctumArtifactItem[];
  } {
    // Peta lingkungan TIDAK dipasang di sini. Dulu baris ini menimpa peta yang
    // sudah dipasang terapkanTataRupa() dengan langit cyan-hijau jenuh, dan
    // peta teredam baru kembali setelah perpindahan zona pertama — itu sebab
    // dunia menyilaukan saat pertama masuk lalu berubah warna sesudah
    // keluar-masuk Monas. Sekarang hanya ./visualStyle yang memilikinya.

    // Spawn 3D Fluffy White Cumulus Clouds drifting across the tropical sky
    const clouds = this.createClouds(scene, isNightMode);

    // Park & Museum separate root groups for instant zone visibility culling
    const parkWorldGroup = new THREE.Group();
    scene.add(parkWorldGroup);

    // Spawn 3D Radiant Tropical Sun in the high sky
    const sunGroup = this.createSunOrMoon(scene, isNightMode);
    parkWorldGroup.add(sunGroup);

    // 1. High-Fidelity Directional Lighting Setup (Balanced ambient for deep, rich 3D contrast & shadows)
    // Intensitas lampu luar ikut palet bersama. Sejak peta lingkungan
    // dipasang, ambient dan hemisphere diturunkan supaya pantulan langit yang
    // mengisi bayangan, bukan cahaya datar dari segala arah.
    const tema = temaDunia(isNightMode);

    const hemiLight = new THREE.HemisphereLight(tema.hemiAtas, tema.hemiBawah, tema.hemiKuat);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(tema.ambien, tema.ambienKuat);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(tema.matahari, tema.matahariKuat);
    // Overhead sun angle centered on player's starting position (cPos + (45, 115, 35))
    sunLight.position.set(45, 115, 35);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024; // High-performance 1K shadow map (4x faster fillrate than 2K)
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 240;
    const d = 52; // Focused shadow box radius around active player (104m diameter covers vehicle, street, and nearby props)
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.normalBias = 0.02; // Prevents thin panel detached shadows & edge acne
    sunLight.shadow.bias = -0.0004; // Eliminates self-shadow acne on vehicle & ground
    scene.add(sunLight);
    scene.add(sunLight.target);

    // 2. Colossal Lush Tropical Grass Ground Terrain (2400m x 2400m)
    // Any open space around skyscrapers, between sidewalks, road verges, and plazas is rich green grass lawn!
    const grassTex = this.createGrassTexture();
    const cityGrassTex = grassTex.clone();
    cityGrassTex.wrapS = THREE.RepeatWrapping;
    cityGrassTex.wrapT = THREE.RepeatWrapping;
    cityGrassTex.repeat.set(48, 48);
    cityGrassTex.needsUpdate = true;

    const cityLawnMat = new THREE.MeshStandardMaterial({
      map: cityGrassTex,
      roughness: 0.88,
      metalness: 0.04
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), cityLawnMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    parkWorldGroup.add(ground);

    const lawnMat = new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.9,
      metalness: 0.05
    });
    const parkLawn = new THREE.Mesh(new THREE.PlaneGeometry(720, 720), lawnMat);
    parkLawn.rotation.x = -Math.PI / 2;
    parkLawn.position.y = 0.02;
    parkLawn.receiveShadow = true;
    parkWorldGroup.add(parkLawn);

    // 2B. 3D Volumetric Instanced Grass Tufts (Rich Dimensional 3D Grass across Park Lawn)
    // InstancedMesh: 2,800 lush grass clumps across the lawn quadrants (1 Draw Call!)
    const p1 = new THREE.PlaneGeometry(1.2, 0.9);
    p1.translate(0, 0.45, 0);
    const p2 = p1.clone();
    p2.rotateY(Math.PI / 3);
    const p3 = p1.clone();
    p3.rotateY((2 * Math.PI) / 3);

    const mergedGrassGeo = mergeGeometries([p1, p2, p3]);
    p1.dispose();
    p2.dispose();
    p3.dispose();

    // Create alpha/blade texture for grass clump
    const gCanvas = document.createElement('canvas');
    gCanvas.width = 256;
    gCanvas.height = 256;
    const gCtx = gCanvas.getContext('2d');
    if (gCtx) {
      gCtx.clearRect(0, 0, 256, 256);
      const bladeXs = [22, 54, 92, 128, 164, 202, 234];
      const bladeHeights = [170, 215, 240, 252, 235, 210, 180];
      bladeXs.forEach((bx, bIdx) => {
        const bh = bladeHeights[bIdx];
        const grad = gCtx.createLinearGradient(bx, 256, bx, 256 - bh);
        grad.addColorStop(0.0, '#1b4d24');
        grad.addColorStop(0.5, '#2e7d32');
        grad.addColorStop(0.85, '#4caf50');
        grad.addColorStop(1.0, '#81c784');
        gCtx.fillStyle = grad;
        gCtx.beginPath();
        gCtx.moveTo(bx - 14, 256);
        gCtx.lineTo(bx + (Math.random() - 0.5) * 8, 256 - bh);
        gCtx.lineTo(bx + 14, 256);
        gCtx.closePath();
        gCtx.fill();
      });
    }
    const clumpTex = new THREE.CanvasTexture(gCanvas);

    const grassClumpMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e, // Vibrant Indonesian tropical grass green
      roughness: 0.75,
      metalness: 0.05,
      side: THREE.DoubleSide,
      map: clumpTex,
      transparent: false,
      alphaTest: 0.35
    });

    const grassTuftCount = 2800;
    const grassInst = new THREE.InstancedMesh(mergedGrassGeo, grassClumpMat, grassTuftCount);
    grassInst.receiveShadow = false;
    grassInst.castShadow = false;

    const grassDummy = new THREE.Object3D();
    let gIdx = 0;
    while (gIdx < grassTuftCount) {
      const rx = (Math.random() - 0.5) * 620;
      const rz = (Math.random() - 0.5) * 620;
      // Skip the central Monas terrace
      if (Math.abs(rx) < 118 && Math.abs(rz) < 118) continue;
      // Skip the 4 grand pedestrian promenades along axes (width 26m)
      if (Math.abs(rx) < 16 || Math.abs(rz) < 16) continue;

      const scale = 0.8 + Math.random() * 0.65;
      grassDummy.position.set(rx, 0.05, rz);
      grassDummy.rotation.set(0, Math.random() * Math.PI, 0);
      grassDummy.scale.set(scale, scale * (0.85 + Math.random() * 0.45), scale);
      grassDummy.updateMatrix();
      grassInst.setMatrixAt(gIdx, grassDummy.matrix);
      gIdx++;
    }
    grassInst.instanceMatrix.needsUpdate = true;
    parkWorldGroup.add(grassInst);

    // 3. Colossal Multi-Lane Jakarta Boulevards, Pedestrian Sidewalks (Trotoar) & Kansteen Curbs
    const asphaltTex = this.createAsphaltTexture();
    const roadMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      roughness: 0.85,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });

    const sidewalkTex = this.createSidewalkTexture();
    const sidewalkMat = new THREE.MeshStandardMaterial({
      map: sidewalkTex,
      roughness: 0.70,
      metalness: 0.08,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });

    const lineMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      depthTest: true,
      depthWrite: false
    });
    const yellowLineMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      depthTest: true,
      depthWrite: false
    });

    // Procedural Indonesian Kansteen (Alternating Black & Yellow Curb Stone Texture)
    const kansteenCanvas = document.createElement('canvas');
    kansteenCanvas.width = 128;
    kansteenCanvas.height = 32;
    const kctx = kansteenCanvas.getContext('2d');
    if (kctx) {
      kctx.fillStyle = '#facc15'; // DKI safety yellow
      kctx.fillRect(0, 0, 128, 32);
      kctx.fillStyle = '#18181b'; // Black
      kctx.fillRect(0, 0, 64, 32);
    }
    const kansteenTex = new THREE.CanvasTexture(kansteenCanvas);
    kansteenTex.wrapS = THREE.RepeatWrapping;
    kansteenTex.wrapT = THREE.RepeatWrapping;
    const kansteenMat = new THREE.MeshStandardMaterial({ map: kansteenTex, roughness: 0.8 });

    // GRAND PROTOCOL BOULEVARDS & RAISED PEDESTRIAN SIDEWALKS (TROTOAR)
    // Non-overlapping clean alignment: Horizontal roads run full w=720,
    // vertical roads run between them (d=608, z: -304..304),
    // and Sudirman starts at South Ring Road edge (z: 356..820, d=464).
    const roads = [
      { x: 0, z: 330, w: 720, d: 52 },   // South Ring Road (Jl. Medan Merdeka Selatan)
      { x: 0, z: -330, w: 720, d: 52 },  // North Ring Road (Jl. Medan Merdeka Utara)
      { x: 330, z: 0, w: 52, d: 608 },   // East Ring Road (Jl. Medan Merdeka Timur - clean abutment)
      { x: -330, z: 0, w: 52, d: 608 },  // West Ring Road (Jl. Medan Merdeka Barat - clean abutment)
      { x: 0, z: 588, w: 52, d: 464 }    // Sudirman-Thamrin Corridor (z: 356..820 - abuts South Road without overlap)
    ];

    roads.forEach((r) => {
      // Dark asphalt roadway (elevated cleanly at y = 0.05m with isotropic UV mapping)
      const rGeo = new THREE.PlaneGeometry(r.w, r.d);
      const uvs = rGeo.attributes.uv;
      for (let i = 0; i < uvs.count; i++) {
        uvs.setXY(i, uvs.getX(i) * (r.w / 12), uvs.getY(i) * (r.d / 12));
      }
      const rMesh = new THREE.Mesh(rGeo, roadMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.set(r.x, 0.05, r.z);
      rMesh.receiveShadow = true;
      parkWorldGroup.add(rMesh);

      const isHoriz = r.w > r.d;

      // PEDESTRIAN SIDEWALKS (TROTOAR KOTA) FLANKING THE ROADWAY
      // Architectural grey paver stone bricks (#64748b), elevated at y=0.14m, clearly contrasting with dark asphalt!
      const swWidth = 8.0;
      const swOffset = isHoriz ? r.d / 2 + swWidth / 2 : r.w / 2 + swWidth / 2;

      [-swOffset, swOffset].forEach((off) => {
        const swW = isHoriz ? r.w : swWidth;
        const swD = isHoriz ? swWidth : r.d;
        const swGeo = new THREE.PlaneGeometry(swW, swD);
        const swUvs = swGeo.attributes.uv;
        for (let i = 0; i < swUvs.count; i++) {
          swUvs.setXY(i, swUvs.getX(i) * (swW / 6), swUvs.getY(i) * (swD / 6));
        }
        const swMesh = new THREE.Mesh(swGeo, sidewalkMat);
        swMesh.rotation.x = -Math.PI / 2;
        swMesh.position.set(
          isHoriz ? r.x : r.x + off,
          0.14,
          isHoriz ? r.z + off : r.z
        );
        swMesh.receiveShadow = true;
        parkWorldGroup.add(swMesh);
      });

      // Multi-lane center dashed dividing lines (elevated cleanly at y = 0.08m with renderOrder = 3)
      [-8.0, 8.0].forEach((laneOffset) => {
        const count = Math.floor((isHoriz ? r.w : r.d) / 8);
        for (let i = -count / 2; i < count / 2; i++) {
          const stripe = new THREE.Mesh(new THREE.PlaneGeometry(isHoriz ? 4 : 0.6, isHoriz ? 0.6 : 4), lineMat);
          stripe.rotation.x = -Math.PI / 2;
          stripe.position.set(
            isHoriz ? r.x + i * 8 : r.x + laneOffset,
            0.08,
            isHoriz ? r.z + laneOffset : r.z + i * 8
          );
          stripe.renderOrder = 3;
          parkWorldGroup.add(stripe);
        }
      });

      // Kansteen Curbs along road edges (Repeated Black & Yellow Curb Stones)
      const curbLen = isHoriz ? r.w : r.d;
      const curRepeat = Math.floor(curbLen / 2);
      const curbGeo = new THREE.BoxGeometry(isHoriz ? r.w : 0.6, 0.28, isHoriz ? 0.6 : r.d);

      [-r.d / 2, r.d / 2].forEach((offset) => {
        if (isHoriz) {
          const cMesh = new THREE.Mesh(curbGeo, kansteenMat.clone());
          ((cMesh.material as THREE.MeshStandardMaterial).map as THREE.CanvasTexture).repeat.set(curRepeat, 1);
          cMesh.position.set(r.x, 0.12, r.z + offset);
          parkWorldGroup.add(cMesh);
        }
      });
      [-r.w / 2, r.w / 2].forEach((offset) => {
        if (!isHoriz) {
          const cMesh = new THREE.Mesh(curbGeo, kansteenMat.clone());
          ((cMesh.material as THREE.MeshStandardMaterial).map as THREE.CanvasTexture).repeat.set(curRepeat, 1);
          cMesh.position.set(r.x + offset, 0.12, r.z);
          parkWorldGroup.add(cMesh);
        }
      });
    });

    // 4 GRAND PEDESTRIAN PROMENADES (JALAN SETAPAK TAMAN MONAS)
    // Paved promenades (width 22m) connecting the 4 gates directly to the Monas Grand Stairs!
    const promenades = [
      { x: 0, z: 223, w: 22, d: 154 },    // South Promenade (Gate z=300 to Stairs z=146)
      { x: 0, z: -223, w: 22, d: 154 },   // North Promenade (Gate z=-300 to Stairs z=-146)
      { x: 223, z: 0, w: 154, d: 22 },    // East Promenade (Gate x=300 to Stairs x=146)
      { x: -223, z: 0, w: 154, d: 22 }    // West Promenade (Gate x=-300 to Stairs x=-146)
    ];
    promenades.forEach((pm) => {
      const pmGeo = new THREE.PlaneGeometry(pm.w, pm.d);
      const pmUvs = pmGeo.attributes.uv;
      for (let i = 0; i < pmUvs.count; i++) {
        pmUvs.setXY(i, pmUvs.getX(i) * (pm.w / 6), pmUvs.getY(i) * (pm.d / 6));
      }
      const pmMesh = new THREE.Mesh(pmGeo, sidewalkMat);
      pmMesh.rotation.x = -Math.PI / 2;
      pmMesh.position.set(pm.x, 0.07, pm.z);
      pmMesh.receiveShadow = true;
      parkWorldGroup.add(pmMesh);
    });

    // Clean uniform asphalt for Sudirman protocol boulevard

    // ------------------------------------------------------------------------
    // GRAND 4-WAY INTERSECTION (PEREMPATAN PROTOKOL MERDEKA SELATAN at x: 0, z: 330)
    // Completely unblocked! Direct open boulevard connection to South Gate!
    // ------------------------------------------------------------------------
    const trafficLightMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.5 });
    const redLightMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const yellowLightMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const greenLightMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });

    const cornerCoords = [
      { x: -28, z: 304, armAngle: 0 },
      { x: 28, z: 304, armAngle: Math.PI / 2 },
      { x: -28, z: 356, armAngle: -Math.PI / 2 },
      { x: 28, z: 356, armAngle: Math.PI }
    ];

    cornerCoords.forEach((cc) => {
      const tlGroup = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 7.5, 12), trafficLightMat);
      pole.position.y = 3.75;
      tlGroup.add(pole);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.2, 0.2), trafficLightMat);
      arm.position.set(2.5, 7.2, 0);
      tlGroup.add(arm);

      const signalBox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.8, 0.55), trafficLightMat);
      signalBox.position.set(4.6, 6.8, 0);
      tlGroup.add(signalBox);

      const redLens = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12), redLightMat);
      redLens.rotateZ(Math.PI / 2);
      redLens.position.set(4.6, 7.3, 0.28);
      tlGroup.add(redLens);

      const yelLens = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12), yellowLightMat);
      yelLens.rotateZ(Math.PI / 2);
      yelLens.position.set(4.6, 6.8, 0.28);
      tlGroup.add(yelLens);

      const grnLens = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 12), greenLightMat);
      grnLens.rotateZ(Math.PI / 2);
      grnLens.position.set(4.6, 6.3, 0.28);
      tlGroup.add(grnLens);

      tlGroup.position.set(cc.x, 0, cc.z);
      tlGroup.rotation.y = cc.armAngle;
      parkWorldGroup.add(tlGroup);

      colliders.push({
        type: 'circle',
        x: cc.x,
        z: cc.z,
        radius: 0.9,
        minY: 0,
        maxY: 7.5,
        isWalkableTop: false,
        name: 'Tiang Lampu Lalu Lintas Perempatan'
      });
    });

    // 4 Wide Pedestrian Zebra Crossings on the 4 intersection arms
    const crosswalks = [
      { x: 0, z: 304, isHoriz: true, w: 48 },   // North arm (facing South Gate at z = 300!)
      { x: 0, z: 356, isHoriz: true, w: 48 },   // South arm (entering Sudirman boulevard)
      { x: -26, z: 330, isHoriz: false, w: 46 }, // West arm (Jl. Merdeka Selatan Barat)
      { x: 26, z: 330, isHoriz: false, w: 46 }   // East arm (Jl. Merdeka Selatan Timur)
    ];

    crosswalks.forEach((cw) => {
      const bars = Math.floor(cw.w / 1.6);
      for (let b = -bars / 2; b < bars / 2; b++) {
        const barMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(cw.isHoriz ? 1.0 : 4.8, cw.isHoriz ? 4.8 : 1.0),
          lineMat
        );
        barMesh.rotation.x = -Math.PI / 2;
        barMesh.position.set(
          cw.isHoriz ? cw.x + b * 1.6 : cw.x,
          0.085,
          cw.isHoriz ? cw.z : cw.z + b * 1.6
        );
        barMesh.renderOrder = 3;
        parkWorldGroup.add(barMesh);
      }
    });

    // ------------------------------------------------------------------------
    // 3B. INDONESIAN PERIMETER FENCE & GATES (InstancedMesh: 97% Fewer Draw Calls!)
    // ------------------------------------------------------------------------
    const fenceGroup = new THREE.Group();
    const andesiteMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const pillarCapMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
    const ironRailMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8, roughness: 0.3 });
    const goldTipMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 });

    const pillarPositions: { x: number; y: number; z: number }[] = [];
    const spearPositions: { x: number; y: number; z: number }[] = [];

    const buildFenceSegment = (
      startX: number,
      startZ: number,
      endX: number,
      endZ: number
    ) => {
      const dx = endX - startX;
      const dz = endZ - startZ;
      const length = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      const midX = (startX + endX) / 2;
      const midZ = (startZ + endZ) / 2;

      // 1. Andesite Stone Base Wall (0.6m high, 0.6m wide)
      const baseWall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.65, length), andesiteMat);
      baseWall.position.set(midX, 0.32, midZ);
      baseWall.rotation.y = angle;
      baseWall.castShadow = true;
      baseWall.receiveShadow = true;
      fenceGroup.add(baseWall);

      // 2. Pillars every 8 meters (collected for InstancedMesh)
      const numPillars = Math.max(2, Math.floor(length / 8));
      for (let p = 0; p <= numPillars; p++) {
        const frac = p / numPillars;
        const px = startX + dx * frac;
        const pz = startZ + dz * frac;
        pillarPositions.push({ x: px, y: 1.2, z: pz });
      }

      // 3. Black Wrought Iron Railings (Pagar Besi Tombak Khas Indonesia)
      const railMesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, length), ironRailMat);
      railMesh.position.set(midX, 1.45, midZ);
      railMesh.rotation.y = angle;
      railMesh.castShadow = true;
      fenceGroup.add(railMesh);

      // 4. Gold Spear Tips (collected for InstancedMesh, 2.0m spacing)
      const numSpears = Math.floor(length / 2.0);
      for (let s = 0; s < numSpears; s++) {
        const frac = (s + 0.5) / numSpears;
        const sx = startX + dx * frac;
        const sz = startZ + dz * frac;
        spearPositions.push({ x: sx, y: 2.35, z: sz });
      }

      // Add solid box collider for this fence segment
      const isRotX = Math.abs(dx) > Math.abs(dz);
      colliders.push({
        type: 'box',
        minX: isRotX ? Math.min(startX, endX) : midX - 0.7,
        maxX: isRotX ? Math.max(startX, endX) : midX + 0.7,
        minZ: isRotX ? midZ - 0.7 : Math.min(startZ, endZ),
        maxZ: isRotX ? midZ + 0.7 : Math.max(startZ, endZ),
        minY: 0,
        maxY: 2.8,
        isWalkableTop: false,
        name: 'Pagar Keliling Monas'
      });
    };

    // South Segments (Leaving 40m wide opening for Gerbang Agung Selatan x in [-20, 20])
    buildFenceSegment(-300, 300, -20, 300);
    buildFenceSegment(20, 300, 300, 300);

    // North Segments (Leaving 30m wide opening for Gerbang Utara x in [-15, 15])
    buildFenceSegment(-300, -300, -15, -300);
    buildFenceSegment(15, -300, 300, -300);

    // East Segments (Leaving 30m wide opening for Gerbang Timur Gambir z in [-15, 15])
    buildFenceSegment(300, -300, 300, -15);
    buildFenceSegment(300, 15, 300, 300);

    // West Segments (Leaving 30m wide opening for Gerbang Barat z in [-15, 15])
    buildFenceSegment(-300, -300, -300, -15);
    buildFenceSegment(-300, 15, -300, 300);

    // BATCH PILLARS VIA INSTANCED MESH
    const dummy = new THREE.Object3D();
    if (pillarPositions.length > 0) {
      const pillarGeo = new THREE.BoxGeometry(1.0, 2.4, 1.0);
      const pillarInst = new THREE.InstancedMesh(pillarGeo, andesiteMat, pillarPositions.length);
      pillarInst.castShadow = true;
      pillarPositions.forEach((pos, idx) => {
        dummy.position.set(pos.x, pos.y, pos.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        pillarInst.setMatrixAt(idx, dummy.matrix);
      });
      pillarInst.instanceMatrix.needsUpdate = true;
      fenceGroup.add(pillarInst);

      // Instanced Pyramid Caps
      const capGeo = new THREE.ConeGeometry(0.75, 0.6, 4);
      const capInst = new THREE.InstancedMesh(capGeo, pillarCapMat, pillarPositions.length);
      pillarPositions.forEach((pos, idx) => {
        dummy.position.set(pos.x, pos.y + 1.5, pos.z);
        dummy.rotation.set(0, Math.PI / 4, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        capInst.setMatrixAt(idx, dummy.matrix);
      });
      capInst.instanceMatrix.needsUpdate = true;
      fenceGroup.add(capInst);
    }

    // BATCH SPEAR TIPS VIA INSTANCED MESH
    if (spearPositions.length > 0) {
      const spearGeo = new THREE.ConeGeometry(0.08, 0.35, 6);
      const spearInst = new THREE.InstancedMesh(spearGeo, goldTipMat, spearPositions.length);
      spearPositions.forEach((pos, idx) => {
        dummy.position.set(pos.x, pos.y, pos.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        spearInst.setMatrixAt(idx, dummy.matrix);
      });
      spearInst.instanceMatrix.needsUpdate = true;
      fenceGroup.add(spearInst);
    }

    // 4. Monumental Indonesian Gate Portals (Gerbang Agung Batavia & Besi Tempa Klasik)
    const buildMonumentalGate = (gx: number, gz: number, rotY: number, gateWidth: number, title: string) => {
      const gGroup = new THREE.Group();
      gGroup.position.set(gx, 0, gz);
      gGroup.rotation.y = rotY;

      // Dual Gatehouses (Left & Right) with multi-tier carved andesite stone & Tajug roof
      [-gateWidth / 2 - 2.0, gateWidth / 2 + 2.0].forEach((offset) => {
        // Base Plinth
        const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.8, 4.2), andesiteMat);
        basePlinth.position.set(offset, 0.4, 0);
        basePlinth.castShadow = true;
        gGroup.add(basePlinth);

        // Main Gatehouse Pillar
        const gh = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.0, 3.4), andesiteMat);
        gh.position.set(offset, 3.0, 0);
        gh.castShadow = true;
        gGroup.add(gh);

        // Stone Cornice Moulding
        const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.5, 3.8), andesiteMat);
        cornice.position.set(offset, 5.75, 0);
        gGroup.add(cornice);

        // Curved traditional Javanese Tajug pyramid roof
        const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.2, 4), andesiteMat);
        roof.position.set(offset, 7.0, 0);
        roof.rotation.y = Math.PI / 4;
        gGroup.add(roof);

        // Gold Roof Finial (Mustaka Emas)
        const roofFinial = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), goldTipMat);
        roofFinial.position.set(offset, 8.2, 0);
        gGroup.add(roofFinial);

        // Glowing Batavia Hexagonal Carriage Lantern on ornate iron scroll bracket
        const lanternArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.9), andesiteMat);
        lanternArm.position.set(offset, 3.8, 1.9);
        gGroup.add(lanternArm);

        const lantern = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.25, 0.8, 6),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24, fog: false })
        );
        lantern.position.set(offset, 3.4, 2.3);
        gGroup.add(lantern);

        const lLight = new THREE.PointLight(0xf59e0b, 1.2, 12.0);
        lLight.position.set(offset, 3.4, 2.4);
        gGroup.add(lLight);

        // Register solid box collider for each gatehouse stone pillar
        const pwX = gx + offset * Math.cos(rotY);
        const pwZ = gz + offset * Math.sin(rotY);
        colliders.push({
          type: 'box',
          minX: pwX - 2.2,
          maxX: pwX + 2.2,
          minZ: pwZ - 2.2,
          maxZ: pwZ + 2.2,
          minY: 0,
          maxY: 10.0,
          isWalkableTop: false,
          name: `Pilar ${title}`
        });
      });

      // Archway Top Beam connecting the gatehouses
      const arch = new THREE.Mesh(new THREE.BoxGeometry(gateWidth + 4.5, 1.5, 2.0), andesiteMat);
      arch.position.set(0, 5.8, 0);
      arch.castShadow = true;
      gGroup.add(arch);

      // Golden Garuda Pancasila Crest on Top of Arch
      const emblem = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.3, 16), goldTipMat);
      emblem.rotateX(Math.PI / 2);
      emblem.position.set(0, 7.2, 1.05);
      gGroup.add(emblem);

      // Inscribed Bronze Gate Title Plaque suspended under archway
      const plaqueCanvas = document.createElement('canvas');
      plaqueCanvas.width = 1024;
      plaqueCanvas.height = 160;
      const pCtx = plaqueCanvas.getContext('2d');
      if (pCtx) {
        pCtx.fillStyle = '#1c1917';
        pCtx.fillRect(0, 0, 1024, 160);
        pCtx.strokeStyle = '#d97706';
        pCtx.lineWidth = 8;
        pCtx.strokeRect(6, 6, 1012, 148);
        pCtx.fillStyle = '#fbbf24';
        pCtx.font = 'bold 54px "Times New Roman", Georgia, serif';
        pCtx.textAlign = 'center';
        pCtx.textBaseline = 'middle';
        pCtx.fillText(title.toUpperCase(), 512, 80);
      }
      const plaqueTex = new THREE.CanvasTexture(plaqueCanvas);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(gateWidth - 2, 22), 2.2),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, 5.8, 1.05);
      gGroup.add(plaqueMesh);

      // GRAND DOUBLE WROUGHT-IRON GATES (Besi Tempa Klasik Istana)
      // Left and Right swinging gate leaves set open at 35 degrees welcoming visitors!
      const leafWidth = Math.min((gateWidth - 10) / 2, 14.0);
      const leafHeight = 4.2;

      [-1, 1].forEach((side) => {
        const hingeX = side * (gateWidth / 2);
        const gateLeafGroup = new THREE.Group();
        gateLeafGroup.position.set(hingeX, 0, 0);
        // Angled open inwards at 35 degrees
        gateLeafGroup.rotation.y = side * 0.60;

        const ironMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.6, metalness: 0.85 });

        // Heavy Hinged Iron Master Post
        const masterPost = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, leafHeight, 8), ironMat);
        masterPost.position.set(0, leafHeight / 2, 0);
        gateLeafGroup.add(masterPost);

        // Top, Middle, and Bottom Horizontal Iron Rails
        [0.4, 2.0, leafHeight - 0.2].forEach((ry) => {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(leafWidth, 0.14, 0.12), ironMat);
          rail.position.set(side < 0 ? leafWidth / 2 : -leafWidth / 2, ry, 0);
          gateLeafGroup.add(rail);
        });

        // Vertical Pickets with Gilded Spearhead Tips
        const numPickets = Math.floor(leafWidth / 0.85);
        for (let p = 0; p < numPickets; p++) {
          const px = (side < 0 ? 1 : -1) * (0.5 + p * 0.85);
          const picketH = leafHeight - 0.3;
          const picket = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, picketH, 6), ironMat);
          picket.position.set(px, picketH / 2 + 0.3, 0);
          gateLeafGroup.add(picket);

          // Golden Spearhead Finial
          const spear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.38, 6), goldTipMat);
          spear.position.set(px, leafHeight + 0.15, 0);
          gateLeafGroup.add(spear);
        }

        // Ornamental Classic Ironwork Rosette Medallion in Gate Leaf Center
        const medX = (side < 0 ? 1 : -1) * (leafWidth / 2);
        const medRing = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.08, 8, 20), ironMat);
        medRing.position.set(medX, 2.0, 0);
        gateLeafGroup.add(medRing);

        const medGoldCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.12, 16), goldTipMat);
        medGoldCenter.rotateX(Math.PI / 2);
        medGoldCenter.position.set(medX, 2.0, 0);
        gateLeafGroup.add(medGoldCenter);

        // Bottom Privacy Kick-Plate with Gold Studs
        const kickPlate = new THREE.Mesh(new THREE.BoxGeometry(leafWidth, 0.45, 0.08), ironMat);
        kickPlate.position.set(side < 0 ? leafWidth / 2 : -leafWidth / 2, 0.28, 0);
        gateLeafGroup.add(kickPlate);

        // Ground Caster Wheel at outer corner
        const caster = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 8), ironMat);
        caster.rotateZ(Math.PI / 2);
        caster.position.set(side < 0 ? leafWidth - 0.2 : -leafWidth + 0.2, 0.16, 0);
        gateLeafGroup.add(caster);

        gGroup.add(gateLeafGroup);
      });

      fenceGroup.add(gGroup);
    };

    buildMonumentalGate(0, 300, 0, 40, 'Gerbang Utama Selatan');
    buildMonumentalGate(0, -300, Math.PI, 30, 'Gerbang Utara');
    buildMonumentalGate(300, 0, Math.PI / 2, 30, 'Gerbang Timur Gambir');
    buildMonumentalGate(-300, 0, -Math.PI / 2, 30, 'Gerbang Barat');

    parkWorldGroup.add(fenceGroup);

    // ------------------------------------------------------------------------
    // 4. COLOSSAL 3D TUGU MONAS (140+ METERS TOTAL HEIGHT, AUTHENTIC MARBLE & ANDESITE)
    // Non-blinding warm Carrara Marble & volcanic andesite stone textures,
    // tactile stone seams, corner chamfers, fluting channels, and directional self-shadowing!
    // ------------------------------------------------------------------------
    const monasGroup = new THREE.Group();

    // Procedural Italian Carrara Marble textures with running-bond stone joints & micro-veining
    const marbleTex = this.createMarbleTexture(false);
    const shaftMarbleTex = this.createMarbleTexture(true);
    const marbleBump = this.createMarbleBumpMap();
    const andesiteReliefTex = this.createAndesiteReliefTexture();

    const cawanBaseMat = new THREE.MeshStandardMaterial({
      color: 0xc8d0cb, // Warm ivory stone tone (prevents blinding white clip!)
      map: marbleTex,
      bumpMap: marbleBump,
      bumpScale: 0.18,
      roughness: 0.42,
      metalness: 0.08
    });

    const shaftMat = new THREE.MeshStandardMaterial({
      color: 0xc8d0cb,
      map: shaftMarbleTex,
      bumpMap: marbleBump,
      bumpScale: 0.20,
      roughness: 0.40,
      metalness: 0.08
    });

    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x78350f, metalness: 0.8, roughness: 0.3 });
    // Non-emissive authentic 24k gold for architectural structures, reliefs, and gates (eliminates blinding glare!)
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.32,
      metalness: 0.85,
      emissive: 0x000000
    });
    // Glowing golden flame material reserved specifically for the fiery flame of freedom at Monas top
    const flameGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.9
    });

    // Procedural Roblox-Style Beveled Stud & Marble Plaza Floor Texture
    const robloxPlazaTex = this.createRobloxTileTexture('plaza');
    const robloxPlazaMat = new THREE.MeshStandardMaterial({
      map: robloxPlazaTex,
      roughness: 0.38,
      metalness: 0.12
    });

    // A. Lower Colossal Terrace Base 1 (220m x 220m x 7m)
    // Multi-material: Top face (+Y index 2) textured with iconic Roblox beveled stud marble tiles!
    const base1Materials = [
      cawanBaseMat, // +X
      cawanBaseMat, // -X
      robloxPlazaMat, // +Y (Lantai Pelataran Bawah Monas dengan tekstur beveled stud Roblox!)
      cawanBaseMat, // -Y
      cawanBaseMat, // +Z
      cawanBaseMat  // -Z
    ];
    const base1 = new THREE.Mesh(new THREE.BoxGeometry(220, 7, 220), base1Materials);
    base1.position.y = 3.5;
    base1.castShadow = true;
    base1.receiveShadow = true;
    monasGroup.add(base1);

    // Perimeter Balustrade Railing around Base 1 Terrace (220m x 220m)
    const balustradeRailMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
    const bPerimConfigs = [
      { x: 0, z: 109.5, w: 219, d: 0.9 },
      { x: 0, z: -109.5, w: 219, d: 0.9 },
      { x: 109.5, z: 0, w: 0.9, d: 219 },
      { x: -109.5, z: 0, w: 0.9, d: 219 }
    ];
    bPerimConfigs.forEach((bp) => {
      const bRail = new THREE.Mesh(new THREE.BoxGeometry(bp.w, 1.1, bp.d), balustradeRailMat);
      bRail.position.set(bp.x, 7.55, bp.z);
      bRail.castShadow = true;
      monasGroup.add(bRail);
    });

    // B. 4 Grand Stepped Staircases (Each 44m wide, 36m long, connecting lawn y=0 to terrace y=7.0)
    // SOLID FROM GROUND UP: 12 solid marble steps with Roblox-style beveled marble treads!
    const stairConfigs = [
      { side: 'south', rot: 0, zOffset: 110 },
      { side: 'north', rot: Math.PI, zOffset: -110 },
      { side: 'east', rot: Math.PI / 2, xOffset: 110 },
      { side: 'west', rot: -Math.PI / 2, xOffset: -110 }
    ];

    const stepMaterials = [
      cawanBaseMat,
      cawanBaseMat,
      robloxPlazaMat, // Top tread of each marble step
      cawanBaseMat,
      cawanBaseMat,
      cawanBaseMat
    ];

    stairConfigs.forEach((sc) => {
      const stairGroup = new THREE.Group();
      for (let s = 0; s < 12; s++) {
        const stepHeight = (s + 1) * 0.583;
        const stepZ = (11 - s) * 3.0 + 1.5;
        const step = new THREE.Mesh(new THREE.BoxGeometry(44, stepHeight, 3.0), stepMaterials);
        step.position.set(0, stepHeight / 2, stepZ);
        step.castShadow = true;
        step.receiveShadow = true;
        stairGroup.add(step);
      }

      // Flanking Left & Right Marble Balustrade Walls (Seals flanks completely, height 7.8m)
      [-22.5, 22.5].forEach((bx) => {
        const balustrade = new THREE.Mesh(new THREE.BoxGeometry(1.2, 7.8, 36.0), cawanBaseMat);
        balustrade.position.set(bx, 3.9, 18.0);
        balustrade.castShadow = true;
        balustrade.receiveShadow = true;
        stairGroup.add(balustrade);
      });

      if (sc.side === 'south') {
        stairGroup.position.set(0, 0, 110);

        // Ceremonial Red Carpet Runner down the South Grand Stairs (10m wide)
        const carpetMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.8 });
        const carpetGoldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.9 });
        for (let s = 0; s < 12; s++) {
          const stepHeight = (s + 1) * 0.583;
          const stepZ = (11 - s) * 3.0 + 1.5;
          const cTread = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.05, 3.0), carpetMat);
          cTread.position.set(0, stepHeight + 0.025, stepZ);
          cTread.receiveShadow = true;
          stairGroup.add(cTread);

          [-5.1, 5.1].forEach((gx) => {
            const gBorder = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 3.0), carpetGoldMat);
            gBorder.position.set(gx, stepHeight + 0.03, stepZ);
            stairGroup.add(gBorder);
          });
        }

        // Colliders for the left and right balustrade walls
        colliders.push({
          type: 'box',
          minX: -23.2, maxX: -21.8,
          minZ: 110, maxZ: 146,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Selatan Kiri'
        });
        colliders.push({
          type: 'box',
          minX: 21.8, maxX: 23.2,
          minZ: 110, maxZ: 146,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Selatan Kanan'
        });
      } else if (sc.side === 'north') {
        stairGroup.position.set(0, 0, -110);
        stairGroup.rotation.y = Math.PI;
        colliders.push({
          type: 'box',
          minX: -23.2, maxX: -21.8,
          minZ: -146, maxZ: -110,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Utara Kiri'
        });
        colliders.push({
          type: 'box',
          minX: 21.8, maxX: 23.2,
          minZ: -146, maxZ: -110,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Utara Kanan'
        });
      } else if (sc.side === 'east') {
        stairGroup.position.set(110, 0, 0);
        stairGroup.rotation.y = Math.PI / 2;
        colliders.push({
          type: 'box',
          minX: 110, maxX: 146,
          minZ: -23.2, maxZ: -21.8,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Timur Kiri'
        });
        colliders.push({
          type: 'box',
          minX: 110, maxX: 146,
          minZ: 21.8, maxZ: 23.2,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Timur Kanan'
        });
      } else if (sc.side === 'west') {
        stairGroup.position.set(-110, 0, 0);
        stairGroup.rotation.y = -Math.PI / 2;
        colliders.push({
          type: 'box',
          minX: -146, maxX: -110,
          minZ: -23.2, maxZ: -21.8,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Barat Kiri'
        });
        colliders.push({
          type: 'box',
          minX: -146, maxX: -110,
          minZ: 21.8, maxZ: 23.2,
          minY: 0, maxY: 8.0,
          isWalkableTop: false,
          name: 'Dinding Pembatas Tangga Barat Kanan'
        });
      }
      monasGroup.add(stairGroup);
    });

    // Solid Box Colliders for 4 Perimeter Marble Walls of Base 1 (220m x 220m x 7m)
    // Flanking the 4 Grand Staircase portals (leaving 44m openings at [-22.5, 22.5])
    const base1WallConfigs = [
      // South Wall (z = 110)
      { minX: -110, maxX: -22.5, minZ: 108.8, maxZ: 111.2, name: 'Dinding Pelataran Bawah Selatan Kiri' },
      { minX: 22.5, maxX: 110, minZ: 108.8, maxZ: 111.2, name: 'Dinding Pelataran Bawah Selatan Kanan' },
      // North Wall (z = -110)
      { minX: -110, maxX: -22.5, minZ: -111.2, maxZ: -108.8, name: 'Dinding Pelataran Bawah Utara Kiri' },
      { minX: 22.5, maxX: 110, minZ: -111.2, maxZ: -108.8, name: 'Dinding Pelataran Bawah Utara Kanan' },
      // East Wall (x = 110)
      { minX: 108.8, maxX: 111.2, minZ: -110, maxZ: -22.5, name: 'Dinding Pelataran Bawah Timur Kiri' },
      { minX: 108.8, maxX: 111.2, minZ: 22.5, maxZ: 110, name: 'Dinding Pelataran Bawah Timur Kanan' },
      // West Wall (x = -110)
      { minX: -111.2, maxX: -108.8, minZ: -110, maxZ: -22.5, name: 'Dinding Pelataran Bawah Barat Kiri' },
      { minX: -111.2, maxX: -108.8, minZ: 22.5, maxZ: 110, name: 'Dinding Pelataran Bawah Barat Kanan' }
    ];
    base1WallConfigs.forEach((wc) => {
      colliders.push({
        type: 'box',
        minX: wc.minX, maxX: wc.maxX,
        minZ: wc.minZ, maxZ: wc.maxZ,
        minY: 0, maxY: 7.5,
        isWalkableTop: false,
        name: wc.name
      });
    });

    // Solid Box Colliders for 4 Perimeter Marble Walls of Base 2 (Upper Cawan Base: 140m x 140m x 22m, y=7 to 29)
    // Leaving only South Entrance portal open at x in [-4.0, 4.0]
    const base2WallConfigs = [
      // North Wall (z = -70)
      { minX: -70.5, maxX: 70.5, minZ: -71.5, maxZ: -68.5, name: 'Dinding Luar Cawan Utara' },
      // East Wall (x = 70)
      { minX: 68.5, maxX: 71.5, minZ: -70.5, maxZ: 70.5, name: 'Dinding Luar Cawan Timur' },
      // West Wall (x = -70)
      { minX: -71.5, maxX: -68.5, minZ: -70.5, maxZ: 70.5, name: 'Dinding Luar Cawan Barat' },
      // South Wall (z = 70) - Left and Right wings flanking portal
      { minX: -70.5, maxX: -4.0, minZ: 68.5, maxZ: 71.5, name: 'Dinding Luar Cawan Selatan Kiri' },
      { minX: 4.0, maxX: 70.5, minZ: 68.5, maxZ: 71.5, name: 'Dinding Luar Cawan Selatan Kanan' },
      // Central Monument Obelisk Shaft Core (x, z in [-11, 11], soaring y=7.0 to 265)
      { minX: -11.0, maxX: 11.0, minZ: -11.0, maxZ: 11.0, name: 'Tiang Inti Tugu Monas' }
    ];
    base2WallConfigs.forEach((wc) => {
      colliders.push({
        type: 'box',
        minX: wc.minX, maxX: wc.maxX,
        minZ: wc.minZ, maxZ: wc.maxZ,
        minY: 7.0, maxY: wc.name.includes('Tiang') ? 265.0 : 29.5,
        isWalkableTop: false,
        name: wc.name
      });
    });

    // C. Upper Terrace (Museum Cawan Base: 140m x 140m x 22m)
    // Multi-material: Top terrace surface uses robloxPlazaMat!
    const base2Materials = [
      cawanBaseMat,
      cawanBaseMat,
      robloxPlazaMat, // Top terrace of Base 2
      cawanBaseMat,
      cawanBaseMat,
      cawanBaseMat
    ];
    const base2 = new THREE.Mesh(new THREE.BoxGeometry(140, 22, 140), base2Materials);
    base2.position.y = 18;
    base2.castShadow = true;
    base2.receiveShadow = true;
    monasGroup.add(base2);

    // Andesite plinth around base of Base 2 with historical relief texture
    const andesitePlinthMat = new THREE.MeshStandardMaterial({
      map: andesiteReliefTex,
      roughness: 0.85,
      metalness: 0.15
    });
    const base2Plinth = new THREE.Mesh(
      new THREE.BoxGeometry(142, 1.6, 142),
      andesitePlinthMat
    );
    base2Plinth.position.y = 7.8;
    base2Plinth.castShadow = true;
    monasGroup.add(base2Plinth);

    // Cornice Moulding Ledge at top of Base 2 (y = 28.5)
    const base2Cornice = new THREE.Mesh(
      new THREE.BoxGeometry(143, 1.2, 143),
      bronzeMat
    );
    base2Cornice.position.y = 28.5;
    base2Cornice.castShadow = true;
    monasGroup.add(base2Cornice);

    // Historical Bronze Bas-Relief Murals along Cawan Exterior (Depicting Nusantara history)
    const reliefPanelMat = new THREE.MeshStandardMaterial({
      color: 0x92400e,
      roughness: 0.35,
      metalness: 0.75
    });
    const reliefConfigs = [
      { x: 0, z: 70.5, rotY: 0, w: 126 },
      { x: 0, z: -70.5, rotY: Math.PI, w: 126 },
      { x: 70.5, z: 0, rotY: Math.PI / 2, w: 126 },
      { x: -70.5, z: 0, rotY: -Math.PI / 2, w: 126 }
    ];
    reliefConfigs.forEach((rc) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(rc.w, 5.5, 0.4), reliefPanelMat);
      panel.position.set(rc.x, 13.5, rc.z);
      panel.rotation.y = rc.rotY;
      panel.castShadow = true;
      monasGroup.add(panel);
    });

    // Ceremonial Red Carpet Runner along South Terrace to Entrance Portal (from z=110 to z=71)
    const terraceCarpet = new THREE.Mesh(
      new THREE.BoxGeometry(10.0, 0.04, 38),
      new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.8 })
    );
    terraceCarpet.position.set(0, 7.02, 90);
    monasGroup.add(terraceCarpet);

    // Monumental South Entrance Portal (Ceremonial Double Bronze Doors with Relief Inlays & Golden Pediment)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0, 70.8);

    // Stepped Outer Bronze Architrave Frame (22m wide x 15.5m high)
    const pArchPillarGeo = new THREE.BoxGeometry(3.0, 15.5, 2.8);
    const portalOuterArchL = new THREE.Mesh(pArchPillarGeo, bronzeMat);
    portalOuterArchL.position.set(-9.5, 14.5, 0);
    portalOuterArchL.castShadow = true;
    portalGroup.add(portalOuterArchL);

    const portalOuterArchR = new THREE.Mesh(pArchPillarGeo, bronzeMat);
    portalOuterArchR.position.set(9.5, 14.5, 0);
    portalOuterArchR.castShadow = true;
    portalGroup.add(portalOuterArchR);

    const portalOuterArchTop = new THREE.Mesh(new THREE.BoxGeometry(22.0, 3.2, 2.8), bronzeMat);
    portalOuterArchTop.position.set(0, 20.65, 0);
    portalOuterArchTop.castShadow = true;
    portalGroup.add(portalOuterArchTop);

    // Inner Polished Brass Moulding Frame (16m wide x 12.2m high)
    const brassFrameMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.85 });
    const pBrassPillarGeo = new THREE.BoxGeometry(1.2, 12.5, 2.9);
    const portalInnerArchL = new THREE.Mesh(pBrassPillarGeo, brassFrameMat);
    portalInnerArchL.position.set(-7.5, 13.0, 0.05);
    portalGroup.add(portalInnerArchL);

    const portalInnerArchR = new THREE.Mesh(pBrassPillarGeo, brassFrameMat);
    portalInnerArchR.position.set(7.5, 13.0, 0.05);
    portalGroup.add(portalInnerArchR);

    const portalInnerArchTop = new THREE.Mesh(new THREE.BoxGeometry(16.2, 1.4, 2.9), brassFrameMat);
    portalInnerArchTop.position.set(0, 18.55, 0.05);
    portalGroup.add(portalInnerArchTop);

    // Flanking Fluted Andesite Columns with Stone Bases
    [-9.5, 9.5].forEach((colX) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 14.0, 16), andesiteMat);
      col.position.set(colX, 13.5, 1.8);
      col.castShadow = true;
      portalGroup.add(col);

      // Warm Welcoming Flame Torch Sconce on Pillar
      const sconceArm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 0.8), bronzeMat);
      sconceArm.position.set(colX, 13.0, 2.6);
      portalGroup.add(sconceArm);

      const sconceTorch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.18, 0.7, 8),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.5, metalness: 0.7 })
      );
      sconceTorch.position.set(colX, 13.3, 3.0);
      portalGroup.add(sconceTorch);

      const sconceFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.25, 0.6, 8),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      sconceFlame.position.set(colX, 13.8, 3.0);
      portalGroup.add(sconceFlame);

      const sLight = new THREE.PointLight(0xf59e0b, 1.4, 14.0);
      sLight.position.set(colX, 14.0, 3.2);
      portalGroup.add(sLight);
    });

    // High-Res Textured Ceremonial Bronze Doors (Left & Right Leaves, Ajar at 15 degrees)
    const bronzeDoorTex = GtaWorldBuilder.createBronzePortalDoorTexture();
    const bronzeDoorMat = new THREE.MeshStandardMaterial({
      map: bronzeDoorTex,
      roughness: 0.42,
      metalness: 0.68
    });

    const doorLeafW = 7.0;
    const doorLeafH = 11.2;
    const doorLeafD = 0.45;

    // Outer Architrave Frame around Entrance Doors
    const doorFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.6 });
    const dFrameTop = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.8, 0.7), doorFrameMat);
    dFrameTop.position.set(0, 18.2, 1.3);
    portalGroup.add(dFrameTop);

    const dFrameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.8, 11.6, 0.7), doorFrameMat);
    dFrameLeft.position.set(-7.4, 12.4, 1.3);
    portalGroup.add(dFrameLeft);

    const dFrameRight = new THREE.Mesh(new THREE.BoxGeometry(0.8, 11.6, 0.7), doorFrameMat);
    dFrameRight.position.set(7.4, 12.4, 1.3);
    portalGroup.add(dFrameRight);

    // Left Door Leaf (Hinged at x = -7.0, swung inward 15 degrees)
    const leftDoorGroup = new THREE.Group();
    leftDoorGroup.position.set(-7.0, 7.0, 1.5);
    leftDoorGroup.rotation.y = 0.28;
    const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(doorLeafW, doorLeafH, doorLeafD), bronzeDoorMat);
    leftDoor.position.set(doorLeafW / 2, doorLeafH / 2, 0);
    leftDoor.castShadow = true;
    leftDoorGroup.add(leftDoor);

    // Classical Recessed 3-Tier Door Panels (Left Leaf)
    [2.2, 5.6, 9.0].forEach((py) => {
      const pBox = new THREE.Mesh(
        new THREE.BoxGeometry(doorLeafW - 1.6, 2.6, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x3d200e, roughness: 0.6, metalness: 0.4 })
      );
      pBox.position.set(doorLeafW / 2, py, 0.26);
      leftDoorGroup.add(pBox);

      const pBevel = new THREE.Mesh(
        new THREE.BoxGeometry(doorLeafW - 2.0, 2.2, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.45, metalness: 0.5 })
      );
      pBevel.position.set(doorLeafW / 2, py, 0.31);
      leftDoorGroup.add(pBevel);
    });

    // Center Meeting Stile Astragal & Divider Seam (Left Door Inner Lip)
    const astragalL = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, doorLeafH, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.3 })
    );
    astragalL.position.set(doorLeafW - 0.12, doorLeafH / 2, 0.26);
    leftDoorGroup.add(astragalL);

    // 3D Brass Vertical Bar Pull Handle (Left Door)
    const handleBarL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 })
    );
    handleBarL.position.set(doorLeafW - 0.7, doorLeafH / 2, 0.38);
    leftDoorGroup.add(handleBarL);
    portalGroup.add(leftDoorGroup);

    // Right Door Leaf (Hinged at x = 7.0, swung inward -15 degrees)
    const rightDoorGroup = new THREE.Group();
    rightDoorGroup.position.set(7.0, 7.0, 1.5);
    rightDoorGroup.rotation.y = -0.28;
    const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(doorLeafW, doorLeafH, doorLeafD), bronzeDoorMat);
    rightDoor.position.set(-doorLeafW / 2, doorLeafH / 2, 0);
    rightDoor.castShadow = true;
    rightDoorGroup.add(rightDoor);

    // Classical Recessed 3-Tier Door Panels (Right Leaf)
    [2.2, 5.6, 9.0].forEach((py) => {
      const pBox = new THREE.Mesh(
        new THREE.BoxGeometry(doorLeafW - 1.6, 2.6, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x3d200e, roughness: 0.6, metalness: 0.4 })
      );
      pBox.position.set(-doorLeafW / 2, py, 0.26);
      rightDoorGroup.add(pBox);

      const pBevel = new THREE.Mesh(
        new THREE.BoxGeometry(doorLeafW - 2.0, 2.2, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.45, metalness: 0.5 })
      );
      pBevel.position.set(-doorLeafW / 2, py, 0.31);
      rightDoorGroup.add(pBevel);
    });

    // Center Meeting Stile Astragal & Divider Seam (Right Door Inner Lip)
    const astragalR = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, doorLeafH, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.3 })
    );
    astragalR.position.set(-doorLeafW + 0.12, doorLeafH / 2, 0.26);
    rightDoorGroup.add(astragalR);

    // 3D Brass Vertical Bar Pull Handle (Right Door)
    const handleBarR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 2.6, 12),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 })
    );
    handleBarR.position.set(-doorLeafW + 0.7, doorLeafH / 2, 0.38);
    rightDoorGroup.add(handleBarR);
    portalGroup.add(rightDoorGroup);

    // Warm Interior Golden Spill Light shining through the open portal onto the red carpet
    const portalSpillLight = new THREE.PointLight(0xfbbf24, 1.9, 22.0);
    portalSpillLight.position.set(0, 11.5, 1.8);
    portalGroup.add(portalSpillLight);

    // Inscribed Polished Golden Pediment Plaque above Doors
    const pPedCanvas = document.createElement('canvas');
    pPedCanvas.width = 1024;
    pPedCanvas.height = 140;
    const ppCtx = pPedCanvas.getContext('2d');
    if (ppCtx) {
      ppCtx.fillStyle = '#0f172a';
      ppCtx.fillRect(0, 0, 1024, 140);
      ppCtx.strokeStyle = '#f59e0b';
      ppCtx.lineWidth = 6;
      ppCtx.strokeRect(6, 6, 1012, 128);
      ppCtx.fillStyle = '#fbbf24';
      ppCtx.font = 'bold 44px "Times New Roman", Georgia, serif';
      ppCtx.textAlign = 'center';
      ppCtx.textBaseline = 'middle';
      ppCtx.fillText('PINTU MASUK UTAMA RUANG KEMERDEKAAN', 512, 70);
    }
    const pPedTex = new THREE.CanvasTexture(pPedCanvas);
    const pPedSign = new THREE.Mesh(
      new THREE.PlaneGeometry(15.0, 2.0),
      new THREE.MeshBasicMaterial({ map: pPedTex })
    );
    pPedSign.position.set(0, 19.8, 1.8);
    portalGroup.add(pPedSign);

    // Ceremonial Brass Stanchion Posts & Velvet Red Ropes flanking the Red Carpet
    [-5.5, 5.5].forEach((sx) => {
      [76, 82, 88, 94].forEach((sz) => {
        const stanchion = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.12, 1.15, 12),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
        );
        stanchion.position.set(sx, 7.58, sz);
        stanchion.castShadow = true;
        monasGroup.add(stanchion);

        const stanchionBall = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
        );
        stanchionBall.position.set(sx, 8.2, sz);
        monasGroup.add(stanchionBall);
      });

      // Velvet rope
      const rope = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 18.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.8 })
      );
      rope.position.set(sx, 7.95, 85);
      rope.rotateX(Math.PI / 2);
      monasGroup.add(rope);
    });

    // Golden Garuda Pancasila Crest above Entrance Portal
    const garudaEmblem = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.3, 16), goldMat);
    garudaEmblem.rotateX(Math.PI / 2);
    garudaEmblem.position.set(0, 22.2, 1.9);
    portalGroup.add(garudaEmblem);

    // Interactive Trigger Beacon
    const portalBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, fog: false })
    );
    portalBeacon.position.set(0, 11.5, 2.4);
    portalGroup.add(portalBeacon);

    monasGroup.add(portalGroup);

    // D. Colossal Inverted Cawan Cup (76m diameter, 20m high)
    const cawanCup = new THREE.Mesh(new THREE.CylinderGeometry(44, 30, 20, 32), cawanBaseMat);
    cawanCup.position.y = 39;
    cawanCup.castShadow = true;
    cawanCup.receiveShadow = true;
    monasGroup.add(cawanCup);

    // D1. Ambient Occlusion Underside Shadow Collar
    const aoUnderside = new THREE.Mesh(
      new THREE.CylinderGeometry(43.9, 30.2, 1.4, 32),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95, metalness: 0.1 })
    );
    aoUnderside.position.y = 29.5;
    aoUnderside.castShadow = true;
    monasGroup.add(aoUnderside);

    // D3. Bronze & Gold Architectural Cornice Mouldings around Cawan rim & waist
    const rimMoulding = new THREE.Mesh(new THREE.CylinderGeometry(44.5, 44.2, 1.0, 32), bronzeMat);
    rimMoulding.position.y = 49.0;
    rimMoulding.castShadow = true;
    monasGroup.add(rimMoulding);

    const midMoulding = new THREE.Mesh(new THREE.CylinderGeometry(37.2, 37.0, 0.8, 32), bronzeMat);
    midMoulding.position.y = 39.0;
    midMoulding.castShadow = true;
    monasGroup.add(midMoulding);

    // E. Towering Marble Obelisk Shaft (Majestically Heightened: 216m tall, soaring to y = 265m!)
    // Perfectly proportioned so the Golden Flame towers high and remains fully visible from the ground!
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 12.0, 216, 4), shaftMat);
    shaft.position.y = 157.0;
    shaft.rotation.y = Math.PI / 4;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    monasGroup.add(shaft);

    // E1. Stepped Marble Pedestal Plinth Collar
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.40, metalness: 0.15 });
    const plinth1 = new THREE.Mesh(new THREE.BoxGeometry(20, 2.5, 20), plinthMat);
    plinth1.position.y = 50.0;
    plinth1.castShadow = true;
    monasGroup.add(plinth1);

    // E2. Vertical Chamfer Corner Ribs (Heightened 216m up to y = 265m)
    const cornerAngles = [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4];
    cornerAngles.forEach((ang) => {
      const ribGeo = new THREE.CylinderGeometry(0.5, 0.9, 216, 6);
      const ribMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45, metalness: 0.2 });
      const rib = new THREE.Mesh(ribGeo, ribMat);
      rib.position.set(Math.cos(ang) * 7.2, 157.0, Math.sin(ang) * 7.2);
      rib.rotation.y = ang;
      rib.castShadow = true;
      monasGroup.add(rib);
    });

    // ========================================================================
    // F. MAJESTIC 27M x 27M OBSERVATION DECK AT 265M (BALKON PUNCAK MONAS)
    // Sized to 27m x 27m (half of former 54m) for authentic architectural proportion!
    // Non-slip granite deck, 1.8m safety balustrades, 4 cantilevered glass-floor lookouts,
    // 8 high-power binoculars, horizon plaques, central elevator pavilion, and golden flame saucer!
    // ========================================================================
    const peakDeckGroup = new THREE.Group();

    // 1. 27m x 27m non-slip granite deck platform (Surface at y = 265.0m)
    // High-contrast 2048x2048 luxury andesite & Carrara marble pavers, 4 Concourse Rosettes, brass inlays, and bump map!
    const peakDeckTex = this.createPeakDeckTileTexture();
    const peakDeckBump = this.createPeakDeckBumpTexture();
    const peakDeckMat = new THREE.MeshStandardMaterial({
      map: peakDeckTex,
      bumpMap: peakDeckBump,
      bumpScale: 0.22,
      roughness: 0.32,
      metalness: 0.28
    });
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0x090d16, // Deep charcoal slate granite core
      roughness: 0.7,
      metalness: 0.15
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(27, 3.0, 27), deckMat);
    deck.position.y = 263.5;
    deck.receiveShadow = true;
    peakDeckGroup.add(deck);

    // Explicit top surface plate with 1:1 UV mapping (ensures 4 concourse rosettes & caution borders are 100% visible and razor sharp)
    const deckSurfacePlate = new THREE.Mesh(
      new THREE.PlaneGeometry(27, 27),
      peakDeckMat
    );
    deckSurfacePlate.rotateX(-Math.PI / 2);
    deckSurfacePlate.position.y = 265.03;
    deckSurfacePlate.receiveShadow = true;
    peakDeckGroup.add(deckSurfacePlate);

    // Polished bronze edge fascia band around deck
    const deckFasciaMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.25 });
    const deckFascia = new THREE.Mesh(new THREE.BoxGeometry(27.4, 0.6, 27.4), deckFasciaMat);
    deckFascia.position.y = 264.8;
    peakDeckGroup.add(deckFascia);

    // 2. Perimeter Glass Balustrade (1.8m high) around all 27m edges
    const railingPostMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.9, roughness: 0.2 });
    const railingGlassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      roughness: 0.08,
      metalness: 0.1
    });
    const handrailMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.95, roughness: 0.15 });

    // Build safety railing along 4 sides of the 27m platform (edges at ±13.5m)
    const railingSides = [
      { x: 0, z: 13.5, isX: true, len: 27 },
      { x: 0, z: -13.5, isX: true, len: 27 },
      { x: 13.5, z: 0, isX: false, len: 27 },
      { x: -13.5, z: 0, isX: false, len: 27 }
    ];

    railingSides.forEach((side) => {
      // Glass infill panels
      const glassPanel = new THREE.Mesh(
        new THREE.BoxGeometry(side.isX ? side.len : 0.12, 1.6, side.isX ? 0.12 : side.len),
        railingGlassMat
      );
      glassPanel.position.set(side.x, 265.8, side.z);
      peakDeckGroup.add(glassPanel);

      // Bronze Top Handrail
      const handrail = new THREE.Mesh(
        new THREE.BoxGeometry(side.isX ? side.len : 0.25, 0.12, side.isX ? 0.25 : side.len),
        handrailMat
      );
      handrail.position.set(side.x, 266.6, side.z);
      peakDeckGroup.add(handrail);

      // Titanium vertical posts every 3.0m
      const numPosts = Math.floor(side.len / 3.0);
      for (let p = -numPosts / 2; p <= numPosts / 2; p++) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.7, 8), railingPostMat);
        const px = side.isX ? side.x + p * 3.0 : side.x;
        const pz = side.isX ? side.z : side.z + p * 3.0;
        post.position.set(px, 265.85, pz);
        peakDeckGroup.add(post);
      }
    });

    // 3. 4 Cantilevered Glass-Floor Lookouts (7m wide x 2.8m projection) jutting out on N, S, E, W
    const glassFloorMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.55,
      roughness: 0.05,
      metalness: 0.1
    });

    const cantileverLookouts = [
      { x: 0, z: 14.9, w: 7.0, d: 2.8, title: 'South Lookout' },
      { x: 0, z: -14.9, w: 7.0, d: 2.8, title: 'North Lookout' },
      { x: 14.9, z: 0, w: 2.8, d: 7.0, title: 'East Lookout' },
      { x: -14.9, z: 0, w: 2.8, d: 7.0, title: 'West Lookout' }
    ];

    cantileverLookouts.forEach((cl) => {
      // Glass floor plate
      const gFloor = new THREE.Mesh(new THREE.BoxGeometry(cl.w, 0.25, cl.d), glassFloorMat);
      gFloor.position.set(cl.x, 264.9, cl.z);
      peakDeckGroup.add(gFloor);

      // Steel support beams underneath
      const isXLong = cl.w > cl.d;
      const beamMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9 });
      const beamL = new THREE.Mesh(new THREE.BoxGeometry(isXLong ? 0.25 : cl.w, 0.7, isXLong ? cl.d : 0.25), beamMat);
      beamL.position.set(isXLong ? cl.x - cl.w / 2 + 0.25 : cl.x, 264.3, isXLong ? cl.z : cl.z - cl.d / 2 + 0.25);
      peakDeckGroup.add(beamL);
      const beamR = new THREE.Mesh(new THREE.BoxGeometry(isXLong ? 0.25 : cl.w, 0.7, isXLong ? cl.d : 0.25), beamMat);
      beamR.position.set(isXLong ? cl.x + cl.w / 2 - 0.25 : cl.x, 264.3, isXLong ? cl.z : cl.z + cl.d / 2 - 0.25);
      peakDeckGroup.add(beamR);
    });

    // 4. Directional Viewpoint Orientation Plaques mounted on the handrails
    const createPlaqueTexture = (text: string): THREE.CanvasTexture => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 64;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 512, 64);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, 508, 60);
        ctx.fillStyle = '#fef08a';
        ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 256, 32);
      }
      return new THREE.CanvasTexture(c);
    };

    const plaquesData = [
      { text: '▼ SUDIRMAN-THAMRIN & BUNDARAN HI', x: 0, z: 13.35, rotY: 0 },
      { text: '▲ KOTA TUA & TELUK JAKARTA (LAUT JAWA)', x: 0, z: -13.35, rotY: Math.PI },
      { text: '► STASIUN GAMBIR & MASJID ISTIQLAL', x: 13.35, z: 0, rotY: -Math.PI / 2 },
      { text: '◄ MUSEUM NASIONAL & BANK INDONESIA', x: -13.35, z: 0, rotY: Math.PI / 2 }
    ];

    plaquesData.forEach((pq) => {
      const pMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.8, 0.7),
        new THREE.MeshBasicMaterial({ map: createPlaqueTexture(pq.text) })
      );
      pMesh.position.set(pq.x, 266.65, pq.z);
      pMesh.rotation.y = pq.rotY;
      peakDeckGroup.add(pMesh);
    });

    // 5. 8 High-Power Observation Binoculars (Pairs on all 4 Viewing concourses)
    const binoStandMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.3 });
    const binoBrassMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.95, roughness: 0.15 });

    const binoCoords = [
      { x: -7, z: 11.5, rotY: 0 }, { x: 7, z: 11.5, rotY: 0 },
      { x: -7, z: -11.5, rotY: Math.PI }, { x: 7, z: -11.5, rotY: Math.PI },
      { x: 11.5, z: -7, rotY: Math.PI / 2 }, { x: 11.5, z: 7, rotY: Math.PI / 2 },
      { x: -11.5, z: -7, rotY: -Math.PI / 2 }, { x: -11.5, z: 7, rotY: -Math.PI / 2 }
    ];

    binoCoords.forEach((bc) => {
      const bGroup = new THREE.Group();
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.3, 12), binoStandMat);
      ped.position.y = 0.65;
      bGroup.add(ped);

      const barrelL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.9, 10), binoBrassMat);
      barrelL.rotateX(Math.PI / 2);
      barrelL.position.set(-0.16, 1.45, 0);
      bGroup.add(barrelL);

      const barrelR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.9, 10), binoBrassMat);
      barrelR.rotateX(Math.PI / 2);
      barrelR.position.set(0.16, 1.45, 0);
      bGroup.add(barrelR);

      bGroup.position.set(bc.x, 265.0, bc.z);
      bGroup.rotation.y = bc.rotY;
      peakDeckGroup.add(bGroup);
    });

    // 6. Central 8m x 8m Elevator & Stair Pavilion (Scaled to fit 27m deck)
    const elevPavilionMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
    const elevGlassMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.6, roughness: 0.1 });

    const pavilion = new THREE.Mesh(new THREE.BoxGeometry(8.0, 5.5, 8.0), elevPavilionMat);
    pavilion.position.set(0, 267.75, 0);
    peakDeckGroup.add(pavilion);

    // Architectural Bronze Roof Cornice Overhang (9.2m x 9.2m x 0.45m)
    const roofCorniceMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.85, roughness: 0.25 });
    const roofCornice = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.5, 9.0), roofCorniceMat);
    roofCornice.position.set(0, 270.6, 0);
    peakDeckGroup.add(roofCornice);

    // Pulsing Red Aviation Obstruction Safety Beacon on Pavilion Roof
    const beaconStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.4, 8),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9 })
    );
    beaconStem.position.set(0, 271.5, 0);
    peakDeckGroup.add(beaconStem);

    const redBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    redBeacon.position.set(0, 272.3, 0);
    peakDeckGroup.add(redBeacon);

    // Architectural Tinted Glass Observation Windows & Direction Landmark Guides on North, East, West Faces
    const pWindowMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.75
    });

    const windowMullionMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.2 });

    const pavilionSides = [
      { name: 'North', x: 0, z: -4.05, rotY: Math.PI, sign: '▲ KOTA TUA & TELUK JAKARTA (LAUT JAWA)' },
      { name: 'East', x: 4.05, z: 0, rotY: -Math.PI / 2, sign: '► STASIUN GAMBIR & MASJID ISTIQLAL' },
      { name: 'West', x: -4.05, z: 0, rotY: Math.PI / 2, sign: '◄ MUSEUM NASIONAL & BANK INDONESIA' }
    ];

    pavilionSides.forEach((ps) => {
      // Large panoramic glass window
      const win = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.8), pWindowMat);
      win.position.set(ps.x, 267.8, ps.z);
      win.rotation.y = ps.rotY;
      peakDeckGroup.add(win);

      // Window Frame & Cross Mullions
      const frame = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.0, 0.15), windowMullionMat);
      frame.position.set(ps.x, 267.8, ps.z);
      frame.rotation.y = ps.rotY;
      peakDeckGroup.add(frame);

      // Orientation Landmark Sign above window
      const sCanvas = document.createElement('canvas');
      sCanvas.width = 512;
      sCanvas.height = 80;
      const sCtx = sCanvas.getContext('2d');
      if (sCtx) {
        sCtx.fillStyle = '#09090b';
        sCtx.fillRect(0, 0, 512, 80);
        sCtx.strokeStyle = '#f59e0b';
        sCtx.lineWidth = 4;
        sCtx.strokeRect(2, 2, 508, 76);
        sCtx.fillStyle = '#fef08a';
        sCtx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
        sCtx.textAlign = 'center';
        sCtx.textBaseline = 'middle';
        sCtx.fillText(ps.sign, 256, 40);
      }
      const sTex = new THREE.CanvasTexture(sCanvas);
      const sMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.75), new THREE.MeshBasicMaterial({ map: sTex }));
      sMesh.position.set(ps.x + (ps.x !== 0 ? (ps.x > 0 ? 0.1 : -0.1) : 0), 269.8, ps.z + (ps.z !== 0 ? (ps.z > 0 ? 0.1 : -0.1) : 0));
      sMesh.rotation.y = ps.rotY;
      peakDeckGroup.add(sMesh);
    });

    // Real High-Tech Observation Elevator Doors on South face of pavilion
    const elevDoorTex = GtaWorldBuilder.createElevatorDoorTexture();
    const elevDoorMat = new THREE.MeshStandardMaterial({
      map: elevDoorTex,
      roughness: 0.35,
      metalness: 0.85
    });

    // Recessed Satin Steel Door Frame Architrave (4.4m wide x 4.2m high)
    const elevFrame = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 4.2, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.8 })
    );
    elevFrame.position.set(0, 267.1, 4.15);
    peakDeckGroup.add(elevFrame);

    // Left and Right Sliding Elevator Doors (With Clear Center Dividing Seam)
    [-0.95, 0.95].forEach((edx) => {
      const eDoor = new THREE.Mesh(new THREE.BoxGeometry(1.82, 3.7, 0.12), elevDoorMat);
      eDoor.position.set(edx, 266.85, 4.25);
      eDoor.castShadow = true;
      peakDeckGroup.add(eDoor);
    });

    const pCenterSeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 3.7, 0.15),
      new THREE.MeshBasicMaterial({ color: 0x09090b })
    );
    pCenterSeam.position.set(0, 266.85, 4.26);
    peakDeckGroup.add(pCenterSeam);

    // Stainless Steel Elevator Call Station Pillar (Mounted on Right Wall)
    const callPillarMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9, roughness: 0.25 });
    const callPillar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.4, 0.15), callPillarMat);
    callPillar.position.set(2.6, 266.6, 4.18);
    peakDeckGroup.add(callPillar);

    // Glowing Elevator Call Button (Green LED ring)
    const callButton = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12),
      new THREE.MeshBasicMaterial({ color: 0x22c55e })
    );
    callButton.rotateX(Math.PI / 2);
    callButton.position.set(2.6, 266.7, 4.26);
    peakDeckGroup.add(callButton);

    // Digital LED Marquee Indicator Display above doors: "▼ LIFT CEPAT KE MUSEUM & LT. DASAR"
    const pElevCanvas = document.createElement('canvas');
    pElevCanvas.width = 1024;
    pElevCanvas.height = 140;
    const peCtx = pElevCanvas.getContext('2d');
    if (peCtx) {
      peCtx.fillStyle = '#020617';
      peCtx.fillRect(0, 0, 1024, 140);
      peCtx.strokeStyle = '#d97706';
      peCtx.lineWidth = 6;
      peCtx.strokeRect(4, 4, 1016, 132);
      peCtx.fillStyle = '#22c55e';
      peCtx.font = 'bold 36px monospace';
      peCtx.fillText('▼▼', 60, 78);
      peCtx.fillText('▼▼', 910, 78);
      peCtx.fillStyle = '#f59e0b';
      peCtx.font = 'bold 40px "Segoe UI", Arial, sans-serif';
      peCtx.textAlign = 'center';
      peCtx.textBaseline = 'middle';
      peCtx.fillText('▼ LIFT CEPAT KE MUSEUM MONAS (LT. DASAR) ▼', 512, 70);
    }
    const pElevTex = new THREE.CanvasTexture(pElevCanvas);
    const pElevSign = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.95),
      new THREE.MeshBasicMaterial({ map: pElevTex })
    );
    pElevSign.position.set(0, 269.45, 4.28);
    peakDeckGroup.add(pElevSign);

    // Safety Floor Threshold Strip (Tactile Grip)
    const sillMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5, metalness: 0.6 });
    const elevSill = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.06, 0.5), sillMat);
    elevSill.position.set(0, 265.03, 4.3);
    peakDeckGroup.add(elevSill);

    monasGroup.add(peakDeckGroup);

    // 7. Raised Golden Flame Saucer (Proportionally sized to 8.5m radius, elevated to y = 278m)
    const flameSaucer = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 5.5, 4.0, 24), cawanBaseMat);
    flameSaucer.position.y = 278.0;
    monasGroup.add(flameSaucer);

    // Golden Saucer Rim Moulding
    const saucerRim = new THREE.Mesh(new THREE.CylinderGeometry(8.9, 8.7, 0.7, 24), bronzeMat);
    saucerRim.position.y = 280.0;
    monasGroup.add(saucerRim);

    // 8. Colossal Golden Flame (Lidah Api Emas 36m soaring from y = 282m up to y = 318m!)
    // Majestic golden flame soaring high into the sky, fully visible and beautifully proportioned with the 27m balcony!
    const flame = new THREE.Mesh(new THREE.ConeGeometry(6.5, 36, 32), flameGoldMat);
    flame.position.y = 300.0;
    flame.castShadow = true;
    monasGroup.add(flame);

    const flameLight = new THREE.PointLight(0xf59e0b, 3.5, 80);
    flameLight.position.set(0, 302.0, 0);
    monasGroup.add(flameLight);

    parkWorldGroup.add(monasGroup);

    // Register Balustrade Box Colliders around the 27m Peak Deck (Prevents player falling off edge!)
    colliders.push({
      type: 'box',
      minX: -14, maxX: 14,
      minZ: 13.0, maxZ: 14.0,
      minY: 264, maxY: 272,
      isWalkableTop: false,
      name: 'Pagar Pengaman Puncak Selatan'
    });
    colliders.push({
      type: 'box',
      minX: -14, maxX: 14,
      minZ: -14.0, maxZ: -13.0,
      minY: 264, maxY: 272,
      isWalkableTop: false,
      name: 'Pagar Pengaman Puncak Utara'
    });
    colliders.push({
      type: 'box',
      minX: 13.0, maxX: 14.0,
      minZ: -14, maxZ: 14,
      minY: 264, maxY: 272,
      isWalkableTop: false,
      name: 'Pagar Pengaman Puncak Timur'
    });
    colliders.push({
      type: 'box',
      minX: -14.0, maxX: -13.0,
      minZ: -14, maxZ: 14,
      minY: 264, maxY: 272,
      isWalkableTop: false,
      name: 'Pagar Pengaman Puncak Barat'
    });

    // Central Elevator Pavilion Collider on Peak Deck
    colliders.push({
      type: 'box',
      minX: -4.2, maxX: 4.2,
      minZ: -4.2, maxZ: 3.9,
      minY: 264, maxY: 275,
      isWalkableTop: false,
      name: 'Paviliun Lift Puncak Monas'
    });

    // 28-Meter Grand Merah Putih National Flag Pole (Relocated to South Lawn z = 175)
    const flagPoleGroup = new THREE.Group();
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.1 });
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.30, 32, 16), poleMat);
    flagPole.position.y = 16.0;
    flagPole.castShadow = true;
    flagPoleGroup.add(flagPole);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 12), goldMat);
    finial.position.y = 32.3;
    flagPoleGroup.add(finial);

    const flagCanvas = document.createElement('canvas');
    flagCanvas.width = 256;
    flagCanvas.height = 170;
    const fctx = flagCanvas.getContext('2d');
    if (fctx) {
      fctx.fillStyle = '#dc2626'; // Vibrant Merah Indonesia
      fctx.fillRect(0, 0, 256, 85);
      fctx.fillStyle = '#ffffff'; // Putih Suci
      fctx.fillRect(0, 85, 256, 85);
    }
    const flagTex = new THREE.CanvasTexture(flagCanvas);
    const flagMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 4.2),
      new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.7 })
    );
    flagMesh.position.set(3.3, 29.5, 0);
    flagPoleGroup.add(flagMesh);

    const flagBase = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.5, 1.4, 16), andesiteMat);
    flagBase.position.y = 0.7;
    flagPoleGroup.add(flagBase);

    flagPoleGroup.position.set(0, 0, 175);
    parkWorldGroup.add(flagPoleGroup);

    colliders.push({
      type: 'circle',
      x: 0,
      z: 175,
      radius: 3.2,
      minY: 0,
      maxY: 32.0,
      isWalkableTop: false,
      name: 'Tiang Bendera Pusaka Merah Putih'
    });

    // 4 Royal Promenade Fountains flanking the South Lawn (leaving central corridor completely open!)
    const buildPromenadeFountain = (fx: number, fz: number) => {
      const fGroup = new THREE.Group();
      const basinMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 });
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7.2, 1.2, 24), basinMat);
      basin.position.y = 0.6;
      basin.castShadow = true;
      fGroup.add(basin);

      const waterMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.05,
        metalness: 0.2,
        transparent: true,
        opacity: 0.85
      });
      const water = new THREE.Mesh(new THREE.CylinderGeometry(6.0, 6.0, 0.15, 24), waterMat);
      water.position.y = 1.05;
      fGroup.add(water);

      const centerPed = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.2, 2.0, 16), basinMat);
      centerPed.position.y = 1.6;
      fGroup.add(centerPed);

      const jet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 1.1, 4.0, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      jet.position.y = 3.8;
      fGroup.add(jet);

      fGroup.position.set(fx, 0, fz);
      parkWorldGroup.add(fGroup);

      colliders.push({
        type: 'circle',
        x: fx,
        z: fz,
        radius: 7.0,
        minY: 0,
        maxY: 2.2,
        isWalkableTop: false,
        name: 'Air Mancur Halaman Monas'
      });
    };

    buildPromenadeFountain(-65, 200);
    buildPromenadeFountain(65, 200);
    buildPromenadeFountain(-65, 250);
    buildPromenadeFountain(65, 250);

    // Colliders for Monas Base 1 & Base 2 (Scaled 220m & 140m)
    // NOTE: Pelataran Bawah Monas floor (y=7.0) is handled seamlessly by GtaPhysics.getGroundY.
    // We DO NOT add a 220x220m solid box collider, ensuring all 4 Grand Staircases are 100% climbable without any invisible walls!

    colliders.push({
      type: 'box',
      minX: -70,
      maxX: 70,
      minZ: -70,
      maxZ: 70,
      minY: 7.0,
      maxY: 29.0,
      isWalkableTop: false,
      name: 'Dinding Museum Cawan Monas'
    });

    // Solid Balustrade Colliders along perimeter of Base 1 Terrace (220m x 220m at y = 7.0 - 9.0)
    // Leaves 44m opening in center of each side for the 4 grand staircases
    // South side (z = 109.5) leaving generous 49m stair opening x in [-24.5, 24.5] for zero collision snags
    colliders.push({ type: 'box', minX: -110, maxX: -24.5, minZ: 108.5, maxZ: 110.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Selatan Kiri' });
    colliders.push({ type: 'box', minX: 24.5, maxX: 110, minZ: 108.5, maxZ: 110.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Selatan Kanan' });
    // North side (z = -109.5) leaving generous 49m stair opening x in [-24.5, 24.5]
    colliders.push({ type: 'box', minX: -110, maxX: -24.5, minZ: -110.5, maxZ: -108.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Utara Kiri' });
    colliders.push({ type: 'box', minX: 24.5, maxX: 110, minZ: -110.5, maxZ: -108.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Utara Kanan' });
    // East side (x = 109.5) leaving generous 49m stair opening z in [-24.5, 24.5]
    colliders.push({ type: 'box', minX: 108.5, maxX: 110.5, minZ: -110, maxZ: -24.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Timur Atas' });
    colliders.push({ type: 'box', minX: 108.5, maxX: 110.5, minZ: 24.5, maxZ: 110, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Timur Bawah' });
    // West side (x = -109.5) leaving generous 49m stair opening z in [-24.5, 24.5]
    colliders.push({ type: 'box', minX: -110.5, maxX: -108.5, minZ: -110, maxZ: -24.5, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Barat Atas' });
    colliders.push({ type: 'box', minX: -110.5, maxX: -108.5, minZ: 24.5, maxZ: 110, minY: 7.0, maxY: 9.0, isWalkableTop: false, name: 'Balkon Pelataran Barat Bawah' });

    // Central Monas Obelisk Shaft Core Collider (prevents player penetrating the colossal central shaft)
    colliders.push({
      type: 'box',
      minX: -10.5,
      maxX: 10.5,
      minZ: -10.5,
      maxZ: 10.5,
      minY: 7.0,
      maxY: 265.0,
      isWalkableTop: false,
      name: 'Inti Menara Obelisk Monas'
    });

    // ------------------------------------------------------------------------
    // 5. 3D INTERIOR RUANG KEMERDEKAAN / MUSEUM CAWAN MONAS (at y: -50)
    // 3X SCALE OVERHAUL (126m x 126m x 24m Cathedral Grand Hall)
    // Dignified Nero Marquina black marble floor, rich dark Indonesian Jati Tua
    // paneling, andesite wainscoting, warm museum-grade downlights, 12 grand
    // fluted columns, spacious central shrine, 6 historical dioramas.
    // ------------------------------------------------------------------------
    const museumGroup = new THREE.Group();
    museumGroup.position.set(0, -50, 0);
    const museumLights: THREE.Light[] = [];

    // Calibrated Warm Museum Illumination (Warm, comfortable, rich depth, zero glare)
    const museumAmbient = new THREE.AmbientLight(0xfff7ed, 0.28);
    museumGroup.add(museumAmbient);
    museumLights.push(museumAmbient);

    const museumHemi = new THREE.HemisphereLight(0xffeedd, 0x6b6256, 0.28);
    museumHemi.position.set(0, 30, 0);
    museumGroup.add(museumHemi);
    museumLights.push(museumHemi);

    // Cahaya kunci ruang dalam. Sebelumnya museum SAMA SEKALI tidak punya
    // lampu berarah — hanya ambient dan hemisphere — sehingga setiap benda
    // kehilangan bentuk dan ruangannya terbaca rata serta "beda sendiri"
    // dibanding luar. Lampu ini datang dari atas-depan seperti lampu langit
    // ruang pamer, memberi sisi terang dan sisi bayangan.
    const museumKey = new THREE.DirectionalLight(0xfff4e0, 0.45);
    museumKey.position.set(26, 44, 34);
    museumKey.target.position.set(0, 0, 0);
    museumGroup.add(museumKey);
    museumGroup.add(museumKey.target);
    museumLights.push(museumKey);

    const museumFill = new THREE.DirectionalLight(0xdce6f5, 0.20);
    museumFill.position.set(-30, 26, -28);
    museumFill.target.position.set(0, 0, 0);
    museumGroup.add(museumFill);
    museumGroup.add(museumFill.target);
    museumLights.push(museumFill);

    // Luxury Royal Palace Floor (126m x 126m) - 100% visible & radiant
    const robloxMuseumTex = this.createRobloxTileTexture('museum');
    const mFloorMat = new THREE.MeshBasicMaterial({
      map: robloxMuseumTex,
      fog: false
    });
    const mFloor = new THREE.Mesh(new THREE.BoxGeometry(126, 1, 126), mFloorMat);
    mFloor.position.y = 0;
    museumGroup.add(mFloor);

    // Center Gold Rosette Medallion (Bintang Segi Delapan Emas - Radius 16m)
    const starRosette = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 0.04, 8),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, fog: false })
    );
    starRosette.position.set(0, 0.52, 0);
    starRosette.rotation.y = Math.PI / 8;
    museumGroup.add(starRosette);

    // Royal Crimson Ceremonial Runner Carpet with Gold Fringe (14m wide x 116m long)
    const mCarpetMat = new THREE.MeshBasicMaterial({ color: 0x991b1b, fog: false });
    const mCarpet = new THREE.Mesh(new THREE.BoxGeometry(14, 0.08, 116), mCarpetMat);
    mCarpet.position.set(0, 0.55, 0);
    museumGroup.add(mCarpet);

    // Gold carpet border strips
    [-7.0, 7.0].forEach((gx) => {
      const gStripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 116), new THREE.MeshBasicMaterial({ color: 0xfbbf24, fog: false }));
      gStripe.position.set(gx, 0.56, 0);
      museumGroup.add(gStripe);
    });

    // Dignified Museum Architecture: Classical Andesite Wainscoting + Warm Indonesian Teak Paneling
    const museumAndesiteMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.15,
      fog: false
    });
    const teakWallMat = new THREE.MeshStandardMaterial({
      color: 0x3b2314, // Rich Warm Indonesian Teak Paneling (Authentic Monas)
      roughness: 0.55,
      metalness: 0.12,
      fog: false
    });
    const mGoldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.25,
      metalness: 0.75,
      fog: false
    });

    // Vaulted Coffered Ceiling (126m x 126m at y: 24)
    const mCeilingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, fog: false });
    const mCeiling = new THREE.Mesh(new THREE.BoxGeometry(126, 1, 126), mCeilingMat);
    mCeiling.position.y = 24;
    museumGroup.add(mCeiling);

    // North, South, East, West Wall Paneling (126m wide, 24m high)
    const buildTwoToneWall = (wx: number, wz: number, isEW: boolean) => {
      const wGroup = new THREE.Group();
      // Lower andesite wainscoting (y: 0 to 7.0)
      const wLower = new THREE.Mesh(
        new THREE.BoxGeometry(isEW ? 1 : 126, 7.0, isEW ? 126 : 1),
        museumAndesiteMat
      );
      wLower.position.y = 3.5;
      wGroup.add(wLower);

      // Gold mid-wall moulding
      const wMoulding = new THREE.Mesh(
        new THREE.BoxGeometry(isEW ? 1.2 : 126, 0.45, isEW ? 126 : 1.2),
        mGoldTrimMat
      );
      wMoulding.position.y = 7.22;
      wGroup.add(wMoulding);

      // Upper carved teak wall paneling (y: 7.45 to 24)
      const wUpper = new THREE.Mesh(
        new THREE.BoxGeometry(isEW ? 1 : 126, 16.55, isEW ? 126 : 1),
        teakWallMat
      );
      wUpper.position.y = 15.72;
      wGroup.add(wUpper);

      wGroup.position.set(wx, 0, wz);
      museumGroup.add(wGroup);
    };

    buildTwoToneWall(0, -63, false); // North Wall
    buildTwoToneWall(63, 0, true);   // East Wall
    buildTwoToneWall(-63, 0, true);  // West Wall

    // South Wall with Grand 18m Exit Doorway (Open Passage without solid wall intersection)
    const buildSouthWallWithDoorway = () => {
      const sGroup = new THREE.Group();
      // Flanking Left and Right Wall Wings (54m wide each, leaving 18m center portal from x=-9 to x=9)
      [-36, 36].forEach((fx) => {
        const wLower = new THREE.Mesh(new THREE.BoxGeometry(54, 7.0, 1), museumAndesiteMat);
        wLower.position.set(fx, 3.5, 0);
        sGroup.add(wLower);

        const wMoulding = new THREE.Mesh(new THREE.BoxGeometry(54, 0.45, 1.2), mGoldTrimMat);
        wMoulding.position.set(fx, 7.22, 0);
        sGroup.add(wMoulding);

        const wUpper = new THREE.Mesh(new THREE.BoxGeometry(54, 16.55, 1), teakWallMat);
        wUpper.position.set(fx, 15.72, 0);
        sGroup.add(wUpper);
      });

      // Lintel Wall Paneling above the 18m Doorway (from y = 16.5 to y = 24, height 7.5m)
      const wLintel = new THREE.Mesh(new THREE.BoxGeometry(18, 7.5, 1), teakWallMat);
      wLintel.position.set(0, 20.25, 0);
      sGroup.add(wLintel);

      sGroup.position.set(0, 0, 63);
      museumGroup.add(sGroup);
    };
    buildSouthWallWithDoorway();

    // 8 Grand Fluted Nero Marquina Marble Columns (Radius 1.6m, Height 24m)
    // Strategically placed at x = +-34 and z in [-45, -22, 22, 45] so the central axis
    // (z in [-20, 20]) and all 6 wall dioramas are 100% crystal-clear and unobstructed!
    const columnMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Fluted Nero Marquina Dark Marble Columns
      roughness: 0.35,
      metalness: 0.25
    });
    const colCoords = [
      { x: -34, z: -45 }, { x: 34, z: -45 },
      { x: -34, z: -22 }, { x: 34, z: -22 },
      { x: -34, z: 22 },  { x: 34, z: 22 },
      { x: -34, z: 45 },  { x: 34, z: 45 }
    ];
    colCoords.forEach((cc) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 24, 24), columnMat);
      col.position.set(cc.x, 12, cc.z);
      col.castShadow = true;
      museumGroup.add(col);

      // Fluted Gold Accent Rings around the column shaft
      [6.0, 12.0, 18.0].forEach((ry) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.35, 24), mGoldTrimMat);
        ring.position.set(cc.x, ry, cc.z);
        museumGroup.add(ring);
      });

      // Gold capital on top of each column
      const cap = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.7, 4.0), mGoldTrimMat);
      cap.position.set(cc.x, 23.65, cc.z);
      museumGroup.add(cap);

      // Register column collider in world coordinates (y: -50 to -26)
      colliders.push({
        type: 'circle',
        x: cc.x,
        z: cc.z,
        radius: 1.85,
        minY: -55,
        maxY: -25,
        isWalkableTop: false,
        name: 'Pilar Marmer Hitam Ruang Kemerdekaan'
      });
    });

    // 4 Grand High-Ceiling Chandeliers with Atmospheric Amber Glow
    const chandelierCoords = [
      { x: -34, z: -30 }, { x: 34, z: -30 },
      { x: -34, z: 30 },  { x: 34, z: 30 }
    ];
    chandelierCoords.forEach((ch) => {
      const chMesh = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 1.2, 2.5, 16), goldMat);
      chMesh.position.set(ch.x, 22.5, ch.z);
      museumGroup.add(chMesh);

      const chLight = new THREE.PointLight(0xfbbf24, 0.45, 38);
      chLight.position.set(ch.x, 20.0, ch.z);
      chLight.visible = false;
      museumLights.push(chLight);
      museumGroup.add(chLight);
    });

    // Central Warm Chandelier Highlight over Grand Rosette
    const centralMuseumLight = new THREE.PointLight(0xfbbf24, 0.50, 45);
    centralMuseumLight.position.set(0, 20.5, 0);
    centralMuseumLight.visible = false;
    museumLights.push(centralMuseumLight);
    museumGroup.add(centralMuseumLight);

    // Central Shrine: Gerbang Kemerdekaan Emas with Naskah Proklamasi 1945
    // Grand scale: 18m wide x 12m high x 12m deep base
    const shrineBase = new THREE.Mesh(
      new THREE.BoxGeometry(18, 2.2, 12),
      new THREE.MeshBasicMaterial({ color: 0x334155 })
    );
    shrineBase.position.set(0, 1.1, 0);
    museumGroup.add(shrineBase);

    // Monumental Imperial Dark Granite Archway Frame with Antique Gold Moulding (Gerbang Kemerdekaan)
    const shrineArchMat = new THREE.MeshBasicMaterial({
      color: 0x1e293b
    });
    const shrineArch = new THREE.Mesh(new THREE.BoxGeometry(15.2, 12.6, 2.4), shrineArchMat);
    shrineArch.position.set(0, 8.4, 0);
    shrineArch.castShadow = true;
    museumGroup.add(shrineArch);

    // Gilded inner portal surround trim
    const shrineInnerTrim = new THREE.Mesh(new THREE.BoxGeometry(13.6, 11.2, 2.5), goldMat);
    shrineInnerTrim.position.set(0, 8.2, 0);
    museumGroup.add(shrineInnerTrim);

    // Deep Inner Sanctuary Chamber (Black velvet backdrop behind the doors)
    const innerNiche = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 10.2, 2.55),
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
    );
    innerNiche.position.set(0, 8.2, 0);
    museumGroup.add(innerNiche);

    // 4 Polished Fluted Black Marble Columns with Brass Inlay Rings & Gold Corinthian Capitals
    [-6.8, -4.5, 4.5, 6.8].forEach((gx) => {
      const gCol = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 12.0, 16), shrineArchMat);
      gCol.position.set(gx, 8.2, 1.35);
      gCol.castShadow = true;
      museumGroup.add(gCol);

      // Gold capital & base
      const gCap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.55, 1.2), goldMat);
      gCap.position.set(gx, 14.1, 1.35);
      museumGroup.add(gCap);

      const gBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.45, 1.3), goldMat);
      gBase.position.set(gx, 2.4, 1.35);
      museumGroup.add(gBase);

      // Brass decorative fluting rings
      [5.5, 8.5, 11.5].forEach((ry) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.12, 16), goldMat);
        ring.position.set(gx, ry, 1.35);
        museumGroup.add(ring);
      });
    });

    // Two Grand Gilded Open Gate Leaves (Pintu Emas Ukiran Terbuka)
    [-1, 1].forEach((gSide) => {
      const gLeafGroup = new THREE.Group();
      gLeafGroup.position.set(gSide * 4.2, 8.2, 0.8);
      gLeafGroup.rotation.y = gSide * 0.65; // Opened wide at 37 degrees

      const leafW = 3.8;
      const leafH = 9.8;
      const leafMesh = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.3), goldMat);
      leafMesh.position.set(gSide < 0 ? leafW / 2 : -leafW / 2, 0, 0);
      leafMesh.castShadow = true;
      gLeafGroup.add(leafMesh);

      // Ornate Openwork Garuda Wing Relief on Gate Leaf
      const wingRelief = new THREE.Mesh(
        new THREE.BoxGeometry(leafW - 0.6, leafH - 1.2, 0.15),
        new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28, metalness: 0.85 })
      );
      wingRelief.position.set(gSide < 0 ? leafW / 2 : -leafW / 2, 0, 0.2);
      gLeafGroup.add(wingRelief);

      museumGroup.add(gLeafGroup);
    });

    // Inscribed Golden Architrave Plaque
    const gShrineCanvas = document.createElement('canvas');
    gShrineCanvas.width = 1024;
    gShrineCanvas.height = 128;
    const gsCtx = gShrineCanvas.getContext('2d');
    if (gsCtx) {
      gsCtx.fillStyle = '#1c1917';
      gsCtx.fillRect(0, 0, 1024, 128);
      gsCtx.strokeStyle = '#fbbf24';
      gsCtx.lineWidth = 6;
      gsCtx.strokeRect(4, 4, 1016, 120);
      gsCtx.fillStyle = '#f59e0b';
      gsCtx.font = 'bold 42px "Times New Roman", Georgia, serif';
      gsCtx.textAlign = 'center';
      gsCtx.textBaseline = 'middle';
      gsCtx.fillText('GERBANG KEMERDEKAAN • PROKLAMASI 1945', 512, 64);
    }
    const gShrineTex = new THREE.CanvasTexture(gShrineCanvas);
    const gShrineSign = new THREE.Mesh(
      new THREE.PlaneGeometry(12.0, 1.5),
      new THREE.MeshBasicMaterial({ map: gShrineTex })
    );
    gShrineSign.position.set(0, 14.8, 1.4);
    museumGroup.add(gShrineSign);

    // Sacred Crystal Vitrine with Velvet Altar Pedestal
    const vitrineAltar = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, 1.4, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x831843, roughness: 0.6 }) // Royal crimson velvet
    );
    vitrineAltar.position.set(0, 3.0, 0);
    museumGroup.add(vitrineAltar);

    const proklamasiGlass = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 4.2, 3.8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.08 })
    );
    proklamasiGlass.position.set(0, 6.0, 0);
    museumGroup.add(proklamasiGlass);

    // Overhead warm shrine spotlight focused directly onto Naskah Proklamasi
    const shrineSpotlight = new THREE.PointLight(0xfef08a, 1.15, 20.0);
    shrineSpotlight.position.set(0, 15.0, 0);
    shrineSpotlight.visible = false;
    museumLights.push(shrineSpotlight);
    museumGroup.add(shrineSpotlight);

    // Central Shrine collider (in world coords y: -50 to -40)
    colliders.push({
      type: 'box',
      minX: -9.5,
      maxX: 9.5,
      minZ: -6.5,
      maxZ: 6.5,
      minY: -55,
      maxY: -40,
      isWalkableTop: false,
      name: 'Gerbang Kemerdekaan Naskah Proklamasi'
    });

    // 6 Historical Dioramas along West (x: -58) and East (x: 58) walls
    // Spaced at z = -35, 0, 35. Built with open architectural exhibition showcases,
    // rich procedural museum artwork fallbacks, self-illuminated display screens,
    // and live real-time texture updating for custom photos and PNG attachments.
    const monasDioramaIds = ['sangiran', 'borobudur', 'majapahit', 'diponegoro', 'budi_utomo', 'proklamasi_dio'];
    const dioramas: DioramaItem[] = DIORAMA_LIST.filter((d) => monasDioramaIds.includes(d.id));

    (window as any).__gtaDioramaMaterials = (window as any).__gtaDioramaMaterials || {};
    const texLoader = new THREE.TextureLoader();

    // Distinct Vitrine Architectural Materials (Deep dark teak casing, black velvet interior)
    const showcaseFrameMat = new THREE.MeshStandardMaterial({
      color: 0x24160d, // Deep dark teak wood
      roughness: 0.45,
      metalness: 0.1,
      fog: false
    });
    const showcaseBackMat = new THREE.MeshStandardMaterial({
      color: 0x0a0e17, // Dark velvet backdrop
      roughness: 0.95,
      fog: false
    });

    dioramas.forEach((dio) => {
      // 1. Procedural High-Definition Canvas Artwork (1024x640)
      const artCanvas = GtaWorldBuilder.createHistoricalDioramaArt(dio);
      const artTex = new THREE.CanvasTexture(artCanvas);
      artTex.colorSpace = THREE.SRGBColorSpace;
      artTex.needsUpdate = true;

      // Illuminated Museum Display Screen Material (backlit lightbox effect, DoubleSide rendering)
      const dioScreenMat = new THREE.MeshBasicMaterial({
        map: artTex,
        side: THREE.DoubleSide,
        fog: false
      });
      (window as any).__gtaDioramaMaterials[dio.id] = dioScreenMat;

      // 2. High-Resolution Authentic Museum Photograph Loading
      const directPhotoUrl = (dio.imageUrl && !dio.imageUrl.includes('placeholder'))
        ? dio.imageUrl.replace('/storage', '')
        : `/images/dioramas/${dio.id}_01.jpg`;

      texLoader.load(
        directPhotoUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.needsUpdate = true;
          dioScreenMat.map = tex;
          dioScreenMat.fog = false;
          dioScreenMat.needsUpdate = true;
        },
        undefined,
        (err) => {
          console.warn(`[GTA] Direct photo load failed for ${dio.id}, retaining procedural canvas art:`, err);
        }
      );

      // Orientation: West wall is dio.x = -58 (< 0), East wall is dio.x = 58 (> 0)
      const isWest = dio.x! < 0;
      const rotY = isWest ? Math.PI / 2 : -Math.PI / 2;
      const plinthCenterX = isWest ? -60.1 : 60.1;
      const frontX = isWest ? -57.7 : 57.7;
      const screenX = isWest ? -62.1 : 62.1;

      // 3. Back Casing Wall Panel against andesite room wall (dark velvet)
      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 7.2, 10.4),
        showcaseBackMat
      );
      backWall.position.set(isWest ? -62.3 : 62.3, 4.4, dio.z!);
      museumGroup.add(backWall);

      // 4. Base Plinth / Podium (Dark Teak with upper Portoro Black Marble shelf)
      const plinthBase = new THREE.Mesh(
        new THREE.BoxGeometry(4.6, 1.3, 10.4),
        showcaseFrameMat
      );
      plinthBase.position.set(plinthCenterX, 0.65, dio.z!);
      museumGroup.add(plinthBase);

      const plinthTop = new THREE.Mesh(
        new THREE.BoxGeometry(4.7, 0.15, 10.5),
        new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.2, metalness: 0.3 })
      );
      plinthTop.position.set(plinthCenterX, 1.35, dio.z!);
      museumGroup.add(plinthTop);

      // 5. Top Canopy Header (4.6m deep x 0.6m high x 10.4m wide)
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(4.6, 0.6, 10.4),
        showcaseFrameMat
      );
      canopy.position.set(plinthCenterX, 7.6, dio.z!);
      museumGroup.add(canopy);

      const canopyTrim = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.12, 10.5),
        mGoldTrimMat
      );
      canopyTrim.position.set(frontX, 7.35, dio.z!);
      museumGroup.add(canopyTrim);

      // 6. Left and Right Fluted Frame Pillars
      [-4.9, 4.9].forEach((pz) => {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(4.4, 6.0, 0.6),
          showcaseFrameMat
        );
        pillar.position.set(plinthCenterX, 4.4, dio.z! + pz);
        museumGroup.add(pillar);

        const pillarTrim = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 6.0, 0.12),
          mGoldTrimMat
        );
        pillarTrim.position.set(frontX, 4.4, dio.z! + pz);
        museumGroup.add(pillarTrim);
      });

      // 7. THE 3D DIORAMA DISPLAY SCREEN MESH (9.2m wide along Z x 5.6m high along Y)
      // Recessed deeply against the back velvet wall inside the vitrine alcove,
      // creating an authentic framed architectural museum display with zero clipping!
      const dioScreen = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 5.6), dioScreenMat);
      dioScreen.position.set(screenX, 4.45, dio.z!);
      dioScreen.rotation.y = rotY;
      museumGroup.add(dioScreen);

      // 8. Inscribed Golden Brass Title Plaque on Front Base
      const plaqueTex = GtaWorldBuilder.createPlaqueTexture(dio);
      const plaqueMat = new THREE.MeshStandardMaterial({
        map: plaqueTex,
        roughness: 0.25,
        metalness: 0.65
      });
      const plaqueMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.75), plaqueMat);
      plaqueMesh.position.set(frontX + (isWest ? 0.04 : -0.04), 0.72, dio.z!);
      plaqueMesh.rotation.y = rotY;
      museumGroup.add(plaqueMesh);

      // 9. Centerpiece Historical Relic Pedestal & Golden 3D Artifact
      // Placed inside the vitrine showcase on the plinth shelf in front of the diorama backdrop
      const relicPedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.65, 0.35, 16),
        new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.2, metalness: 0.4 })
      );
      relicPedestal.position.set(isWest ? -59.5 : 59.5, 1.55, dio.z!);
      museumGroup.add(relicPedestal);

      const relicMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.45, 0.7, 12),
        goldMat
      );
      relicMesh.position.set(isWest ? -59.5 : 59.5, 2.05, dio.z!);
      museumGroup.add(relicMesh);

      // 10. Warm Vitrine Showcase Downlight Focused on Relic & Screen
      const dLight = new THREE.PointLight(0xfff5e6, 0.85, 10.0);
      dLight.position.set(isWest ? -60.2 : 60.2, 7.1, dio.z!);
      dLight.visible = true;
      museumLights.push(dLight);
      museumGroup.add(dLight);

      // 11. Register Diorama Collider (in world coords y: -50 to -38)
      colliders.push({
        type: 'box',
        minX: isWest ? -63.0 : 57.2,
        maxX: isWest ? -57.2 : 63.0,
        minZ: dio.z! - 5.3,
        maxZ: dio.z! + 5.3,
        minY: -55,
        maxY: -40,
        isWalkableTop: false,
        name: `Diorama: ${dio.title}`
      });
    });

    // ========================================================================
    // HIGH-SPEED MONAS ELEVATOR SUITE (NORTH WALL AT z: -60.0, TO 115M PEAK)
    // High-contrast polished obsidian surround, double brushed stainless steel doors,
    // glowing digital LED dot-matrix floor indicator, illuminated amber call station
    // ========================================================================
    // 1. Polished Obsidian Black Marble Portal Wall Surround (18m wide x 16m high)
    const elevSurroundMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.22,
      metalness: 0.65
    });
    const elevSurround = new THREE.Mesh(new THREE.BoxGeometry(18.0, 16.0, 1.4), elevSurroundMat);
    elevSurround.position.set(0, 8.0, -61.0);
    museumGroup.add(elevSurround);

    // Decorative Brushed Brass Vertical Pinstripes & Header Cornice
    const brassTrimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.28 });
    [-8.8, -4.6, 4.6, 8.8].forEach((px) => {
      const pFascia = new THREE.Mesh(new THREE.BoxGeometry(0.35, 16.0, 1.45), brassTrimMat);
      pFascia.position.set(px, 8.0, -61.0);
      museumGroup.add(pFascia);
    });

    const eHeaderCornice = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.6, 1.5), brassTrimMat);
    eHeaderCornice.position.set(0, 16.1, -61.0);
    museumGroup.add(eHeaderCornice);

    // 2. High-Tech Observation Elevator Doors (Left Bank & Right Bank)
    const mElevDoorTex = GtaWorldBuilder.createElevatorDoorTexture();
    const mElevDoorMat = new THREE.MeshStandardMaterial({
      map: mElevDoorTex,
      roughness: 0.25,
      metalness: 0.9
    });

    const elevDoorFrames = [-3.8, 3.8];
    elevDoorFrames.forEach((edx) => {
      // Recessed Satin Titanium Door Architrave Frame (4.6m wide x 5.4m high)
      const aFrame = new THREE.Mesh(
        new THREE.BoxGeometry(4.6, 5.4, 0.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.8 })
      );
      aFrame.position.set(edx, 2.7, -60.25);
      museumGroup.add(aFrame);

      // Dual 3D Stainless Steel Center-Split Sliding Elevator Door Leaves (With Physical Center Dividing Seam!)
      const leafW = 1.92;
      const leafH = 4.8;
      const leafD = 0.08;
      const doorSteelMat = new THREE.MeshStandardMaterial({
        map: mElevDoorTex,
        roughness: 0.22,
        metalness: 0.92
      });

      // Left Door Leaf
      const leftDoorLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, leafD), doorSteelMat);
      leftDoorLeaf.position.set(edx - leafW / 2 - 0.02, 2.5, -60.02);
      museumGroup.add(leftDoorLeaf);

      // Right Door Leaf
      const rightDoorLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, leafD), doorSteelMat);
      rightDoorLeaf.position.set(edx + leafW / 2 + 0.02, 2.5, -60.02);
      museumGroup.add(rightDoorLeaf);

      // Deep Recessed Center Dividing Line / Black Rubber Safety Astragal
      const centerSeamMat = new THREE.MeshBasicMaterial({ color: 0x09090b });
      const centerSeam = new THREE.Mesh(new THREE.BoxGeometry(0.05, leafH, 0.12), centerSeamMat);
      centerSeam.position.set(edx, 2.5, -60.01);
      museumGroup.add(centerSeam);

      // Floor Sill Plate (Stainless steel with non-slip grooved threshold)
      const sill = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.08, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.2 })
      );
      sill.position.set(edx, 0.04, -59.95);
      museumGroup.add(sill);

      // Digital Floor Indicator Display over each door
      const indCanvas = document.createElement('canvas');
      indCanvas.width = 512;
      indCanvas.height = 128;
      const iCtx = indCanvas.getContext('2d');
      if (iCtx) {
        iCtx.fillStyle = '#020617';
        iCtx.fillRect(0, 0, 512, 128);
        iCtx.strokeStyle = '#f59e0b';
        iCtx.lineWidth = 4;
        iCtx.strokeRect(2, 2, 508, 124);
        iCtx.fillStyle = '#22c55e';
        iCtx.font = 'bold 38px monospace';
        iCtx.fillText('▲▲ 115m', 40, 74);
        iCtx.fillStyle = '#fef08a';
        iCtx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
        iCtx.fillText('DEK PUNCAK', 256, 74);
      }
      const indTex = new THREE.CanvasTexture(indCanvas);
      const indSign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.9), new THREE.MeshBasicMaterial({ map: indTex }));
      indSign.position.set(edx, 5.8, -59.98);
      museumGroup.add(indSign);
    });

    // 3. Central Interactive Call Station (Mounted between the two lifts at x: 0)
    const callStation = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 2.4, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.25 })
    );
    callStation.position.set(0, 2.2, -60.2);
    museumGroup.add(callStation);

    // Illuminated Glowing Touch Call Button (Amber ▲)
    const cBtnCanvas = document.createElement('canvas');
    cBtnCanvas.width = 256;
    cBtnCanvas.height = 256;
    const cbCtx = cBtnCanvas.getContext('2d');
    if (cbCtx) {
      cbCtx.fillStyle = '#09090b';
      cbCtx.fillRect(0, 0, 256, 256);
      cbCtx.strokeStyle = '#f59e0b';
      cbCtx.lineWidth = 8;
      cbCtx.strokeRect(8, 8, 240, 240);
      cbCtx.fillStyle = '#f59e0b';
      cbCtx.font = 'bold 110px monospace';
      cbCtx.textAlign = 'center';
      cbCtx.textBaseline = 'middle';
      cbCtx.fillText('▲', 128, 110);
      cbCtx.font = 'bold 26px "Segoe UI", Arial, sans-serif';
      cbCtx.fillText('PUNCAK', 128, 200);
    }
    const cBtnTex = new THREE.CanvasTexture(cBtnCanvas);
    const cBtn = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: cBtnTex }));
    cBtn.position.set(0, 2.3, -60.08);
    museumGroup.add(cBtn);

    // Monumental Header Marquee Display (115m ▲ DEK OBSERVASI PUNCAK MONAS)
    const elevCanvas = document.createElement('canvas');
    elevCanvas.width = 1024;
    elevCanvas.height = 140;
    const eCtx = elevCanvas.getContext('2d');
    if (eCtx) {
      eCtx.fillStyle = '#020617';
      eCtx.fillRect(0, 0, 1024, 140);
      eCtx.strokeStyle = '#d97706';
      eCtx.lineWidth = 6;
      eCtx.strokeRect(4, 4, 1016, 132);
      eCtx.fillStyle = '#22c55e';
      eCtx.font = 'bold 36px monospace';
      eCtx.fillText('▲▲ 115m', 70, 78);
      eCtx.fillText('115m ▲▲', 890, 78);
      eCtx.fillStyle = '#f59e0b';
      eCtx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
      eCtx.textAlign = 'center';
      eCtx.textBaseline = 'middle';
      eCtx.fillText('▲ LIFT CEPAT KE DEK OBSERVASI PUNCAK (115m) ▲', 512, 70);
    }
    const elevTex = new THREE.CanvasTexture(elevCanvas);
    const elevatorIndicator = new THREE.Mesh(
      new THREE.PlaneGeometry(12.0, 1.6),
      new THREE.MeshBasicMaterial({ map: elevTex })
    );
    elevatorIndicator.position.set(0, 9.2, -59.95);
    museumGroup.add(elevatorIndicator);

    // Warm Halogen Downlight focused on the elevator portals
    const elevDownlight = new THREE.PointLight(0xffedd5, 1.8, 16.0);
    elevDownlight.position.set(0, 6.5, -57.5);
    elevDownlight.visible = false;
    museumLights.push(elevDownlight);
    museumGroup.add(elevDownlight);

    // Colossal Golden Relief Map of Indonesian Archipelago on North Wall (64m wide x 9m high)
    const mapBackdrop = new THREE.Mesh(
      new THREE.BoxGeometry(64, 9.0, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.35, metalness: 0.55 }) // Malachite Emerald Stone
    );
    mapBackdrop.position.set(0, 15.0, -62.4);
    museumGroup.add(mapBackdrop);

    const mapFrame = new THREE.Mesh(new THREE.BoxGeometry(65, 9.8, 0.2), mGoldTrimMat);
    mapFrame.position.set(0, 15.0, -62.45);
    museumGroup.add(mapFrame);

    const islandsData = [
      { name: 'Sumatra', x: -22, y: 15.5, w: 10.4, h: 4.4, rotZ: 0.45 },
      { name: 'Jawa', x: -10, y: 13.0, w: 11.6, h: 2.2, rotZ: -0.08 },
      { name: 'Kalimantan', x: -8, y: 16.2, w: 8.8, h: 6.0, rotZ: 0.1 },
      { name: 'Sulawesi', x: 4, y: 15.6, w: 6.4, h: 5.6, rotZ: -0.15 },
      { name: 'Nusa Tenggara & Bali', x: 4.5, y: 12.8, w: 8.4, h: 1.6, rotZ: 0.0 },
      { name: 'Maluku', x: 13, y: 15.5, w: 5.2, h: 5.0, rotZ: 0.25 },
      { name: 'Papua', x: 23, y: 15.0, w: 12.4, h: 6.0, rotZ: -0.1 }
    ];
    islandsData.forEach((isl) => {
      const islMesh = new THREE.Mesh(new THREE.BoxGeometry(isl.w, isl.h, 0.35), goldMat);
      islMesh.position.set(isl.x, isl.y, -62.15);
      islMesh.rotation.z = isl.rotZ;
      museumGroup.add(islMesh);
    });

    // Elevator Collider (in world coords y: -50 to -30)
    colliders.push({
      type: 'box',
      minX: -8.5,
      maxX: 8.5,
      minZ: -63,
      maxZ: -59.8,
      minY: -55,
      maxY: -30,
      isWalkableTop: false,
      name: 'Lift Puncak Monas'
    });

    // MONUMENTAL SOUTH EXIT PORTAL (Carved Jepara Teak Wood & Polished Brass Double Doors)
    const exitPortalGroup = new THREE.Group();
    exitPortalGroup.position.set(0, 0, 61.5);

    // Stepped Outer Gold Architrave Frame (18m wide x 16.5m high, framing the doorway)
    const goldPillarGeo = new THREE.BoxGeometry(1.6, 16.5, 2.8);
    const exitArchL = new THREE.Mesh(goldPillarGeo, goldMat);
    exitArchL.position.set(-8.2, 8.25, 0);
    exitArchL.castShadow = true;
    exitPortalGroup.add(exitArchL);

    const exitArchR = new THREE.Mesh(goldPillarGeo, goldMat);
    exitArchR.position.set(8.2, 8.25, 0);
    exitArchR.castShadow = true;
    exitPortalGroup.add(exitArchR);

    const exitArchTop = new THREE.Mesh(new THREE.BoxGeometry(18.0, 2.7, 2.8), goldMat);
    exitArchTop.position.set(0, 15.15, 0);
    exitArchTop.castShadow = true;
    exitPortalGroup.add(exitArchTop);

    // Inner Nero Marquina Marble Door Jamb Frame
    const jambMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 });
    const jambPillarGeo = new THREE.BoxGeometry(1.0, 13.8, 2.9);
    const innerJambL = new THREE.Mesh(jambPillarGeo, jambMat);
    innerJambL.position.set(-6.9, 6.9, 0.05);
    exitPortalGroup.add(innerJambL);

    const innerJambR = new THREE.Mesh(jambPillarGeo, jambMat);
    innerJambR.position.set(6.9, 6.9, 0.05);
    exitPortalGroup.add(innerJambR);

    const innerJambTop = new THREE.Mesh(new THREE.BoxGeometry(14.8, 1.0, 2.9), jambMat);
    innerJambTop.position.set(0, 13.3, 0.05);
    exitPortalGroup.add(innerJambTop);

    // High-Res Carved Jepara Teak Wood Double Doors
    const teakDoorTex = GtaWorldBuilder.createTeakCarvedDoorTexture();
    const teakDoorMat = new THREE.MeshStandardMaterial({
      map: teakDoorTex,
      roughness: 0.38,
      metalness: 0.22
    });

    const exitLeafW = 6.4;
    const exitLeafH = 13.0;
    const exitLeafD = 0.55;

    // Left Teak Door Leaf (Hinged at x = -6.4, ajar inward at 14 degrees)
    const leftExitGroup = new THREE.Group();
    leftExitGroup.position.set(-6.4, 0.7, 0);
    leftExitGroup.rotation.y = -0.25;
    const leftExitLeaf = new THREE.Mesh(new THREE.BoxGeometry(exitLeafW, exitLeafH, exitLeafD), teakDoorMat);
    leftExitLeaf.position.set(exitLeafW / 2, exitLeafH / 2, 0);
    leftExitLeaf.castShadow = true;
    leftExitGroup.add(leftExitLeaf);

    // Left Center Meeting Stile Astragal
    const exitAstragalL = new THREE.Mesh(new THREE.BoxGeometry(0.25, exitLeafH, 0.25), mGoldTrimMat);
    exitAstragalL.position.set(exitLeafW - 0.12, exitLeafH / 2, 0.32);
    leftExitGroup.add(exitAstragalL);

    // Left Lion Head Knocker & Ring
    const knockerL = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
    );
    knockerL.position.set(exitLeafW - 1.2, 7.0, 0.4);
    leftExitGroup.add(knockerL);

    const ringL = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.06, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
    );
    ringL.position.set(exitLeafW - 1.2, 6.7, 0.42);
    leftExitGroup.add(ringL);

    // Left Brass Pull Bar
    const handleExitL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.8, 12), mGoldTrimMat);
    handleExitL.position.set(exitLeafW - 0.7, 6.8, 0.42);
    leftExitGroup.add(handleExitL);

    exitPortalGroup.add(leftExitGroup);

    // Right Teak Door Leaf (Hinged at x = 6.4, ajar inward at -14 degrees)
    const rightExitGroup = new THREE.Group();
    rightExitGroup.position.set(6.4, 0.7, 0);
    rightExitGroup.rotation.y = 0.25;
    const rightExitLeaf = new THREE.Mesh(new THREE.BoxGeometry(exitLeafW, exitLeafH, exitLeafD), teakDoorMat);
    rightExitLeaf.position.set(-exitLeafW / 2, exitLeafH / 2, 0);
    rightExitLeaf.castShadow = true;
    rightExitGroup.add(rightExitLeaf);

    // Right Center Meeting Stile Astragal
    const exitAstragalR = new THREE.Mesh(new THREE.BoxGeometry(0.25, exitLeafH, 0.25), mGoldTrimMat);
    exitAstragalR.position.set(-exitLeafW + 0.12, exitLeafH / 2, 0.32);
    rightExitGroup.add(exitAstragalR);

    // Right Lion Head Knocker & Ring
    const knockerR = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
    );
    knockerR.position.set(-exitLeafW + 1.2, 7.0, 0.4);
    rightExitGroup.add(knockerR);

    const ringR = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.06, 8, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 })
    );
    ringR.position.set(-exitLeafW + 1.2, 6.7, 0.42);
    rightExitGroup.add(ringR);

    // Right Brass Pull Bar
    const handleExitR = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.8, 12), mGoldTrimMat);
    handleExitR.position.set(-exitLeafW + 0.7, 6.8, 0.42);
    rightExitGroup.add(handleExitR);

    exitPortalGroup.add(rightExitGroup);
    museumGroup.add(exitPortalGroup);

    // Warm Sconce Lanterns flanking the Exit Door
    [-7.5, 7.5].forEach((lx) => {
      const sconce = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.4, 0.7), goldMat);
      sconce.position.set(lx, 8.5, 60.5);
      museumGroup.add(sconce);
      const sLight = new THREE.PointLight(0xf59e0b, 1.2, 12.0);
      sLight.position.set(lx, 8.5, 59.8);
      sLight.visible = false;
      museumLights.push(sLight);
      museumGroup.add(sLight);
    });

    // Grand Golden Garuda Pancasila with "BHINNEKA TUNGGAL IKA" Emblem above South Exit
    const garudaGroup = new THREE.Group();
    const gBody = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.0, 3.6, 8), goldMat);
    garudaGroup.add(gBody);
    const gWingL = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.2, 0.5), goldMat);
    gWingL.position.set(-3.4, 0.7, 0);
    gWingL.rotation.z = 0.35;
    garudaGroup.add(gWingL);
    const gWingR = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.2, 0.5), goldMat);
    gWingR.position.set(3.4, 0.7, 0);
    gWingR.rotation.z = -0.35;
    garudaGroup.add(gWingR);
    const gShield = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 0.6), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.4 }));
    gShield.position.set(0, -0.3, 0.3);
    garudaGroup.add(gShield);

    // White Scroll Ribbon "BHINNEKA TUNGGAL IKA"
    const ribbonCanvas = document.createElement('canvas');
    ribbonCanvas.width = 512;
    ribbonCanvas.height = 64;
    const rctx = ribbonCanvas.getContext('2d');
    if (rctx) {
      rctx.fillStyle = '#f8fafc';
      rctx.fillRect(0, 0, 512, 64);
      rctx.strokeStyle = '#0f172a';
      rctx.lineWidth = 4;
      rctx.strokeRect(4, 4, 504, 56);
      rctx.font = 'bold 30px "Segoe UI", Arial, sans-serif';
      rctx.fillStyle = '#0f172a';
      rctx.textAlign = 'center';
      rctx.textBaseline = 'middle';
      rctx.fillText('BHINNEKA TUNGGAL IKA', 256, 32);
    }
    const ribbonTex = new THREE.CanvasTexture(ribbonCanvas);
    const ribbonMesh = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.95), new THREE.MeshBasicMaterial({ map: ribbonTex, side: THREE.DoubleSide }));
    ribbonMesh.position.set(0, -2.1, 0.4);
    garudaGroup.add(ribbonMesh);

    garudaGroup.position.set(0, 18.0, 60.8);
    museumGroup.add(garudaGroup);

    // Tasteful Bronze & Emerald Backlit Exit Sign above Door (8m x 2.2m)
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const sCtx = signCanvas.getContext('2d');
    if (sCtx) {
      sCtx.fillStyle = '#064e3b'; // Rich deep emerald
      sCtx.fillRect(0, 0, 512, 128);
      sCtx.strokeStyle = '#d97706'; // Gold frame
      sCtx.lineWidth = 8;
      sCtx.strokeRect(4, 4, 504, 120);
      sCtx.fillStyle = '#fef08a'; // Warm gold text
      sCtx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
      sCtx.textAlign = 'center';
      sCtx.textBaseline = 'middle';
      sCtx.fillText('🚪 KELUAR KE TAMAN MONAS [E]', 256, 64);
    }
    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(8.0, 2.0),
      new THREE.MeshBasicMaterial({ map: signTex, transparent: true })
    );
    signMesh.position.set(0, 14.5, 60.5);
    signMesh.rotation.y = Math.PI;
    museumGroup.add(signMesh);

    scene.add(museumGroup);

    // ------------------------------------------------------------------------
    // 6. BUNDARAN HI & PATUNG SELAMAT DATANG (Grand South Plaza at z: 620)
    // ------------------------------------------------------------------------
    const fountainGroup = new THREE.Group();
    const poolMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1, metalness: 0.3 });
    const poolRimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });

    // Colossal Pool (Radius 32m, Height 1.4m)
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(32, 32, 1.4, 48), poolRimMat);
    pool.position.set(0, 0.7, 620);
    fountainGroup.add(pool);

    const water = new THREE.Mesh(new THREE.CylinderGeometry(30.5, 30.5, 0.25, 48), poolMat);
    water.position.set(0, 1.25, 620);
    fountainGroup.add(water);

    // 1. Pedestrian Promenade Sidewalk Ring around the Pool (Radius 32m to 36m, elevated at y = 0.14m)
    const fountainPlazaRing = new THREE.Mesh(new THREE.RingGeometry(32, 36, 64), sidewalkMat);
    fountainPlazaRing.rotation.x = -Math.PI / 2;
    fountainPlazaRing.position.set(0, 0.14, 620);
    fountainPlazaRing.receiveShadow = true;
    fountainGroup.add(fountainPlazaRing);

    // 2. Kansteen Curbs around Plaza Edge (DKI Black & Yellow safety stone, Radius 35.5m to 36m)
    const curbRing = new THREE.Mesh(new THREE.RingGeometry(35.5, 36.0, 64), kansteenMat);
    curbRing.rotation.x = -Math.PI / 2;
    curbRing.position.set(0, 0.145, 620);
    fountainGroup.add(curbRing);

    // 3. Circular Multi-Lane Roundabout Roadway (Radius 36m to 58m, matching Sudirman asphalt texture!)
    const roundaboutRoadRing = new THREE.Mesh(new THREE.RingGeometry(36, 58, 64), roadMat);
    roundaboutRoadRing.rotation.x = -Math.PI / 2;
    roundaboutRoadRing.position.set(0, 0.051, 620);
    roundaboutRoadRing.receiveShadow = true;
    fountainGroup.add(roundaboutRoadRing);

    // 4. Multi-Lane Concentric White Dashed Lane Dividers (Radius 47m)
    const numRoundaboutDashes = 32;
    for (let i = 0; i < numRoundaboutDashes; i++) {
      const angle = (i / numRoundaboutDashes) * Math.PI * 2;
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 3.6), lineMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.rotation.z = -angle;
      stripe.position.set(
        Math.cos(angle) * 47,
        0.08,
        620 + Math.sin(angle) * 47
      );
      stripe.renderOrder = 3;
      fountainGroup.add(stripe);
    }

    // Monumental Pedestal (6m x 16m x 6m)
    const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5 });
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(6.0, 16.0, 6.0), pedestalMat);
    pedestal.position.set(0, 8.5, 620);
    pedestal.castShadow = true;
    fountainGroup.add(pedestal);

    // Welcoming Statues (Scaled Colossal Size)
    const statueMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 });
    const torsoM = new THREE.Mesh(new THREE.BoxGeometry(1.8, 4.0, 1.3), statueMat);
    torsoM.position.set(-1.4, 18.5, 620);
    torsoM.castShadow = true;
    fountainGroup.add(torsoM);

    const armM = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.0, 0.7), statueMat);
    armM.position.set(-2.5, 20.5, 620);
    armM.rotation.z = 0.5;
    armM.castShadow = true;
    fountainGroup.add(armM);

    const torsoF = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.8, 1.2), statueMat);
    torsoF.position.set(1.4, 18.4, 620);
    torsoF.castShadow = true;
    fountainGroup.add(torsoF);

    const armF = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.0, 0.7), statueMat);
    armF.position.set(2.5, 20.4, 620);
    armF.rotation.z = -0.5;
    armF.castShadow = true;
    fountainGroup.add(armF);

    // Dynamic Fountain Spray Jets
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const jet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.9, 7.0, 8, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
      );
      jet.position.set(Math.cos(ang) * 20, 4.8, 620 + Math.sin(ang) * 20);
      fountainGroup.add(jet);
    }

    parkWorldGroup.add(fountainGroup);

    // Bundaran HI Collider (in park world coords)
    colliders.push({
      type: 'circle',
      x: 0,
      z: 620,
      radius: 33.0,
      minY: 0,
      maxY: 2.5,
      isWalkableTop: true,
      name: 'Kolam Air Mancur Bundaran HI'
    });

    // Build Sanctum Narnia Exterior Pavilion in Monas Park (Northeast Lawn x = 185, z = -85)
    this.buildSanctumExteriorPavilion(parkWorldGroup, colliders);

    // Ensure world matrices are computed cleanly across the scene hierarchy
    parkWorldGroup.updateMatrixWorld(true);
    museumGroup.updateMatrixWorld(true);

    // Build Secret Sanctum Interior Room (Isolated at y = -180.0)
    const { sanctumGroup, sanctumLights, sanctumArtifacts } = this.buildSanctumInteriorRoom(scene, colliders);

    // Ensure full hierarchy world matrices are properly computed
    sanctumGroup.updateMatrixWorld(true);

    return {
      monasFlameLight: flameLight,
      sunLight,
      ambientLight,
      hemiLight,
      dioramas,
      parkWorldGroup,
      museumGroup,
      clouds,
      sunGroup,
      museumLights,
      sanctumGroup,
      sanctumLights,
      sanctumArtifacts
    };
  }
}
