import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowLeft,
  Camera,
  Compass,
  Loader2,
  Minus,
  Plus,
  RefreshCw,
  RotateCw,
  ScanLine,
  ShieldAlert,
  Smartphone,
  Sparkles,
  X
} from 'lucide-react';
import { ArRouteParams } from '../lib/arLink';
import { buildArtifactForAr } from '../lib/artifactModels';

type ArMode = 'checking' | 'webxr' | 'camera' | 'orbit';
type ArStage = 'intro' | 'starting' | 'scanning' | 'placed' | 'error';

interface ArExperienceProps {
  params: ArRouteParams;
}

const ARTIFACT_LABELS: Record<string, string> = {
  keris_pusaka: 'Keris Pusaka Nusantara',
  rencong_aceh: 'Rencong Meucugek Aceh',
  kujang_pajajaran: 'Kujang Pusaka Pajajaran',
  mandau_dayak: 'Mandau Pusaka Dayak',
  badik_sulawesi: 'Badik Gecong Pamor Bugis-Makassar',
  celurit_madura: 'Celurit Sakral Madura',
  piso_gaja_dompak: 'Piso Gaja Dompak Batak',
  parang_salawaku: 'Parang & Salawaku Maluku',
  trisula_palembang: 'Tombak Trisula Sriwijaya',
  golok_jawara: 'Golok Jawara Ciomas & Betawi',
  busur_panah_papua: 'Busur & Panah Pusaka Papua',
  pedang_santi_minahasa: 'Pedang Santi Kabasaran Minahasa',
  pedang_jenawi: 'Pedang Jenawi Melayu Riau',
  karambit_minang: 'Kurambiak Cakar Harimau Minang',
  sipet_sumpit: 'Sipet Sumpit Ksatria Dayak',
  belati_kasuari: 'Belati Tulang Kasuari Papua',
  tombak_kalawai: 'Tombak Kalawai Cabang Maluku',
  stupa_candi: 'Stupa Candi Borobudur',
  rumah_gadang: 'Rumah Gadang Minangkabau',
  honai_papua: 'Rumah Adat Honai Papua',
  topeng_barong: 'Topeng Barong Ket Bali',
  reog_barong: 'Dadap Merak Reog Ponorogo',
  angklung_bambu: 'Angklung Nada Bambu Sunda',
  sasando_rote: 'Sasando Rote NTT',
  perahu_phinisi: 'Perahu Layar Phinisi Bugis',
  gasing_tradisional: 'Gasing Kayu Tradisional',
  kendil_jamu: 'Kendil Jamu Tanah Liat'
};

const ARTIFACT_DESCRIPTIONS: Record<string, string> = {
  keris_pusaka: 'Bilah berpamor luk berkelok dengan hulu deder kayu jati dan ganja bertatah permata, lambang kedaulatan jiwa dan keselarasan mikrokosmos-makrokosmos.',
  rencong_aceh: 'Pusaka ksatria Serambi Mekkah berhulu meucugek tanduk menyerupai huruf Ba/Lam, simbol keteguhan syariat dan kepahlawanan rakyat Aceh.',
  kujang_pajajaran: 'Bilah sakral Sunda dengan tiga mata panyerepan Trimurti dan hulu Macan Lodaya Prabu Siliwangi, memancarkan wibawa keadilan dan kesuburan nusantara.',
  mandau_dayak: 'Pedang pusaka ksatria suku Dayak bertatah kuningan geometris, hulu tanduk rusa berukir naga Asu dan rumbai rambut ksatria, sarat magis perlindungan leluhur.',
  badik_sulawesi: 'Senjata pamor kurissi khas Bugis-Makassar berhulu panggaleng mirip pistol, melambangkan kehormatan, siri na pesse, dan kesetiaan jiwa pelaut.',
  celurit_madura: 'Bilah sabit lengkung baja pamor bulu ayam dengan gagang kayu berikat kuningan, simbol keberanian pantang menyerah ksatria Sakera.',
  piso_gaja_dompak: 'Pedang pusaka raja-raja Batak Sisingamangaraja, berhulu ukiran makhluk mitologis Singa berbelalai gajah dan berselubung perak Gorga.',
  parang_salawaku: 'Pasangan parang baja tempa dan perisai kayu Salawaku bertatah kulit kerang mutiara, warisan perjuangan Kapitan Pattimura menjaga tanah Maluku.',
  trisula_palembang: 'Mata tombak bercabang tiga bersalut kencana teratai warisan kemegahan Sriwijaya dan Kesultanan Palembang, lambang kekuasaan tiga alam semesta.',
  golok_jawara: 'Bilah tebal carbon steel ujung turun berhulu ukiran kepala burung gagak ksatria jawara Banten dan Betawi, pusaka penjaga kebenaran dan silat nusantara.',
  busur_panah_papua: 'Busur kayu besi lentur bering tali rotan dengan anak panah bambu bertaji tulang kasuari, pusaka berburu dan pertahanan adat pegunungan Papua.',
  pedang_santi_minahasa: 'Pedang perang bermata lurus dihiasi rumbai merah ksatria Kabasaran Minahasa, pemantik api semangat ksatria penolak bala.',
  pedang_jenawi: 'Pedang lurus laksamana maritim Melayu dengan pembatas kuningan dan lilitan kawat emas, simbol daulat bahari Selat Malaka.',
  karambit_minang: 'Bilah cakar harimau lengkung berlubang cincin jari khas silat Minangkabau, dirancang untuk kecepatan pertahanan jarak dekat yang mematikan.',
  sipet_sumpit: 'Pipa tiup kayu ulin bermoncong tombak tempa dan tabung damek bambu, pusaka senyap berburu Dayak rimba Borneo.',
  belati_kasuari: 'Belati tajam ukir motif spiral tanah liat dari tulang kaki burung kasuari sakral Papua, sarana inisiasi dan kewibawaan kepala suku.',
  tombak_kalawai: 'Tombak multi-taji cabang berduri pengait dari Maluku dan pesisir Papua, warisan kearifan bahari dan pertahanan laut.'
};

/** Plays a rich pentatonic gamelan chime when pusaka is placed or inspected. */
const playCulturalChime = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99, 1046.50];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 1.3);
    });
  } catch {
    // Audio optional / silenced
  }
};

/** Classic DeviceOrientationControls math, inlined (removed from three core). */
const applyDeviceOrientation = (
  quaternion: THREE.Quaternion,
  alpha: number,
  beta: number,
  gamma: number,
  screenOrientation: number
) => {
  const zee = new THREE.Vector3(0, 0, 1);
  const euler = new THREE.Euler();
  const q0 = new THREE.Quaternion();
  const q1 = new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5));

  euler.set(beta, alpha, -gamma, 'YXZ');
  quaternion.setFromEuler(euler);
  quaternion.multiply(q1);
  quaternion.multiply(q0.setFromAxisAngle(zee, -screenOrientation));
};

export const ArExperience: React.FC<ArExperienceProps> = ({ params }) => {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const artifactRef = useRef<THREE.Group | null>(null);
  const reticleRef = useRef<THREE.Mesh | null>(null);
  const haloRef = useRef<THREE.Points | null>(null);
  const sessionRef = useRef<XRSession | null>(null);
  const hitTestSourceRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const gyroActiveRef = useRef(false);
  const screenOrientationRef = useRef(0);
  const deviceQuaternionRef = useRef(new THREE.Quaternion());
  const userRotationRef = useRef(0);
  const userScaleRef = useRef(1);
  const autoSpinRef = useRef(true);
  const pendingAnchorRef = useRef(false);

  const [mode, setMode] = useState<ArMode>('checking');
  const [stage, setStage] = useState<ArStage>('intro');
  const [message, setMessage] = useState<string>('');
  const [hintVisible, setHintVisible] = useState(true);
  const [autoSpin, setAutoSpin] = useState(true);

  const artifactLabel = ARTIFACT_LABELS[params.artifact] || params.artifact.replace(/_/g, ' ');
  const atlasUrl = useMemo(() => {
    const { origin, pathname } = window.location;
    return `${origin}${pathname}`;
  }, []);

  // ---------------------------------------------------------------------------
  // Capability probe
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let cancelled = false;

    const probe = async () => {
      const xr = (navigator as any).xr;
      if (xr?.isSessionSupported) {
        try {
          const supported = await xr.isSessionSupported('immersive-ar');
          if (!cancelled && supported) {
            setMode('webxr');
            return;
          }
        } catch {
          /* fall through to camera mode */
        }
      }

      if (cancelled) return;

      const hasCamera = !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;
      setMode(hasCamera ? 'camera' : 'orbit');
    };

    probe();
    return () => {
      cancelled = true;
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Scene bootstrap (runs once; reused by every mode)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.01, 40);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.xr.enabled = true;
    host.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    scene.add(new THREE.HemisphereLight(0xfff5ea, 0x1f2937, 1.5));
    const keyLight = new THREE.DirectionalLight(0xffe7b5, 2.2);
    keyLight.position.set(1.5, 3, 1.5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
    fillLight.position.set(-2, 1, -1.5);
    scene.add(fillLight);

    // Artifact (base resting on its own origin, ~45 cm tall, visible immediately in preview & active AR)
    const { group: artifact } = buildArtifactForAr(params.artifact, 0.45);
    artifact.position.set(0, 0.08, -0.85);
    artifact.visible = true;
    scene.add(artifact);
    artifactRef.current = artifact;

    // Golden halo, same signature look as the Studio 3D viewer
    const haloCount = 90;
    const haloPositions = new Float32Array(haloCount * 3);
    for (let i = 0; i < haloCount * 3; i += 3) {
      haloPositions[i] = (Math.random() - 0.5) * 0.7;
      haloPositions[i + 1] = Math.random() * 0.6;
      haloPositions[i + 2] = (Math.random() - 0.5) * 0.7;
    }
    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPositions, 3));
    const halo = new THREE.Points(
      haloGeo,
      new THREE.PointsMaterial({ color: 0xd4af37, size: 0.008, transparent: true, opacity: 0.8 })
    );
    artifact.add(halo);
    haloRef.current = halo;

    // Contact ring, so the artifact reads as standing on a surface
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.16, 0.2, 48),
      new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    artifact.add(ring);

    // WebXR hit-test reticle
    const reticle = new THREE.Mesh(
      new THREE.RingGeometry(0.07, 0.09, 48),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    reticle.rotation.x = -Math.PI / 2;
    reticle.matrixAutoUpdate = false;
    reticle.visible = false;
    scene.add(reticle);
    reticleRef.current = reticle;

    const clock = new THREE.Clock();

    renderer.setAnimationLoop((_time, frame) => {
      const elapsed = clock.getElapsedTime();

      if (haloRef.current) {
        haloRef.current.rotation.y = elapsed * 0.25;
        haloRef.current.position.y = Math.sin(elapsed * 0.8) * 0.02;
      }

      if (artifactRef.current) {
        const spin = autoSpinRef.current ? elapsed * 0.35 : 0;
        artifactRef.current.rotation.y = userRotationRef.current + spin;
        artifactRef.current.scale.setScalar(userScaleRef.current);
      }

      // --- WebXR: run the plane hit-test and park the reticle on the surface
      if (frame && renderer.xr.isPresenting) {
        const referenceSpace = renderer.xr.getReferenceSpace();
        const source = hitTestSourceRef.current;
        if (referenceSpace && source) {
          const hits = frame.getHitTestResults(source);
          if (hits.length > 0) {
            const pose = hits[0].getPose(referenceSpace);
            if (pose && reticleRef.current) {
              reticleRef.current.visible = !artifactRef.current?.visible;
              reticleRef.current.matrix.fromArray(pose.transform.matrix);
            }
          } else if (reticleRef.current) {
            reticleRef.current.visible = false;
          }
        }
      }

      // --- Camera / orbit fallback: drive the camera from the gyroscope
      if (!renderer.xr.isPresenting && cameraRef.current) {
        if (gyroActiveRef.current) {
          cameraRef.current.quaternion.copy(deviceQuaternionRef.current);
        }

        // Drop the artifact 1.3 m ahead of wherever the phone is actually
        // pointing on the first rendered frame, so it never spawns off-screen.
        if (pendingAnchorRef.current && artifactRef.current) {
          const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(cameraRef.current.quaternion);
          forward.y = 0;
          if (forward.lengthSq() < 1e-6) forward.set(0, 0, -1);
          forward.normalize().multiplyScalar(1.3);
          artifactRef.current.position.copy(cameraRef.current.position).add(forward);
          artifactRef.current.position.y -= 0.35;
          artifactRef.current.visible = true;
          pendingAnchorRef.current = false;
        }

        renderer.render(scene, cameraRef.current);
      } else if (renderer.xr.isPresenting) {
        renderer.render(scene, camera);
      }
    });

    const handleResize = () => {
      if (!rendererRef.current || !cameraRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const handleScreenOrientation = () => {
      screenOrientationRef.current = THREE.MathUtils.degToRad(Number(window.orientation) || 0);
    };
    handleScreenOrientation();
    window.addEventListener('orientationchange', handleScreenOrientation);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleScreenOrientation);
      renderer.setAnimationLoop(null);
      sessionRef.current?.end().catch(() => undefined);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose?.();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose?.());
        else material?.dispose?.();
      });
      renderer.dispose();
      host.innerHTML = '';
    };
  }, [params.artifact]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  // ---------------------------------------------------------------------------
  // Touch gestures: one finger rotates, two fingers scale
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let lastX = 0;
    let pinchStart = 0;
    let pinchScale = 1;

    const distance = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        lastX = e.touches[0].clientX;
      } else if (e.touches.length === 2) {
        pinchStart = distance(e.touches);
        pinchScale = userScaleRef.current;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const dx = e.touches[0].clientX - lastX;
        lastX = e.touches[0].clientX;
        userRotationRef.current += dx * 0.01;
        if (Math.abs(dx) > 1) setAutoSpin(false);
      } else if (e.touches.length === 2 && pinchStart > 0) {
        const ratio = distance(e.touches) / pinchStart;
        userScaleRef.current = THREE.MathUtils.clamp(pinchScale * ratio, 0.3, 4);
      }
    };

    host.addEventListener('touchstart', onTouchStart, { passive: true });
    host.addEventListener('touchmove', onTouchMove, { passive: true });

    let dragging = false;
    let lastMouseX = 0;
    const onMouseDown = (e: MouseEvent) => {
      dragging = true;
      lastMouseX = e.clientX;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      userRotationRef.current += (e.clientX - lastMouseX) * 0.01;
      lastMouseX = e.clientX;
      setAutoSpin(false);
    };
    const onMouseUp = () => {
      dragging = false;
    };
    host.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      host.removeEventListener('touchstart', onTouchStart);
      host.removeEventListener('touchmove', onTouchMove);
      host.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Mode: real WebXR immersive-ar with surface hit-testing
  // ---------------------------------------------------------------------------
  const startWebXr = useCallback(async () => {
    const renderer = rendererRef.current;
    const xr = (navigator as any).xr;
    if (!renderer || !xr) return;

    setStage('starting');
    setMessage('');

    try {
      const session: XRSession = await xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay', 'light-estimation'],
        domOverlay: overlayRef.current ? { root: overlayRef.current } : undefined
      });

      sessionRef.current = session;
      renderer.xr.setReferenceSpaceType('local');
      await renderer.xr.setSession(session as any);

      const viewerSpace = await (session as any).requestReferenceSpace('viewer');
      hitTestSourceRef.current = await (session as any).requestHitTestSource({ space: viewerSpace });

      if (artifactRef.current) artifactRef.current.visible = false;
      setStage('scanning');
      setHintVisible(true);

      const onSelect = () => {
        const reticle = reticleRef.current;
        const artifact = artifactRef.current;
        if (!reticle || !artifact || !reticle.visible) return;

        artifact.position.setFromMatrixPosition(reticle.matrix);
        artifact.visible = true;
        reticle.visible = false;
        setStage('placed');
        setHintVisible(false);
        playCulturalChime();
      };
      session.addEventListener('select', onSelect);

      session.addEventListener('end', () => {
        session.removeEventListener('select', onSelect);
        hitTestSourceRef.current = null;
        sessionRef.current = null;
        if (artifactRef.current) artifactRef.current.visible = false;
        if (reticleRef.current) reticleRef.current.visible = false;
        setStage('intro');
      });
    } catch (err: any) {
      setStage('error');
      setMessage(
        err?.name === 'NotAllowedError'
          ? 'Izin AR ditolak. Buka ulang tautan lalu pilih "Izinkan" agar kamera dapat memetakan ruangan.'
          : 'Sesi AR gagal dimulai. Pastikan Google Play Services for AR (ARCore) terpasang dan Chrome sudah versi terbaru.'
      );
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Mode: camera passthrough + gyroscope (iOS Safari / devices without WebXR)
  // ---------------------------------------------------------------------------
  const startCameraMode = useCallback(async () => {
    setStage('starting');
    setMessage('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }

      // Ask for gyro access (iOS 13+ requires a user gesture)
      const orientationEvent = (window as any).DeviceOrientationEvent;
      if (orientationEvent?.requestPermission) {
        try {
          const result = await orientationEvent.requestPermission();
          gyroActiveRef.current = result === 'granted';
        } catch {
          gyroActiveRef.current = false;
        }
      } else {
        gyroActiveRef.current = 'DeviceOrientationEvent' in window;
      }

      const artifact = artifactRef.current;
      const camera = cameraRef.current;
      if (artifact && camera) {
        camera.position.set(0, 0, 0);
        if (!gyroActiveRef.current) camera.quaternion.identity();
        // Anchored on the first frame, once the gyro has reported an orientation
        artifact.visible = false;
        pendingAnchorRef.current = true;
      }

      setStage('placed');
      setHintVisible(true);
      playCulturalChime();
      window.setTimeout(() => setHintVisible(false), 6000);
    } catch (err: any) {
      setStage('error');
      setMessage(
        err?.name === 'NotAllowedError'
          ? 'Izin kamera ditolak. Aktifkan akses kamera di pengaturan browser, lalu muat ulang halaman ini.'
          : 'Kamera tidak dapat diakses. Anda tetap bisa menikmati artefak dalam mode 3D penuh.'
      );
    }
  }, []);

  const startOrbitMode = useCallback(() => {
    const artifact = artifactRef.current;
    const camera = cameraRef.current;
    if (artifact && camera) {
      artifact.position.set(0, -0.3, -1.1);
      artifact.visible = true;
      camera.position.set(0, 0, 0);
      camera.quaternion.identity();
    }
    gyroActiveRef.current = false;
    setStage('placed');
    setHintVisible(true);
    playCulturalChime();
    window.setTimeout(() => setHintVisible(false), 5000);
  }, []);

  // Gyroscope listener
  useEffect(() => {
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (!gyroActiveRef.current || event.alpha === null) return;
      applyDeviceOrientation(
        deviceQuaternionRef.current,
        THREE.MathUtils.degToRad(event.alpha || 0),
        THREE.MathUtils.degToRad(event.beta || 0),
        THREE.MathUtils.degToRad(event.gamma || 0),
        screenOrientationRef.current
      );
    };
    window.addEventListener('deviceorientation', onOrientation, true);
    return () => window.removeEventListener('deviceorientation', onOrientation, true);
  }, []);

  const launch = useCallback(() => {
    if (mode === 'webxr') startWebXr();
    else if (mode === 'camera') startCameraMode();
    else startOrbitMode();
  }, [mode, startWebXr, startCameraMode, startOrbitMode]);

  const exitImmersive = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.end().catch(() => undefined);
      return;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    if (artifactRef.current) artifactRef.current.visible = false;
    gyroActiveRef.current = false;
    setStage('intro');
  }, []);

  const resetTransform = useCallback(() => {
    userRotationRef.current = 0;
    userScaleRef.current = 1;
    setAutoSpin(true);
    if (sessionRef.current && artifactRef.current) {
      artifactRef.current.visible = false;
      setStage('scanning');
      setHintVisible(true);
      return;
    }
    if (streamRef.current) {
      // Re-anchor in front of the current phone heading
      pendingAnchorRef.current = true;
      setHintVisible(true);
    }
  }, []);

  const nudgeScale = (delta: number) => {
    userScaleRef.current = THREE.MathUtils.clamp(userScaleRef.current + delta, 0.3, 4);
  };

  const isLive = stage === 'scanning' || stage === 'placed';
  const showVideo = stage !== 'intro' && mode === 'camera' && !!streamRef.current;

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#050A12] text-stone-100 select-none">
      {/* Camera passthrough (fallback mode) */}
      <video
        ref={videoRef}
        playsInline
        muted
        autoPlay
        className={`absolute inset-0 w-full h-full object-cover ${showVideo ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Decorative backdrop while not in a live camera feed */}
      {!showVideo && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#14263F_0%,#0A1322_55%,#050A12_100%)]" />
      )}

      {/* three.js canvas */}
      <div ref={canvasHostRef} className="absolute inset-0 touch-none" />

      {/* DOM overlay: also used as the WebXR dom-overlay root */}
      <div ref={overlayRef} className="absolute inset-0 pointer-events-none">
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between gap-3">
          <div className="pointer-events-auto flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 shadow-lg">
            <span className="p-1 rounded-lg bg-amber-400/15 border border-amber-400/30">
              <Compass className="w-3.5 h-3.5 text-amber-300" />
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-white">{params.name}</p>
              <p className="text-[10px] text-amber-300/90 font-mono uppercase tracking-wide">
                {artifactLabel}
                {params.province ? ` • ${params.province}` : ''}
              </p>
            </div>
          </div>

          {isLive ? (
            <button
              onClick={exitImmersive}
              className="pointer-events-auto p-2.5 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-slate-200 hover:text-white active:scale-95 transition"
              title="Keluar dari mode AR"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <a
              href={atlasUrl}
              className="pointer-events-auto flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-slate-200 hover:text-white active:scale-95 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Atlas</span>
            </a>
          )}
        </div>

        {/* Intro / launch card */}
        {(stage === 'intro' || stage === 'starting' || stage === 'error') && (
          <div className="absolute inset-x-0 bottom-0 p-4 pointer-events-auto">
            <div className="mx-auto max-w-md rounded-3xl bg-slate-950/85 backdrop-blur-xl border border-amber-400/25 p-5 space-y-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    {mode === 'webxr'
                      ? 'WebXR Augmented Reality'
                      : mode === 'camera'
                      ? 'AR Kamera + Giroskop'
                      : 'Mode 3D Imersif'}
                  </span>
                </div>
                <h1 className="text-xl font-bold font-serif text-white leading-snug">
                  Hadirkan {params.name} di ruangan Anda
                </h1>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {mode === 'checking' && 'Memeriksa kemampuan AR pada perangkat ini...'}
                  {mode === 'webxr' &&
                    'Perangkat Anda mendukung AR penuh. Arahkan kamera ke lantai atau meja yang rata, lalu ketuk untuk meletakkan artefak.'}
                  {mode === 'camera' &&
                    'Perangkat ini belum mendukung WebXR, jadi kami memakai kamera dan sensor gerak: artefak akan tampak melayang di depan Anda dan ikut bergerak saat ponsel digeser.'}
                  {mode === 'orbit' &&
                    'Kamera tidak tersedia di perangkat ini (atau halaman belum diakses lewat HTTPS). Nikmati artefak dalam mode 3D penuh - geser untuk memutar 360 derajat.'}
                </p>
              </div>

              {stage === 'error' && message && (
                <div className="flex gap-2 p-3 rounded-2xl bg-rose-500/10 border border-rose-400/30">
                  <ShieldAlert className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-rose-100 leading-relaxed">{message}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={launch}
                  disabled={mode === 'checking' || stage === 'starting'}
                  className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold text-sm hover:from-amber-300 hover:to-amber-400 disabled:opacity-60 active:scale-[0.98] transition shadow-lg"
                >
                  {mode === 'checking' || stage === 'starting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyiapkan...</span>
                    </>
                  ) : (
                    <>
                      {mode === 'orbit' ? <Sparkles className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                      <span>
                        {mode === 'webxr'
                          ? 'Mulai AR di Ruangan'
                          : mode === 'camera'
                          ? 'Aktifkan Kamera AR'
                          : 'Lihat Artefak 3D'}
                      </span>
                    </>
                  )}
                </button>

                {mode !== 'orbit' && stage !== 'starting' && (
                  <button
                    onClick={startOrbitMode}
                    className="px-4 py-3 rounded-2xl bg-slate-900/80 border border-white/15 text-xs font-semibold text-slate-200 hover:bg-slate-800 active:scale-[0.98] transition"
                  >
                    Lewati, mode 3D saja
                  </button>
                )}
              </div>

              <p className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <Smartphone className="w-3 h-3" />
                <span>
                  Standar: WebXR Device API + hit-test permukaan. Tanpa aplikasi tambahan, langsung di browser.
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Live HUD */}
        {isLive && (
          <>
            {hintVisible && (
              <div className="absolute inset-x-0 top-24 flex justify-center px-6">
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 text-xs text-slate-100 shadow-lg">
                  <ScanLine className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                  <span>
                    {stage === 'scanning'
                      ? 'Gerakkan ponsel perlahan ke arah lantai/meja, lalu ketuk layar saat cincin kuning muncul.'
                      : 'Satu jari untuk memutar, dua jari untuk memperbesar artefak.'}
                  </span>
                </div>
              </div>
            )}

            {stage === 'placed' && (
              <div className="absolute inset-x-0 bottom-20 px-4 pointer-events-none">
                <div className="mx-auto max-w-md rounded-2xl bg-slate-950/85 backdrop-blur-md border border-amber-400/25 p-3.5 shadow-2xl pointer-events-auto">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        {params.province || 'Pusaka Nusantara'}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-[10px] font-bold text-amber-300">
                      Pusaka 3D AR
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white font-serif">{artifactLabel}</h3>
                  {ARTIFACT_DESCRIPTIONS[params.artifact] && (
                    <p className="mt-1 text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                      {ARTIFACT_DESCRIPTIONS[params.artifact]}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="mx-auto max-w-md flex items-center justify-center gap-2 p-2 rounded-3xl bg-slate-950/75 backdrop-blur-md border border-white/15 pointer-events-auto shadow-xl">
                <button
                  onClick={() => nudgeScale(-0.15)}
                  className="h-10 w-10 flex items-center justify-center rounded-2xl bg-slate-900/80 border border-white/10 text-slate-200 active:scale-95"
                  title="Perkecil"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => nudgeScale(0.15)}
                  className="h-10 w-10 flex items-center justify-center rounded-2xl bg-slate-900/80 border border-white/10 text-slate-200 active:scale-95"
                  title="Perbesar"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setAutoSpin((v) => !v)}
                  className={`h-10 px-3.5 flex items-center gap-1.5 rounded-2xl text-xs font-semibold active:scale-95 transition ${
                    autoSpin
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-slate-900/80 border border-white/10 text-slate-200'
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Putar</span>
                </button>
                <button
                  onClick={resetTransform}
                  className="h-10 px-3.5 flex items-center gap-1.5 rounded-2xl bg-slate-900/80 border border-white/10 text-xs font-semibold text-slate-200 active:scale-95"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{sessionRef.current ? 'Letak Ulang' : 'Reset'}</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ArExperience;
