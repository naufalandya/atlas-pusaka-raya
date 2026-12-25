import { API_ORIGIN } from '../lib/apiBase';
import React, { useEffect, useRef, useState } from 'react';



import * as THREE from 'three';



import { DIORAMA_LIST, RADIO_STATIONS, DioramaData, SANCTUM_RELICS_DATA } from './gta/constants/gameData';



import {



  GtaTopHud,



  GtaQuestTracker,



  GtaSpeedometer,



  GtaMinimapRadar,



  GtaDialogueBox,



  GtaTimeTransitionOverlay,



  GtaVertigoController,



  GtaInteractionPrompt,



  GtaNotificationToast,



  GtaControlsGuide,



  GtaDimensionLoadingScreen



} from './gta/hud';



import { PassportStamp } from '../types/heritage';



import { 



  WorldCollider, 



  StreetProp, 



  CollectibleCoin, 



  CollectibleGem, 



  JumpPad, 



  SpeedBoostPad, 



  NpcEntity, 



  ParticleItem, 



  PlayerState, 



  VehicleState, 



  MouseState, 



  JourneyStage,



  RadioStation,



  CloudItem,



  SanctumRelicData,



  SanctumArtifactItem



} from './gta/types';



import { GtaAudioEngine } from './gta/audioEngine';



import { GtaPhysics } from './gta/physics';



import { GtaWorldBuilder } from './gta/worldBuilder';



import { GtaEnvironmentBuilder, CulledObject, RegionChunk } from './gta/environmentBuilder';



import { GtaVehicleManager } from './gta/vehicleManager';



import { GtaCharacterManager, CharacterController, PlayerLimbs } from './gta/characterManager';



import { GtaCollectiblesManager } from './gta/collectiblesManager';



import { terapkanTataRupa, terapkanCahaya, RUANG } from './gta/visualStyle';

import { pasangIndeks, lepasIndeks } from './gta/spatialIndex';



import { DioramaModal } from './gta/modals/DioramaModal';



import { ProklamasiModal } from './gta/modals/ProklamasiModal';



import { TelescopeModal } from './gta/modals/TelescopeModal';



import { ShopModal, BajajSkinId } from './gta/modals/ShopModal';



import { HelpModal } from './gta/modals/HelpModal';



import { SanctumRelicModal } from './gta/modals/SanctumRelicModal';







interface GtaJakarta3DGameProps {



  isOpen: boolean;



  onClose: () => void;



  onUnlockStamp?: (stamp: PassportStamp) => void;



}







export const GtaJakarta3DGame: React.FC<GtaJakarta3DGameProps> = ({



  isOpen,



  onClose,



  onUnlockStamp



}) => {



  const mountRef = useRef<HTMLDivElement>(null);







  // Gameplay State & Journey



  const [inVehicle, setInVehicle] = useState(false);



  const [vehicleSpeed, setVehicleSpeed] = useState(0);



  const [activeRadio, setActiveRadio] = useState<RadioStation>('slendro');



  const [isRadioPlaying, setIsRadioPlaying] = useState(true);



  const [karmaStars, setKarmaStars] = useState(4);



  const [rupiahCoins, setRupiahCoins] = useState(25000);



  const [isNightMode, setIsNightMode] = useState(false);



  const isNightModeRef = useRef(false);



  const [isTimeTransitioning, setIsTimeTransitioning] = useState(false);



  const isTimeTransitioningRef = useRef(false);



  const [notificationMsg, setNotificationMsg] = useState<string | null>('Selamat datang di GTA Jakarta 3D: Kelana Metropolitan!');



  const [isDrifting, setIsDrifting] = useState(false);







  // Chapters & Quests



  const [currentStage, setCurrentStage] = useState<JourneyStage>('meet_udin');



  const [timeTrialTimer, setTimeTrialTimer] = useState<number | null>(null);



  const [timeTrialCheckpoint, setTimeTrialCheckpoint] = useState<number>(0);



  const [activeDialog, setActiveDialog] = useState<{ name: string; role: string; avatar: string; lines: string[]; step: number } | null>(null);



  const [nearbyNpc, setNearbyNpc] = useState<NpcEntity | null>(null);







  // Modals



  const [showShopModal, setShowShopModal] = useState(false);



  const [showHelpModal, setShowHelpModal] = useState(false);



  const [bajajSkin, setBajajSkin] = useState<BajajSkinId>('classic_orange');



  const [unlockedSkins, setUnlockedSkins] = useState<string[]>(['classic_orange', 'batik_peci']);



  const [characterSkin, setCharacterSkin] = useState<string>('soldier');



  const characterSkinRef = useRef<string>('soldier');



  const characterControllerRef = useRef<CharacterController | null>(null);







  // Monas Zone Exploration



  const [currentZone, setCurrentZone] = useState<'park' | 'museum' | 'peak' | 'sanctum'>('park');



  const currentZoneRef = useRef<'park' | 'museum' | 'peak' | 'sanctum'>('park');



  const [activeDiorama, setActiveDiorama] = useState<DioramaData | null>(null);



  const sanctumGroupRef = useRef<THREE.Group | null>(null);



  const sanctumLightsRef = useRef<THREE.Light[]>([]);



  const sanctumArtifactsRef = useRef<SanctumArtifactItem[]>([]);



  const [dimensionLoading, setDimensionLoading] = useState<{ active: boolean; mode: 'enter' | 'exit'; progress: number; tipIndex: number }>({ active: false, mode: 'enter', progress: 0, tipIndex: 0 });



  const isDimensionLoadingRef = useRef(false);



  const [activeSanctumRelic, setActiveSanctumRelic] = useState<SanctumRelicData | null>(null);



  const [showProklamasiModal, setShowProklamasiModal] = useState(false);



  const [showObservationTelescope, setShowObservationTelescope] = useState(false);



  const [telescopeAngle, setTelescopeAngle] = useState(0);



  const [telescopeZoom, setTelescopeZoom] = useState<number>(1);



  const showObservationTelescopeRef = useRef(false);



  const telescopeAngleRef = useRef(0);



  const telescopeZoomRef = useRef(1);



  const [monasInteractionPrompt, setMonasInteractionPrompt] = useState<string | null>(null);



  const monasInteractionActionRef = useRef<(() => void) | null>(null);







  // Peak Downward Vertigo Camera View



  const [isVertigoView, setIsVertigoView] = useState(false);



  const isVertigoViewRef = useRef(false);



  const [vertigoSide, setVertigoSide] = useState<'south' | 'north' | 'east' | 'west'>('south');



  const vertigoSideRef = useRef<'south' | 'north' | 'east' | 'west'>('south');







  // Fullscreen Viewport State



  const [isFullscreen, setIsFullscreen] = useState(false);



  useEffect(() => {



    const handleFsChange = () => {



      setIsFullscreen(Boolean(document.fullscreenElement));



    };



    document.addEventListener('fullscreenchange', handleFsChange);



    document.addEventListener('webkitfullscreenchange', handleFsChange);



    return () => {



      document.removeEventListener('fullscreenchange', handleFsChange);



      document.removeEventListener('webkitfullscreenchange', handleFsChange);



    };



  }, []);







  const toggleFullscreen = () => {



    if (!document.fullscreenElement) {



      document.documentElement.requestFullscreen().catch(() => {});



    } else {



      document.exitFullscreen().catch(() => {});



    }



  };







  // Zone Group Refs for Instant 60 FPS Culling (CrazyGames Architecture)



  const parkGroupRef = useRef<THREE.Group | null>(null);



  const museumGroupRef = useRef<THREE.Group | null>(null);







  // Throttling / Memoization refs to eliminate 60 FPS React virtual DOM re-renders



  const lastReportedSpeedRef = useRef(-1);



  const lastDriftingRef = useRef(false);



  const lastNearbyNpcIdRef = useRef<string | null>(null);



  const lastMonasPromptRef = useRef<string | null>(null);







  // Three.js Refs



  const sceneRef = useRef<THREE.Scene | null>(null);



  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);



  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);



  const animFrameRef = useRef<number | null>(null);







  // Entity Refs



  const playerMeshRef = useRef<THREE.Group | null>(null);



  const playerLimbRefs = useRef<PlayerLimbs | any>({});



  const bajajMeshRef = useRef<THREE.Group | null>(null);



  const bajajPaintedPartsRef = useRef<THREE.Mesh[]>([]);



  const bajajWheelRefs = useRef<(THREE.Mesh | THREE.Group)[]>([]);



  const streetLampsRef = useRef<THREE.PointLight[]>([]);



  const headlightConesRef = useRef<THREE.Mesh[]>([]);



  const bajajBeaconRef = useRef<THREE.Mesh | null>(null);



  const sunLightRef = useRef<THREE.DirectionalLight | null>(null);



  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);



  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);



  const sunGroupRef = useRef<THREE.Group | null>(null);



  const culledObjectsRef = useRef<CulledObject[]>([]);



  const museumLightsRef = useRef<THREE.Light[]>([]);



  const regionChunksRef = useRef<RegionChunk[]>([]);







  // World Collection Refs



  const streetPropsRef = useRef<StreetProp[]>([]);



  const worldCollidersRef = useRef<WorldCollider[]>([]);



  const collectibleCoinsRef = useRef<CollectibleCoin[]>([]);



  const collectibleGemsRef = useRef<CollectibleGem[]>([]);



  const jumpPadsRef = useRef<JumpPad[]>([]);



  const speedBoostPadsRef = useRef<SpeedBoostPad[]>([]);



  const npcsRef = useRef<NpcEntity[]>([]);



  const timeTrialRingsRef = useRef<THREE.Mesh[]>([]);



  const cloudsRef = useRef<CloudItem[]>([]);







  // Particles



  const exhaustParticlesRef = useRef<ParticleItem[]>([]);



  const tireSkidParticlesRef = useRef<ParticleItem[]>([]);







  // Minimap 2D Canvas Ref



  const minimapCanvasRef = useRef<HTMLCanvasElement | null>(null);







  // Audio Engine Instance Ref



  const audioEngineRef = useRef<GtaAudioEngine | null>(null);







  // Input & Physics State



  const keysRef = useRef<{ [key: string]: boolean }>({});



  // pitch negatif = kamera DI ATAS pivot dan menunduk; pitch positif

  // menurunkan kamera sampai ke bawah bahu pemain. Nilai awal 0.25 membuat

  // kamera duduk setinggi mata kaki (terukur y = 0.41 m), sehingga tubuh

  // pemain menutupi layar dan dunia terlihat dari bawah. Nilai awal sekarang

  // menempatkan kamera sekitar 3,5 m di atas tanah, menghadap sedikit ke bawah.

  const mouseStateRef = useRef<MouseState>({ yaw: 0, pitch: -0.26, isDragging: false, startX: 0, startY: 0 });



  const isStuckAgainstObstacleRef = useRef(false);



  const completedTriggersRef = useRef<Set<string>>(new Set());







  // Player & Vehicle State (Spawned on South Lawn facing Colossal Monas & Bajaj)



  const playerStateRef = useRef<PlayerState>({



    x: 0,



    y: 0.1,



    z: 240,



    rotY: Math.PI,



    vy: 0,



    isGrounded: true,



    inVehicle: false



  });







  const vehicleStateRef = useRef<VehicleState>({



    x: 4.5,



    y: 0.1,



    z: 232,



    rotY: 0,



    speed: 0,



    maxSpeed: 1.15,



    accel: 0.024,



    brakeDecel: 0.045,



    friction: 0.965,



    steerSpeed: 0.046,



    boostTimer: 0,



    rollAngle: 0,



    pitchAngle: 0,



    impactShake: 0



  });







  // Notification Toast Helper



  const notify = (msg: string) => {



    setNotificationMsg(msg);



    setTimeout(() => {



      setNotificationMsg((prev) => (prev === msg ? null : prev));



    }, 4500);



  };







  // Sound Dispatcher



  const playSfx = (type: 'engine_start' | 'horn' | 'drift' | 'crash' | 'coin' | 'chime' | 'quest' | 'speed_boost' | 'step' | 'jump' | 'boing' | 'prop_hit' | 'dialogue' | 'elevator' | 'portal_warp') => {



    audioEngineRef.current?.playSfx(type);



  };







  // Zone Atmosphere Transition (Eliminates the glowing white "surga" bug in museum)



  const setZoneAtmosphere = (zone: 'park' | 'museum' | 'peak' | 'sanctum') => {

    if (!sceneRef.current) return;



    // Latar, kabut, peta lingkungan, dan pajanan: satu pintu untuk semua zona.

    if (rendererRef.current) {

      terapkanTataRupa(rendererRef.current, sceneRef.current, isNightMode, zone);

    }



    // Indoor zones (museum & sanctum): Ensure materials discard any compiled scene fog

    if (zone === 'museum' && museumGroupRef.current) {

      museumGroupRef.current.traverse((child) => {

        if ((child as any).isMesh && (child as any).material) {

          const m = (child as any).material;

          if (Array.isArray(m)) {

            m.forEach((mat) => { mat.fog = false; mat.needsUpdate = true; });

          } else {

            m.fog = false;

            m.needsUpdate = true;

          }

        }

      });

    }



    terapkanCahaya(zone, isNightMode, {

      ambient: ambientLightRef.current,

      hemi: hemiLightRef.current,

      sun: sunLightRef.current

    });

  };

;

;







  // Day / Night Switch with Smooth Loading Transition Masking



  const toggleDayNight = () => {



    if (isTimeTransitioningRef.current) return;



    isTimeTransitioningRef.current = true;



    setIsTimeTransitioning(true);



    playSfx('chime');







    const nextMode = !isNightModeRef.current;



    isNightModeRef.current = nextMode;







    setTimeout(() => {



      setIsNightMode(nextMode);



      notify(



        nextMode



          ? '🌙 Suasana Malam Jakarta: Menikmati Gemerlap Lampu Kota & PJU Sudirman'



          : '☀️ Suasana Siang Jakarta: Menjelajahi Monas di Bawah Terik Mentari'



      );



    }, 150);







    setTimeout(() => {



      setIsTimeTransitioning(false);



      isTimeTransitioningRef.current = false;



    }, 750);



  };







  const cycleRadioStation = () => {



    const stations: RadioStation[] = ['slendro', 'dangdut', 'citypop', 'proklamasi'];



    const nextIdx = (stations.indexOf(activeRadio) + 1) % stations.length;



    const nextStation = stations[nextIdx];



    setActiveRadio(nextStation);



    audioEngineRef.current?.setRadioStation(nextStation);



    const stationName = RADIO_STATIONS.find((s) => s.id === nextStation)?.name || nextStation.toUpperCase();



    notify(`📻 Radio: ${stationName}`);



  };







  // Monas Zone Transition Helpers (With Instant Zone Visibility Culling & 3x Scale Geometry)



  const enterMuseum = () => {



    playerStateRef.current.x = 0;



    playerStateRef.current.y = -49;



    playerStateRef.current.z = 42;



    playerStateRef.current.rotY = Math.PI;



    if (playerMeshRef.current) {



      playerMeshRef.current.position.set(0, -49, 42);



      playerMeshRef.current.rotation.y = Math.PI;



    }



    if (cameraRef.current) {



      cameraRef.current.position.set(0, -43, 54);



      cameraRef.current.lookAt(0, -48, 42);



      cameraRef.current.far = 160;



      cameraRef.current.updateProjectionMatrix();



    }



    currentZoneRef.current = 'museum';



    setCurrentZone('museum');



    setZoneAtmosphere('museum');



    setIsVertigoView(false);



    isVertigoViewRef.current = false;



    if (parkGroupRef.current) parkGroupRef.current.visible = false;



    if (museumGroupRef.current) museumGroupRef.current.visible = true;



    museumLightsRef.current.forEach((l) => { l.visible = true; });



    if (sunLightRef.current) {



      sunLightRef.current.visible = false;



      sunLightRef.current.castShadow = false;



    }



    playSfx('quest');



    notify('🏛️ Memasuki Ruang Kemerdekaan Monas! Jelajahi Naskah Proklamasi, 6 Diorama Sejarah, & Lift Puncak.');



  };











  // Sanctum Narnia Dimension Transitions with Cinematic Loading Delay



  const triggerEnterSanctum = () => {



    if (isDimensionLoadingRef.current) return;



    isDimensionLoadingRef.current = true;



    playSfx('portal_warp');



    audioEngineRef.current?.stopEngineSound();







    setDimensionLoading({



      active: true,



      mode: 'enter',



      progress: 0,



      tipIndex: Math.floor(Math.random() * 5)



    });







    const startTime = performance.now();



    const duration = 2400;







    const progressInterval = setInterval(() => {



      const elapsed = performance.now() - startTime;



      const p = Math.min(100, (elapsed / duration) * 100);



      setDimensionLoading((prev) => ({ ...prev, progress: p }));







      if (p >= 100) {



        clearInterval(progressInterval);



        playerStateRef.current.x = 0;



        playerStateRef.current.y = -179.9;



        playerStateRef.current.z = 4.5;



        playerStateRef.current.rotY = Math.PI;



        mouseStateRef.current.yaw = Math.PI;



        mouseStateRef.current.pitch = -0.2;



        playerStateRef.current.inVehicle = false;



        setInVehicle(false);







        if (playerMeshRef.current) {



          playerMeshRef.current.position.set(0, -179.9, 7.0);



          playerMeshRef.current.rotation.y = Math.PI;



        }







        if (cameraRef.current) {



          cameraRef.current.position.set(0, -177.6, 11.0);



          cameraRef.current.lookAt(0, -178.2, 0);



          cameraRef.current.far = 350;



          cameraRef.current.updateProjectionMatrix();



        }







        currentZoneRef.current = 'sanctum';



        setCurrentZone('sanctum');



        setZoneAtmosphere('sanctum');



        setIsVertigoView(false);



        isVertigoViewRef.current = false;







        if (parkGroupRef.current) parkGroupRef.current.visible = false;



        if (museumGroupRef.current) museumGroupRef.current.visible = false;



        if (sanctumGroupRef.current) {

          sanctumGroupRef.current.visible = true;

          sanctumGroupRef.current.updateMatrixWorld(true);

        }

        timeTrialRingsRef.current.forEach((ring) => { ring.visible = false; });



        sanctumLightsRef.current.forEach((l) => { l.visible = true; });



        museumLightsRef.current.forEach((l) => { l.visible = false; });



        if (sunLightRef.current) {



      sunLightRef.current.visible = false;



      sunLightRef.current.castShadow = false;



    }







        playSfx('quest');



        notify('🌀 Selamat datang di Bilik Dimensi Pusaka Gaib Narnia! Jelajahi pusaka adiluhung Nusantara.');







        setTimeout(() => {



          setDimensionLoading((prev) => ({ ...prev, active: false }));



          isDimensionLoadingRef.current = false;



        }, 400);



      }



    }, 30);



  };







  const triggerExitSanctum = () => {



    if (isDimensionLoadingRef.current) return;



    isDimensionLoadingRef.current = true;



    playSfx('portal_warp');







    setDimensionLoading({



      active: true,



      mode: 'exit',



      progress: 0,



      tipIndex: Math.floor(Math.random() * 5)



    });







    const startTime = performance.now();



    const duration = 2000;







    const progressInterval = setInterval(() => {



      const elapsed = performance.now() - startTime;



      const p = Math.min(100, (elapsed / duration) * 100);



      setDimensionLoading((prev) => ({ ...prev, progress: p }));







      if (p >= 100) {



        clearInterval(progressInterval);



        playerStateRef.current.x = 185.0;



        playerStateRef.current.y = 0.5;



        playerStateRef.current.z = -74.5;



        playerStateRef.current.rotY = 0;



        mouseStateRef.current.yaw = 0;



        mouseStateRef.current.pitch = -0.22;







        if (playerMeshRef.current) {



          playerMeshRef.current.position.set(185.0, 0.5, -74.5);



          playerMeshRef.current.rotation.y = 0;



        }







        if (cameraRef.current) {



          cameraRef.current.position.set(185.0, 2.8, -79.5);



          cameraRef.current.lookAt(185.0, 1.8, -50.0);



          cameraRef.current.far = 1150;



          cameraRef.current.updateProjectionMatrix();



        }







        currentZoneRef.current = 'park';



        setCurrentZone('park');



        setZoneAtmosphere('park');



        setIsVertigoView(false);



        isVertigoViewRef.current = false;







        if (parkGroupRef.current) parkGroupRef.current.visible = true;



        if (museumGroupRef.current) museumGroupRef.current.visible = false;



        if (sanctumGroupRef.current) sanctumGroupRef.current.visible = false;

        timeTrialRingsRef.current.forEach((ring) => { ring.visible = true; });



        sanctumLightsRef.current.forEach((l) => { l.visible = false; });



        museumLightsRef.current.forEach((l) => { l.visible = false; });



        if (sunLightRef.current) sunLightRef.current.visible = true;







        playSfx('quest');



        notify('🌳 Berhasil keluar ke Medan Merdeka Monas di depan Paviliun Gerbang Pusaka.');







        setTimeout(() => {



          setDimensionLoading((prev) => ({ ...prev, active: false }));



          isDimensionLoadingRef.current = false;



        }, 400);



      }



    }, 30);



  };







  const exitToPark = () => {



    playerStateRef.current.x = 0;



    playerStateRef.current.y = 7.2;



    playerStateRef.current.z = 85;



    playerStateRef.current.rotY = 0;



    if (playerMeshRef.current) {



      playerMeshRef.current.position.set(0, 7.2, 85);



      playerMeshRef.current.rotation.y = 0;



    }



    if (cameraRef.current) {



      cameraRef.current.position.set(0, 12, 100);



      cameraRef.current.lookAt(0, 7.5, 85);



      cameraRef.current.far = 1150;



      cameraRef.current.updateProjectionMatrix();



    }



    currentZoneRef.current = 'park';



    setCurrentZone('park');



    setZoneAtmosphere('park');



    setIsVertigoView(false);



    isVertigoViewRef.current = false;



    if (parkGroupRef.current) parkGroupRef.current.visible = true;



    if (museumGroupRef.current) museumGroupRef.current.visible = false;



    museumLightsRef.current.forEach((l) => { l.visible = false; });



    if (sunLightRef.current) sunLightRef.current.visible = true;



    playSfx('quest');



    notify('🌳 Berhasil keluar ke Pelataran Luar Taman Monas!');



  };







  const takeElevatorToPeak = () => {



    playSfx('elevator');



    playerStateRef.current.x = 0;



    playerStateRef.current.y = 265.5;



    playerStateRef.current.z = 6.0;



    playerStateRef.current.rotY = 0;



    if (playerMeshRef.current) {



      playerMeshRef.current.position.set(0, 265.5, 6.0);



      playerMeshRef.current.rotation.y = 0;



    }



    if (cameraRef.current) {



      cameraRef.current.position.set(0, 268.5, 12.0);



      cameraRef.current.lookAt(0, 265.5, 6.0);



      cameraRef.current.far = 1600;



      cameraRef.current.updateProjectionMatrix();



    }



    currentZoneRef.current = 'peak';



    setCurrentZone('peak');



    setZoneAtmosphere('peak');



    if (parkGroupRef.current) parkGroupRef.current.visible = true;



    if (museumGroupRef.current) museumGroupRef.current.visible = false;



    museumLightsRef.current.forEach((l) => { l.visible = false; });



    if (sunLightRef.current) sunLightRef.current.visible = true;



    regionChunksRef.current.forEach((c) => { c.group.visible = true; });



    notify('🚀 Tiba di Dek Observasi Puncak Monas 265m! Nikmati panorama 360° seluruh Jakarta.');



  };







  const takeElevatorToMuseum = () => {



    playSfx('elevator');



    playerStateRef.current.x = 0;



    playerStateRef.current.y = -49;



    playerStateRef.current.z = -42;



    playerStateRef.current.rotY = 0;



    if (playerMeshRef.current) {



      playerMeshRef.current.position.set(0, -49, -42);



      playerMeshRef.current.rotation.y = 0;



    }



    if (cameraRef.current) {



      cameraRef.current.position.set(0, -43, -54);



      cameraRef.current.lookAt(0, -48, -42);



      cameraRef.current.far = 160;



      cameraRef.current.updateProjectionMatrix();



    }



    currentZoneRef.current = 'museum';



    setCurrentZone('museum');



    setZoneAtmosphere('museum');



    setIsVertigoView(false);



    isVertigoViewRef.current = false;



    if (parkGroupRef.current) parkGroupRef.current.visible = false;



    if (museumGroupRef.current) museumGroupRef.current.visible = true;



    museumLightsRef.current.forEach((l) => { l.visible = true; });



    if (sunLightRef.current) {



      sunLightRef.current.visible = false;



      sunLightRef.current.castShadow = false;



    }



    notify('🛗 Kembali ke Ruang Kemerdekaan & Museum Cawan Monas.');



  };







  const playProklamasiSpeech = () => {



    playSfx('quest');



    audioEngineRef.current?.playProklamasiSpeech();



    notify('🎙️ Memperdengarkan Naskah Proklamasi Kemerdekaan RI 17 Agustus 1945');



  };







  // Skin purchase & customization handler



  const handleSelectSkin = (skinId: BajajSkinId, cost: number, isUnlocked: boolean) => {



    if (isUnlocked) {



      setBajajSkin(skinId);



      GtaVehicleManager.applySkin(bajajPaintedPartsRef.current, skinId);



      playSfx('coin');



      notify(`Cat Bajaj diganti ke: ${skinId}`);



    } else if (rupiahCoins >= cost) {



      setRupiahCoins((prev) => prev - cost);



      setUnlockedSkins((prev) => [...prev, skinId]);



      setBajajSkin(skinId);



      GtaVehicleManager.applySkin(bajajPaintedPartsRef.current, skinId);



      playSfx('quest');



      notify(`Berhasil membeli cat: ${skinId}!`);



    } else {



      notify('❌ Saldo koin tidak mencukupi! Kumpulkan koin di taman.');



    }



  };







  // Telescope controls



  const handleRotateTelescope = (delta: number) => {



    const next = (telescopeAngle + delta + 360) % 360;



    setTelescopeAngle(next);



    telescopeAngleRef.current = next;



    playSfx('dialogue');



  };







  const handleSetTelescopeAngle = (targetAngle: number) => {



    const next = (targetAngle % 360 + 360) % 360;



    setTelescopeAngle(next);



    telescopeAngleRef.current = next;



    playSfx('dialogue');



  };







  const handleZoomTelescope = (z: number) => {



    setTelescopeZoom(z);



    telescopeZoomRef.current = z;



    playSfx('chime');



  };







  const handleCloseTelescope = () => {



    showObservationTelescopeRef.current = false;



    setShowObservationTelescope(false);



  };







  // Switch / Cycle Diorama Photo directly on the 3D Wall in real-time



  const cycleDioramaPhotoIn3D = (dioramaId: string, direction: 1 | -1) => {



    const dio = DIORAMA_LIST.find((d) => d.id === dioramaId);



    if (!dio || !dio.photos || dio.photos.length <= 1) return;







    const currentIdx = dio.activePhotoIndex ?? 0;



    const nextIdx = (currentIdx + direction + dio.photos.length) % dio.photos.length;



    dio.activePhotoIndex = nextIdx;



    const targetPhoto = dio.photos[nextIdx];







    // Update Three.js screen material in real time



    try {



      const mats = (window as any).__gtaDioramaMaterials;



      if (mats && mats[dioramaId]) {



        const mat = mats[dioramaId];



        const rawUrl = targetPhoto.url;

        const safeUrl = rawUrl.startsWith('/storage') ? rawUrl.replace('/storage', '') : rawUrl;

        const loader = new THREE.TextureLoader();



        loader.load(

          safeUrl,

          (tex) => {

            tex.colorSpace = THREE.SRGBColorSpace;

            tex.needsUpdate = true;

            mat.map = tex;

            mat.fog = false;

            mat.needsUpdate = true;

          },



          undefined,



          () => {



            const fallbackPath = `/images/dioramas/${dio.id}_0${(nextIdx % 3) + 1}.jpg`;



            loader.load(fallbackPath, (tex) => {



              tex.colorSpace = THREE.SRGBColorSpace;



              mat.map = tex;



              mat.emissiveMap = tex;



              mat.needsUpdate = true;



            });



          }



        );



      }



    } catch (_) {}







    playSfx('chime');



    notify(`🖼️ Diorama ${dio.title}: Berganti ke Foto [${nextIdx + 1}/${dio.photos.length}] - ${targetPhoto.title || 'Koleksi Sejarah'}`);



  };







  // Reset Vehicle Handler (Atasi Mobil Nyangkut / Stuck)



  const handleResetVehicle = () => {



    const v = vehicleStateRef.current;



    const p = playerStateRef.current;



    v.speed = 0;



    v.rollAngle = 0;



    v.pitchAngle = 0;



    v.boostTimer = 0;



    isStuckAgainstObstacleRef.current = false;







    // Try finding safe, clear ground near the vehicle's current location (avoiding obstacles)



    const angles = [



      v.rotY + Math.PI, // Try directly behind



      v.rotY + Math.PI / 2, // Try to the right



      v.rotY - Math.PI / 2, // Try to the left



      v.rotY, // Try forward



      v.rotY + (3 * Math.PI) / 4,



      v.rotY - (3 * Math.PI) / 4,



    ];







    let foundSafe = false;



    for (const ang of angles) {



      const testPos = { x: v.x + Math.sin(ang) * 5.0, z: v.z + Math.cos(ang) * 5.0 };



      const isBlocked = GtaPhysics.resolveCollisions3D(



        testPos,



        2.2,



        v.y,



        worldCollidersRef.current,



        currentZoneRef.current



      );



      if (!isBlocked) {



        v.x = testPos.x;



        v.z = testPos.z;



        foundSafe = true;



        break;



      }



    }







    // Fallback if completely surrounded: reset to main safe open plaza



    if (!foundSafe) {



      v.x = 4.5;



      v.z = 232;



      v.rotY = 0;



    }







    v.y = GtaPhysics.getGroundY(v.x, v.z, v.y, currentZoneRef.current, worldCollidersRef.current);



    if (bajajMeshRef.current) {



      bajajMeshRef.current.position.set(v.x, v.y, v.z);



      bajajMeshRef.current.rotation.set(0, v.rotY, 0);



    }



    if (p.inVehicle) {



      p.x = v.x;



      p.z = v.z;



      p.y = v.y;



    }



    lastReportedSpeedRef.current = 0;



    setVehicleSpeed(0);







    playSfx('speed_boost');



    notify('🔄 Bajaj Berhasil Di-Reset ke Area Bebas Hambatan!');



  };







  // Fetch dynamic dioramas and photo galleries from SQLite backend



  useEffect(() => {



    if (!isOpen) return;



    fetch(`${API_ORIGIN}/api/v1/dioramas`)



      .then((res) => res.json())



      .then((data: any[]) => {



        if (Array.isArray(data) && data.length > 0) {



          data.forEach((backendDio) => {



            const localDio = DIORAMA_LIST.find((d) => d.id === backendDio.id);



            if (localDio) {



              if (backendDio.title) localDio.title = backendDio.title;



              if (backendDio.desc) localDio.desc = backendDio.desc;



              if (backendDio.image_url) {

                localDio.imageUrl = backendDio.image_url.startsWith('/storage')

                  ? backendDio.image_url.replace('/storage', '')

                  : backendDio.image_url;

              }



              if (Array.isArray(backendDio.photos) && backendDio.photos.length > 0) {

                localDio.photos = backendDio.photos.map((p: any) => {

                  let rawUrl = p.url || p.image_url || p.photo_url || '';

                  if (rawUrl.startsWith('/storage')) {

                    rawUrl = rawUrl.replace('/storage', '');

                  }

                  const fullUrl = rawUrl || `/images/dioramas/${backendDio.id}_01.jpg`;

                  return {

                    id: String(p.id || Date.now()),

                    url: fullUrl,

                    title: p.title || localDio.title,

                    caption: p.caption || localDio.desc

                  };

                });

              }



              // Synchronize to 3D Museum vitrine if Three.js material is live

              try {

                const mats = (window as any).__gtaDioramaMaterials;

                if (mats && mats[localDio.id] && localDio.photos && localDio.photos.length > 0) {

                  const targetPhoto = localDio.photos[localDio.activePhotoIndex ?? 0];

                  if (targetPhoto?.url) {

                    let photoUrl = targetPhoto.url;

                    if (photoUrl.startsWith('/storage')) {

                      photoUrl = photoUrl.replace('/storage', '');

                    }

                    const loader = new THREE.TextureLoader();

                    loader.load(

                      photoUrl,

                      (tex) => {

                        tex.colorSpace = THREE.SRGBColorSpace;

                        tex.needsUpdate = true;

                        mats[localDio.id].map = tex;

                        mats[localDio.id].fog = false;

                        mats[localDio.id].needsUpdate = true;

                      },

                      undefined,

                      () => {

                        const fallbackUrl = `/images/dioramas/${localDio.id}_01.jpg`;

                        loader.load(fallbackUrl, (tex) => {

                          tex.colorSpace = THREE.SRGBColorSpace;

                          tex.needsUpdate = true;

                          mats[localDio.id].map = tex;

                          mats[localDio.id].needsUpdate = true;

                        });

                      }

                    );

                  }

                }

              } catch (_) {}



            }



          });



        }



      })



      .catch(() => {



        // Safe offline mode: preset constants remain in DIORAMA_LIST



      });



  }, [isOpen]);







  // --------------------------------------------------------------------------



  // MAIN THREE.JS LIFECYCLE



  // --------------------------------------------------------------------------



  useEffect(() => {



    if (!isOpen || !mountRef.current) return;



    const container = mountRef.current;



    const rect = container.getBoundingClientRect();



    const width = Math.floor(rect.width || window.innerWidth);



    const height = Math.floor(rect.height || window.innerHeight);







    // 1. Audio Engine Init



    audioEngineRef.current = new GtaAudioEngine();



    audioEngineRef.current.setRadioStation(activeRadio);



    audioEngineRef.current.toggleRadio(isRadioPlaying);







    // 2. Three.js Scene, Camera, Renderer



    const scene = new THREE.Scene();



    // Langit, kabut, peta lingkungan, dan pajanan diatur satu pintu di

    // ./gta/visualStyle supaya tidak ada lagi warna langit yang ditulis

    // tangan di tiga tempat berbeda.



    sceneRef.current = scene;







    const camera = new THREE.PerspectiveCamera(55, width / height, 0.45, 950);



    camera.position.set(0, 4.5, 252);



    camera.lookAt(0, 2.0, 240);



    cameraRef.current = camera;







    const renderer = new THREE.WebGLRenderer({ 



      antialias: true, 



      powerPreference: 'high-performance',



      stencil: false,



      depth: true



    });



    // Ultra-sharp visuals with high-DPI scaling (capped at 1.25x for silky smooth 60 FPS)



    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.0));



    // Pass false to updateStyle so Three.js doesn't inject fixed pixel height styles that cause black bars!



    renderer.setSize(width, height, false);



    renderer.shadowMap.enabled = true;



    renderer.shadowMap.type = THREE.PCFShadowMap; // Ultra-fast hardware shadow mapping



    renderer.shadowMap.autoUpdate = true; // Flawless continuous 60 FPS shadow mapping (eliminates blinking / stutter)



    terapkanTataRupa(renderer, scene, isNightMode);







    // Explicit full-bleed CSS styling on canvas to eliminate any letterboxing / black bars



    renderer.domElement.style.position = 'absolute';



    renderer.domElement.style.top = '0';



    renderer.domElement.style.left = '0';



    renderer.domElement.style.width = '100%';



    renderer.domElement.style.height = '100%';



    renderer.domElement.style.display = 'block';







    container.innerHTML = '';



    container.appendChild(renderer.domElement);



    rendererRef.current = renderer;







    // Resize Handler (Handles Window resize, Fullscreen changes, and Orientation shifts)



    const handleResize = () => {



      if (!container || !renderer || !camera) return;



      const bRect = container.getBoundingClientRect();



      const w = Math.floor(bRect.width || window.innerWidth);



      const h = Math.floor(bRect.height || window.innerHeight);



      if (w <= 0 || h <= 0) return;



      camera.aspect = w / h;



      camera.updateProjectionMatrix();



      renderer.setSize(w, h, false);



    };



    window.addEventListener('resize', handleResize);



    document.addEventListener('fullscreenchange', handleResize);



    document.addEventListener('webkitfullscreenchange', handleResize);







    let resizeObserver: ResizeObserver | null = null;



    if (typeof ResizeObserver !== 'undefined') {



      resizeObserver = new ResizeObserver(() => {



        handleResize();



      });



      resizeObserver.observe(container);



    }







    // 3. World Structures, Roads, Colossal Monas, Stairs & Bundaran HI



    const colliders: WorldCollider[] = [];



    const worldRes = GtaWorldBuilder.buildWorld(scene, colliders, isNightMode, renderer);



    sunLightRef.current = worldRes.sunLight;



    ambientLightRef.current = worldRes.ambientLight;



    hemiLightRef.current = worldRes.hemiLight;



    sunGroupRef.current = worldRes.sunGroup;



    parkGroupRef.current = worldRes.parkWorldGroup;



    museumGroupRef.current = worldRes.museumGroup;



    cloudsRef.current = worldRes.clouds;



    sanctumGroupRef.current = worldRes.sanctumGroup;



    sanctumLightsRef.current = worldRes.sanctumLights;



    sanctumArtifactsRef.current = worldRes.sanctumArtifacts;



    worldRes.parkWorldGroup.visible = true;



    worldRes.museumGroup.visible = false;



    worldRes.sanctumGroup.visible = false;







    // 5. Nature Trees, Royal Palms, Grass, Warungs, & High-Rise Buildings



    const streetLamps: THREE.PointLight[] = [];



    const headlightCones: THREE.Mesh[] = [];



    const streetPropsList: StreetProp[] = [];







    const envRes = GtaEnvironmentBuilder.buildEnvironment(



      scene,



      colliders,



      streetPropsList,



      streetLamps,



      headlightCones,



      isNightMode,



      worldRes.parkWorldGroup



    );



    culledObjectsRef.current = envRes.culledObjects;



    regionChunksRef.current = envRes.regionChunks;



    museumLightsRef.current = worldRes.museumLights;



    streetLampsRef.current = streetLamps;



    headlightConesRef.current = headlightCones;







    // 6. Parked Realistic KayKit Vehicles (Scaled 5.5x with Walkable Tops)



    GtaVehicleManager.buildParkedCars(worldRes.parkWorldGroup as any, colliders);







    // 7. Interactive Collectibles, Pads, Rings, NPCs, and Props



    const spawnRes = GtaCollectiblesManager.spawnAll(worldRes.parkWorldGroup as any, colliders);



    collectibleCoinsRef.current = spawnRes.coins;



    collectibleGemsRef.current = spawnRes.gems;



    jumpPadsRef.current = spawnRes.jumpPads;



    speedBoostPadsRef.current = spawnRes.speedBoostPads;



    timeTrialRingsRef.current = spawnRes.timeTrialRings;



    npcsRef.current = spawnRes.npcs;



    streetPropsRef.current = [...streetPropsList, ...spawnRes.streetProps];



    worldCollidersRef.current = colliders;



    // Grid penapis tumbukan dibangun sekali setelah semua collider terdaftar.

    // Tanpa ini setiap langkah memindai seluruh daftar collider dunia.

    pasangIndeks(colliders);



    // Keadaan awal dunia ditetapkan lewat jalur yang sama persis dengan

    // perpindahan zona. Sebelumnya tidak ada yang memanggil ini saat mulai,

    // jadi tampilan pertama bergantung pada sisa penyetelan dari pembangun

    // dunia dan baru "benar" setelah pemain keluar-masuk Monas.

    currentZoneRef.current = 'park';

    setZoneAtmosphere('park');







    // 8. Player Bajaj BBG



    const bajajRes = GtaVehicleManager.buildBajajMesh(vehicleStateRef.current, bajajSkin, isNightMode);



    scene.add(bajajRes.group);



    bajajMeshRef.current = bajajRes.group;



    bajajPaintedPartsRef.current = bajajRes.paintedParts;



    bajajWheelRefs.current = bajajRes.wheels;



    headlightConesRef.current.push(bajajRes.headlightBeam);







    // Bajaj Location Beacon Beam (Glowing translucent vertical pillar so Bajaj is never lost)



    const bajajBeaconGeo = new THREE.CylinderGeometry(0.12, 0.75, 12.0, 16, 1, true);



    const bajajBeaconMat = new THREE.MeshBasicMaterial({



      color: 0xf59e0b,



      transparent: true,



      opacity: 0.5,



      side: THREE.DoubleSide



    });



    const bajajBeacon = new THREE.Mesh(bajajBeaconGeo, bajajBeaconMat);



    bajajBeacon.position.set(vehicleStateRef.current.x, 6.0, vehicleStateRef.current.z);



    scene.add(bajajBeacon);



    bajajBeaconRef.current = bajajBeacon;







    // 9. Real 3D Animated Human Character Avatar (Online Assets with Skeletal Animations)



    const charRes = GtaCharacterManager.createCharacter(



      playerStateRef.current.x,



      playerStateRef.current.y,



      playerStateRef.current.z,



      characterSkinRef.current



    );



    scene.add(charRes.group);



    playerMeshRef.current = charRes.group;



    playerLimbRefs.current = charRes.limbs;



    characterControllerRef.current = charRes.controller;







    // 10. Particle Pools



    const exhaustGeo = new THREE.SphereGeometry(0.2, 6, 6);



    const exhaustMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.6 });



    const exhaustParticles: ParticleItem[] = [];



    for (let i = 0; i < 28; i++) {



      const pMesh = new THREE.Mesh(exhaustGeo, exhaustMat.clone());



      pMesh.visible = false;



      scene.add(pMesh);



      exhaustParticles.push({ mesh: pMesh, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1.0, size: 0.2 });



    }



    exhaustParticlesRef.current = exhaustParticles;







    const tireSkidGeo = new THREE.SphereGeometry(0.25, 6, 6);



    const tireSkidMat = new THREE.MeshBasicMaterial({ color: 0xd4d4d8, transparent: true, opacity: 0.5 });



    const tireSkidParticles: ParticleItem[] = [];



    for (let i = 0; i < 28; i++) {



      const pMesh = new THREE.Mesh(tireSkidGeo, tireSkidMat.clone());



      pMesh.visible = false;



      scene.add(pMesh);



      tireSkidParticles.push({ mesh: pMesh, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.8, size: 0.25 });



    }



    tireSkidParticlesRef.current = tireSkidParticles;







    // ------------------------------------------------------------------------



    // 60 FPS MAIN SIMULATION LOOP (CrazyGames Architecture: Delta-Time & Zero-Allocation)



    // ------------------------------------------------------------------------



    const clock = new THREE.Clock();



    const reusableVPos = { x: 0, z: 0 };



    const reusablePPos = { x: 0, z: 0 };



    const upAxis = new THREE.Vector3(0, 1, 0);



    const reusableParticleVec = new THREE.Vector3();



    const reusableVertigoCamVec = new THREE.Vector3();



    let stepCount = 0;



    let particleSpawnTimer = 0;



    let lastStepTime = Date.now();



    let lastSecondTime = Date.now();



    let frameCounter = 0;







    const animate = () => {



      animFrameRef.current = requestAnimationFrame(animate);



      const dt = Math.min(clock.getDelta(), 0.08);



      const timeFactor = dt * 60; // 1.0 at 60 FPS (exact framerate independence on 60/120/144Hz)



      particleSpawnTimer++;



      frameCounter++;







      // Hierarchical Regional Chunk Culling (Every 8 frames: zero lag, smooth 60 FPS, with 80m hysteresis buffer)



      if (frameCounter % 8 === 0) {



        if (currentZoneRef.current === 'museum' || currentZoneRef.current === 'sanctum') {



          regionChunksRef.current.forEach((chunk) => { chunk.group.visible = false; });



        } else if (currentZoneRef.current === 'peak') {



          regionChunksRef.current.forEach((chunk) => { chunk.group.visible = true; });



        } else {



          const px = playerStateRef.current.inVehicle ? vehicleStateRef.current.x : playerStateRef.current.x;



          const pz = playerStateRef.current.inVehicle ? vehicleStateRef.current.z : playerStateRef.current.z;



          regionChunksRef.current.forEach((chunk) => {



            const dist = Math.hypot(px - chunk.centerX, pz - chunk.centerZ);



            // 950m base radius + 80m hysteresis margin: keeps all Medan Merdeka skyline 100% visible while in park!



            const threshold = chunk.group.visible ? (chunk.maxDist + 80) : chunk.maxDist;



            chunk.group.visible = dist <= threshold;



          });



        }



      }







      // Rotate celestial sun god-rays flare smoothly (Exterior only)



      if ((currentZoneRef.current === 'park' || currentZoneRef.current === 'peak') && sunGroupRef.current) {



        const rays = sunGroupRef.current.getObjectByName('sunRaysDisc') as any;



        if (rays) {



          if (rays.material && typeof rays.material.rotation === 'number') {



            rays.material.rotation += 0.0006 * timeFactor;



          } else {



            rays.rotation.z += 0.0006 * timeFactor;



          }



        }



      }







      // Gentle Tropical Cloud Drift Across Jakarta Sky (Exterior only)



      if (currentZoneRef.current === 'park' || currentZoneRef.current === 'peak') {



        cloudsRef.current.forEach((c) => {



          c.group.position.x += c.speed * timeFactor;



          if (c.group.position.x > 1400) {



            c.group.position.x = -1400;



          }



        });



      }







      const keys = keysRef.current;



      const p = playerStateRef.current;



      const v = vehicleStateRef.current;



      const colls = worldCollidersRef.current;







      // Countdown race timer



      if (Date.now() - lastSecondTime >= 1000) {



        lastSecondTime = Date.now();



        setTimeTrialTimer((prev) => {



          if (prev === null) return null;



          if (prev <= 1) {



            notify('⏱️ Waktu Balap Habis! Coba lagi dari Bang Udin.');



            timeTrialRingsRef.current.forEach((r) => { r.visible = false; });



            return null;



          }



          return prev - 1;



        });



      }







      // Collectible floating animation (Park zone only)



      if (currentZoneRef.current === 'park') {



        GtaCollectiblesManager.updateCollectiblesAnimation(



          collectibleCoinsRef.current,



          collectibleGemsRef.current,



          stepCount



        );



      }







      // Sanctum Sacred Relics Levitation & Sacred Aura Spin



      if (currentZoneRef.current === 'sanctum' && sanctumArtifactsRef.current.length > 0) {



        const sanctumTime = performance.now() * 0.0018;



        sanctumArtifactsRef.current.forEach((art, idx) => {



          art.mesh.rotation.y += 0.012 * timeFactor;



          const bob = Math.sin(sanctumTime * 2.2 + idx * 1.5) * 0.12;



          art.mesh.position.y = (art.baseY - (-180.0)) + bob;



          if (art.aura) {



            art.aura.rotation.z += 0.018 * timeFactor;



            art.aura.rotation.x += 0.01 * timeFactor;



          }



        });



      }







      // Real 3D skeletal animations update for all human NPCs (Park zone only)



      if (currentZoneRef.current === 'park') {



        npcsRef.current.forEach((npc) => {



          npc.mixer?.update(dt);



        });



      }







      // Driving Bajaj vs On-Foot Roblox Mode



      if (p.inVehicle) {



        let isThrottling = false;



        let isThrottlingForward = false;



        let isReversing = false;







        if (keys['w']) {



          const maxSpeedWithBoost = v.boostTimer > 0 ? v.maxSpeed * 1.55 : v.maxSpeed;



          v.speed = Math.min(maxSpeedWithBoost, v.speed + v.accel * timeFactor);



          isThrottling = true;



          isThrottlingForward = true;



        } else if (keys['s']) {



          v.speed = Math.max(-0.45, v.speed - v.brakeDecel * timeFactor);



          isThrottling = true;



          isReversing = true;



        } else {



          v.speed *= Math.pow(v.friction, timeFactor);



          if (Math.abs(v.speed) < 0.005) v.speed = 0;



        }







        if (v.boostTimer > 0) v.boostTimer -= timeFactor;







        // Steering & Drift (A/D keys)



        // Standstill steering enabled so vehicle can turn away when stopped/stuck



        let currentSteer = 0;



        const steerDir = v.speed < -0.02 ? -1 : 1;



        const steerFactor = Math.abs(v.speed) < 0.05 ? 0.85 : 1.0;



        if (keys['a']) {



          currentSteer = 1;



          v.rotY += v.steerSpeed * steerDir * steerFactor * timeFactor;



        }



        if (keys['d']) {



          currentSteer = -1;



          v.rotY -= v.steerSpeed * steerDir * steerFactor * timeFactor;



        }







        // Drifting check (Guarded against 60 FPS React re-renders)



        const driftingNow = Math.abs(currentSteer) > 0 && Math.abs(v.speed) > 0.65;



        if (driftingNow !== lastDriftingRef.current) {



          lastDriftingRef.current = driftingNow;



          setIsDrifting(driftingNow);



        }



        if (driftingNow && Math.random() < 0.08) playSfx('drift');







        // Horn



        if (keys['h']) {



          keys['h'] = false;



          playSfx('horn');



        }







        // Roll & Pitch



        const targetRoll = -currentSteer * (Math.abs(v.speed) / v.maxSpeed) * 0.22;



        v.rollAngle = THREE.MathUtils.lerp(v.rollAngle, targetRoll, 0.15 * timeFactor);



        const targetPitch = isThrottlingForward ? -0.05 : isReversing ? 0.07 : 0;



        v.pitchAngle = THREE.MathUtils.lerp(v.pitchAngle, targetPitch, 0.15 * timeFactor);







        // Vehicle Movement & Collision (Zero Heap Allocation)



        let targetX = v.x + Math.sin(v.rotY) * v.speed * timeFactor;



        let targetZ = v.z + Math.cos(v.rotY) * v.speed * timeFactor;







        targetX = Math.max(-820, Math.min(820, targetX));



        targetZ = Math.max(-820, Math.min(820, targetZ));







        reusableVPos.x = targetX;



        reusableVPos.z = targetZ;



        let collisionNx = 0;



        let collisionNz = 0;



        const collided = GtaPhysics.resolveCollisions3D(



          reusableVPos,



          1.85,



          v.y,



          colls,



          currentZoneRef.current,



          (nx, nz) => {



            collisionNx = nx;



            collisionNz = nz;



          }



        );







        if (collided) {



          // Check collision angle relative to vehicle heading



          const forwardX = Math.sin(v.rotY);



          const forwardZ = Math.cos(v.rotY);



          const dot = forwardX * collisionNx + forwardZ * collisionNz;







          if (isReversing || v.speed < 0) {



            // Player is reversing: if obstacle is in front (dot < 0), reversing moves AWAY from obstacle!



            if (dot < 0) {



              isStuckAgainstObstacleRef.current = false;



            } else {



              v.speed = Math.max(0, v.speed);



              isStuckAgainstObstacleRef.current = true;



            }



          } else {



            // Player is driving forward



            if (dot > 0) {



              // Obstacle is behind, moving forward moves AWAY from obstacle!



              isStuckAgainstObstacleRef.current = false;



            } else {



              if (!isStuckAgainstObstacleRef.current) {



                if (Math.abs(v.speed) > 0.28) {



                  playSfx('crash');



                  v.impactShake = Math.min(0.8, Math.abs(v.speed) * 0.85);



                }



                v.speed = -0.15;



                isStuckAgainstObstacleRef.current = true;



              } else {



                v.speed = Math.min(0, v.speed);



                if (isThrottlingForward && Math.random() < 0.12) {



                  playSfx('drift');



                  const dustItem = tireSkidParticlesRef.current.find((item) => !item.mesh.visible);



                  if (dustItem) {



                    dustItem.mesh.visible = true;



                    reusableParticleVec.set(Math.random() > 0.5 ? 1.15 : -1.15, 0.2, -1.1).applyAxisAngle(upAxis, v.rotY);



                    dustItem.mesh.position.set(v.x + reusableParticleVec.x, v.y + 0.2, v.z + reusableParticleVec.z);



                    dustItem.vx = (Math.random() - 0.5) * 0.06;



                    dustItem.vy = 0.04 + Math.random() * 0.03;



                    dustItem.vz = (Math.random() - 0.5) * 0.06;



                    dustItem.life = 0;



                    dustItem.size = 0.28;



                  }



                }



              }



            }



          }



        } else {



          isStuckAgainstObstacleRef.current = false;



        }







        v.x = reusableVPos.x;



        v.z = reusableVPos.z;







        // Speed Boost Pads



        speedBoostPadsRef.current.forEach((pad) => {



          if (Math.hypot(v.x - pad.x, v.z - pad.z) < 2.8 && v.boostTimer <= 0) {



            v.boostTimer = 45;



            playSfx('speed_boost');



            notify('⚡ NITRO BOOST DIAKTIFKAN! Kecepatan 130 KM/H!');



          }



        });







        // Jump Pads for Bajaj



        jumpPadsRef.current.forEach((pad) => {



          if (Math.hypot(v.x - pad.x, v.z - pad.z) < 2.2 && v.y <= 0.2) {



            v.y = 0.5;



            p.vy = pad.launchForce;



            playSfx('boing');



            notify('🚀 TRAMPOLIN! Lompatan Udara Spektakuler!');



          }



        });







        // 3D Ground for Bajaj



        const vGround = GtaPhysics.getGroundY(v.x, v.z, v.y, currentZoneRef.current, colls);



        if (v.y > vGround) {



          v.y += p.vy;



          p.vy -= 0.024 * timeFactor;



          if (v.y <= vGround) {



            v.y = vGround;



            p.vy = 0;



          }



        } else {



          v.y = vGround;



        }







        if (bajajMeshRef.current) {



          bajajMeshRef.current.position.set(v.x, v.y, v.z);



          bajajMeshRef.current.rotation.y = v.rotY;



          bajajMeshRef.current.rotation.z = v.rollAngle;



          bajajMeshRef.current.rotation.x = v.pitchAngle;



        }







        bajajWheelRefs.current.forEach((w) => {



          w.rotation.x += v.speed * 1.6 * timeFactor;



        });







        if (playerMeshRef.current) {



          playerMeshRef.current.visible = false;



        }







        // Throttle Speedometer UI updates to eliminate 60 FPS React re-renders



        const spdKmH = Math.round(Math.abs(v.speed) * 95);



        if (spdKmH !== lastReportedSpeedRef.current && (frameCounter % 6 === 0 || spdKmH === 0)) {



          lastReportedSpeedRef.current = spdKmH;



          setVehicleSpeed(spdKmH);



        }



        audioEngineRef.current?.updateEngineSound(v.speed, isThrottling);







        // Exhaust Particles



        if (particleSpawnTimer % 2 === 0) {



          const pItem = exhaustParticlesRef.current.find((item) => !item.mesh.visible);



          if (pItem) {



            pItem.mesh.visible = true;



            reusableParticleVec.set(-0.75, 0.32, -2.1).applyAxisAngle(upAxis, v.rotY);



            pItem.mesh.position.set(v.x + reusableParticleVec.x, v.y + 0.4, v.z + reusableParticleVec.z);



            pItem.vx = -Math.sin(v.rotY) * 0.05 + (Math.random() - 0.5) * 0.04;



            pItem.vy = 0.04 + Math.random() * 0.04;



            pItem.vz = -Math.cos(v.rotY) * 0.05 + (Math.random() - 0.5) * 0.04;



            pItem.life = 0;



            pItem.size = 0.2;



          }



        }







        // Exit vehicle with [F]



        if (keys['f']) {



          keys['f'] = false;



          p.inVehicle = false;



          setInVehicle(false);











          p.x = v.x - 2.5;



          p.z = v.z;



          if (playerMeshRef.current) {



            playerMeshRef.current.visible = true;



          }



          audioEngineRef.current?.stopEngineSound();



          notify('Turun dari Bajaj. Berjalan kaki mode 3D.');



        }







      } else {



        // ON-FOOT ROBLOX CHARACTER CONTROLLER



        audioEngineRef.current?.stopEngineSound();



        if (lastReportedSpeedRef.current !== 0) {



          lastReportedSpeedRef.current = 0;



          setVehicleSpeed(0);



        }



        let moveX = 0;



        let moveZ = 0;



        const isSprinting = keys['shift'];



        const speed = isSprinting ? 0.38 : 0.22;







        // WASD Strictly for movement & direction



        if (keys['w']) moveZ += 1;



        if (keys['s']) moveZ -= 1;



        if (keys['a']) moveX += 1;



        if (keys['d']) moveX -= 1;







        const isMoving = moveX !== 0 || moveZ !== 0;







        if (isMoving) {



          stepCount += (isSprinting ? 0.18 : 0.12) * timeFactor;



          const inputAngle = Math.atan2(moveX, moveZ);



          p.rotY = mouseStateRef.current.yaw + inputAngle;







          let targetX = p.x + Math.sin(p.rotY) * speed * timeFactor;



          let targetZ = p.z + Math.cos(p.rotY) * speed * timeFactor;







          targetX = Math.max(-820, Math.min(820, targetX));



          targetZ = Math.max(-820, Math.min(820, targetZ));







          reusablePPos.x = targetX;



          reusablePPos.z = targetZ;



          GtaPhysics.resolveCollisions3D(reusablePPos, 0.65, p.y, colls, currentZoneRef.current);







          p.x = reusablePPos.x;



          p.z = reusablePPos.z;







          if (Date.now() - lastStepTime > (isSprinting ? 280 : 420)) {



            playSfx('step');



            lastStepTime = Date.now();



          }



        }







        // Update Real 3D Skeletal Animations (Idle, Run, Sprint, Jump)



        if (characterControllerRef.current) {



          characterControllerRef.current.update(dt, isMoving, isSprinting, p.isGrounded);



        } else {



          GtaCharacterManager.animateLimbs(



            playerLimbRefs.current as any,



            isMoving,



            isSprinting,



            stepCount,



            mouseStateRef.current.pitch,



            dt,



            p.isGrounded



          );



        }







        // Jump & Trampoline



        if (keys[' '] && p.isGrounded) {



          p.vy = 0.44;



          p.isGrounded = false;



          playSfx('jump');



        }







        jumpPadsRef.current.forEach((pad) => {



          if (Math.hypot(p.x - pad.x, p.z - pad.z) < 1.4 && p.isGrounded) {



            p.vy = pad.launchForce;



            p.isGrounded = false;



            playSfx('boing');



            notify('🚀 TRAMPOLIN PEGAS! Meluncur ke udara!');



          }



        });







        // 3D Height Physics (Smooth stepping without oscillation or ledge-bounce)



        const targetGroundY = GtaPhysics.getGroundY(p.x, p.z, p.y, currentZoneRef.current, colls);



        const stepHeight = 0.65;



        const groundDiff = targetGroundY - p.y;







        const maxStepUp = 1.35;

        const maxStepDown = 0.85;



        // Check if player is on the Monas grand stair ramp, pavilion steps, or Sanctum Central Dais

        const isSouthStair = Math.abs(p.x) <= 24.5 && p.z >= 68.0 && p.z <= 149.0;

        const isNorthStair = Math.abs(p.x) <= 24.5 && p.z >= -149.0 && p.z <= -68.0;

        const isEastStair = Math.abs(p.z) <= 24.5 && p.x >= 68.0 && p.x <= 149.0;

        const isWestStair = Math.abs(p.z) <= 24.5 && p.x >= -149.0 && p.x <= -68.0;

        const isPavilionStair = Math.abs(p.x - 185.0) <= 5.0 && p.z >= -85.0 + 2.5 && p.z <= -85.0 + 11.2;

        const isPavilionPorch = Math.abs(p.x - 185.0) <= 10.2 && Math.abs(p.z - (-85.0)) <= 8.2;

        const isSanctumDais = currentZoneRef.current === 'sanctum' && Math.hypot(p.x, p.z - (-4.0)) <= 6.0;

        const isOnStaircaseRamp = (currentZoneRef.current === 'park' && (isSouthStair || isNorthStair || isEastStair || isWestStair || isPavilionStair || isPavilionPorch)) || isSanctumDais;



        if (isOnStaircaseRamp) {

          p.y = targetGroundY;

          p.isGrounded = true;

          p.vy = 0;

        } else if (p.isGrounded) {

          if (groundDiff > 0 && groundDiff <= maxStepUp) {

            p.y = targetGroundY;

          } else if (groundDiff >= -maxStepDown && groundDiff <= 0) {

            p.y = targetGroundY;

          } else if (groundDiff < -maxStepDown) {

            p.isGrounded = false;

            p.vy = -0.04;

          }

        }







        if (!p.isGrounded) {



          p.y += p.vy * timeFactor;



          p.vy -= 0.024 * timeFactor;



          if (p.y <= targetGroundY) {



            p.y = targetGroundY;



            p.vy = 0;



            p.isGrounded = true;



          }



        }







        if (playerMeshRef.current) {



          playerMeshRef.current.visible = true;



          playerMeshRef.current.position.set(p.x, p.y, p.z);



          // Smooth shortest-angle slerp for avatar heading (eliminates stutter when turning left/right)

          let diffRot = p.rotY - playerMeshRef.current.rotation.y;

          while (diffRot < -Math.PI) diffRot += Math.PI * 2;

          while (diffRot > Math.PI) diffRot -= Math.PI * 2;

          playerMeshRef.current.rotation.y += diffRot * Math.min(1.0, 0.65 * timeFactor);



        }







        // Enter Bajaj proximity [F]



        const distToBajaj = Math.hypot(p.x - v.x, p.z - v.z);



        if (distToBajaj < 5.5 && keys['f']) {



          keys['f'] = false;



          p.inVehicle = true;



          setInVehicle(true);



          if (playerMeshRef.current) {



            playerMeshRef.current.visible = false;



          }



          playSfx('prop_hit');



          notify('🛺 Menaiki Bajaj Oranye! Gunakan W/S gas/rem, A/D belok, [H] klakson!');



        }



      }







      // Dynamic Bajaj Location Beacon Update



      if (bajajBeaconRef.current) {



        if (p.inVehicle) {



          bajajBeaconRef.current.visible = false;



        } else {



          bajajBeaconRef.current.visible = true;



          bajajBeaconRef.current.position.set(v.x, v.y + 6.0, v.z);



          bajajBeaconRef.current.rotation.y += 0.03 * timeFactor;



        }



      }







      // Keyboard Arrow Camera Controls (Pan & Tilt Smoothly)



      const camPanRate = 0.038 * timeFactor;



      const camTiltRate = 0.026 * timeFactor;







      if (keys['arrowleft']) {



        mouseStateRef.current.yaw += camPanRate;



      }



      if (keys['arrowright']) {



        mouseStateRef.current.yaw -= camPanRate;



      }



      if (keys['arrowup']) {



        mouseStateRef.current.pitch = Math.min(1.35, mouseStateRef.current.pitch + camTiltRate);



      }



      if (keys['arrowdown']) {



        mouseStateRef.current.pitch = Math.max(-1.1, mouseStateRef.current.pitch - camTiltRate);



      }







      // Camera Follow Update



      if (cameraRef.current) {



        if (currentZoneRef.current === 'peak' && isVertigoViewRef.current) {



          // Dedicated Vertigo Edge Camera: Looking down -82° over the railing to the park and obelisk base!



          const side = vertigoSideRef.current;



          let edgeX = 0, edgeZ = 0, lookX = 0, lookZ = 0;



          if (side === 'south') {



            edgeX = 0; edgeZ = 14.2; lookX = 0; lookZ = 55;



          } else if (side === 'north') {



            edgeX = 0; edgeZ = -14.2; lookX = 0; lookZ = -55;



          } else if (side === 'east') {



            edgeX = 14.2; edgeZ = 0; lookX = 55; lookZ = 0;



          } else {



            edgeX = -14.2; edgeZ = 0; lookX = -55; lookZ = 0;



          }



          reusableVertigoCamVec.set(edgeX, 266.0, edgeZ);

          cameraRef.current.position.lerp(reusableVertigoCamVec, 0.18);



          cameraRef.current.lookAt(lookX, 7.0, lookZ);



        } else {



          GtaCharacterManager.updateCamera(



            cameraRef.current,



            p,



            v,



            mouseStateRef.current,



            showObservationTelescopeRef.current,



            telescopeAngleRef.current,



            telescopeZoomRef.current,



            keys['shift'] || false



          );



        }



      }







      // Collectibles Trigger



      const curPos = p.inVehicle ? v : p;



      collectibleCoinsRef.current.forEach((coin) => {



        if (!coin.collected && Math.hypot(curPos.x - coin.x, curPos.z - coin.z) < 2.2 && Math.abs(curPos.y - coin.y) < 2.5) {



          coin.collected = true;



          coin.mesh.visible = false;



          setRupiahCoins((prev) => prev + coin.value);



          playSfx('coin');



        }



      });







      collectibleGemsRef.current.forEach((gem) => {



        if (!gem.collected && Math.hypot(curPos.x - gem.x, curPos.z - gem.z) < 2.4 && Math.abs(curPos.y - gem.y) < 2.8) {



          gem.collected = true;



          gem.mesh.visible = false;



          setRupiahCoins((prev) => prev + gem.value);



          setKarmaStars((prev) => Math.min(5, prev + 1));



          playSfx('chime');



          notify(`💎 Zamrud Ditemukan: ${gem.title}! +Rp 5.000 & 1 Bintang!`);



        }



      });







      // NPC Proximity [E] (Guarded against 60 FPS React re-renders)



      let foundNearbyNpc: NpcEntity | null = null;



      npcsRef.current.forEach((npc) => {



        if (Math.hypot(curPos.x - npc.x, curPos.z - npc.z) < 4.5) {



          foundNearbyNpc = npc;



        }



      });



      const foundNpcId = foundNearbyNpc ? (foundNearbyNpc as NpcEntity).id : null;



      if (foundNpcId !== lastNearbyNpcIdRef.current) {



        lastNearbyNpcIdRef.current = foundNpcId;



        setNearbyNpc(foundNearbyNpc);



      }







      if (keys['e'] && foundNearbyNpc && !activeDialog) {



        keys['e'] = false;



        playSfx('dialogue');



        const npcObj: NpcEntity = foundNearbyNpc;



        npcObj.playWave?.();



        characterControllerRef.current?.playAction('wave');



        setActiveDialog({



          name: npcObj.name,



          role: npcObj.role,



          avatar: npcObj.avatar,



          lines: npcObj.dialogue,



          step: 0



        });







        if (npcObj.id === 'npc-udin' && currentStage === 'meet_udin') {



          setCurrentStage('time_trial');



          notify('🏆 Chapter 1 Tuntas! Mulai Time Trial Balap Keliling Merdeka!');



          timeTrialRingsRef.current.forEach((r) => { r.visible = true; });



          setTimeTrialTimer(75);



          setTimeTrialCheckpoint(0);



        }



      }







      // Monas Interactions



      let monasPrompt: string | null = null;



      let monasAction: (() => void) | null = null;







      if (currentZoneRef.current === 'park') {



        const distToEntrance = Math.hypot(p.x - 0, p.z - 72);



        if (distToEntrance < 12.0 && p.y >= 6.0) {



          if (p.inVehicle) {



            monasPrompt = 'Turun dari Bajaj [F] untuk masuk ke Museum Monas.';



          } else {



            monasPrompt = 'Tekan [E] Masuk ke Dalam Museum Monas (Ruang Kemerdekaan)';



            monasAction = () => { enterMuseum(); };



            if (distToEntrance < 4.0) enterMuseum();



          }



        }







        // Sanctum Narnia Exterior Pavilion Interaction (Northeast lawn x = 185, z = -85)



        const distToPavilionDoor = Math.hypot(p.x - 185.0, p.z - (-81.2));



        if (distToPavilionDoor < 4.8) {



          if (p.inVehicle) {



            monasPrompt = 'Turun dari Bajaj [F] untuk mendekati Gerbang Dimensi Narnia.';



          } else {



            monasPrompt = 'Tekan [E] Melangkah Masuk ke Dimensi Bilik Pusaka Gaib Narnia';



            monasAction = () => { triggerEnterSanctum(); };



            if (distToPavilionDoor < 2.0 && !isDimensionLoadingRef.current) {



              triggerEnterSanctum();



            }



          }



        }



      } else if (currentZoneRef.current === 'museum') {



        p.x = Math.max(-58, Math.min(58, p.x));



        p.z = Math.max(-58, Math.min(58, p.z));







        // Walk-Through Exit: Stepping into the monumental South Exit Doorway



        if (p.z >= 54.0 && Math.abs(p.x) <= 8.0) {



          exitToPark();



        } else if (p.z >= 46.0 && Math.abs(p.x) <= 9.5) {



          monasPrompt = 'Tekan [E] atau Jalan Maju untuk Keluar ke Taman Monas';



          monasAction = () => { exitToPark(); };



        } else if (Math.hypot(p.x - 0, p.z - 0) < 12.0) {



          monasPrompt = 'Tekan [E] Buka Naskah Asli Proklamasi 1945 Bung Karno';



          monasAction = () => {



            setShowProklamasiModal(true);



            playSfx('quest');



          };



        } else if (Math.hypot(p.x - 0, p.z - (-56)) < 8.0) {



          monasPrompt = 'Tekan [E] Naik Lift ke Dek Observasi Puncak Monas (115m)';



          monasAction = () => { takeElevatorToPeak(); };



        } else {



          for (const d of DIORAMA_LIST) {



            if (d.x !== undefined && d.z !== undefined && Math.hypot(p.x - d.x, p.z - d.z) < 9.0) {



              const currentPhotoIdx = (d.activePhotoIndex ?? 0) + 1;



              const totalPhotos = d.photos?.length || 1;



              monasPrompt = `Tekan [E] Buka Galeri | [Z]/[X] Ganti Foto di Dinding 3D (${currentPhotoIdx}/${totalPhotos}): ${d.title}`;



              monasAction = () => {



                setActiveDiorama(d);



                playSfx('dialogue');



              };



              break;



            }



          }



        }



      } else if (currentZoneRef.current === 'peak') {



        p.x = Math.max(-12.8, Math.min(12.8, p.x));



        p.z = Math.max(-12.8, Math.min(12.8, p.z));







        if (Math.hypot(p.x - 0, p.z - 4.1) < 2.5 || Math.hypot(p.x - 0, p.z - 0) < 2.2) {



          monasPrompt = 'Tekan [E] Naik Lift Turun ke Museum Monas';



          monasAction = () => { takeElevatorToMuseum(); };



        } else if (Math.abs(p.x) > 9.0 || Math.abs(p.z) > 9.0) {



          monasPrompt = 'Tekan [E] Buka Teropong Observasi 360° Puncak Monas';



          monasAction = () => {



            showObservationTelescopeRef.current = true;



            setShowObservationTelescope(true);



            playSfx('chime');



          };



        }



      } else if (currentZoneRef.current === 'sanctum') {

        p.x = Math.max(-56.0, Math.min(56.0, p.x));

        p.z = Math.max(-234.0, Math.min(13.5, p.z));



        // Proximity to South Exit Doorway (z = 14.8)

        const distToExitDoor = Math.hypot(p.x, p.z - 14.8);

        if (distToExitDoor < 5.0) {

          monasPrompt = 'Tekan [E] atau Jalan Maju untuk Kembali ke Medan Merdeka Monas';

          monasAction = () => { triggerExitSanctum(); };

          if (distToExitDoor < 2.2 && !isDimensionLoadingRef.current) {

            triggerExitSanctum();

          }

        } else {

          // 1. Check proximity to the 7 Regional Diorama Walls in Sanctum

          let foundInteractive = false;

          for (const d of DIORAMA_LIST) {

            if (d.x !== undefined && d.z !== undefined && d.id.startsWith('dio_')) {

              const distToDio = Math.hypot(p.x - d.x, p.z - d.z);

              if (distToDio < 7.0) {

                monasPrompt = `Tekan [E] Buka Galeri Diorama: ${d.title} • [Z/X] Ganti Foto (${(d.activePhotoIndex || 0) + 1}/${d.photos?.length || 1})`;

                monasAction = () => {

                  setActiveDiorama(d);

                  playSfx('dialogue');

                };

                foundInteractive = true;

                break;

              }

            }

          }



          // 2. Check proximity to 16 Sanctum Cultural Relics

          if (!foundInteractive) {

            for (const relic of SANCTUM_RELICS_DATA) {

              const artItem = sanctumArtifactsRef.current.find((a) => a.id === relic.id);

              if (artItem && Math.hypot(p.x - artItem.x, p.z - artItem.z) < 3.5) {

                monasPrompt = `Tekan [E] Periksa & Telusuri Hikayat: ${relic.name}`;

                monasAction = () => {

                  setActiveSanctumRelic(relic);

                  playSfx('dialogue');

                };

                break;

              }

            }

          }

        }

      }



      if (monasPrompt !== lastMonasPromptRef.current) {



        lastMonasPromptRef.current = monasPrompt;



        setMonasInteractionPrompt(monasPrompt);



      }



      monasInteractionActionRef.current = monasAction;







      if (keys['e'] && monasAction && !activeDialog && !showProklamasiModal && !activeDiorama && !showObservationTelescopeRef.current && !activeSanctumRelic) {



        keys['e'] = false;



        monasAction();



      }







      // Time Trial Checkpoint Crossing



      if (timeTrialTimer !== null && timeTrialTimer > 0) {



        const targetRing = timeTrialRingsRef.current[timeTrialCheckpoint];



        if (targetRing) {



          const ringPos = targetRing.position;



          if (Math.hypot(curPos.x - ringPos.x, curPos.z - ringPos.z) < 5.5) {



            playSfx('chime');



            (targetRing.material as THREE.MeshBasicMaterial).color.setHex(0x22c55e);



            if (timeTrialCheckpoint < 3) {



              setTimeTrialCheckpoint((prev) => prev + 1);



              notify(`🏁 Checkpoint ${timeTrialCheckpoint + 1}/4 Berhasil! Lanjut ke ring berikutnya!`);



            } else {



              setTimeTrialTimer(null);



              setCurrentStage('find_relics');



              setRupiahCoins((prev) => prev + 20000);



              playSfx('quest');



              notify('🏆 TIME TRIAL JUARA! Hadiah Rp 20.000! Lanjut ke Perburuan Pusaka!');



              timeTrialRingsRef.current.forEach((r) => { r.visible = false; });



            }



          }



        }



      }







      // Street Props Physics (Park zone only)



      if (currentZoneRef.current === 'park') {



        streetPropsRef.current.forEach((prop) => {



        const dist = Math.hypot(curPos.x - prop.x, curPos.z - prop.z);



        const hitRadius = p.inVehicle ? 2.5 : 1.2;







        if (dist < prop.radius + hitRadius && !prop.isHit) {



          prop.isHit = true;



          const hitForce = p.inVehicle ? Math.max(0.2, Math.abs(v.speed)) : 0.2;



          const hitAngle = Math.atan2(prop.x - curPos.x, prop.z - curPos.z);







          prop.vx = Math.sin(hitAngle) * hitForce * 0.7;



          prop.vz = Math.cos(hitAngle) * hitForce * 0.7;



          prop.vy = 0.2 + hitForce * 0.35;



          prop.vRotX = (Math.random() - 0.5) * 0.3;



          prop.vRotY = (Math.random() - 0.5) * 0.3;







          playSfx('prop_hit');



          setTimeout(() => { prop.isHit = false; }, 1200);



        }







        if (Math.abs(prop.vx) > 0.01 || Math.abs(prop.vz) > 0.01 || prop.y > 0) {



          prop.x += prop.vx;



          prop.z += prop.vz;



          prop.y += prop.vy;



          prop.vy -= 0.018;







          prop.rotX += prop.vRotX;



          prop.rotY += prop.vRotY;







          if (prop.y <= 0) {



            prop.y = 0;



            prop.vy = -prop.vy * 0.4;



            prop.vx *= 0.85;



            prop.vz *= 0.85;



            prop.vRotX *= 0.8;



            prop.vRotY *= 0.8;



          }







          prop.mesh.position.set(prop.x, prop.y + (prop.radius > 0.7 ? 0.7 : 0), prop.z);



          prop.mesh.rotation.set(prop.rotX, prop.rotY, prop.rotZ);



        }



      });



      }







      // Particle Systems Update



      exhaustParticlesRef.current.forEach((ep) => {



        if (!ep.mesh.visible) return;



        ep.mesh.position.x += ep.vx;



        ep.mesh.position.y += ep.vy;



        ep.mesh.position.z += ep.vz;



        ep.life += 0.035;



        ep.size += 0.012;



        ep.mesh.scale.setScalar(ep.size);



        (ep.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.6 * (1 - ep.life / ep.maxLife));



        if (ep.life >= ep.maxLife) ep.mesh.visible = false;



      });







      tireSkidParticlesRef.current.forEach((dp) => {



        if (!dp.mesh.visible) return;



        dp.mesh.position.x += dp.vx;



        dp.mesh.position.y += dp.vy;



        dp.mesh.position.z += dp.vz;



        dp.life += 0.04;



        dp.size += 0.015;



        dp.mesh.scale.setScalar(dp.size);



        (dp.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.5 * (1 - dp.life / dp.maxLife));



        if (dp.life >= dp.maxLife) dp.mesh.visible = false;



      });







      // Bundaran HI Mission Finale (South Terminal at z = 620)



      if (Math.hypot(curPos.x - 0, curPos.z - 620) < 45.0 && !completedTriggersRef.current.has('finale-hi')) {



        completedTriggersRef.current.add('finale-hi');



        playSfx('quest');



        setRupiahCoins((prev) => prev + 25000);



        setKarmaStars(5);



        if (onUnlockStamp) {



          onUnlockStamp({



            id: 'STAMP-FINALE-HI',



            item_id: 'BUNDARAN-HI-METROPOLITAN',



            item_name: 'Mahakarya Bundaran HI',



            province: 'DKI Jakarta',



            category: 'arsitektur',



            stamp_color: '#0284C7',



            unlocked_at: new Date().toLocaleDateString('id-ID'),



            icon: 'landmark'



          });



        }



        notify('🎆 FINALE TUNTAS: Atraksi Air Mancur Menari Bundaran HI! Hadiah Rp 25.000 & Gelar Jawara!');



      }







      // Circular Radar Minimap (Throttled to 20 FPS to eliminate 2D canvas context pipeline stalls)



      if (minimapCanvasRef.current && frameCounter % 3 === 0) {



        GtaCollectiblesManager.drawMinimap(



          minimapCanvasRef.current,



          p,



          v,



          timeTrialTimer,



          timeTrialCheckpoint,



          timeTrialRingsRef.current



        );



      }







      // Continuous Smooth Sun Light Shadow Tracking (Exterior only, disabled in Sanctum & Museum)



      if (sunLightRef.current) {



        if (currentZoneRef.current === 'park' || currentZoneRef.current === 'peak') {



          sunLightRef.current.visible = true;



          sunLightRef.current.castShadow = true;



          const cPos = p.inVehicle ? v : p;



          const targetY = currentZoneRef.current === 'peak' ? 265.5 : 0;



          sunLightRef.current.position.set(cPos.x + 45, targetY + 115, cPos.z + 35);



          sunLightRef.current.target.position.set(cPos.x, targetY, cPos.z);



          sunLightRef.current.target.updateMatrixWorld();



        } else {



          sunLightRef.current.visible = false;



          sunLightRef.current.castShadow = false;



        }



      }







      // Render 3D Scene



      renderer.render(scene, camera);



    };







    animate();







    // ------------------------------------------------------------------------



    // INPUT LISTENERS



    // ------------------------------------------------------------------------



    const handleKeyDown = (e: KeyboardEvent) => {



      // Saat pengunjung sedang mengisi kolom teks di dalam lembar (mis. ruang



      // kurasi diorama), tombol W/A/S/D/B/R/T harus menjadi huruf biasa dan



      // bukan perintah gerak karakter.



      const sasaran = e.target as HTMLElement | null;



      if (



        sasaran &&



        (sasaran.tagName === 'INPUT' ||



          sasaran.tagName === 'TEXTAREA' ||



          sasaran.tagName === 'SELECT' ||



          sasaran.isContentEditable)



      ) {



        return;



      }







      const k = e.key.toLowerCase();



      keysRef.current[k] = true;







      if (k === 't') {



        toggleDayNight();



      }



      if (k === 'r') {



        if (playerStateRef.current.inVehicle) {



          handleResetVehicle();



        } else {



          cycleRadioStation();



        }



      }



      if (k === 'b') {



        setShowShopModal((prev) => !prev);



      }



      if (k === 'z' || k === 'x') {



        if (currentZoneRef.current === 'museum' || currentZoneRef.current === 'sanctum') {



          const p = playerStateRef.current;



          for (const d of DIORAMA_LIST) {



            if (d.x !== undefined && d.z !== undefined && Math.hypot(p.x - d.x, p.z - d.z) < 9.0) {



              cycleDioramaPhotoIn3D(d.id, k === 'x' ? 1 : -1);



              break;



            }



          }



        }



      }



      if (k === 'v') {



        if (currentZoneRef.current === 'peak') {



          setIsVertigoView((prev) => {



            const next = !prev;



            isVertigoViewRef.current = next;



            return next;



          });



        }



      }



      if (e.key === 'Escape') {



        if (isVertigoViewRef.current) {



          setIsVertigoView(false);



          isVertigoViewRef.current = false;



        }



      }



    };







    const handleKeyUp = (e: KeyboardEvent) => {



      keysRef.current[e.key.toLowerCase()] = false;



    };







    const handleMouseDown = (e: MouseEvent) => {



      mouseStateRef.current.isDragging = true;



      mouseStateRef.current.startX = e.clientX;



      mouseStateRef.current.startY = e.clientY;



    };







    const handleMouseMove = (e: MouseEvent) => {



      if (!mouseStateRef.current.isDragging) return;



      const deltaX = e.clientX - mouseStateRef.current.startX;



      const deltaY = e.clientY - mouseStateRef.current.startY;







      mouseStateRef.current.yaw -= deltaX * 0.005;



      // Full vertical sky pitch freedom: Drag up looks way up to the sky/Monas flame, drag down looks at ground



      mouseStateRef.current.pitch = Math.max(-1.1, Math.min(1.35, mouseStateRef.current.pitch - deltaY * 0.004));







      mouseStateRef.current.startX = e.clientX;



      mouseStateRef.current.startY = e.clientY;



    };







    const handleMouseUp = () => {



      mouseStateRef.current.isDragging = false;



    };







    const handleContextMenu = (e: MouseEvent) => {

      e.preventDefault();

    };



    // Hanya kanvas game yang mengunci klik kanan (dipakai untuk putar kamera).

    // Dulu dipasang juga di window, sehingga klik kanan mati di seluruh halaman.

    container.addEventListener('contextmenu', handleContextMenu);



    container.addEventListener('mousedown', handleMouseDown);



    window.addEventListener('mousemove', handleMouseMove);



    window.addEventListener('mouseup', handleMouseUp);



    window.addEventListener('keydown', handleKeyDown);



    window.addEventListener('keyup', handleKeyUp);







    return () => {



      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);



      lepasIndeks();



      window.removeEventListener('resize', handleResize);



      document.removeEventListener('fullscreenchange', handleResize);



      document.removeEventListener('webkitfullscreenchange', handleResize);



      resizeObserver?.disconnect();



      container.removeEventListener('contextmenu', handleContextMenu);



      container.removeEventListener('mousedown', handleMouseDown);



      window.removeEventListener('mousemove', handleMouseMove);



      window.removeEventListener('mouseup', handleMouseUp);



      window.removeEventListener('keydown', handleKeyDown);



      window.removeEventListener('keyup', handleKeyUp);



      audioEngineRef.current?.dispose();



      renderer.dispose();



    };



  }, [isOpen]);







  // Night Mode Visual Update



  useEffect(() => {



    if (!sceneRef.current) return;



    if (currentZoneRef.current === 'museum' || currentZoneRef.current === 'sanctum') return; // Preserve atmospheric lighting!



    if (rendererRef.current) {

      terapkanTataRupa(rendererRef.current, sceneRef.current, isNightMode);

    }



    cloudsRef.current.forEach((c) => {



      c.group.traverse((child) => {



        if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).material) {



          const mat = (child as THREE.Mesh).material as THREE.MeshLambertMaterial;



          mat.color.set(isNightMode ? 0x334155 : 0xffffff);



        }



      });



    });



    terapkanCahaya(currentZoneRef.current, isNightMode, {

      ambient: ambientLightRef.current,

      hemi: hemiLightRef.current,

      sun: sunLightRef.current

    });



    headlightConesRef.current.forEach((beam) => {



      beam.visible = isNightMode;



    });



    streetLampsRef.current.forEach((sl) => {



      sl.visible = isNightMode;



      sl.intensity = isNightMode ? 1.6 : 0.0;



    });



  }, [isNightMode]);







  if (!isOpen) return null;







  return (



    <div 

      className="fixed inset-0 z-[3500] w-full h-full bg-black select-none overflow-hidden animate-in fade-in duration-200"

      onContextMenu={(e) => e.preventDefault()}

    >



      



      {/* 3D WEBGL VIEWPORT (Full Bleed Viewport with Zero Black Bars) */}



      <div 



        ref={mountRef} 



        className="absolute inset-0 w-full h-full cursor-crosshair overflow-hidden touch-none" 

        onContextMenu={(e) => e.preventDefault()}



      />







      {/* HUD OVERLAYS */}



      {/* Pelacak misi kini bagian dari baris HUD atas, bukan panel melayang

          terpisah yang menimpa panel kiri dan kanan. */}







      <GtaTopHud



        currentStage={currentStage}



        timeTrialCheckpoint={timeTrialCheckpoint}



        timeTrialTimer={timeTrialTimer}



        karmaStars={karmaStars}



        rupiahCoins={rupiahCoins}



        activeRadio={activeRadio}



        isRadioPlaying={isRadioPlaying}



        isNightMode={isNightMode}



        isFullscreen={isFullscreen}



        isTimeTransitioning={isTimeTransitioning}



        currentZone={currentZone}



        onExitToPark={currentZone === 'sanctum' ? triggerExitSanctum : exitToPark}



        onTakeElevatorToPeak={takeElevatorToPeak}



        onTakeElevatorToMuseum={takeElevatorToMuseum}



        onToggleRadio={(playing) => {



          setIsRadioPlaying(playing);



          audioEngineRef.current?.toggleRadio(playing);



        }}



        onCycleRadio={cycleRadioStation}



        onToggleDayNight={toggleDayNight}



        onToggleFullscreen={toggleFullscreen}



        onOpenShop={() => setShowShopModal(true)}



        onOpenHelp={() => setShowHelpModal(true)}



        onClose={onClose}



      />







      <GtaVertigoController



        currentZone={currentZone}



        isVertigoView={isVertigoView}



        vertigoSide={vertigoSide}



        onToggleVertigo={() => {



          setIsVertigoView((prev) => {



            const next = !prev;



            isVertigoViewRef.current = next;



            return next;



          });



        }}



        onSelectSide={(side) => {



          setVertigoSide(side);



          vertigoSideRef.current = side;



        }}



      />







      <GtaInteractionPrompt



        nearbyNpc={nearbyNpc}



        monasInteractionPrompt={monasInteractionPrompt}



        hasActiveDialog={!!activeDialog}



        onMonasInteract={() => {



          if (monasInteractionActionRef.current) monasInteractionActionRef.current();



        }}



      />







      <GtaDialogueBox



        activeDialog={activeDialog}



        onAdvance={() => {



          playSfx('dialogue');



          setActiveDialog((prev) => (prev ? { ...prev, step: prev.step + 1 } : null));



        }}



        onClose={() => setActiveDialog(null)}



      />







      {/* Dimension Warp Cinematic Loading Screen */}



      <GtaDimensionLoadingScreen



        active={dimensionLoading.active}



        mode={dimensionLoading.mode}



        progress={dimensionLoading.progress}



        tipIndex={dimensionLoading.tipIndex}



      />







      {/* Sacred Relic Inspection Modal in Sanctum */}



      {activeSanctumRelic && (



        <SanctumRelicModal



          relic={activeSanctumRelic}



          onClose={() => setActiveSanctumRelic(null)}



          onClaimStamp={(stamp) => {



            if (onUnlockStamp) onUnlockStamp(stamp);



            notify(`🏆 Cap Paspor Terbuka: ${stamp.item_name}!`);



            playSfx('quest');



          }}



        />



      )}







      <GtaNotificationToast notificationMsg={notificationMsg} />







      <GtaMinimapRadar canvasRef={minimapCanvasRef} currentZone={currentZone} />







      <GtaSpeedometer



        inVehicle={inVehicle}



        vehicleSpeed={vehicleSpeed}



        isDrifting={isDrifting}



        onHonk={() => playSfx('horn')}



        onResetVehicle={handleResetVehicle}



      />







      <GtaControlsGuide />







      <GtaTimeTransitionOverlay



        isTimeTransitioning={isTimeTransitioning}



        isNightMode={isNightMode}



      />







      <DioramaModal



        diorama={activeDiorama}



        onClose={() => setActiveDiorama(null)}



        onUpdateImage={(id, newUrl) => {



          if (activeDiorama && activeDiorama.id === id) {



            setActiveDiorama({ ...activeDiorama, imageUrl: newUrl });



          }



          const found = DIORAMA_LIST.find((d) => d.id === id);



          if (found) {



            found.imageUrl = newUrl;



          }



          notify('🎨 Gambar pameran berhasil diperbarui pada diorama 3D!');



        }}



      />



      <ProklamasiModal isOpen={showProklamasiModal} onClose={() => setShowProklamasiModal(false)} onPlaySpeech={playProklamasiSpeech} />



      <TelescopeModal



        isOpen={showObservationTelescope}



        angle={telescopeAngle}



        zoom={telescopeZoom}



        onClose={handleCloseTelescope}



        onRotate={handleRotateTelescope}



        onSetAngle={handleSetTelescopeAngle}



        onZoom={handleZoomTelescope}



      />



      <ShopModal



        isOpen={showShopModal}



        rupiahCoins={rupiahCoins}



        bajajSkin={bajajSkin}



        unlockedSkins={unlockedSkins}



        characterSkin={characterSkin}



        onClose={() => setShowShopModal(false)}



        onSelectSkin={handleSelectSkin}



        onSelectCharacterSkin={(skinId) => {



          setCharacterSkin(skinId);



          characterSkinRef.current = skinId;



          characterControllerRef.current?.setSkin(skinId);



          playSfx('quest');



          notify(`Kostum karakter diganti ke: ${skinId}`);



        }}



      />



      <HelpModal isOpen={showHelpModal} onClose={() => setShowHelpModal(false)} />



    </div>



  );



};



