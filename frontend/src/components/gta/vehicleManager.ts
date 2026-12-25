import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { WorldCollider, VehicleState } from './types';

export interface BajajMeshResult {
  group: THREE.Group;
  paintedParts: THREE.Mesh[];
  wheels: (THREE.Mesh | THREE.Group)[];
  headlightBeam: THREE.Mesh;
}

export class GtaVehicleManager {
  /**
   * Builds the realistic 3D Bajaj BBG vehicle with custom skins, chrome trims, headlights, and wheels
   */
  public static buildBajajMesh(
    vehicleState: VehicleState,
    initialSkin: 'classic_orange' | 'batik_gold' | 'neon_cyber' | 'merah_putih',
    isNightMode: boolean
  ): BajajMeshResult {
    const bajajGroup = new THREE.Group();
    const paintedParts: THREE.Mesh[] = [];

    // Skin Color Mapping
    const skinColors: Record<string, number> = {
      classic_orange: 0xea580c,
      batik_gold: 0xd97706,
      neon_cyber: 0x06b6d4,
      merah_putih: 0xdc2626
    };

    const bajajBodyMat = new THREE.MeshStandardMaterial({
      color: skinColors[initialSkin] || 0xea580c,
      roughness: 0.22,
      metalness: 0.35
    });

    const bajajDarkVinylMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.85,
      metalness: 0.1
    });

    const bajajChromeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.08
    });

    const bajajRubberMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.9
    });

    const bajajGlassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      roughness: 0.05
    });

    const bajajSeatMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.8
    });

    const bajajGoldBatikMat = new THREE.MeshStandardMaterial({
      color: 0x854d0e,
      roughness: 0.6
    });

    // 1. Lower Chassis & Floor Frame
    const chassisFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.3, 3.5), bajajDarkVinylMat);
    chassisFrame.position.y = 0.45;
    chassisFrame.castShadow = true;
    bajajGroup.add(chassisFrame);

    // Front Bumper (Tubular Chrome Crash Guard)
    const frontBumper = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.0, 12), bajajChromeMat);
    frontBumper.rotateZ(Math.PI / 2);
    frontBumper.position.set(0, 0.45, 1.82);
    bajajGroup.add(frontBumper);

    // Front Bumper Over-riders
    const bOverL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), bajajChromeMat);
    bOverL.position.set(-0.7, 0.55, 1.82);
    bajajGroup.add(bOverL);
    const bOverR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), bajajChromeMat);
    bOverR.position.set(0.7, 0.55, 1.82);
    bajajGroup.add(bOverR);

    // Rear Bumper
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 0.15), bajajDarkVinylMat);
    rearBumper.position.set(0, 0.45, -1.8);
    bajajGroup.add(rearBumper);

    // 2. Aerodynamic Sloping Front Nose & Cowl (Iconic Bajaj Front Profile)
    const noseGeo = new THREE.CylinderGeometry(0.75, 1.15, 1.25, 16, 1, false, -Math.PI / 2, Math.PI);
    noseGeo.rotateY(Math.PI / 2);
    const bajajNose = new THREE.Mesh(noseGeo, bajajBodyMat);
    bajajNose.name = 'bajaj_painted_panel';
    bajajNose.position.set(0, 1.05, 1.25);
    bajajNose.castShadow = true;
    bajajGroup.add(bajajNose);
    paintedParts.push(bajajNose);

    // Front Louvered Air Grille
    const grilleMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.45), new THREE.MeshBasicMaterial({ color: 0x09090b }));
    grilleMesh.position.set(0, 0.9, 1.85);
    bajajGroup.add(grilleMesh);

    // Horizontal Chrome Slats on Grille
    for (let g = 0; g < 3; g++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.03, 0.02), bajajChromeMat);
      slat.position.set(0, 0.78 + g * 0.12, 1.86);
      bajajGroup.add(slat);
    }

    // Chrome Bajaj Logo Badge
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 12), bajajChromeMat);
    badge.rotateX(Math.PI / 2);
    badge.position.set(0, 1.2, 1.83);
    bajajGroup.add(badge);

    // Front Mudguard (Curved Fender over front wheel)
    const frontFender = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.42, 14, 1, true, 0, Math.PI), bajajBodyMat);
    frontFender.name = 'bajaj_painted_panel';
    frontFender.rotateZ(Math.PI / 2);
    frontFender.position.set(0, 0.55, 1.4);
    bajajGroup.add(frontFender);
    paintedParts.push(frontFender);

    // 3. Main Cabin Body & Cutaway Open Doors
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.95, 2.4), bajajBodyMat);
    mainBody.name = 'bajaj_painted_panel';
    mainBody.position.set(0, 0.95, -0.45);
    mainBody.castShadow = true;
    bajajGroup.add(mainBody);
    paintedParts.push(mainBody);

    // Rear engine cover hump
    const engineHump = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.65, 0.8), bajajBodyMat);
    engineHump.name = 'bajaj_painted_panel';
    engineHump.position.set(0, 0.8, -1.45);
    bajajGroup.add(engineHump);
    paintedParts.push(engineHump);

    // Louvers on rear engine door
    for (let el = 0; el < 4; el++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.02), new THREE.MeshBasicMaterial({ color: 0x18181b }));
      louver.position.set(0, 0.65 + el * 0.1, -1.86);
      bajajGroup.add(louver);
    }

    // Jakarta License Plate Front & Rear
    const plateMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.03), plateMat);
    frontPlate.position.set(0, 0.35, 1.84);
    bajajGroup.add(frontPlate);

    const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.22, 0.03), plateMat);
    rearPlate.position.set(0, 0.35, -1.88);
    bajajGroup.add(rearPlate);

    // 4. Cabin Interior: Driver Cockpit & Passenger Lounge
    const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.22, 0.65), bajajSeatMat);
    driverSeat.position.set(0, 0.9, 0.35);
    bajajGroup.add(driverSeat);

    // Motorcycle Handlebar & Steering Column
    const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.75, 8), bajajChromeMat);
    steerCol.rotateX(0.28);
    steerCol.position.set(0, 1.25, 0.95);
    bajajGroup.add(steerCol);

    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 8), bajajChromeMat);
    handlebar.rotateZ(Math.PI / 2);
    handlebar.position.set(0, 1.55, 0.85);
    bajajGroup.add(handlebar);

    const gripL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 8), bajajRubberMat);
    gripL.rotateZ(Math.PI / 2);
    gripL.position.set(-0.45, 1.55, 0.85);
    bajajGroup.add(gripL);
    const gripR = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 8), bajajRubberMat);
    gripR.rotateZ(Math.PI / 2);
    gripR.position.set(0.45, 1.55, 0.85);
    bajajGroup.add(gripR);

    // Speedometer Gauge Cluster
    const speedo = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), bajajChromeMat);
    speedo.rotateX(0.45);
    speedo.position.set(0, 1.56, 0.92);
    bajajGroup.add(speedo);

    // Dual Chrome Side Mirrors
    const mirrorStemL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), bajajChromeMat);
    mirrorStemL.rotateZ(-0.4);
    mirrorStemL.position.set(-0.65, 1.7, 0.85);
    bajajGroup.add(mirrorStemL);
    const mirrorHeadL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 12), bajajChromeMat);
    mirrorHeadL.rotateY(Math.PI / 2);
    mirrorHeadL.position.set(-0.76, 1.82, 0.85);
    bajajGroup.add(mirrorHeadL);

    const mirrorStemR = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), bajajChromeMat);
    mirrorStemR.rotateZ(0.4);
    mirrorStemR.position.set(0.65, 1.7, 0.85);
    bajajGroup.add(mirrorStemR);
    const mirrorHeadR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 12), bajajChromeMat);
    mirrorHeadR.rotateY(Math.PI / 2);
    mirrorHeadR.position.set(0.76, 1.82, 0.85);
    bajajGroup.add(mirrorHeadR);

    // Passenger Bench Seat (Spacious Rear)
    const passSeat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.25, 0.85), bajajGoldBatikMat);
    passSeat.position.set(0, 0.85, -0.9);
    bajajGroup.add(passSeat);

    const passBackrest = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 0.18), bajajGoldBatikMat);
    passBackrest.position.set(0, 1.25, -1.35);
    bajajGroup.add(passBackrest);

    // 5. Roof Pillars & Rounded Vinyl Roof
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.5 });
    const pGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6);
    const pilFL = new THREE.Mesh(pGeo, pillarMat);
    pilFL.position.set(-1.1, 1.85, 0.95);
    bajajGroup.add(pilFL);
    const pilFR = new THREE.Mesh(pGeo, pillarMat);
    pilFR.position.set(1.1, 1.85, 0.95);
    bajajGroup.add(pilFR);
    const pilRL = new THREE.Mesh(pGeo, pillarMat);
    pilRL.position.set(-1.1, 1.85, -1.6);
    bajajGroup.add(pilRL);
    const pilRR = new THREE.Mesh(pGeo, pillarMat);
    pilRR.position.set(1.1, 1.85, -1.6);
    bajajGroup.add(pilRR);

    // Curved Aerodynamic Vinyl Roof
    const roofCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(1.22, 1.22, 2.7, 24, 1, false, 0, Math.PI),
      bajajDarkVinylMat
    );
    roofCylinder.rotateZ(Math.PI / 2);
    roofCylinder.rotateY(Math.PI / 2);
    roofCylinder.position.set(0, 2.35, -0.3);
    roofCylinder.scale.set(1.0, 0.28, 1.0);
    roofCylinder.castShadow = true;
    bajajGroup.add(roofCylinder);

    // Rolled Canvas Weather Flaps above doors
    const canvasFlapGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.3, 8);
    canvasFlapGeo.rotateX(Math.PI / 2);
    const flapL = new THREE.Mesh(canvasFlapGeo, bajajDarkVinylMat);
    flapL.position.set(-1.18, 2.2, -0.3);
    bajajGroup.add(flapL);
    const flapR = new THREE.Mesh(canvasFlapGeo, bajajDarkVinylMat);
    flapR.position.set(1.18, 2.2, -0.3);
    bajajGroup.add(flapR);

    // Windshield Frame & Glass
    const wFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 0.08), bajajDarkVinylMat);
    wFrame.position.set(0, 1.85, 1.05);
    bajajGroup.add(wFrame);

    const windshield = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.78), bajajGlassMat);
    windshield.position.set(0, 1.85, 1.1);
    bajajGroup.add(windshield);

    // Windshield Wiper
    const wiper = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 4), bajajChromeMat);
    wiper.rotateZ(0.5);
    wiper.position.set(-0.25, 1.85, 1.12);
    bajajGroup.add(wiper);

    // Rear Viewport Window in vinyl back
    const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.45), bajajGlassMat);
    rearGlass.position.set(0, 1.85, -1.66);
    bajajGroup.add(rearGlass);

    // Spare Tire mounted on the back
    const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.26, 14), bajajRubberMat);
    spareTire.rotateX(Math.PI / 2);
    spareTire.position.set(0, 1.25, -1.82);
    spareTire.castShadow = true;
    bajajGroup.add(spareTire);

    // 6. Realistic Headlight, Tail Lights & Turn Signals
    const hlBucket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.35, 16), bajajChromeMat);
    hlBucket.rotateX(Math.PI / 2);
    hlBucket.position.set(0, 1.12, 1.85);
    bajajGroup.add(hlBucket);

    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfde047,
      emissiveIntensity: 0.9
    });
    const headlight = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), lightMat);
    headlight.position.set(0, 1.12, 2.03);
    bajajGroup.add(headlight);

    // Turn Indicators Front
    const indMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.8 });
    const indL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.08), indMat);
    indL.position.set(-0.65, 1.12, 1.78);
    bajajGroup.add(indL);
    const indR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.08), indMat);
    indR.position.set(0.65, 1.12, 1.78);
    bajajGroup.add(indR);

    // Tail Lights Rear
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.85 });
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.15, 0.08), tailMat);
    tailL.position.set(-0.95, 0.75, -1.87);
    bajajGroup.add(tailL);
    const tailR = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.15, 0.08), tailMat);
    tailR.position.set(0.95, 0.75, -1.87);
    bajajGroup.add(tailR);

    // Spotlight & Volumetric Cone
    const bajajSpot = new THREE.SpotLight(0xfef08a, 2.8, 50, Math.PI / 6, 0.35);
    bajajSpot.position.set(0, 1.15, 2.05);
    bajajSpot.target.position.set(0, 0, 18);
    bajajGroup.add(bajajSpot);
    bajajGroup.add(bajajSpot.target);

    const coneGeo = new THREE.ConeGeometry(3.6, 18, 16, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, 9);
    const coneMatBeam = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const headlightBeam = new THREE.Mesh(coneGeo, coneMatBeam);
    headlightBeam.position.set(0, 1.12, 2.0);
    headlightBeam.visible = isNightMode;
    bajajGroup.add(headlightBeam);

    // 7. Sculpted Wheels
    const buildBajajWheel = () => {
      const wGroup = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.34, 18), bajajRubberMat);
      tire.rotateZ(Math.PI / 2);
      tire.castShadow = true;
      wGroup.add(tire);

      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.35, 14), bajajChromeMat);
      rim.rotateZ(Math.PI / 2);
      wGroup.add(rim);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.37, 8), bajajChromeMat);
      hub.rotateZ(Math.PI / 2);
      wGroup.add(hub);

      return wGroup;
    };

    const fWheelGroup = buildBajajWheel();
    fWheelGroup.position.set(0, 0.44, 1.4);
    bajajGroup.add(fWheelGroup);

    const rWheelLGroup = buildBajajWheel();
    rWheelLGroup.position.set(-1.18, 0.44, -1.05);
    bajajGroup.add(rWheelLGroup);

    const rWheelRGroup = buildBajajWheel();
    rWheelRGroup.position.set(1.18, 0.44, -1.05);
    bajajGroup.add(rWheelRGroup);

    // Muffler
    const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.65, 10), bajajChromeMat);
    muffler.rotateX(Math.PI / 2);
    muffler.position.set(-0.75, 0.32, -1.75);
    bajajGroup.add(muffler);

    const tailPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0x3f3f46 }));
    tailPipe.rotateX(Math.PI / 2);
    tailPipe.position.set(-0.75, 0.32, -2.12);
    bajajGroup.add(tailPipe);

    bajajGroup.position.set(vehicleState.x, 0, vehicleState.z);
    bajajGroup.rotation.y = vehicleState.rotY;

    return {
      group: bajajGroup,
      paintedParts,
      wheels: [fWheelGroup, rWheelLGroup, rWheelRGroup],
      headlightBeam
    };
  }

  /**
   * Updates painted body panels of the Bajaj to the requested skin
   */
  public static applySkin(
    paintedParts: THREE.Mesh[],
    skin: 'classic_orange' | 'batik_gold' | 'neon_cyber' | 'merah_putih'
  ) {
    const skinColors: Record<string, number> = {
      classic_orange: 0xea580c,
      batik_gold: 0xd97706,
      neon_cyber: 0x06b6d4,
      merah_putih: 0xdc2626
    };
    const targetColor = skinColors[skin] || 0xea580c;
    paintedParts.forEach((part) => {
      if ((part.material as THREE.MeshStandardMaterial)?.color) {
        (part.material as THREE.MeshStandardMaterial).color.setHex(targetColor);
      }
    });
  }

  /**
   * Spawns parked realistic 3D vehicles (KayKit Blue Taxis, Police Cars, Executive Sedans)
   * Scaled by 8.5x (real automotive dimensions: 8.0m length, 3.2m height, 3.6m width)
   * Harmoniously matched with the 3.8m avatar with accurate 3D walkable colliders so player can jump on roofs!
   */
  public static buildParkedCars(
    scene: THREE.Scene,
    colliders: WorldCollider[]
  ) {
    const gltfLoader = new GLTFLoader();

    const parkedCarsData = [
      { model: 'car_taxi', x: -32, z: 380, rot: 0, name: 'Taksi Biru Batavia' },
      { model: 'car_police', x: 32, z: 380, rot: 0, name: 'Mobil Polisi Patroli Polda' },
      { model: 'car_sedan', x: -32, z: 460, rot: 0, name: 'Mobil Sedan Eksekutif' },
      { model: 'car_hatchback', x: 32, z: 460, rot: 0, name: 'Mobil Hatchback Merah' },
      { model: 'car_taxi', x: 42, z: 620, rot: Math.PI / 2, name: 'Taksi Bundaran HI' },
      { model: 'car_sedan', x: -42, z: 620, rot: -Math.PI / 2, name: 'Mobil Sedan Silver' },
      { model: 'car_police', x: -85, z: 345, rot: Math.PI / 2, name: 'Patroli Polda Merdeka Selatan' },
      { model: 'car_taxi', x: 85, z: 345, rot: -Math.PI / 2, name: 'Taksi Antar Kota Merdeka' }
    ];

    parkedCarsData.forEach((pc) => {
      gltfLoader.load(`/assets/models/kaykit/${pc.model}.gltf`, (gltf) => {
        const carMesh = gltf.scene.clone(true);
        // SCALE 8.5x: Grand life-sized proportion matching avatar height!
        carMesh.scale.set(8.5, 8.5, 8.5);
        carMesh.position.set(pc.x, 0, pc.z);
        carMesh.rotation.y = pc.rot;
        carMesh.traverse((c) => {
          if ((c as THREE.Mesh).isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
            const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
            if (m && m.isMeshStandardMaterial) {
              m.roughness = 0.25;
              m.metalness = 0.35;
            }
          }
        });
        scene.add(carMesh);

        if (pc.model === 'car_police') {
          const policeBeacon = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.35, 0.5, 8),
            new THREE.MeshBasicMaterial({ color: 0x3b82f6 })
          );
          policeBeacon.position.set(pc.x, 3.3, pc.z);
          scene.add(policeBeacon);
        }
      });

      // 3D physics box collider: 8.0m length, 3.6m width, 3.0m height with walkable top
      const isRot90 = Math.abs(Math.sin(pc.rot)) > 0.5;
      const halfLen = 4.0; // 8.0m total length
      const halfWid = 1.8; // 3.6m total width
      colliders.push({
        type: 'box',
        minX: pc.x - (isRot90 ? halfLen : halfWid),
        maxX: pc.x + (isRot90 ? halfLen : halfWid),
        minZ: pc.z - (isRot90 ? halfWid : halfLen),
        maxZ: pc.z + (isRot90 ? halfWid : halfLen),
        minY: 0,
        maxY: 3.0,
        isWalkableTop: true,
        name: pc.name
      });
    });
  }
}
