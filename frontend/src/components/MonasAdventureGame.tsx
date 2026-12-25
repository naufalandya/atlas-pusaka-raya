import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Award,
  Compass,
  ArrowRight,
  Sparkles,
  MapPin,
  CheckCircle2,
  Maximize2,
  Minimize2,
  RotateCcw,
  BookOpen,
  Footprints,
  Heart,
  Zap,
  Info,
  Eye,
  FileText,
  ChevronLeft,
  ChevronRight,
  Camera,
  Utensils,
  Sun,
  Moon,
  Sunset,
  Download,
  Music
} from 'lucide-react';
import { PassportStamp } from '../types/heritage';

interface MonasAdventureGameProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockStamp?: (stamp: PassportStamp) => void;
  onOpenPassport?: () => void;
}

type GameScene = 'outdoor' | 'indoor_cawan' | 'peak_monas';

interface SkylineLandmark {
  id: string;
  angle: number; // 0 to 360 degrees
  name: string;
  category: string;
  icon: string;
  distance: string;
  description: string;
  fact: string;
  color: string;
}

const SKYLINE_LANDMARKS: SkylineLandmark[] = [
  {
    id: 'sunda-kelapa',
    angle: 5,
    name: 'Teluk Jakarta & Pelabuhan Sunda Kelapa',
    category: 'Gerbang Bahari Sejarah Nusantara',
    icon: '⛵',
    distance: '4.8 km ke Utara',
    description:
      'Pelabuhan perdagangan rempah berusia lebih dari 500 tahun yang telah beroperasi sejak era Kerajaan Tarumanegara dan Pajajaran.',
    fact:
      'Di sinilah kapal-kapal pinisi kayu tradisional bugis bersandar membawa komoditas rempah, kayu, dan hasil bumi dari penjuru Nusantara.',
    color: '#38BDF8'
  },
  {
    id: 'jis',
    angle: 30,
    name: 'Jakarta International Stadium (JIS)',
    category: 'Ikon Modern Olahraga & Arsitektur',
    icon: '🏟️',
    distance: '6.5 km ke Timur Laut',
    description:
      'Stadion megah berstandar FIFA dengan teknologi atap buka-tutup (retractable roof) terbesar di Asia berkapasitas 82.000 penonton.',
    fact:
      'Mencerminkan kemajuan rekayasa konstruksi dan arsitektur modern ibu kota abad ke-21.',
    color: '#818CF8'
  },
  {
    id: 'istiqlal',
    angle: 78,
    name: 'Masjid Istiqlal Jakarta',
    category: 'Masjid Terbesar se-Asia Tenggara',
    icon: '🕌',
    distance: '500 meter ke Timur',
    description:
      'Dibangun sebagai wujud rasa syukur atas kemerdekaan bangsa Indonesia. Kubah masif berdiameter 45 meter melambangkan tahun proklamasi 1945.',
    fact:
      'Dirancang oleh Friedrich Silaban, seorang arsitek Kristen Protestan asal Sumatera Utara, membuktikan tingginya toleransi kebhinekaan para pendiri bangsa.',
    color: '#34D399'
  },
  {
    id: 'katedral',
    angle: 88,
    name: 'Gereja Katedral Jakarta (Santa Maria)',
    category: 'Cagar Budaya Neo-Gotik 1901',
    icon: '⛪',
    distance: '600 meter ke Timur',
    description:
      'Bangunan cagar budaya bergaya arsitektur Neo-Gotik megah dengan dua menara besi tempa menjulang 60 meter yang diresmikan pada tahun 1901.',
    fact:
      'Terhubung langsung dengan Masjid Istiqlal melalui Terowongan Silaturahmi bawah tanah sebagai simbol persaudaraan antarumat beragama.',
    color: '#F472B6'
  },
  {
    id: 'gambir',
    angle: 115,
    name: 'Stasiun Kereta Api Eksekutif Gambir',
    category: 'Jantung Jalur Rel Kereta Pulau Jawa',
    icon: '🚆',
    distance: '350 meter ke Tenggara',
    description:
      'Stasiun terminus kereta eksekutif dan ekspres utama yang menghubungkan Jakarta dengan berbagai penjuru kota di pulau Jawa.',
    fact:
      'Berada di kawasan Lapangan Koningsplein sejak abad ke-19, saksi sejarah moda transportasi rel kereta api Nusantara.',
    color: '#FB923C'
  },
  {
    id: 'bundaran-hi',
    angle: 180,
    name: 'Bundaran HI & Patung Selamat Datang',
    category: 'Ikon Pusat Denyut Megapolitan Jakarta',
    icon: '🏙️',
    distance: '2.1 km ke Selatan',
    description:
      'Pusat kawasan bisnis termegah Jakarta, dihiasi kolam air mancur raksasa dan Monumen Patung Selamat Datang karya pematung Henk Ngantung.',
    fact:
      'Dibangun oleh Bung Karno untuk menyambut kontingen negara-negara Asia pada perhelatan akbar Asian Games IV tahun 1962.',
    color: '#FBBF24'
  },
  {
    id: 'museum-nasional',
    angle: 265,
    name: 'Museum Nasional Indonesia (Gedung Gajah)',
    category: 'Museum Kebudayaan Terlengkap di Asia Tenggara',
    icon: '🐘',
    distance: '400 meter ke Barat',
    description:
      'Lembaga kebudayaan tertua di Indonesia yang didirikan tahun 1778, menyimpan lebih dari 190.000 artefak pusaka Nusantara.',
    fact:
      'Patung gajah perunggu di pelataran depan merupakan hadiah kehormatan dari Raja Chulalongkorn (Rama V) dari Thailand pada tahun 1871.',
    color: '#A78BFA'
  }
];

interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  speed: number;
  baseSpeed: number;
  direction: 'down' | 'up' | 'left' | 'right';
  frame: number;
  isMoving: boolean;
  stamina: number;
  maxStamina: number;
}

interface NPC {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  width: number;
  height: number;
  avatarColor: string;
  hatType: 'peci' | 'cap' | 'guide' | 'ondel_cowok' | 'ondel_cewek' | 'deer';
  dialogue: string[];
  actionRequired?: string;
  portrait: string;
  givesItem?: string;
}

interface InteractableObj {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  interactPrompt: string;
  description: string;
  badge?: string;
  imageUrl?: string;
  quote?: string;
}

export const MonasAdventureGame: React.FC<MonasAdventureGameProps> = ({
  isOpen,
  onClose,
  onUnlockStamp,
  onOpenPassport
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Expansive World Dimensions (Harvest Moon Scrolling Open World)
  const WORLD_WIDTH = 1600;
  const WORLD_HEIGHT = 1200;
  const VIEWPORT_WIDTH = 960;
  const VIEWPORT_HEIGHT = 640;

  // Game Engine State
  const [scene, setScene] = useState<GameScene>('outdoor');
  const [isMuted, setIsMuted] = useState(false);
  const [isBgmEnabled, setIsBgmEnabled] = useState(true);
  const bgmTimerRef = useRef<number | null>(null);
  const bgmStepRef = useRef<number>(0);
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [questStep, setQuestStep] = useState<number>(1);
  const [inventory, setInventory] = useState<string[]>([
    'Kamera Saku Petualang',
    'Peta Saku Monas'
  ]);
  const [gameTime, setGameTime] = useState({ hour: 9, minute: 30, period: 'Pagi Sejuk' });
  const [stamina, setStamina] = useState(100);
  const [isVictory, setIsVictory] = useState(false);
  const [showMinimap, setShowMinimap] = useState(true);
  const [showInventoryModal, setShowInventoryModal] = useState(false);

  // Treasure Chest, Proklamasi Parchment, and 360 Panorama Viewport States
  const [isChestOpened, setIsChestOpened] = useState(false);
  const [showChestLootModal, setShowChestLootModal] = useState(false);
  const [showProklamasiModal, setShowProklamasiModal] = useState(false);
  const [proklamasiTab, setProklamasiTab] = useState<'typewriter' | 'handwritten'>('typewriter');
  const [isTelescopeMode, setIsTelescopeMode] = useState(false);
  const [telescopeAngle, setTelescopeAngle] = useState(180);
  const telescopeAngleRef = useRef(180);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const isAutoRotatingRef = useRef(false);
  isAutoRotatingRef.current = isAutoRotating;
  const [activeLandmark, setActiveLandmark] = useState<SkylineLandmark | null>(null);
  const telescopeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isTelescopeDragging = useRef(false);
  const telescopeDragStartX = useRef(0);
  const telescopeDragStartAngle = useRef(180);

  // Kerak Telor Betawi Interactive Cooking Minigame States
  const [showKerakTelorMinigame, setShowKerakTelorMinigame] = useState(false);
  const [kerakStep, setKerakStep] = useState<number>(1);
  const [isWokFlipped, setIsWokFlipped] = useState(false);
  const [wokHeatMeter, setWokHeatMeter] = useState(50);
  const [isMeterRunning, setIsMeterRunning] = useState(true);
  const [cookingScore, setCookingScore] = useState<number>(3);

  // Vintage Polaroid Camera Snapshot Mode States
  const [isCameraMode, setIsCameraMode] = useState(false);
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [photoFilter, setPhotoFilter] = useState<'vintage' | 'vibrant' | 'sepia'>('vintage');

  // Deer Feeding Interaction & Floating Hearts
  const deerHeartsRef = useRef<{ x: number; y: number; life: number }[]>([]);
  const [deerFriendship, setDeerFriendship] = useState<number>(0);

  // Active Dialogue State
  const [activeDialogue, setActiveDialogue] = useState<{
    speaker: string;
    role: string;
    text: string;
    avatarColor: string;
    portrait: string;
    options?: { label: string; action: () => void }[];
  } | null>(null);

  // Modal inspection for items / historical objects
  const [inspectedHeritage, setInspectedHeritage] = useState<{
    title: string;
    description: string;
    imageUrl?: string;
    quote?: string;
  } | null>(null);

  // Audio Context Ref for retro chiptune sounds
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Player State in Ref for 60fps loop
  const playerRef = useRef<Player>({
    x: 800,
    y: 1100, // Starts at Southern Grand Gate of Monas
    vx: 0,
    vy: 0,
    width: 28,
    height: 42,
    speed: 3.8,
    baseSpeed: 3.8,
    direction: 'up',
    frame: 0,
    isMoving: false,
    stamina: 100,
    maxStamina: 100
  });

  // Camera Viewport Ref
  const cameraRef = useRef<{ x: number; y: number }>({ x: 320, y: 560 });

  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const animationFrameId = useRef<number | null>(null);
  const stepTickRef = useRef<number>(0);
  const waterTickRef = useRef<number>(0);

  // Open-Source RPG Sprite Sheets & Textures (Harvest Moon / Modern 2D RPG style)
  interface GameSprites {
    player: HTMLImageElement | null;
    vendor: HTMLImageElement | null;
    tree01: HTMLImageElement | null;
    tree02: HTMLImageElement | null;
    treeGreen01: HTMLCanvasElement | null;
    treeGreen02: HTMLCanvasElement | null;
    grassPatternCanvas: HTMLCanvasElement | null;
    pathPatternCanvas: HTMLCanvasElement | null;
    lake: HTMLImageElement | null;
    fence: HTMLImageElement | null;
    fence01: HTMLImageElement | null;
    flowers: HTMLImageElement | null;
    barrel: HTMLImageElement | null;
    crate: HTMLImageElement | null;
    rock: HTMLImageElement | null;
    tile_grass: HTMLImageElement | null;
    tile_path: HTMLImageElement | null;
    mani: HTMLImageElement | null;
    hat_guy: HTMLImageElement | null;
    sensei: HTMLImageElement | null;
    textbox: HTMLImageElement | null;
    chest_closed: HTMLImageElement | null;
    chest_open: HTMLImageElement | null;
    loot01: HTMLImageElement | null;
    loot02: HTMLImageElement | null;
    loot03: HTMLImageElement | null;
  }

  const spritesRef = useRef<GameSprites>({
    player: null,
    vendor: null,
    tree01: null,
    tree02: null,
    treeGreen01: null,
    treeGreen02: null,
    grassPatternCanvas: null,
    pathPatternCanvas: null,
    lake: null,
    fence: null,
    fence01: null,
    flowers: null,
    barrel: null,
    crate: null,
    rock: null,
    tile_grass: null,
    tile_path: null,
    mani: null,
    hat_guy: null,
    sensei: null,
    textbox: null,
    chest_closed: null,
    chest_open: null,
    loot01: null,
    loot02: null,
    loot03: null
  });

  // Preload Open-Source Sprite Assets & Generate 16-Bit RPG Patterns
  useEffect(() => {
    // 1. Generate 16-Bit Tiled RPG Grass Pattern (Emerald Lawn with Micro-blades)
    const gCanvas = document.createElement('canvas');
    gCanvas.width = 32;
    gCanvas.height = 32;
    const gCtx = gCanvas.getContext('2d');
    if (gCtx) {
      gCtx.fillStyle = '#276831';
      gCtx.fillRect(0, 0, 32, 32);
      gCtx.fillStyle = '#2E7739';
      gCtx.fillRect(0, 0, 16, 16);
      gCtx.fillRect(16, 16, 16, 16);

      // Micro grass blade tufts
      const bladePixels: [number, number, string][] = [
        [3, 5, '#40A34E'], [4, 4, '#6EE787'], [3, 6, '#1B4F25'],
        [11, 9, '#40A34E'], [12, 8, '#6EE787'],
        [19, 3, '#40A34E'], [20, 2, '#6EE787'],
        [27, 11, '#40A34E'], [26, 12, '#1B4F25'],
        [7, 21, '#40A34E'], [8, 20, '#6EE787'],
        [17, 25, '#40A34E'], [18, 24, '#6EE787'],
        [24, 19, '#40A34E'], [25, 18, '#6EE787'],
        [14, 6, '#FEF08A'], [15, 6, '#FFFFFF'],
        [5, 26, '#F472B6']
      ];
      bladePixels.forEach(([bx, by, col]) => {
        gCtx.fillStyle = col;
        gCtx.fillRect(bx, by, 2, 2);
      });
      spritesRef.current.grassPatternCanvas = gCanvas;
    }

    // 2. Generate 16-Bit Cobblestone Path Pattern
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 32;
    pCanvas.height = 32;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      pCtx.fillStyle = '#4B5563';
      pCtx.fillRect(0, 0, 32, 32);
      pCtx.fillStyle = '#6B7280';
      pCtx.fillRect(1, 1, 14, 14);
      pCtx.fillRect(17, 1, 14, 14);
      pCtx.fillRect(1, 17, 14, 14);
      pCtx.fillRect(17, 17, 14, 14);
      // Highlights
      pCtx.fillStyle = '#9CA3AF';
      pCtx.fillRect(2, 2, 12, 2);
      pCtx.fillRect(18, 2, 12, 2);
      pCtx.fillRect(2, 18, 12, 2);
      pCtx.fillRect(18, 18, 12, 2);
      spritesRef.current.pathPatternCanvas = pCanvas;
    }

    // 3. Tree recolor function to transform cyan/magenta into lush tropical green
    const recolorTreeToGreen = (img: HTMLImageElement): HTMLCanvasElement => {
      const c = document.createElement('canvas');
      const w = img.naturalWidth || 53;
      const h = img.naturalHeight || 74;
      c.width = w;
      c.height = h;
      const tCtx = c.getContext('2d');
      if (!tCtx) return c;
      tCtx.drawImage(img, 0, 0);
      try {
        const imgData = tCtx.getImageData(0, 0, w, h);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 10) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // If trunk (brownish), preserve oak wood
          const isTrunk = r > 70 && g > 30 && b < 70 && r > b + 15;
          if (isTrunk) continue;

          // Leaves: remap luminance to lush Indonesian emerald green
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum > 170) {
            data[i] = 134; // sunny rim
            data[i + 1] = 239;
            data[i + 2] = 140;
          } else if (lum > 110) {
            data[i] = 34; // mid foliage
            data[i + 1] = 197;
            data[i + 2] = 94;
          } else if (lum > 60) {
            data[i] = 22; // body foliage
            data[i + 1] = 148;
            data[i + 2] = 68;
          } else {
            data[i] = 20; // deep canopy shadow
            data[i + 1] = 83;
            data[i + 2] = 45;
          }
        }
        tCtx.putImageData(imgData, 0, 0);
      } catch (e) {
        // Fallback if security restrictions occur
      }
      return c;
    };

    // 4. Load all open-source sprite images
    const assetManifest: [keyof GameSprites, string][] = [
      ['player', '/game/assets/player.png'],
      ['vendor', '/game/assets/vendor.png'],
      ['tree01', '/game/assets/tree01.png'],
      ['tree02', '/game/assets/tree02.png'],
      ['lake', '/game/assets/lake.png'],
      ['fence', '/game/assets/fence.png'],
      ['fence01', '/game/assets/fence01.png'],
      ['flowers', '/game/assets/flowers.png'],
      ['barrel', '/game/assets/barrel.png'],
      ['crate', '/game/assets/crate.png'],
      ['rock', '/game/assets/rock.png'],
      ['tile_grass', '/game/assets/tile_grass.png'],
      ['tile_path', '/game/assets/tile_path.png'],
      ['mani', '/game/assets/mani.png'],
      ['hat_guy', '/game/assets/hat_guy.png'],
      ['sensei', '/game/assets/sensei.png'],
      ['textbox', '/game/assets/textbox.png'],
      ['chest_closed', '/game/assets/chest_closed.png'],
      ['chest_open', '/game/assets/chest_open.png'],
      ['loot01', '/game/assets/loot01.png'],
      ['loot02', '/game/assets/loot02.png'],
      ['loot03', '/game/assets/loot03.png']
    ];

    assetManifest.forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        spritesRef.current[key] = img as any;
        if (key === 'tree01') {
          spritesRef.current.treeGreen01 = recolorTreeToGreen(img);
        } else if (key === 'tree02') {
          spritesRef.current.treeGreen02 = recolorTreeToGreen(img);
        }
      };
    });
  }, []);

  // Sound Engine (Web Audio API Chiptune)
  const playRetroSound = useCallback(
    (type: 'step' | 'blip' | 'item' | 'elevator' | 'fanfare' | 'door' | 'water' | 'eat' | 'shutter' | 'sizzle') => {
      if (isMuted) return;
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const now = ctx.currentTime;

        if (type === 'step') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(70, now + 0.04);
          gain.gain.setValueAtTime(0.035, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.05);
        } else if (type === 'blip') {
          osc.type = 'square';
          osc.frequency.setValueAtTime(480, now);
          osc.frequency.setValueAtTime(920, now + 0.03);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.08);
        } else if (type === 'eat') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(360, now);
          osc.frequency.linearRampToValueAtTime(560, now + 0.08);
          osc.frequency.linearRampToValueAtTime(420, now + 0.16);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.22);
        } else if (type === 'shutter') {
          // Camera click and shutter release sound
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(2400, now);
          osc.frequency.exponentialRampToValueAtTime(350, now + 0.07);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.09);
        } else if (type === 'sizzle') {
          // Wok cooking sizzle
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.linearRampToValueAtTime(340, now + 0.1);
          osc.frequency.linearRampToValueAtTime(180, now + 0.2);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.25);
        } else if (type === 'item') {
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((freq, idx) => {
            const noteOsc = ctx.createOscillator();
            const noteGain = ctx.createGain();
            const startT = now + idx * 0.08;
            noteOsc.type = 'sine';
            noteOsc.frequency.setValueAtTime(freq, startT);
            noteGain.gain.setValueAtTime(0.08, startT);
            noteGain.gain.exponentialRampToValueAtTime(0.001, startT + 0.14);
            noteOsc.connect(noteGain);
            noteGain.connect(ctx.destination);
            noteOsc.start(startT);
            noteOsc.stop(startT + 0.15);
          });
        } else if (type === 'elevator') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.linearRampToValueAtTime(750, now + 0.8);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.9);
        } else if (type === 'door') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.linearRampToValueAtTime(160, now + 0.25);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.32);
        } else if (type === 'fanfare') {
          const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
          notes.forEach((freq, idx) => {
            const noteOsc = ctx.createOscillator();
            const noteGain = ctx.createGain();
            const startT = now + idx * 0.12;
            noteOsc.type = 'triangle';
            noteOsc.frequency.setValueAtTime(freq, startT);
            noteGain.gain.setValueAtTime(0.12, startT);
            noteGain.gain.exponentialRampToValueAtTime(0.001, startT + 0.35);
            noteOsc.connect(noteGain);
            noteGain.connect(ctx.destination);
            noteOsc.start(startT);
            noteOsc.stop(startT + 0.4);
          });
        }
      } catch (err) {
        console.warn('Audio not available:', err);
      }
    },
    [isMuted]
  );

  // Procedural Chiptune BGM Engine (Betawi & Nusantara 8-bit Soundtracks)
  useEffect(() => {
    if (!isOpen || isMuted || !isBgmEnabled) {
      if (bgmTimerRef.current) {
        clearInterval(bgmTimerRef.current);
        bgmTimerRef.current = null;
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;

    const BGM_NOTES: Record<string, number> = {
      C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
      _: 0
    };

    let melody: string[] = [];
    let bass: string[] = [];
    let leadType: OscillatorType = 'square';
    let bassType: OscillatorType = 'triangle';
    let leadGainVal = 0.022;
    let bassGainVal = 0.032;
    let stepInterval = 230;

    if (scene === 'outdoor') {
      // "Kicir-Kicir" Betawi 8-bit Folk Melody
      melody = ['G4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'E4', 'G4', 'A4', 'C5', 'B4', 'A4', 'G4', '_'];
      bass = ['C3', '_', 'G3', '_', 'C3', '_', 'F3', '_', 'C3', '_', 'G3', '_', 'A3', 'G3', 'C3', '_'];
      leadType = 'square';
      bassType = 'triangle';
      stepInterval = 230;
    } else if (scene === 'indoor_cawan') {
      // "Indonesia Pusaka" Reverent Music Box Arpeggios
      melody = ['G4', 'C5', 'E5', 'D5', 'C5', 'B4', 'C5', 'D5', 'E5', 'C5', 'A4', 'F4', 'A4', 'G4', '_', '_'];
      bass = ['C3', 'G3', 'C4', 'G3', 'A3', 'E3', 'A3', 'E3', 'F3', 'C3', 'F3', 'C3', 'G3', 'D3', 'G3', '_'];
      leadType = 'triangle';
      bassType = 'sine';
      leadGainVal = 0.025;
      bassGainVal = 0.028;
      stepInterval = 330;
    } else {
      // "Rayuan Pulau Kelapa" Inspiring Skyline Flight
      melody = ['C5', 'D5', 'E5', 'G5', 'E5', 'C5', 'D5', '_', 'G4', 'B4', 'D5', 'F5', 'D5', 'B4', 'C5', '_'];
      bass = ['C3', '_', 'E3', '_', 'G3', '_', 'C4', '_', 'G3', '_', 'B3', '_', 'D4', '_', 'C3', '_'];
      leadType = 'sine';
      bassType = 'triangle';
      leadGainVal = 0.026;
      bassGainVal = 0.028;
      stepInterval = 290;
    }

    bgmStepRef.current = 0;

    const playStep = () => {
      if (ctx.state === 'suspended') return;
      const step = bgmStepRef.current % melody.length;
      const leadNote = melody[step];
      const bassNote = bass[step];
      const now = ctx.currentTime;

      if (leadNote && leadNote !== '_' && BGM_NOTES[leadNote]) {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = leadType;
          osc.frequency.setValueAtTime(BGM_NOTES[leadNote], now);
          gain.gain.setValueAtTime(leadGainVal, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + (stepInterval / 1000) * 0.9);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + (stepInterval / 1000) * 0.92);
        } catch (e) {}
      }

      if (bassNote && bassNote !== '_' && BGM_NOTES[bassNote]) {
        try {
          const oscB = ctx.createOscillator();
          const gainB = ctx.createGain();
          oscB.type = bassType;
          oscB.frequency.setValueAtTime(BGM_NOTES[bassNote], now);
          gainB.gain.setValueAtTime(bassGainVal, now);
          gainB.gain.exponentialRampToValueAtTime(0.0001, now + (stepInterval / 1000) * 0.85);
          oscB.connect(gainB);
          gainB.connect(ctx.destination);
          oscB.start(now);
          oscB.stop(now + (stepInterval / 1000) * 0.88);
        } catch (e) {}
      }

      bgmStepRef.current += 1;
    };

    bgmTimerRef.current = window.setInterval(playStep, stepInterval);

    return () => {
      if (bgmTimerRef.current) {
        clearInterval(bgmTimerRef.current);
        bgmTimerRef.current = null;
      }
    };
  }, [isOpen, isMuted, isBgmEnabled, scene]);

  // Voice Narration: Historical Reading of Proclamation 1945
  const toggleProklamasiSpeech = () => {
    if (isPlayingSpeech) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingSpeech(false);
      return;
    }

    playRetroSound('blip');

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text =
        "Proklamasi. Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan dan lain-lain, diselenggarakan dengan tjara seksama dan dalam tempo jang sesingkat-singkatnja. Djakarta, hari tujuh belas boelan delapan tahoen 05. Atas nama bangsa Indonesia, Soekarno, Hatta.";
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.85; // Solemn historical pace
      utterance.pitch = 0.95;
      utterance.onstart = () => setIsPlayingSpeech(true);
      utterance.onend = () => setIsPlayingSpeech(false);
      utterance.onerror = () => setIsPlayingSpeech(false);

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang.includes('id') || v.lang.includes('ID'));
      if (idVoice) utterance.voice = idVoice;

      window.speechSynthesis.speak(utterance);
    } else {
      playRetroSound('fanfare');
    }
  };

  // Manual Time of Day Switcher
  const cycleGameTime = () => {
    playRetroSound('blip');
    setGameTime((prev) => {
      if (prev.period === 'Pagi Sejuk') return { hour: 12, minute: 30, period: 'Siang Terik' };
      if (prev.period === 'Siang Terik') return { hour: 17, minute: 45, period: 'Senja Emas' };
      if (prev.period === 'Senja Emas') return { hour: 20, minute: 30, period: 'Malam Gemerlap' };
      return { hour: 8, minute: 30, period: 'Pagi Sejuk' };
    });
  };

  // Time ticker effect ala Harvest Moon
  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setGameTime((prev) => {
        let m = prev.minute + 1;
        let h = prev.hour;
        if (m >= 60) {
          m = 0;
          h += 1;
          if (h >= 24) h = 6;
        }
        const period =
          h >= 6 && h < 11
            ? 'Pagi Sejuk'
            : h >= 11 && h < 16
            ? 'Siang Terik'
            : h >= 16 && h < 19
            ? 'Senja Emas'
            : 'Malam Gemerlap';
        return { hour: h, minute: m, period };
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isOpen]);

  // ========================================================================
  // COMPREHENSIVE NPC ROSTER (JAKARTA / BETAWI CULTURAL ENSEMBLE)
  // ========================================================================
  const outdoorNPCs: NPC[] = [
    {
      id: 'npc-jampang',
      name: 'Bang Jampang',
      role: 'Pendekar Pemuda Betawi',
      x: 740,
      y: 1010,
      width: 28,
      height: 38,
      avatarColor: '#DC2626',
      hatType: 'peci',
      portrait: '🎭',
      dialogue: [
        "Assalamu'alaikum tong! Selamat datang di kawasan akbar Monumen Nasional!",
        "Monas ini berdiri megah di atas lahan 80 hektare Medan Merdeka. Coba lu liat ke utara, Tugu Monas 132 meter menjulang gagah!",
        "Kalo mau masuk ke cawan dan museum bawah tanah, lu mesti lewat lorong penyeberangan di depan sana.",
        "Tapi sebelum masuk, mampir dulu ke Lenggang Jakarta di sebelah barat. Ada Bang Udin sama Mpok Siti yang jual kuliner Betawi lezat!"
      ]
    },
    {
      id: 'npc-delman',
      name: 'Pak Somad',
      role: 'Kusir Delman Hias Betawi',
      x: 1020,
      y: 1030,
      width: 32,
      height: 38,
      avatarColor: '#854D0E',
      hatType: 'peci',
      portrait: '🐴',
      dialogue: [
        "Halo den! Delman hias ini dinamai dari penemunya, Charles Theodore Deeleman (1860-an).",
        "Di Monas, kuda-kuda delman diberi hiasan pita warna-warni kembang kelapa khas Betawi dan lonceng gemerincing.",
        "Kalo jalan-jalan keliling monas sambil denger derap tapak kuda, rasanya kaya kembali ke era Batavia tempo doeloe!"
      ]
    },
    {
      id: 'npc-udin',
      name: 'Bang Udin',
      role: 'Maestro Kerak Telor Legendaris',
      x: 280,
      y: 920,
      width: 28,
      height: 38,
      avatarColor: '#D97706',
      hatType: 'peci',
      portrait: '🍳',
      dialogue: [
        "Waroeng Kerak Telor Bang Udin! Asli warisan kuliner Betawi sejak zaman kakek moyang!",
        "Ketan putih pulen dicampur telor bebek gurih, ebi sangrai Cirebon, plus taburan serundeng kelapa sangrai pedes manis.",
        "Wajan dibalik langsung ke bara anglo arang batok kelapa biar mateng garing aromatik tanpa minyak setetes pun!",
        "Nih, abang kasih satu porsi Kerak Telor anget dan Tiket Cawan Monas buat lu masuk ke museum!"
      ],
      givesItem: 'Kerak Telor Betawi'
    },
    {
      id: 'npc-siti',
      name: 'Mpok Siti',
      role: 'Penjual Es Selendang Mayang',
      x: 420,
      y: 920,
      width: 28,
      height: 38,
      avatarColor: '#EC4899',
      hatType: 'cap',
      portrait: '🍧',
      dialogue: [
        "Aduhai seger bener! Es Selendang Mayang Betawi pelepas dahaga nomor satu di Jakarta!",
        "Dibuat dari tepung hunkwe dan tepung beras dengan tiga lapis warna: merah, putih, dan hijau menyerupai selendang penari Betawi.",
        "Disiram kuah santan gurih, sirup cocopandan merah, dan gula aren legit dingin. Sekali seruput, stamina langsung segar 100%!"
      ],
      givesItem: 'Es Selendang Mayang'
    },
    {
      id: 'npc-rusa-1',
      name: 'Rusa Totol Bimo',
      role: 'Penghuni Taman Rusa Monas',
      x: 320,
      y: 620,
      width: 36,
      height: 32,
      avatarColor: '#B45309',
      hatType: 'deer',
      portrait: '🦌',
      dialogue: [
        "*Rusa Totol mengunyah rumput hijau segar sambil mengibaskan ekor lucunya*",
        "Taman Rusa Monas seluas 4 hektare ini menampung puluhan Rusa Totol (Axis axis) yang didatangkan sejak zaman Presiden Soeharto dari Istana Bogor.",
        "Rusa-rusa ini hidup damai di tengah rimbunnya pohon trembesi dan beringin di kawasan Monas."
      ]
    },
    {
      id: 'npc-rusa-2',
      name: 'Rusa Totol Laras',
      role: 'Anak Rusa Totol',
      x: 230,
      y: 670,
      width: 30,
      height: 26,
      avatarColor: '#D97706',
      hatType: 'deer',
      portrait: '🦌',
      dialogue: [
        "*Anak rusa mendekat dengan mata bulat bersahabat*",
        "Hutan kota Monas menyerap polusi Jakarta dan menyediakan suaka asri bagi fauna di jantung ibu kota."
      ]
    },
    {
      id: 'npc-ondel-1',
      name: 'Ondel-Ondel Abang',
      role: 'Simbol Pelindung Adat Betawi',
      x: 720,
      y: 720,
      width: 38,
      height: 60,
      avatarColor: '#DC2626',
      hatType: 'ondel_cowok',
      portrait: '👹',
      dialogue: [
        "*Musik gambang kromong dan trompet tehyan terdengar menggema riang*",
        "Ondel-ondel laki-laki berwajah merah melambangkan keberanian, ketegasan, dan kekuatan untuk menangkal mara bahaya dari penjuru desa.",
        "Di atas kepala terpasang kembang kelapa warna-warni terbuat dari lidi yang dibungkus kertas krep cerah!"
      ]
    },
    {
      id: 'npc-ondel-2',
      name: 'Ondel-Ondel None',
      role: 'Simbol Kebaikan Adat Betawi',
      x: 880,
      y: 720,
      width: 38,
      height: 60,
      avatarColor: '#2563EB',
      hatType: 'ondel_cewek',
      portrait: '👰',
      dialogue: [
        "Ondel-ondel perempuan berwajah putih manis melambangkan kesucian, keramahan, dan ketulusan hati masyarakat Betawi dalam menyambut para tamu nusantara."
      ]
    }
  ];

  const indoorNPCs: NPC[] = [
    {
      id: 'npc-tari',
      name: 'Mbak Tari',
      role: 'Kurator Museum Sejarah Nasional',
      x: 490,
      y: 280,
      width: 28,
      height: 38,
      avatarColor: '#059669',
      hatType: 'guide',
      portrait: '🏛️',
      dialogue: [
        "Selamat datang di Museum Sejarah Nasional di dalam Cawan Monas!",
        "Ruangan berukuran 80x80 meter ini memiliki 51 jendela diorama kaca yang menceritakan peradaban Nusantara dari zaman purba Sangiran, masa kerajaan maritim, masa perjuangan pahlawan, hingga detik-detik Proklamasi 1945.",
        "Di ruang tengah terdapat Ruang Kemerdekaan berlapis marmer pualam hitam tempat tersimpannya Naskah Asli Proklamasi dan Peta Emas Kepulauan Nusantara.",
        "Jika kamu sudah mengamati Naskah Proklamasi, silakan gunakan lift ekspres di sisi utara untuk meluncur naik 115 meter menuju Pelataran Puncak!"
      ]
    }
  ];

  const peakNPCs: NPC[] = [
    {
      id: 'npc-veteran',
      name: 'Kakek Suryo',
      role: 'Pemandu Kehormatan Puncak Monas',
      x: 390,
      y: 230,
      width: 28,
      height: 38,
      avatarColor: '#B45309',
      hatType: 'peci',
      portrait: '🎖️',
      dialogue: [
        "Alhamdulillah! Kamu sudah menuntaskan perjalanan hingga ke Pelataran Puncak Monas di ketinggian 115 meter!",
        "Tengadahkan kepalamu ke atas: Lidah Api Kemerdekaan seberat 14,5 ton berlapis 50 kilogram emas murni!",
        "Lidah api ini melambangkan jiwa dan semangat kemerdekaan bangsa Indonesia yang terus membara dan tidak akan pernah padam.",
        "Atas kecintaanmu menelusuri sejarah pusaka ibu kota, kamu dianugerahi gelar Penjelajah Pusaka Monas!"
      ]
    }
  ];

  // Comprehensive Interactable Landmarks
  const outdoorObjects: InteractableObj[] = [
    {
      id: 'obj-patung-diponegoro',
      title: 'Monumen Pangeran Diponegoro Berkuda',
      x: 770,
      y: 830,
      width: 60,
      height: 50,
      interactPrompt: 'Pelajari Monumen Diponegoro',
      badge: 'Patung Perunggu Bersejarah',
      description:
        'Patung perunggu Pangeran Diponegoro menunggang kuda tempur yang dirancang oleh pemahat Italia Mario Cobertaldo pada tahun 1965, melambangkan kepahlawanan Perang Jawa (1825–1830) melawan tirani kolonial.',
      quote: 'Patah tumbuh hilang berganti, membela kedaulatan tanah pusaka leluhur.'
    },
    {
      id: 'obj-air-mancur',
      title: 'Kolam Air Mancur Menari Pesona Monas',
      x: 1220,
      y: 930,
      width: 140,
      height: 90,
      interactPrompt: 'Nikmati Pesona Air Mancur Monas',
      badge: 'Danau & Air Mancur',
      description:
        'Kolam air mancur berundak dengan koreografi semburan air dan lampu warna-warni yang mengiringi lagu-lagu tradisional nusantara di kawasan timur Monas.'
    },
    {
      id: 'obj-tiang-bendera',
      title: 'Tiang Bendera Pusaka Kemerdekaan 17 Meter',
      x: 800,
      y: 620,
      width: 30,
      height: 70,
      interactPrompt: 'Hormat Sang Saka Merah Putih',
      badge: 'Simbol Kedaulatan',
      description:
        'Tiang bendera baja setinggi 17 meter yang mengibarkan Sang Saka Merah Putih di pelataran utama Monas, menghadap langsung ke arah Istana Merdeka.'
    },
    {
      id: 'obj-relief',
      title: 'Relief Dinding Sejarah Nusantara (Cawan Luar)',
      x: 740,
      y: 340,
      width: 130,
      height: 40,
      interactPrompt: 'Baca Pahatan Relief Sejarah Monas',
      badge: 'Relief Sejarah Marmer',
      description:
        'Pahatan batu marmer karya Edhi Sunarso yang mengabadikan perjalanan bangsa: dari peradaban bahari Sriwijaya & Majapahit, Sumpah Pemuda 1928, hingga Rapat Raksasa Lapangan Ikada 19 September 1945.',
      imageUrl:
        'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80'
    },
    {
      id: 'obj-tunnel-entrance',
      title: 'Gerbang Lorong Bawah Tanah Masuk Monas',
      x: 770,
      y: 390,
      width: 60,
      height: 36,
      interactPrompt: 'Masuk Lorong Bawah Tanah Monas',
      description:
        'Akses lorong bawah tanah resmi berpendingin ruangan yang menghubungkan pelataran taman Medan Merdeka dengan Museum Sejarah Nasional dan Ruang Kemerdekaan.'
    },
    {
      id: 'obj-keranjang-wortel',
      title: 'Keranjang Sayur & Wortel Segar',
      x: 180,
      y: 520,
      width: 40,
      height: 36,
      interactPrompt: 'Petik Wortel Segar Taman Rusa [E]',
      badge: 'Pakan Rusa',
      description:
        'Keranjang anyaman bambu berisi wortel oranye renyah dan kangkung segar yang disiapkan petugas untuk pakan kawanan Rusa Totol Monas.'
    }
  ];

  const indoorObjects: InteractableObj[] = [
    {
      id: 'diorama-sangiran',
      title: 'Diorama 01: Manusia Purba Lembah Sangiran',
      x: 40,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Prasejarah Sangiran [E]',
      badge: 'Zaman Kuarter 1.8 Juta SM',
      description:
        'Rekonstruksi kehidupan manusia purba Jawa (Homo erectus) di lembah Bengawan Solo purba, Sangiran, Jawa Tengah. Ditetapkan sebagai Situs Warisan Dunia UNESCO sebagai salah satu kunci pemahaman evolusi peradaban manusia dunia.',
      quote: 'Sangiran membuktikan kekayaan jejak prasejarah Nusantara yang telah dihuni manusia sejak jutaan tahun silam.'
    },
    {
      id: 'diorama-sriwijaya',
      title: 'Diorama 08: Kejayaan Kemaritiman Sriwijaya',
      x: 170,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Kemaritiman Sriwijaya [E]',
      badge: 'Kemaritiman Abad ke-7 M',
      description:
        'Pangkalan armada maritim Kerajaan Sriwijaya di tepian Sungai Musi, Palembang. Menampilkan kapal layar bercadik penjelajah samudra yang menghubungkan rute perdagangan rempah Nusantara ke Tiongkok dan India.',
      quote: 'Kemaharajaan bahari yang mengendalikan Selat Malaka dan Selat Sunda sebagai pusat studi peradaban dan perdagangan dunia.'
    },
    {
      id: 'diorama-borobudur',
      title: 'Diorama 12: Mahakarya Candi Borobudur',
      x: 300,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Pembangunan Borobudur [E]',
      badge: 'Wangsa Syailendra 825 M',
      description:
        'Gotong royong ribuan rakyat dan pemahat andesit Wangsa Syailendra di bawah bimbingan arsitek Gunadharma membangun stupa Borobudur berundak 10 tingkat lambang tingkatan pencerahan spiritual kamadhatu hingga arupadhatu.',
      quote: 'Monumen Buddha terbesar di dunia, perpaduan arsitektur punden berundak asli Nusantara dan filosofi spiritual luhur.'
    },
    {
      id: 'diorama-majapahit',
      title: 'Diorama 18: Kejayaan Majapahit & Sumpah Palapa',
      x: 560,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Sumpah Palapa Majapahit [E]',
      badge: 'Era Wilwatikta 1293 M',
      description:
        'Paseban agung Trowulan saat Mahapatih Gajah Mada mengikrarkan Sumpah Palapa di hadapan Ratu Tribhuwana Tunggadewi untuk mempersatukan seluruh kepulauan Nusantara di bawah panji surya Majapahit.',
      quote: 'Lamun huwus kalah Nusantara isun amukti palapa — Selama Nusantara belum bersatu, pantang bagi diriku menikmati kesenangan duniawi.'
    },
    {
      id: 'diorama-diponegoro',
      title: 'Diorama 32: Perang Jawa Pangeran Diponegoro',
      x: 690,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Perang Diponegoro [E]',
      badge: 'Perang Sabil 1825 - 1830',
      description:
        'Siasat perang gerilya Pangeran Diponegoro di Goa Selarong melawan tentara kolonial Hindia Belanda demi kedaulatan tanah leluhur, harkat rakyat jelata, dan keadilan sosial di bumi Jawa.',
      quote: 'Perjuangan mempertahankan martabat, tanah air, dan keyakinan adalah kehormatan tertinggi ksatria Nusantara.'
    },
    {
      id: 'diorama-proklamasi-vitrine',
      title: 'Diorama 51: Detik-Detik Proklamasi Kemerdekaan RI',
      x: 820,
      y: 65,
      width: 104,
      height: 50,
      interactPrompt: 'Amati Diorama Proklamasi 1945 [E]',
      badge: '17 Agustus 1945',
      description:
        'Suasana khidmat di halaman rumah Pegangsaan Timur 56 Jakarta saat Soekarno dan Mohammad Hatta memproklamasikan kemerdekaan Indonesia diiringi pengibaran Sang Saka Merah Putih jepretan Frans Mendur.',
      quote: 'Kemerdekaan ini adalah jembatan emas menuju masyarakat Indonesia yang adil, makmur, dan berdaulat.'
    },
    {
      id: 'obj-proklamasi',
      title: 'Naskah Asli Proklamasi Kemerdekaan RI 1945',
      x: 390,
      y: 310,
      width: 44,
      height: 36,
      interactPrompt: 'Periksa Naskah Proklamasi Asli',
      badge: 'Pusaka Sejarah RI',
      description:
        'Naskah otentik ketikan Sayuti Melik dengan tanda tangan dwitunggal Soekarno-Hatta yang tersimpan rapi di dalam kotak kaca lapis emas Ruang Kemerdekaan.',
      quote:
        'Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara seksama dan dalam tempo jang sesingkat-singkatnja. Djakarta, 17 Agustus 1945.'
    },
    {
      id: 'obj-peta-emas',
      title: 'Peta Kepulauan Nusantara Berlapis Emas',
      x: 260,
      y: 220,
      width: 80,
      height: 40,
      interactPrompt: 'Amati Peta Emas Zamrud Khatulistiwa',
      description:
        'Peta relief bentangan kepulauan nusantara dari Sabang sampai Merauke yang disepuh emas murni seberat puluhan kilogram pada dinding marmer pualam hitam Ruang Kemerdekaan.'
    },
    {
      id: 'obj-lift',
      title: 'Lift Vertikal Ekspres Puncak Monas',
      x: 385,
      y: 150,
      width: 50,
      height: 36,
      interactPrompt: 'Naik Lift Menuju Puncak Api 115m',
      description:
        'Elevator vertikal kecepatan tinggi dengan pintu baja keemasan yang membawa pengunjung melesat ke Pelataran Puncak 115 meter.'
    },
    {
      id: 'obj-peti-harta',
      title: 'Peti Jati Pusaka Batavia (Harta Karun)',
      x: 620,
      y: 270,
      width: 48,
      height: 42,
      interactPrompt: isChestOpened ? 'Periksa Kembali Isi Peti' : 'Buka Peti Pusaka Batavia [E]',
      badge: 'Harta Karun Budaya',
      description:
        'Peti antik kayu jati Jepara berukir sulur flora khas Batavia abad ke-18 dengan kancing kuningan tempa, konon menyimpan pusaka berharga peninggalan kemerdekaan.'
    },
    {
      id: 'obj-pintu-keluar-cawan',
      title: 'Pintu Keluar Menuju Taman Luar Monas',
      x: 450,
      y: 530,
      width: 60,
      height: 36,
      interactPrompt: 'Keluar ke Pelataran Luar Monas [E]',
      description: 'Pintu lorong bawah tanah resmi untuk kembali menuju ke pelataran taman luar Medan Merdeka.'
    }
  ];

  const peakObjects: InteractableObj[] = [
    {
      id: 'obj-teropong-barat',
      title: 'Teropong Koin Panorama Barat (Museum Gajah & Senayan)',
      x: 270,
      y: 215,
      width: 48,
      height: 48,
      interactPrompt: 'Buka Teropong Panorama 360° Jakarta [E]',
      badge: 'Observasi 115M',
      description:
        'Teropong kuningan resolusi tinggi untuk memandangi panorama 360 derajat ibu kota Jakarta ke arah barat.'
    },
    {
      id: 'obj-teropong-utara',
      title: 'Teropong Koin Panorama Utara (Teluk Jakarta & Sunda Kelapa)',
      x: 480,
      y: 215,
      width: 48,
      height: 48,
      interactPrompt: 'Buka Teropong Panorama 360° Jakarta [E]',
      badge: 'Observasi 115M',
      description:
        'Teropong kuningan resolusi tinggi untuk memandangi panorama 360 derajat ibu kota Jakarta ke arah utara laut Jawa.'
    },
    {
      id: 'obj-teropong-timur',
      title: 'Teropong Koin Panorama Timur (Istiqlal & Katedral)',
      x: 690,
      y: 215,
      width: 48,
      height: 48,
      interactPrompt: 'Buka Teropong Panorama 360° Jakarta [E]',
      badge: 'Observasi 115M',
      description:
        'Teropong kuningan resolusi tinggi untuk memandangi panorama 360 derajat ibu kota Jakarta ke arah timur.'
    },
    {
      id: 'obj-teropong',
      title: 'Teropong Koin Panorama Megapolitan 360°',
      x: 480,
      y: 220,
      width: 60,
      height: 50,
      interactPrompt: 'Buka Teropong Panorama 360° Jakarta [E]',
      badge: 'Observasi 115M',
      description:
        'Teropong kuningan resolusi tinggi untuk memandangi panorama 360 derajat ibu kota Jakarta: dari birunya Teluk Jakarta, kemegahan Istiqlal & Katedral, denyut Bundaran HI, hingga Museum Gajah.'
    },
    {
      id: 'obj-lift-turun',
      title: 'Lift Turun Menuju Museum Cawan',
      x: 480,
      y: 400,
      width: 44,
      height: 36,
      interactPrompt: 'Turun ke Ruang Cawan Museum [E]',
      description: 'Lift elevator ekspres vertikal untuk kembali turun ke Ruang Cawan dan Museum Sejarah Nasional.'
    },
    {
      id: 'obj-api-emas',
      title: 'Lidah Api Kemerdekaan Emas 50 Kg',
      x: 380,
      y: 110,
      width: 60,
      height: 50,
      interactPrompt: 'Hormati Api Abadi Kemerdekaan',
      badge: 'Mahkota Emas Nusantara',
      description:
        'Monumen puncak berbentuk kobaran lidah api kemerdekaan setinggi 14 meter yang terbuat dari perunggu seberat 14,5 ton dan dilapisi 50 kg emas murni, sumbangan dari saudagar dan rakyat Aceh Teuku Markam.',
      quote: 'Semangat perjuangan kemerdekaan bangsa Indonesia yang abadi dan tak pernah padam.'
    }
  ];

  // Helper to get active NPCs and Objects based on scene
  const getSceneEntities = useCallback(() => {
    if (scene === 'outdoor') {
      return { npcs: outdoorNPCs, objects: outdoorObjects };
    } else if (scene === 'indoor_cawan') {
      return { npcs: indoorNPCs, objects: indoorObjects };
    } else {
      return { npcs: peakNPCs, objects: peakObjects };
    }
  }, [scene]);

  // Handle Dialog progression
  const handleAdvanceDialogue = () => {
    playRetroSound('blip');
    setActiveDialogue(null);
  };

  // Keyboard Event Handlers
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      // Escape key to dismiss modals / telescope mode
      if (e.key === 'Escape') {
        if (activeLandmark) {
          setActiveLandmark(null);
          return;
        }
        if (isTelescopeMode) {
          setIsTelescopeMode(false);
          return;
        }
        if (showProklamasiModal) {
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          setIsPlayingSpeech(false);
          setShowProklamasiModal(false);
          return;
        }
        if (showChestLootModal) {
          setShowChestLootModal(false);
          return;
        }
        if (showInventoryModal) {
          setShowInventoryModal(false);
          return;
        }
        if (showKerakTelorMinigame) {
          setShowKerakTelorMinigame(false);
          return;
        }
        if (isCameraMode) {
          setIsCameraMode(false);
          return;
        }
      }

      // Camera snapshot hotkey 'c'
      if (
        (e.key.toLowerCase() === 'c') &&
        !activeDialogue &&
        !showKerakTelorMinigame &&
        !isTelescopeMode &&
        !showInventoryModal
      ) {
        takePhotoSnapshot();
        return;
      }

      // Day-Night time cycle hotkey 't'
      if (
        (e.key.toLowerCase() === 't') &&
        !activeDialogue &&
        !showKerakTelorMinigame &&
        !isTelescopeMode &&
        !showInventoryModal
      ) {
        cycleGameTime();
        return;
      }

      // Toggle BGM Music hotkey 'm'
      if (
        (e.key.toLowerCase() === 'm') &&
        !activeDialogue &&
        !showKerakTelorMinigame &&
        !isTelescopeMode &&
        !showInventoryModal
      ) {
        setIsBgmEnabled((prev) => !prev);
        playRetroSound('blip');
        return;
      }

      // Telescope panoramic rotation with keyboard arrows
      if (isTelescopeMode) {
        if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
          setTelescopeAngle((prev) => (prev - 10 + 360) % 360);
          return;
        }
        if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
          setTelescopeAngle((prev) => (prev + 10) % 360);
          return;
        }
      }

      keysPressed.current[e.key.toLowerCase()] = true;

      // Running speed with Shift key
      if (e.key === 'Shift') {
        playerRef.current.speed = playerRef.current.baseSpeed * 1.5;
      }

      // Space, Enter, or E to interact / advance dialog
      if (e.key === ' ' || e.key === 'Enter' || e.key.toLowerCase() === 'e') {
        if (activeDialogue) {
          e.preventDefault();
          handleAdvanceDialogue();
        } else {
          checkInteraction();
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
      if (e.key === 'Shift') {
        playerRef.current.speed = playerRef.current.baseSpeed;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    isOpen,
    activeDialogue,
    scene,
    questStep,
    inventory,
    isTelescopeMode,
    activeLandmark,
    showProklamasiModal,
    showChestLootModal,
    showInventoryModal
  ]);

  // Check Interaction with Nearby NPC or Object
  const checkInteraction = () => {
    const p = playerRef.current;
    const { npcs, objects } = getSceneEntities();

    // 1. Check NPC proximity (within 55px)
    for (const npc of npcs) {
      const dist = Math.hypot(p.x - npc.x, p.y - npc.y);
      if (dist < 55) {
        playRetroSound('blip');

        // Special handling for Bang Udin (Tukang Kerak Telor Minigame & Tiket)
        if (npc.id === 'npc-udin') {
          setActiveDialogue({
            speaker: 'Bang Udin',
            role: 'Maestro Kerak Telor Legendaris',
            text: inventory.includes('Kerak Telor Betawi')
              ? 'Waroeng Kerak Telor Bang Udin! Mantep bener olahan tangan lu tadi tong. Nih tiket cawan udah di tangan lu, bawa langsung ke lorong gerbang Monas di utara!'
              : 'Waroeng Kerak Telor Bang Udin! Asli warisan kuliner Betawi sejak zaman kakek moyang! Mau masak sendiri bareng Abang, atau langsung bungkus seporsi plus Tiket Masuk Cawan Monas?',
            avatarColor: '#D97706',
            portrait: '🍳',
            options: [
              {
                label: '🍳 Mulai Masak Kerak Telor Bersama Bang Udin (Minigame)',
                action: () => {
                  setActiveDialogue(null);
                  setKerakStep(1);
                  setIsWokFlipped(false);
                  setWokHeatMeter(50);
                  setIsMeterRunning(true);
                  setShowKerakTelorMinigame(true);
                }
              },
              {
                label: '🎫 Ambil Seporsi Kerak Telor & Tiket Masuk Cawan Monas',
                action: () => {
                  setActiveDialogue(null);
                  playRetroSound('item');
                  setInventory((prev) => {
                    const updated = [...prev];
                    if (!updated.includes('Kerak Telor Betawi')) updated.push('Kerak Telor Betawi');
                    if (!updated.includes('Tiket Cawan Monas')) updated.push('Tiket Cawan Monas');
                    if (!updated.includes('Tiket Masuk Cawan Monas')) updated.push('Tiket Masuk Cawan Monas');
                    return updated;
                  });
                  setStamina(100);
                  if (onUnlockStamp) {
                    onUnlockStamp({
                      id: 'STAMP-KERAK-TELOR',
                      item_id: 'KULINER-KERAK-TELOR',
                      item_name: 'Kerak Telor Betawi Bang Udin',
                      province: 'DKI Jakarta',
                      category: 'kuliner',
                      stamp_color: '#EA580C',
                      unlocked_at: new Date().toISOString(),
                      icon: '🍳'
                    });
                  }
                  if (questStep === 1) setQuestStep(2);
                }
              }
            ]
          });
          return;
        }

        // Special handling for Rusa Totol Monas (Deer Feeding)
        if (npc.hatType === 'deer') {
          const hasCarrot = inventory.includes('Wortel Segar Taman Monas');
          if (hasCarrot) {
            setActiveDialogue({
              speaker: npc.name,
              role: npc.role,
              text: '*Rusa Totol mengendus aroma harum wortel manis di genggamanmu sambil mengedipkan matanya yang ramah!*',
              avatarColor: npc.avatarColor,
              portrait: '🦌',
              options: [
                {
                  label: '🥕 Beri Makan Wortel Segar',
                  action: () => {
                    setActiveDialogue(null);
                    playRetroSound('eat');
                    deerHeartsRef.current.push({ x: npc.x + 10, y: npc.y - 15, life: 75 });
                    setDeerFriendship((prev) => prev + 1);
                    setInventory((prev) => {
                      const updated = prev.filter((i) => i !== 'Wortel Segar Taman Monas');
                      if (!updated.includes('Apel Manis Monas')) updated.push('Apel Manis Monas');
                      return updated;
                    });
                    setStamina(100);
                    if (onUnlockStamp) {
                      onUnlockStamp({
                        id: 'STAMP-RUSA-MONAS',
                        item_id: 'RUSA-TOTOL-MONAS',
                        item_name: 'Sahabat Satwa Rusa Totol Monas',
                        province: 'DKI Jakarta',
                        category: 'gaya_hidup',
                        stamp_color: '#16A34A',
                        unlocked_at: new Date().toISOString(),
                        icon: '🦌'
                      });
                    }
                    setTimeout(() => {
                      playRetroSound('item');
                      setActiveDialogue({
                        speaker: npc.name,
                        role: 'Sahabat Satwa Monas',
                        text: 'Rusa Totol melahap wortel renyahmu dengan lahap! Ia menggesekkan moncongnya yang hangat dengan manja. Staminamu pulih penuh dan kamu mendapatkan Apel Manis Monas!',
                        avatarColor: '#16A34A',
                        portrait: '❤️'
                      });
                    }, 350);
                  }
                }
              ]
            });
            return;
          }
        }

        // Special handling for Mpok Siti (Es Selendang Mayang)
        if (npc.id === 'npc-siti') {
          if (!inventory.includes('Es Selendang Mayang')) {
            setInventory((prev) => [...prev, 'Es Selendang Mayang']);
            playRetroSound('eat');
            setStamina(100);
          }
        }

        // Special handling for Veteran at Peak
        if (npc.id === 'npc-veteran') {
          triggerVictory();
        }

        setActiveDialogue({
          speaker: npc.name,
          role: npc.role,
          text: npc.dialogue[Math.floor(Math.random() * npc.dialogue.length)],
          avatarColor: npc.avatarColor,
          portrait: npc.portrait
        });
        return;
      }
    }

    // 2. Check Object proximity (generous 85-95px radius)
    for (const obj of objects) {
      const ox = obj.x + obj.width / 2;
      const oy = obj.y + obj.height / 2;
      const dist = Math.hypot(p.x - ox, p.y - oy);
      const maxDist = obj.id.includes('teropong') ? 95 : 85;

      if (dist < maxDist) {
        // Entrance to Underground Tunnel / Cawan
        if (obj.id === 'obj-tunnel-entrance') {
          const hasTicket = inventory.some((i) => i.toLowerCase().includes('tiket'));
          if (hasTicket) {
            playRetroSound('door');
            setScene('indoor_cawan');
            playerRef.current.x = 480;
            playerRef.current.y = 520;
            setQuestStep((prev) => Math.max(prev, 3));
          } else {
            setActiveDialogue({
              speaker: 'Petugas Gerbang Monas',
              role: 'Pemeriksaan Tiket Cawan',
              text: 'Mohon maaf sobat! Untuk masuk ke lorong museum cawan, kamu memerlukan Tiket Masuk Monas. Kunjungi Sentra Kuliner Lenggang Jakarta di sebelah barat untuk menemui Bang Udin tukang Kerak Telor!',
              avatarColor: '#475569',
              portrait: '👮',
              options: [
                {
                  label: '🎫 Dapatkan Tiket Tamu Monas & Masuk Sekarang',
                  action: () => {
                    setActiveDialogue(null);
                    setInventory((prev) => {
                      const updated = [...prev];
                      if (!updated.includes('Kerak Telor Betawi')) updated.push('Kerak Telor Betawi');
                      if (!updated.includes('Tiket Cawan Monas')) updated.push('Tiket Cawan Monas');
                      if (!updated.includes('Tiket Masuk Cawan Monas')) updated.push('Tiket Masuk Cawan Monas');
                      return updated;
                    });
                    playRetroSound('door');
                    setScene('indoor_cawan');
                    playerRef.current.x = 480;
                    playerRef.current.y = 520;
                    setQuestStep((prev) => Math.max(prev, 3));
                  }
                },
                {
                  label: '🚶 Kembali ke Taman & Cari Bang Udin',
                  action: () => {
                    setActiveDialogue(null);
                  }
                }
              ]
            });
          }
          return;
        }

        // Return door from Cawan to Outdoor
        if (obj.id === 'obj-pintu-keluar-cawan') {
          playRetroSound('door');
          setScene('outdoor');
          playerRef.current.x = 800;
          playerRef.current.y = 440;
          return;
        }

        // Return lift from Peak to Cawan
        if (obj.id === 'obj-lift-turun') {
          playRetroSound('elevator');
          setScene('indoor_cawan');
          playerRef.current.x = 410;
          playerRef.current.y = 200;
          return;
        }

        // Fresh Carrot Basket near Deer Sanctuary
        if (obj.id === 'obj-keranjang-wortel') {
          playRetroSound('item');
          if (!inventory.includes('Wortel Segar Taman Monas')) {
            setInventory((prev) => [...prev, 'Wortel Segar Taman Monas']);
          }
          setActiveDialogue({
            speaker: 'Petugas Pakan Monas',
            role: 'Konservasi Satwa Rusa',
            text: 'Kamu mengambil seikat wortel segar renyah dari keranjang! Bawalah wortel ini mendekati kawanan Rusa Totol di padang rumput untuk memberi mereka makan [Spasi/E].',
            avatarColor: '#EA580C',
            portrait: '🥕'
          });
          return;
        }

        // Lift to Peak
        if (obj.id === 'obj-lift') {
          playRetroSound('elevator');
          setScene('peak_monas');
          playerRef.current.x = 480;
          playerRef.current.y = 440;
          setQuestStep((prev) => Math.max(prev, 5));
          return;
        }

        // Proclamation (Naskah Asli 1945 Authentic Parchment View)
        if (obj.id === 'obj-proklamasi') {
          playRetroSound('item');
          if (!inventory.includes('Naskah Proklamasi')) {
            setInventory((prev) => [...prev, 'Naskah Proklamasi']);
            setQuestStep((prev) => Math.max(prev, 4));
          }
          if (onUnlockStamp) {
            onUnlockStamp({
              id: 'STAMP-PROKLAMASI-1945',
              item_id: 'PUSAKA-PROKLAMASI-1945',
              item_name: 'Naskah Pusaka Proklamasi 1945',
              province: 'DKI Jakarta',
              category: 'gaya_hidup',
              stamp_color: '#DC2626',
              unlocked_at: new Date().toISOString(),
              icon: '📜'
            });
          }
          setShowProklamasiModal(true);
          return;
        }

        // Peti Jati Pusaka Batavia (Treasure Chest)
        if (obj.id === 'obj-peti-harta') {
          if (!isChestOpened) {
            setIsChestOpened(true);
            playRetroSound('fanfare');
            setInventory((prev) => {
              const updated = [...prev];
              if (!updated.includes('Medali Emas Pusaka Monas')) updated.push('Medali Emas Pusaka Monas');
              if (!updated.includes('Koin Kuno Batavia VOC 1745')) updated.push('Koin Kuno Batavia VOC 1745');
              return updated;
            });
            if (onUnlockStamp) {
              onUnlockStamp({
                id: 'STAMP-PETI-BATAVIA',
                item_id: 'PUSAKA-BATAVIA-1745',
                item_name: 'Harta Karun Batavia VOC 1745',
                province: 'DKI Jakarta',
                category: 'gaya_hidup',
                stamp_color: '#D97706',
                unlocked_at: new Date().toISOString(),
                icon: '🪙'
              });
            }
            setShowChestLootModal(true);
          } else {
            playRetroSound('blip');
            setShowChestLootModal(true);
          }
          return;
        }

        // Telescope 360 Observation Deck Mode (Matches any of the 3 viewing scopes)
        if (obj.id.includes('teropong')) {
          playRetroSound('item');
          setIsTelescopeMode(true);
          return;
        }

        // General Inspection
        playRetroSound('blip');
        setInspectedHeritage(obj);
        return;
      }
    }
  };

  // Trigger Victory & Award Stamp
  const triggerVictory = () => {
    if (isVictory) return;
    setIsVictory(true);
    playRetroSound('fanfare');

    const monasStamp: PassportStamp = {
      id: 'STAMP-MONAS-EMAS',
      item_id: 'MONAS-JAKARTA-01',
      item_name: 'Puncak Api Kemerdekaan Monas',
      province: 'DKI Jakarta',
      category: 'arsitektur',
      stamp_color: '#F59E0B',
      unlocked_at: 'Petualang Monas Berhasil!',
      icon: 'award'
    };

    if (onUnlockStamp) {
      onUnlockStamp(monasStamp);
    }
  };

  // Virtual D-pad triggers for touch screens
  const handleVirtualMove = (dir: 'up' | 'down' | 'left' | 'right' | 'stop') => {
    if (dir === 'stop') {
      keysPressed.current['w'] = false;
      keysPressed.current['s'] = false;
      keysPressed.current['a'] = false;
      keysPressed.current['d'] = false;
    } else if (dir === 'up') {
      keysPressed.current['w'] = true;
    } else if (dir === 'down') {
      keysPressed.current['s'] = true;
    } else if (dir === 'left') {
      keysPressed.current['a'] = true;
    } else if (dir === 'right') {
      keysPressed.current['d'] = true;
    }
  };

  // ========================================================================
  // MAIN 60 FPS CANVAS GAME LOOP WITH SMOOTH HIGH-DPI CAMERA VIEWPORT
  // ========================================================================
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let running = true;

    const gameLoop = () => {
      if (!running) return;

      const p = playerRef.current;
      const keys = keysPressed.current;

      // 1. Movement vector
      let dx = 0;
      let dy = 0;

      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;

      if (dx !== 0 && dy !== 0) {
        dx *= 0.7071;
        dy *= 0.7071;
      }

      // 2. Physics & Boundaries
      if (!activeDialogue && !inspectedHeritage && !showProklamasiModal && !showChestLootModal && !isTelescopeMode && !showInventoryModal) {
        p.vx = dx * p.speed;
        p.vy = dy * p.speed;

        p.x += p.vx;
        p.y += p.vy;

        // Boundaries per scene
        if (scene === 'outdoor') {
          p.x = Math.max(70, Math.min(WORLD_WIDTH - 70, p.x));
          p.y = Math.max(300, Math.min(WORLD_HEIGHT - 60, p.y));
        } else {
          p.x = Math.max(60, Math.min(VIEWPORT_WIDTH - 60, p.x));
          p.y = Math.max(160, Math.min(VIEWPORT_HEIGHT - 60, p.y));
        }

        // Seamless walk-in & walk-out triggers
        if (scene === 'outdoor' && inventory.some((i) => i.toLowerCase().includes('tiket')) && Math.hypot(p.x - 800, p.y - 410) < 42) {
          playRetroSound('door');
          setScene('indoor_cawan');
          p.x = 480;
          p.y = 520;
          setQuestStep((prev) => Math.max(prev, 3));
        } else if (scene === 'indoor_cawan' && p.y >= 535 && Math.abs(p.x - 480) < 60) {
          playRetroSound('door');
          setScene('outdoor');
          p.x = 800;
          p.y = 445;
        } else if (scene === 'peak_monas') {
          const nearScope = [270, 480, 690].some(tx => Math.hypot(p.x - tx, p.y - 230) < 48);
          if (nearScope && (keys['e'] || keys[' '] || keys['enter'])) {
            playRetroSound('item');
            setIsTelescopeMode(true);
          }
        }

        p.isMoving = dx !== 0 || dy !== 0;

        if (dx < 0) p.direction = 'left';
        else if (dx > 0) p.direction = 'right';
        else if (dy < 0) p.direction = 'up';
        else if (dy > 0) p.direction = 'down';

        if (p.isMoving) {
          stepTickRef.current += 1;
          if (stepTickRef.current % 12 === 0) {
            p.frame = (p.frame + 1) % 4;
            playRetroSound('step');
          }
        }
      } else {
        p.isMoving = false;
      }

      // 3. Smooth Camera Follow
      if (scene === 'outdoor') {
        const targetCamX = Math.max(0, Math.min(WORLD_WIDTH - VIEWPORT_WIDTH, p.x - VIEWPORT_WIDTH / 2));
        const targetCamY = Math.max(0, Math.min(WORLD_HEIGHT - VIEWPORT_HEIGHT, p.y - VIEWPORT_HEIGHT / 2));

        cameraRef.current.x += (targetCamX - cameraRef.current.x) * 0.15;
        cameraRef.current.y += (targetCamY - cameraRef.current.y) * 0.15;
      } else {
        cameraRef.current.x = 0;
        cameraRef.current.y = 0;
      }

      waterTickRef.current += 0.05;

      // ==========================================
      // RENDER CANVAS LAYERS WITH ANTI-ALIASING
      // ==========================================
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      // Apply Camera Offset
      ctx.translate(-cameraRef.current.x, -cameraRef.current.y);

      if (scene === 'outdoor') {
        renderHighQualityOutdoorTerrain(ctx, p);
      } else if (scene === 'indoor_cawan') {
        renderIndoorMuseumScene(ctx, p);
      } else {
        renderPeakObservationScene(ctx, p);
      }

      // Render Player Avatar (High-res Chibi)
      renderHighQualityPlayerAvatar(ctx, p);

      // Atmospheric Night/Senja/Pagi Lighting & Shadow Cones
      if (scene === 'outdoor') {
        renderOutdoorAtmosphericLighting(ctx, p);
      }

      // Render Floating Interaction Balloon Prompt
      renderProximityHint(ctx, p);

      ctx.restore();

      // Render Screen-space HUD & Minimap
      if (scene === 'outdoor' && showMinimap) {
        renderMinimap(ctx, p);
      }

      animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      running = false;
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [
    isOpen,
    scene,
    gameTime,
    activeDialogue,
    inspectedHeritage,
    showProklamasiModal,
    showChestLootModal,
    isTelescopeMode,
    showInventoryModal,
    showKerakTelorMinigame,
    isCameraMode,
    isChestOpened,
    isMuted,
    showMinimap,
    playRetroSound
  ]);

  // Take Snapshot of Current Game Scene
  const takePhotoSnapshot = () => {
    playRetroSound('shutter');
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      setCapturedPhotoUrl(dataUrl);
      setIsCameraMode(true);
    } catch (e) {
      console.warn('Failed to snapshot canvas:', e);
    }
  };

  // ========================================================================
  // DYNAMIC DAY-NIGHT ATMOSPHERIC LIGHTING & ILLUMINATION ENGINE
  // ========================================================================
  const renderOutdoorAtmosphericLighting = (ctx: CanvasRenderingContext2D, p: Player) => {
    const period = gameTime.period;

    if (period === 'Pagi Sejuk') {
      // 1. Soft Morning Sunlight Rays (Golden Dawn)
      const sunGrad = ctx.createLinearGradient(WORLD_WIDTH, 0, 0, WORLD_HEIGHT);
      sunGrad.addColorStop(0, 'rgba(254, 240, 138, 0.08)');
      sunGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    } else if (period === 'Senja Emas') {
      // 2. Rich Golden Hour Amber Tint
      ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

      // Early Streetlamp Glow
      const streetLamps = [
        [680, 1056], [920, 1056], [680, 820], [920, 820], [680, 560], [920, 560],
        [280, 910], [420, 910]
      ];
      streetLamps.forEach(([lx, ly]) => {
        const lampGlow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 38);
        lampGlow.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
        lampGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = lampGlow;
        ctx.beginPath();
        ctx.arc(lx, ly, 38, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (period === 'Malam Gemerlap') {
      // 3. Deep Midnight Nocturnal Atmosphere
      ctx.fillStyle = 'rgba(10, 18, 42, 0.58)';
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

      // Player's Warm Lantern Light Cone (Lantern in hand)
      const playerHalo = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, 85);
      playerHalo.addColorStop(0, 'rgba(254, 240, 138, 0.35)');
      playerHalo.addColorStop(0.6, 'rgba(254, 240, 138, 0.1)');
      playerHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = playerHalo;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 85, 0, Math.PI * 2);
      ctx.fill();

      // Streetlamps & Festive Food Court Lanterns
      const nightLamps = [
        [680, 1056], [920, 1056], [680, 820], [920, 820], [680, 560], [920, 560],
        [260, 910], [350, 910], [440, 910], [800, 390]
      ];
      nightLamps.forEach(([lx, ly]) => {
        const lampGlow = ctx.createRadialGradient(lx, ly, 6, lx, ly, 55);
        lampGlow.addColorStop(0, 'rgba(254, 240, 138, 0.65)');
        lampGlow.addColorStop(0.5, 'rgba(245, 158, 11, 0.25)');
        lampGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = lampGlow;
        ctx.beginPath();
        ctx.arc(lx, ly, 55, 0, Math.PI * 2);
        ctx.fill();
      });

      // Majestic Monas Monument Red & White Night Searchlights
      const monasSpot = ctx.createRadialGradient(800, 380, 20, 800, 380, 180);
      monasSpot.addColorStop(0, 'rgba(220, 38, 38, 0.35)');
      monasSpot.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
      monasSpot.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = monasSpot;
      ctx.beginPath();
      ctx.arc(800, 380, 180, 0, Math.PI * 2);
      ctx.fill();

      // Sky Searchlight Beams shooting up into night sky
      const beamWobble = Math.sin(waterTickRef.current * 2) * 20;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(790, 260);
      ctx.lineTo(760 + beamWobble, 0);
      ctx.lineTo(840 + beamWobble, 0);
      ctx.lineTo(810, 260);
      ctx.closePath();
      ctx.fill();

      // Dancing Fountain Neon Colors (Cyan & Magenta & Gold)
      const fGlow = ctx.createRadialGradient(1290, 975, 10, 1290, 975, 90);
      const fColor =
        waterTickRef.current % 6 < 2
          ? 'rgba(56, 189, 248, 0.45)'
          : waterTickRef.current % 6 < 4
          ? 'rgba(236, 72, 153, 0.45)'
          : 'rgba(251, 191, 36, 0.45)';
      fGlow.addColorStop(0, fColor);
      fGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = fGlow;
      ctx.beginPath();
      ctx.arc(1290, 975, 90, 0, Math.PI * 2);
      ctx.fill();

      // Fireflies (Kunang-Kunang) hovering playfully over the grass lawns
      ctx.fillStyle = '#FDE047';
      for (let f = 0; f < 25; f++) {
        const fx = 200 + ((f * 63 + waterTickRef.current * 18) % (WORLD_WIDTH - 400));
        const fy = 350 + ((f * 89 + Math.sin(waterTickRef.current * 3 + f) * 25) % (WORLD_HEIGHT - 500));
        const fPulse = (Math.sin(waterTickRef.current * 4 + f) + 1) * 0.5;
        ctx.fillStyle = `rgba(253, 224, 71, ${0.3 + 0.7 * fPulse})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // ========================================================================
  // HIGH-QUALITY ARTISTIC TERRAIN RENDERING: MEDAN MERDEKA MONAS OPEN WORLD
  // ========================================================================
  const renderHighQualityOutdoorTerrain = (ctx: CanvasRenderingContext2D, p: Player) => {
    // 1. 16-Bit Tiled RPG Grass Lawn (Harvest Moon / Stardew Valley Style)
    if (spritesRef.current.grassPatternCanvas) {
      const grassPat = ctx.createPattern(spritesRef.current.grassPatternCanvas, 'repeat');
      if (grassPat) {
        ctx.fillStyle = grassPat;
        ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      }
    } else {
      ctx.fillStyle = '#276831';
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    }

    // RPG Wildflower clusters & natural grass patches
    if (spritesRef.current.flowers && spritesRef.current.flowers.complete) {
      ctx.imageSmoothingEnabled = false;
      const flowerLocs = [
        [180, 880], [240, 1040], [640, 940], [980, 940], [1160, 860], [740, 520],
        [460, 480], [1200, 500], [860, 600], [300, 360], [1300, 400]
      ];
      flowerLocs.forEach(([fx, fy]) => {
        ctx.drawImage(spritesRef.current.flowers!, 0, 0, 56, 28, fx, fy, 28, 14);
      });
    }

    // 2. Grand Asphalt Perimeter Road (Southern Edge)
    const roadGrad = ctx.createLinearGradient(0, 1120, 0, 1200);
    roadGrad.addColorStop(0, '#1E293B');
    roadGrad.addColorStop(0.5, '#334155');
    roadGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = roadGrad;
    ctx.fillRect(80, 1120, 1440, 80);

    // Stone Curbs
    ctx.fillStyle = '#64748B';
    ctx.fillRect(80, 1116, 1440, 4);

    // Road Markings (Crisp dashed line)
    ctx.fillStyle = '#F8FAFC';
    for (let rx = 120; rx < 1480; rx += 70) {
      ctx.fillRect(rx, 1156, 40, 5);
    }

    // 3. Central Grand Boulevard to Monas (16-Bit Cobblestone Tile Pattern)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(714, 320, 172, 806);

    if (spritesRef.current.pathPatternCanvas) {
      const pathPat = ctx.createPattern(spritesRef.current.pathPatternCanvas, 'repeat');
      if (pathPat) {
        ctx.fillStyle = pathPat;
        ctx.fillRect(720, 320, 160, 800);
        ctx.fillRect(160, 780, 1280, 60);
      }
    } else {
      ctx.fillStyle = '#6B7280';
      ctx.fillRect(720, 320, 160, 800);
      ctx.fillRect(160, 780, 1280, 60);
    }

    // 4. Southern Entrance Gate: Grand Batavia Pillars & Floral Gigi Balang Arch
    // Shadow under pillars
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(680, 1145, 26, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(920, 1145, 26, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Classical Stone Pillars with Moldings
    ctx.fillStyle = '#44403C';
    ctx.fillRect(665, 1070, 30, 70);
    ctx.fillRect(905, 1070, 30, 70);
    // Pillar Caps & Bases
    ctx.fillStyle = '#78716C';
    ctx.fillRect(660, 1065, 40, 8);
    ctx.fillRect(660, 1135, 40, 8);
    ctx.fillRect(900, 1065, 40, 8);
    ctx.fillRect(900, 1135, 40, 8);

    // Brass Lanterns with Warm Amber Glow
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(680, 1056, 8, 0, Math.PI * 2);
    ctx.arc(920, 1056, 8, 0, Math.PI * 2);
    ctx.fill();

    // Ornate Gate Signboard (Elevated onto Archway Header to avoid overlapping NPCs)
    const gateLabel = 'GERBANG UTAMA MEDAN MERDEKA • MONAS';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    const gw = ctx.measureText(gateLabel).width + 24;
    ctx.fillStyle = '#451A03';
    ctx.beginPath();
    ctx.roundRect(800 - gw / 2, 1032, gw, 24, 6);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FEF08A';
    ctx.textAlign = 'center';
    ctx.fillText(gateLabel, 800, 1048);
    ctx.textAlign = 'left';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FEF08A';
    ctx.textAlign = 'center';
    ctx.fillText(gateLabel, 800, 1074);
    ctx.textAlign = 'left';

    // 5. Delman Hias Betawi & Majestic Carriage Horse
    drawDelmanCarriage(ctx, 930, 1020);

    // 6. Sentra Kuliner "Lenggang Jakarta" (Sisi Barat Daya)
    drawLenggangJakartaFoodCourt(ctx);

    // 7. Kolam Air Mancur Menari Pesona Monas (Sisi Timur)
    drawDancingFountain(ctx, 1080, 850);

    // 8. Taman Margasatwa Rusa Totol Monas (Sisi Barat)
    drawDeerSanctuaryPasture(ctx, 150, 450);

    // 9. Plaza Pusat Medan Merdeka: Patung Diponegoro & Tiang Bendera
    drawCenterPlazaMonument(ctx);

    // 10. Tugu Monumen Nasional (Kawasan Utama di Utara)
    drawMonumentalMonas(ctx);

    // 11. Lush Trembesi & Banyan Trees with Dynamic Canopy Shading
    drawLushCanopyForest(ctx);

    // 12. Render All Outdoor NPCs with Rich Costumes
    outdoorNPCs.forEach((npc) => {
      renderHighQualityNPC(ctx, npc);
    });
  };

  // ========================================================================
  // DETAILED DELMAN & HORSE ILLUSTRATION
  // ========================================================================
  const drawDelmanCarriage = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Drop Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.ellipse(x + 55, y + 42, 65, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wooden Carriage Body
    ctx.fillStyle = '#854D0E';
    ctx.beginPath();
    ctx.roundRect(x, y + 6, 64, 28, 6);
    ctx.fill();
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Red & Gold Festive Awning with Scalloped Edge
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(x - 4, y - 8, 72, 16, 4);
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    for (let c = 0; c < 5; c++) {
      ctx.beginPath();
      ctx.arc(x + 4 + c * 14, y + 8, 4, 0, Math.PI);
      ctx.fill();
    }

    // Carriage Spoked Wheels
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 3;
    [x + 16, x + 48].forEach(wx => {
      ctx.beginPath();
      ctx.arc(wx, y + 36, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(wx, y + 36, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Beautiful Chestnut Horse
    const hx = x + 75;
    const hy = y + 4;
    // Horse Body
    ctx.fillStyle = '#A16207';
    ctx.beginPath();
    ctx.roundRect(hx, hy + 8, 38, 24, 8);
    ctx.fill();
    // Neck & Head
    ctx.beginPath();
    ctx.moveTo(hx + 28, hy + 16);
    ctx.lineTo(hx + 40, hy - 4);
    ctx.lineTo(hx + 52, hy);
    ctx.lineTo(hx + 42, hy + 24);
    ctx.closePath();
    ctx.fill();
    // Muzzle & Ears
    ctx.fillStyle = '#713F12';
    ctx.beginPath();
    ctx.arc(hx + 48, hy + 2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(hx + 38, hy - 8, 4, 7);
    // Flowing Black Mane & Tail
    ctx.fillStyle = '#171717';
    ctx.beginPath();
    ctx.arc(hx - 2, hy + 14, 8, 0, Math.PI * 1.5);
    ctx.fill();
    ctx.fillRect(hx + 32, hy - 4, 8, 14);
    // Legs & Hooves
    ctx.fillStyle = '#854D0E';
    ctx.fillRect(hx + 4, hy + 28, 5, 18);
    ctx.fillRect(hx + 12, hy + 28, 5, 18);
    ctx.fillRect(hx + 24, hy + 28, 5, 18);
    ctx.fillRect(hx + 32, hy + 28, 5, 18);
    // Festive Flower Garland & Bells
    ctx.fillStyle = '#E11D48';
    ctx.beginPath();
    ctx.arc(hx + 36, hy + 16, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FBBF24';
    ctx.fillRect(hx + 34, hy + 14, 4, 4);
  };

  // ========================================================================
  // LENGGANG JAKARTA SENTRA KULINER (WOOD GRAIN, PROPS & GLOWING EMBERS)
  // ========================================================================
  const drawLenggangJakartaFoodCourt = (ctx: CanvasRenderingContext2D) => {
    // Red Brick Patio Base
    ctx.fillStyle = '#9A3412';
    ctx.beginPath();
    ctx.roundRect(160, 860, 420, 200, 12);
    ctx.fill();
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Terracotta Paver Inlay Grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    for (let bx = 175; bx < 570; bx += 32) {
      ctx.beginPath();
      ctx.moveTo(bx, 860);
      ctx.lineTo(bx, 1060);
      ctx.stroke();
    }

    // Signboard (Silkscreen Modern Retro Font)
    const foodTitle = 'SENTRA KULINER LENGGANG JAKARTA';
    ctx.font = 'bold 10px "Silkscreen", monospace';
    const fw = ctx.measureText(foodTitle).width + 24;
    ctx.fillStyle = '#451A03';
    ctx.beginPath();
    ctx.roundRect(370 - fw / 2, 846, fw, 22, 6);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();

    ctx.fillStyle = '#FEF08A';
    ctx.textAlign = 'center';
    ctx.fillText(foodTitle, 370, 861);
    ctx.textAlign = 'left';

    // Bang Udin's Kerak Telor Cart & Vendor Figure
    const ux = 230;
    const uy = 890;

    // Open-Source RPG Vendor Kiosk Sprite (56x51)
    if (spritesRef.current.vendor && spritesRef.current.vendor.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.vendor, 0, 0, 56, 51, ux, uy, 68, 62);
    } else {
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.roundRect(ux, uy + 10, 64, 34, 4);
      ctx.fill();
      // Awning
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(ux - 4, uy - 2, 72, 14);
      ctx.fillStyle = '#FFFFFF';
      for (let s = 0; s < 4; s++) {
        ctx.fillRect(ux + s * 18, uy - 2, 9, 14);
      }
    }

    // Anglo Stove & Glowing Coals
    ctx.fillStyle = '#44403C';
    ctx.beginPath();
    ctx.arc(ux + 80, uy + 26, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(ux + 80, uy + 26, 6, 0, Math.PI * 2);
    ctx.fill();
    // Smoke Particle
    const smokeOffset = Math.sin(waterTickRef.current * 3) * 4;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.arc(ux + 80 + smokeOffset, uy + 12, 4, 0, Math.PI * 2);
    ctx.arc(ux + 82 - smokeOffset, uy + 2, 6, 0, Math.PI * 2);
    ctx.fill();

    // Mpok Siti's Es Selendang Mayang Stall
    const sx = 390;
    const sy = 900;
    ctx.fillStyle = '#065F46';
    ctx.beginPath();
    ctx.roundRect(sx, sy, 68, 34, 4);
    ctx.fill();
    // Teal & Pink Awning
    ctx.fillStyle = '#10B981';
    ctx.fillRect(sx - 4, sy - 12, 76, 14);
    ctx.fillStyle = '#F472B6';
    for (let p = 0; p < 4; p++) {
      ctx.fillRect(sx + p * 19, sy - 12, 9, 14);
    }
    // Glass Display Jar with Tricolor Selendang Mayang Cake
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.strokeRect(sx + 10, sy + 6, 22, 18);
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(sx + 12, sy + 8, 18, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(sx + 12, sy + 12, 18, 4);
    ctx.fillStyle = '#10B981';
    ctx.fillRect(sx + 12, sy + 16, 18, 4);

    // RPG Props: Wooden Barrels & Supply Crates
    if (spritesRef.current.barrel && spritesRef.current.barrel.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.barrel, 0, 0, 12, 17, 175, 930, 20, 28);
      ctx.drawImage(spritesRef.current.barrel, 0, 0, 12, 17, 185, 940, 18, 26);
    }
    if (spritesRef.current.crate && spritesRef.current.crate.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.crate, 0, 0, 18, 19, 520, 930, 28, 30);
      ctx.drawImage(spritesRef.current.crate, 0, 0, 18, 19, 532, 946, 24, 26);
    }

    // Dining Wooden Benches & Colorful Umbrellas
    [230, 340, 460].forEach(tx => {
      // Drop Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.ellipse(tx + 22, 1004, 26, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Wooden Table
      ctx.fillStyle = '#5B21B6';
      ctx.fillRect(tx, 984, 44, 20);
      // Parasol Canopy
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(tx + 22, 960, 24, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(tx + 20, 960, 4, 24);
    });
  };

  // ========================================================================
  // DANCING MUSICAL FOUNTAIN (WATER CAUSTICS & SPECULAR REFLECTION)
  // ========================================================================
  const drawDancingFountain = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Soft Ground Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 4, 392, 232, 34);
    ctx.fill();

    // Classical Stone Balustrade
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.roundRect(x, y, 380, 220, 30);
    ctx.fill();
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Deep Aquatic Gradient Water
    const waterGrad = ctx.createRadialGradient(x + 190, y + 110, 20, x + 190, y + 110, 180);
    waterGrad.addColorStop(0, '#0369A1');
    waterGrad.addColorStop(0.6, '#0284C7');
    waterGrad.addColorStop(1, '#06B6D4');
    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.roundRect(x + 14, y + 14, 352, 192, 22);
    ctx.fill();

    // Animated Caustic Ripples
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.5;
    const ripOffset = Math.sin(waterTickRef.current) * 6;
    for (let r = 30; r < 140; r += 35) {
      ctx.beginPath();
      ctx.ellipse(x + 190, y + 110, r + ripOffset, (r + ripOffset) * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3-Tier Center Fountain Sculpture
    const fx = x + 190;
    const fy = y + 110;
    // Lower stone basin
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.ellipse(fx, fy + 15, 34, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // Central Pillar
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(fx - 5, fy - 15, 10, 30);
    // Upper basin
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(fx, fy - 15, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Animated High-Pressure Water Jet
    const jetH = 45 + Math.sin(waterTickRef.current * 4) * 18;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.moveTo(fx - 6, fy - 15);
    ctx.quadraticCurveTo(fx, fy - 15 - jetH, fx, fy - 15 - jetH - 10);
    ctx.quadraticCurveTo(fx, fy - 15 - jetH, fx + 6, fy - 15);
    ctx.fill();

    // Floating Lotus Water Lilies
    [
      { lx: x + 60, ly: y + 50 },
      { lx: x + 310, ly: y + 150 },
      { lx: x + 80, ly: y + 160 }
    ].forEach(lot => {
      // Pad
      ctx.fillStyle = '#15803D';
      ctx.beginPath();
      ctx.arc(lot.lx, lot.ly, 12, 0, Math.PI * 1.85);
      ctx.fill();
      // Blossom
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(lot.lx + 2, lot.ly - 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(lot.lx + 2, lot.ly - 2, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  // ========================================================================
  // DEER SANCTUARY MEADOW (PASTURE, REAL RPG LAKE & RUSTIC WOODEN FENCE)
  // ========================================================================
  const drawDeerSanctuaryPasture = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    // Lush Clover Pasture Base
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.roundRect(x, y, 400, 310, 16);
    ctx.fill();

    // Natural Grass Pattern Tufts inside Sanctuary
    ctx.fillStyle = '#16A34A';
    for (let px = x + 20; px < x + 380; px += 45) {
      for (let py = y + 20; py < y + 290; py += 45) {
        ctx.beginPath();
        ctx.ellipse(px + (py % 20), py, 14, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Open-Source RPG Mini-Lake Sprite (55x39)
    if (spritesRef.current.lake && spritesRef.current.lake.complete) {
      ctx.imageSmoothingEnabled = false;
      // Draw mini lake scaled 2.4x
      ctx.drawImage(spritesRef.current.lake, 0, 0, 55, 39, x + 80, y + 175, 132, 94);
    } else {
      // Meadow Stream & Drinking Pool fallback
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.ellipse(x + 120, y + 210, 50, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Hay Feeder Trough & Supply Props
    ctx.fillStyle = '#78350F';
    ctx.fillRect(x + 280, y + 70, 50, 24);
    ctx.fillStyle = '#FDE047';
    ctx.fillRect(x + 284, y + 74, 42, 12);

    if (spritesRef.current.barrel && spritesRef.current.barrel.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.barrel, 0, 0, 12, 17, x + 338, y + 68, 18, 26);
    }
    if (spritesRef.current.crate && spritesRef.current.crate.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.crate, 0, 0, 18, 19, x + 252, y + 70, 24, 25);
    }

    // Rustic Wood Rail Fence (Open-Source Fence Sprite or Styled Rails)
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 400, 310);

    // Fence Posts with Drop Shadows
    for (let px = x; px <= x + 400; px += 38) {
      ctx.fillStyle = '#854D0E';
      ctx.fillRect(px - 3, y - 6, 6, 16);
      ctx.fillRect(px - 3, y + 300, 6, 16);
    }
    for (let py = y; py <= y + 310; py += 38) {
      ctx.fillStyle = '#854D0E';
      ctx.fillRect(x - 6, py - 3, 16, 6);
      ctx.fillRect(x + 394, py - 3, 16, 6);
    }

    // Wooden Gate
    ctx.fillStyle = '#A16207';
    ctx.fillRect(x + 396, y + 130, 8, 45);

    // Fresh Carrot Basket near the sanctuary gate
    const cbx = x + 30;
    const cby = y + 70;
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.roundRect(cbx, cby, 34, 22, [0, 0, 6, 6]);
    ctx.fill();
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Fresh Orange Carrots with leafy green stems
    ctx.fillStyle = '#EA580C';
    for (let c = 0; c < 4; c++) {
      ctx.fillRect(cbx + 4 + c * 7, cby - 8, 5, 12);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(cbx + 5 + c * 7, cby - 12, 3, 5);
      ctx.fillStyle = '#EA580C';
    }

    // Label above basket
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🥕 Keranjang Wortel Rusa', cbx + 17, cby - 16);
    ctx.textAlign = 'left';

    // Render Floating Hearts above deer when fed
    if (deerHeartsRef.current.length > 0) {
      deerHeartsRef.current.forEach((h) => {
        h.y -= 0.6;
        h.life -= 1;
        const alpha = Math.max(0, h.life / 75);
        ctx.fillStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('❤️', h.x, h.y);
        ctx.textAlign = 'left';
      });
      deerHeartsRef.current = deerHeartsRef.current.filter((h) => h.life > 0);
    }
  };

  // ========================================================================
  // CENTER PLAZA MONUMENTS (DIPONEGORO & SANG SAKA MERAH PUTIH)
  // ========================================================================
  const drawCenterPlazaMonument = (ctx: CanvasRenderingContext2D) => {
    // Circular Granite Plaza
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.arc(800, 780, 115, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Radial Granite Tile Inlays
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
      ctx.beginPath();
      ctx.moveTo(800, 780);
      ctx.lineTo(800 + Math.cos(a) * 115, 780 + Math.sin(a) * 115);
      ctx.stroke();
    }

    // Open-Source RPG Flower Beds around Plaza Perimeter
    if (spritesRef.current.flowers && spritesRef.current.flowers.complete) {
      ctx.imageSmoothingEnabled = false;
      const flowerAngles = [0.2, 0.8, 1.4, 2.2, 2.8, 3.6, 4.4, 5.2, 5.8];
      flowerAngles.forEach(ang => {
        const fx = 800 + Math.cos(ang) * 126 - 18;
        const fy = 780 + Math.sin(ang) * 126 - 12;
        ctx.drawImage(spritesRef.current.flowers!, 0, 0, 56, 28, fx, fy, 36, 18);
      });
    }

    // Equestrian Statue of Diponegoro
    // Granite Plinth
    ctx.fillStyle = '#475569';
    ctx.fillRect(765, 805, 70, 28);
    ctx.strokeStyle = '#1E293B';
    ctx.strokeRect(765, 805, 70, 28);

    // Bronze Rearing War Horse
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.ellipse(800, 785, 22, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Horse Rearing Legs
    ctx.fillRect(786, 792, 5, 16);
    ctx.fillRect(798, 792, 5, 16);
    // Diponegoro in Robes & White Turban
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(794, 764, 14, 18);
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(801, 758, 6, 0, Math.PI * 2); // White Turban
    ctx.fill();

    // 17-Meter Merah Putih Flagpole
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(798, 560, 4, 110);
    // Fluttering Merah Putih Silk Flag
    const wave = Math.sin(waterTickRef.current * 4) * 4;
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(802, 560 + wave, 32, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(802, 572 + wave, 32, 12);
    ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = 1;
    ctx.strokeRect(802, 560 + wave, 32, 24);
  };

  // ========================================================================
  // MAJESTIC ARCHITECTURAL MONAS (MARBLE OBELISK & SCULPTED GOLDEN FLAME)
  // ========================================================================
  const drawMonumentalMonas = (ctx: CanvasRenderingContext2D) => {
    // Grand Marble Base Saucer (Cawan) 45x45m
    const cawanGrad = ctx.createLinearGradient(640, 260, 960, 460);
    cawanGrad.addColorStop(0, '#FFFFFF');
    cawanGrad.addColorStop(0.5, '#F1F5F9');
    cawanGrad.addColorStop(1, '#CBD5E1');
    ctx.fillStyle = cawanGrad;
    ctx.fillRect(640, 260, 320, 190);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.strokeRect(640, 260, 320, 190);

    // Marble Steps
    for (let s = 450; s < 480; s += 8) {
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(690, s, 220, 6);
    }

    // Historical Bronze Relief Gallery Along Cawan Wall
    ctx.fillStyle = '#78350F';
    ctx.fillRect(660, 310, 280, 50);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(660, 310, 280, 50);
    // Relief panels
    ctx.fillStyle = '#D97706';
    for (let rp = 675; rp < 930; rp += 22) {
      ctx.fillRect(rp, 318, 14, 34);
    }

    // Grand Arched Stone Entrance to Monas Underground Tunnel
    const hasMonasTicket = inventory.some((i) => i.toLowerCase().includes('tiket'));
    ctx.fillStyle = '#0B1322';
    ctx.beginPath();
    ctx.roundRect(765, 380, 70, 55, [18, 18, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = hasMonasTicket ? '#38BDF8' : '#F59E0B';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Inner Glowing Portal Light
    const portalGlow = ctx.createRadialGradient(800, 410, 6, 800, 410, 36);
    portalGlow.addColorStop(0, hasMonasTicket ? 'rgba(56, 189, 248, 0.85)' : 'rgba(245, 158, 11, 0.35)');
    portalGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = portalGlow;
    ctx.fillRect(765, 380, 70, 55);

    // Marble Steps Descending into the Tunnel
    for (let st = 0; st < 3; st++) {
      ctx.fillStyle = st % 2 === 0 ? '#475569' : '#334155';
      ctx.fillRect(772 + st * 4, 414 + st * 6, 56 - st * 8, 5);
    }

    // Overhead Floating Badge Signboard (Clean, Wide, Elegant, NEVER clipped!)
    const portalLabel = hasMonasTicket ? '🏛 PINTU MASUK CAWAN (TIKET AKTIF)' : '🏛 PINTU MASUK CAWAN MONAS';
    ctx.font = 'bold 11px "Silkscreen", monospace';
    const pw = ctx.measureText(portalLabel).width + 28;
    ctx.fillStyle = 'rgba(11, 19, 34, 0.94)';
    ctx.beginPath();
    ctx.roundRect(800 - pw / 2, 342, pw, 26, 8);
    ctx.fill();
    ctx.strokeStyle = hasMonasTicket ? '#38BDF8' : '#F59E0B';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = hasMonasTicket ? '#38BDF8' : '#FEF08A';
    ctx.textAlign = 'center';
    ctx.fillText(portalLabel, 800, 359);
    ctx.textAlign = 'left';

    // Carrara Marble Obelisk Shaft with 3D Lighting & Fluting
    const obeliskGrad = ctx.createLinearGradient(760, 0, 840, 0);
    obeliskGrad.addColorStop(0, '#F8FAFC');
    obeliskGrad.addColorStop(0.4, '#FFFFFF');
    obeliskGrad.addColorStop(1, '#94A3B8'); // Soft directional shadow
    ctx.fillStyle = obeliskGrad;
    ctx.beginPath();
    ctx.moveTo(780, 50);
    ctx.lineTo(820, 50);
    ctx.lineTo(840, 260);
    ctx.lineTo(760, 260);
    ctx.closePath();
    ctx.fill();

    // Obelisk Center Fluting Line
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(800, 50);
    ctx.lineTo(800, 260);
    ctx.stroke();

    // Upper Saucer Viewing Platform (Cawan Puncak)
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(740, 260);
    ctx.lineTo(860, 260);
    ctx.lineTo(880, 280);
    ctx.lineTo(720, 280);
    ctx.closePath();
    ctx.fill();

    // 50-Kg Pure Gold Flame (Lidah Api Kemerdekaan)
    const flameFlicker = Math.sin(waterTickRef.current * 5) * 2;
    // Radiant Golden Bloom
    const glowGrad = ctx.createRadialGradient(800, 35, 10, 800, 35, 50);
    glowGrad.addColorStop(0, 'rgba(251, 191, 36, 0.6)');
    glowGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(800, 35, 50, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Flame Curves
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(800 + flameFlicker, 10);
    ctx.quadraticCurveTo(828, 28, 818, 52);
    ctx.lineTo(782, 52);
    ctx.quadraticCurveTo(772, 28, 800 + flameFlicker, 10);
    ctx.fill();

    // Inner Glowing Core
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(800 + flameFlicker, 18);
    ctx.quadraticCurveTo(816, 32, 810, 48);
    ctx.lineTo(790, 48);
    ctx.quadraticCurveTo(784, 32, 800 + flameFlicker, 18);
    ctx.fill();

    // Ascending Spark Particles
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(805 + flameFlicker, 18, 3, 3);
    ctx.fillRect(793 - flameFlicker, 28, 2, 2);
    ctx.fillRect(802, 6, 3, 3);
  };

  // ========================================================================
  // LUSH URBAN CANOPY FOREST: AUTHENTIC 2D RPG PIXEL-ART TREES & SHADING
  // ========================================================================
  const drawLushCanopyForest = (ctx: CanvasRenderingContext2D) => {
    const trees = [
      { x: 90, y: 290, type: 1 }, { x: 230, y: 260, type: 2 },
      { x: 370, y: 290, type: 1 }, { x: 510, y: 260, type: 2 },
      { x: 1010, y: 260, type: 2 }, { x: 1150, y: 290, type: 1 },
      { x: 1290, y: 260, type: 2 }, { x: 1430, y: 290, type: 1 },
      { x: 590, y: 580, type: 1 }, { x: 970, y: 580, type: 2 },
      { x: 590, y: 890, type: 2 }, { x: 970, y: 890, type: 1 },
      { x: 70, y: 580, type: 1 }, { x: 70, y: 720, type: 2 },
      { x: 1470, y: 580, type: 2 }, { x: 1470, y: 720, type: 1 }
    ];

    trees.forEach(t => {
      // Soft Ground Ambient Occlusion Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.beginPath();
      ctx.ellipse(t.x + 42, t.y + 104, 38, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      const greenTree = t.type === 1 ? spritesRef.current.treeGreen01 : spritesRef.current.treeGreen02;
      if (greenTree) {
        ctx.imageSmoothingEnabled = false;
        // Tree sprite is 53x74, draw scaled at 84x118 in authentic lush tropical green
        ctx.drawImage(greenTree, 0, 0, greenTree.width, greenTree.height, t.x, t.y, 84, 118);
      } else {
        // Fallback volumetric lush green banyan tree with oak trunk
        ctx.fillStyle = '#653E1B';
        ctx.fillRect(t.x + 36, t.y + 70, 16, 38);
        ctx.fillStyle = '#42250F';
        ctx.fillRect(t.x + 38, t.y + 70, 4, 38);

        ctx.fillStyle = '#14532D';
        ctx.beginPath();
        ctx.arc(t.x + 44, t.y + 48, 42, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#16A34A';
        ctx.beginPath();
        ctx.arc(t.x + 40, t.y + 40, 34, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.arc(t.x + 34, t.y + 32, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#86EFAC';
        ctx.beginPath();
        ctx.arc(t.x + 30, t.y + 26, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  };

  // ========================================================================
  // HIGH-RESOLUTION PLAYER AVATAR (OPEN-SOURCE SPRITE & PROCEDURAL BACKUP)
  // ========================================================================
  const renderHighQualityPlayerAvatar = (ctx: CanvasRenderingContext2D, p: Player) => {
    const x = p.x;
    const y = p.y;
    const playerImg = spritesRef.current.player;

    // Soft Ambient Drop Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(x + 14, y + 38, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // If open-source sprite sheet (Gabe 168x24) is loaded, draw authentic pixel-art walk/idle
    if (playerImg && playerImg.complete && playerImg.naturalWidth > 0) {
      ctx.imageSmoothingEnabled = false;

      // 7 frames: 0 = idle, 1..6 = walk/run cycle
      let frameIdx = 0;
      if (p.isMoving) {
        frameIdx = (Math.floor(stepTickRef.current / 4) % 6) + 1;
      }
      const sx = frameIdx * 24;
      const sy = 0;

      ctx.save();
      if (p.direction === 'left') {
        ctx.translate(x + 14, y + 18);
        ctx.scale(-1, 1);
        ctx.drawImage(playerImg, sx, sy, 24, 24, -22, -22, 44, 44);
      } else {
        ctx.translate(x + 14, y + 18);
        ctx.drawImage(playerImg, sx, sy, 24, 24, -22, -22, 44, 44);
      }
      ctx.restore();
      return;
    }

    // Procedural High-Res Chibi Avatar Fallback
    const bob = p.isMoving ? (p.frame % 2 === 0 ? 1.5 : -1.5) : 0;
    const sway = p.isMoving ? (p.frame === 1 ? -1 : p.frame === 3 ? 1 : 0) : 0;

    // Legs & Hiking Boots
    ctx.fillStyle = '#1E3A8A';
    const legL = p.isMoving ? (p.frame % 2 === 0 ? 4 : -4) : 0;
    ctx.fillRect(x + 6, y + 26 + bob, 6, 10 + legL);
    ctx.fillRect(x + 16, y + 26 + bob, 6, 10 - legL);

    // Boots
    ctx.fillStyle = '#78350F';
    ctx.fillRect(x + 5, y + 36 + bob + legL, 8, 5);
    ctx.fillRect(x + 15, y + 36 + bob - legL, 8, 5);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(x + 5, y + 40 + bob + legL, 8, 2);
    ctx.fillRect(x + 15, y + 40 + bob - legL, 8, 2);

    // Torso: Crimson Varsity Jacket with Athletic Stripes
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(x + 4 + sway, y + 14 + bob, 20, 14, 4);
    ctx.fill();

    // White Inner Crewneck Shirt & Gold Zipper
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + 11 + sway, y + 14 + bob, 6, 12);
    ctx.fillStyle = '#FBBF24';
    ctx.fillRect(x + 13 + sway, y + 18 + bob, 2, 4);

    // Leather Travel Backpack on Back
    ctx.fillStyle = '#92400E';
    if (p.direction === 'up') {
      ctx.beginPath();
      ctx.roundRect(x + 5, y + 15 + bob, 18, 13, 3);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(x + 12, y + 21 + bob, 4, 3);
    }

    // Head
    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.arc(x + 14 + sway, y + 8 + bob, 11, 0, Math.PI * 2);
    ctx.fill();

    // Cute Cheeks Blush
    ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
    ctx.beginPath();
    ctx.arc(x + 7 + sway, y + 11 + bob, 3, 0, Math.PI * 2);
    ctx.arc(x + 21 + sway, y + 11 + bob, 3, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Eyes
    if (p.direction !== 'up') {
      ctx.fillStyle = '#1E1B4B';
      const eyeSpacing = p.direction === 'left' ? 4 : p.direction === 'right' ? 14 : 9;
      ctx.beginPath();
      ctx.arc(x + eyeSpacing + sway, y + 8 + bob, 2.5, 0, Math.PI * 2);
      ctx.fill();
      if (p.direction === 'down') {
        ctx.beginPath();
        ctx.arc(x + eyeSpacing + 9 + sway, y + 8 + bob, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + eyeSpacing + sway - 1, y + 7 + bob, 1.5, 1.5);
      if (p.direction === 'down') {
        ctx.fillRect(x + eyeSpacing + 8 + sway, y + 7 + bob, 1.5, 1.5);
      }
    }

    // Spiky Hair
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.arc(x + 14 + sway, y + 5 + bob, 12, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 4 + sway, y + 3 + bob);
    ctx.lineTo(x + 10 + sway, y + 9 + bob);
    ctx.lineTo(x + 16 + sway, y + 4 + bob);
    ctx.lineTo(x + 22 + sway, y + 9 + bob);
    ctx.lineTo(x + 24 + sway, y + 3 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#78716C';
    ctx.fillRect(x + 8 + sway, y + 1 + bob, 10, 2);
  };

  // ========================================================================
  // HIGH-RESOLUTION NPC RENDERING (AUTHENTIC TRADITIONAL COSTUMES & SPRITES)
  // ========================================================================
  const renderHighQualityNPC = (ctx: CanvasRenderingContext2D, npc: NPC) => {
    const x = npc.x;
    const y = npc.y;

    // Soft Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.ellipse(x + 14, y + 38, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. RUSA TOTOL MONAS (DETAILED CERVINE ANATOMY)
    if (npc.hatType === 'deer') {
      const isStag = npc.id === 'npc-rusa-1';
      // Legs
      ctx.fillStyle = '#854D0E';
      ctx.fillRect(x + 8, y + 26, 4, 14);
      ctx.fillRect(x + 14, y + 26, 4, 14);
      ctx.fillRect(x + 22, y + 26, 4, 14);
      ctx.fillRect(x + 28, y + 26, 4, 14);

      // Chestnut Body with Rounded Haunches
      ctx.fillStyle = '#A16207';
      ctx.beginPath();
      ctx.roundRect(x + 4, y + 12, 30, 16, 8);
      ctx.fill();

      // Cream White Spots (Axis axis characteristic)
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(x + 12, y + 16, 2, 0, Math.PI * 2);
      ctx.arc(x + 20, y + 17, 2, 0, Math.PI * 2);
      ctx.arc(x + 16, y + 22, 2, 0, Math.PI * 2);
      ctx.arc(x + 24, y + 21, 2, 0, Math.PI * 2);
      ctx.fill();

      // Slender Neck & Head
      ctx.fillStyle = '#A16207';
      ctx.beginPath();
      ctx.ellipse(x + 28, y + 6, 7, 10, 0.4, 0, Math.PI * 2);
      ctx.fill();
      // Doe Eye
      ctx.fillStyle = '#171717';
      ctx.beginPath();
      ctx.arc(x + 31, y + 4, 2, 0, Math.PI * 2);
      ctx.fill();

      // Velvet Branched Antlers for Stag
      if (isStag) {
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x + 28, y + 2);
        ctx.lineTo(x + 30, y - 10);
        ctx.lineTo(x + 35, y - 14);
        ctx.moveTo(x + 30, y - 6);
        ctx.lineTo(x + 25, y - 12);
        ctx.stroke();
      }
      return;
    }

    // 2. ONDEL-ONDEL BETAWI (TOWERING FOLK PUPPET 72PX)
    if (npc.hatType === 'ondel_cowok' || npc.hatType === 'ondel_cewek') {
      const isCowok = npc.hatType === 'ondel_cowok';
      // Flowing Robe with Batik Pattern
      ctx.fillStyle = npc.avatarColor;
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 12, 34, 46, 6);
      ctx.fill();
      // Chest Sash
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(x + 8, y + 12, 22, 6);

      // Mask Head (Fierce Red or Pure White)
      ctx.fillStyle = isCowok ? '#DC2626' : '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(x + 6, y - 6, 26, 20, 6);
      ctx.fill();
      ctx.strokeStyle = '#1E1B4B';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Mustache for Abang
      if (isCowok) {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.ellipse(x + 19, y + 6, 8, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Red Lips & Bindi
        ctx.fillStyle = '#E11D48';
        ctx.fillRect(x + 17, y + 6, 5, 2.5);
      }

      // Kembang Kelapa Foil Fronds (14 Fluttering Ribbons)
      for (let k = 0; k < 7; k++) {
        ctx.fillStyle = k % 2 === 0 ? '#FBBF24' : '#10B981';
        ctx.fillRect(x + 6 + k * 4, y - 18, 2, 12);
        ctx.beginPath();
        ctx.arc(x + 7 + k * 4, y - 18, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // 3. HUMAN NPCS - CHECK IF SPECIFIC SPRITE IS LOADED
    let drawnWithSprite = false;

    // Pak Edi (Museum Historian) -> Sensei Sprite
    if (npc.hatType === 'guide' && spritesRef.current.sensei && spritesRef.current.sensei.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.sensei, 0, 0, 16, 23, x - 2, y - 8, 32, 46);
      drawnWithSprite = true;
    }
    // Mbak Tari (Tourist Visitor) -> Mani Sprite
    else if (npc.id === 'npc-mbak-tari' && spritesRef.current.mani && spritesRef.current.mani.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.mani, 0, 0, 24, 24, x - 8, y - 4, 44, 44);
      drawnWithSprite = true;
    }
    // Officer / Guide -> Hat Guy Sprite
    else if (npc.hatType === 'cap' && spritesRef.current.hat_guy && spritesRef.current.hat_guy.complete) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spritesRef.current.hat_guy, 0, 0, 16, 22, x - 2, y - 6, 32, 44);
      drawnWithSprite = true;
    }

    // Fallback Traditional Indonesian Costume (Bang Jampang, Mpok Siti, Bang Udin)
    if (!drawnWithSprite) {
      // Trousers
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(x + 7, y + 26, 6, 12);
      ctx.fillRect(x + 15, y + 26, 6, 12);

      // Torso / Tunic
      ctx.fillStyle = npc.avatarColor;
      ctx.beginPath();
      ctx.roundRect(x + 5, y + 14, 18, 14, 3);
      ctx.fill();

      // Sarung Betawi
      if (npc.hatType === 'peci') {
        ctx.fillStyle = '#15803D';
        ctx.fillRect(x + 7, y + 14, 14, 6);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(x + 10, y + 14, 8, 4);
      }

      // Head
      ctx.fillStyle = '#FED7AA';
      ctx.beginPath();
      ctx.arc(x + 14, y + 8, 8, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(x + 11, y + 7, 2, 3);
      ctx.fillRect(x + 16, y + 7, 2, 3);

      // Headwear
      if (npc.hatType === 'peci') {
        ctx.fillStyle = '#7F1D1D';
        ctx.fillRect(x + 6, y + 1, 16, 6);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(x + 6, y + 6, 16, 1.5);
      } else if (npc.hatType === 'guide') {
        ctx.fillStyle = '#065F46';
        ctx.fillRect(x + 6, y + 2, 16, 5);
      } else if (npc.hatType === 'cap') {
        ctx.fillStyle = '#DB2777';
        ctx.fillRect(x + 5, y + 2, 18, 4);
      }
    }
  };

  // ========================================================================
  // SCENE 2: INDOOR CAWAN & MUSEUM SEJARAH NASIONAL (IMMERSIVE ATMOSPHERE)
  // ========================================================================
  const renderIndoorMuseumScene = (ctx: CanvasRenderingContext2D, p: Player) => {
    // 1. Deep Atmospheric Museum Lighting Base
    ctx.fillStyle = '#070E1A';
    ctx.fillRect(0, 0, VIEWPORT_WIDTH, VIEWPORT_HEIGHT);

    // 2. Carrara Marble Checkerboard Tiles with Soft Ambient Sheen
    const tileSize = 40;
    for (let x = 0; x < VIEWPORT_WIDTH; x += tileSize) {
      for (let y = 130; y < VIEWPORT_HEIGHT; y += tileSize) {
        const alt = ((x / tileSize) + (y / tileSize)) % 2 === 0;
        ctx.fillStyle = alt ? '#0D1829' : '#122035';
        ctx.fillRect(x, y, tileSize, tileSize);

        // Thin grout lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, tileSize, tileSize);
      }
    }

    // 3. Luxurious Ceremonial Carpet Runner: Batik Parang Kencana & Songket Tenun Emas
    const carpetX = 425;
    const carpetW = 110;
    const carpetTop = 130;
    const carpetH = VIEWPORT_HEIGHT - carpetTop;

    // Ambient Floor Drop Shadow under carpet edges
    const leftShadow = ctx.createLinearGradient(carpetX - 14, 0, carpetX, 0);
    leftShadow.addColorStop(0, 'rgba(0, 0, 0, 0)');
    leftShadow.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
    ctx.fillStyle = leftShadow;
    ctx.fillRect(carpetX - 14, carpetTop, 14, carpetH);

    const rightShadow = ctx.createLinearGradient(carpetX + carpetW, 0, carpetX + carpetW + 14, 0);
    rightShadow.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
    rightShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rightShadow;
    ctx.fillRect(carpetX + carpetW, carpetTop, 14, carpetH);

    // Deep Royal Ruby Velvet Carpet Body
    ctx.fillStyle = '#831843'; // Imperial Burgundy Ruby
    ctx.fillRect(carpetX, carpetTop, carpetW, carpetH);

    // Center Satin Sheen Reflection (Subtle highlight running down the middle)
    const satinSheen = ctx.createLinearGradient(carpetX + 25, 0, carpetX + carpetW - 25, 0);
    satinSheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
    satinSheen.addColorStop(0.5, 'rgba(254, 205, 211, 0.08)');
    satinSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = satinSheen;
    ctx.fillRect(carpetX + 20, carpetTop, carpetW - 40, carpetH);

    // Golden Songket Diamond Geometric Pattern
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
    ctx.lineWidth = 1.5;
    const step = 28;
    for (let cy = carpetTop + 14; cy < VIEWPORT_HEIGHT + step; cy += step) {
      // Diamonds
      ctx.beginPath();
      ctx.moveTo(carpetX + carpetW / 2, cy - 12);
      ctx.lineTo(carpetX + carpetW / 2 + 30, cy);
      ctx.lineTo(carpetX + carpetW / 2, cy + 12);
      ctx.lineTo(carpetX + carpetW / 2 - 30, cy);
      ctx.closePath();
      ctx.stroke();

      // Parang Kencana diagonal accent cuts
      ctx.beginPath();
      ctx.moveTo(carpetX + 16, cy - 6);
      ctx.lineTo(carpetX + 32, cy + 6);
      ctx.moveTo(carpetX + carpetW - 16, cy - 6);
      ctx.lineTo(carpetX + carpetW - 32, cy + 6);
      ctx.stroke();

      // Golden 4-point star rosette in center of each diamond
      ctx.fillStyle = 'rgba(253, 224, 71, 0.5)';
      ctx.fillRect(carpetX + carpetW / 2 - 2, cy - 2, 4, 4);
      ctx.fillRect(carpetX + carpetW / 2 - 4, cy - 1, 8, 2);
      ctx.fillRect(carpetX + carpetW / 2 - 1, cy - 4, 2, 8);
    }

    // Outer & Inner Gold Filigree Borders
    ctx.fillStyle = '#D97706';
    ctx.fillRect(carpetX, carpetTop, 4, carpetH);
    ctx.fillRect(carpetX + carpetW - 4, carpetTop, 4, carpetH);

    ctx.fillStyle = '#FDE047';
    ctx.fillRect(carpetX + 5, carpetTop, 1.5, carpetH);
    ctx.fillRect(carpetX + carpetW - 6.5, carpetTop, 1.5, carpetH);

    // Golden Fringe Tassels (Rumbai Permadani Kerajaan) on left & right borders
    for (let ty = carpetTop + 4; ty < VIEWPORT_HEIGHT; ty += 8) {
      ctx.fillStyle = (ty % 16 === 0) ? '#FBBF24' : '#D97706';
      ctx.fillRect(carpetX - 4, ty, 4, 2);
      ctx.fillRect(carpetX + carpetW, ty, 4, 2);
    }

    // 4. Museum Upper Wall: Dark Teak Wood Paneling
    ctx.fillStyle = '#1A130F';
    ctx.fillRect(0, 0, VIEWPORT_WIDTH, 130);
    // Gold Cornice Molding
    ctx.fillStyle = '#D97706';
    ctx.fillRect(0, 126, VIEWPORT_WIDTH, 4);

    // 5. 51 Historical Dioramas Exhibition Wall (With Illustrated 3D Miniatures)
    const dioramas = [
      { x: 40, title: 'Sangiran', era: '1.8 Jt SM', icon: '🦴', color: '#B45309' },
      { x: 170, title: 'Sriwijaya', era: 'Abad 7 M', icon: '⛵', color: '#0369A1' },
      { x: 300, title: 'Borobudur', era: 'Tahun 825 M', icon: '☸️', color: '#D97706' },
      { x: 560, title: 'Majapahit', era: 'Tahun 1293 M', icon: '☀️', color: '#B91C1C' },
      { x: 690, title: 'Diponegoro', era: 'Tahun 1825 M', icon: '⚔️', color: '#047857' },
      { x: 820, title: 'Proklamasi', era: '17 Ags 1945', icon: '📜', color: '#991B1B' }
    ];

    dioramas.forEach(dio => {
      // Vitrine Drop Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(dio.x + 3, 24, 106, 86);

      // Teak Wood Frame
      ctx.fillStyle = '#29180C';
      ctx.beginPath();
      ctx.roundRect(dio.x, 20, 104, 84, 6);
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner Illuminated Diorama Stage
      const dioGrad = ctx.createLinearGradient(dio.x, 26, dio.x, 82);
      dioGrad.addColorStop(0, '#0F172A');
      dioGrad.addColorStop(1, dio.color);
      ctx.fillStyle = dioGrad;
      ctx.fillRect(dio.x + 5, 26, 94, 56);

      // Glass Specular Highlight Sheen
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dio.x + 8, 30);
      ctx.lineTo(dio.x + 36, 30);
      ctx.stroke();

      // Diorama Center Cultural Icon
      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(dio.icon, dio.x + 52, 60);

      // Brass Nameplate
      ctx.fillStyle = '#78350F';
      ctx.fillRect(dio.x + 8, 84, 88, 16);
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 1;
      ctx.strokeRect(dio.x + 8, 84, 88, 16);

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(dio.title, dio.x + 52, 96);
      ctx.textAlign = 'left';

      // Overhead Spotlight Cone onto the Diorama
      const spotGrad = ctx.createRadialGradient(dio.x + 52, 20, 5, dio.x + 52, 90, 70);
      spotGrad.addColorStop(0, 'rgba(254, 240, 138, 0.25)');
      spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.moveTo(dio.x + 52, 10);
      ctx.lineTo(dio.x + 104, 110);
      ctx.lineTo(dio.x, 110);
      ctx.closePath();
      ctx.fill();
    });

    // 6. Ruang Kemerdekaan: Central Sanctum & Peta Emas Nusantara
    // Peta Emas Display Wall
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(320, 140, 320, 64);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.strokeRect(320, 140, 320, 64);

    // Golden Archipelago Islands Silhouette (Sumatra, Jawa, Kalimantan, Sulawesi, Papua)
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👑 PETA EMAS KEPULAUAN NUSANTARA (BHINNEKA TUNGGAL IKA)', 480, 162);
    ctx.fillStyle = '#FEF08A';
    ctx.font = '10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('17.508 Pulau Zamrud Khatulistiwa Berlapis Emas Murni', 480, 182);
    ctx.textAlign = 'left';

    // 7. Glass Vault of the Sacred Proclamation Manuscript (Naskah Asli 1945)
    const vx = 445;
    const vy = 310;
    // Marble Pedestal
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(vx - 10, vy + 30, 90, 35);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(vx - 10, vy + 30, 90, 35);

    // Glowing Glass Vitrine
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(vx, vy, 70, 30);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.strokeRect(vx, vy, 70, 30);

    // Manuscript Paper Inside (Sepia Parchment)
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(vx + 16, vy + 8, 38, 16);
    ctx.fillStyle = '#B45309';
    for (let pl = 0; pl < 3; pl++) {
      ctx.fillRect(vx + 20, vy + 12 + pl * 4, 30, 1.5);
    }

    // Floating Label
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NASKAH PROKLAMASI 1945', 480, vy - 10);
    ctx.textAlign = 'left';

    // Velvet Stanchions around Proklamasi
    [vx - 22, vx + 88].forEach(sx => {
      ctx.fillStyle = '#F59E0B'; // Brass Pole
      ctx.fillRect(sx, vy - 4, 4, 38);
      ctx.beginPath();
      ctx.arc(sx + 2, vy - 6, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // 7b. Interactive Teakwood Treasure Chest (Peti Jati Kuno Batavia)
    const chestX = 620;
    const chestY = 270;
    const chestW = 48;
    const chestH = 42;

    // Drop shadow on marble tiles
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(chestX + chestW / 2, chestY + chestH - 2, chestW / 2 + 5, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sprite drawing with crisp pixel scaling
    const chestImg = isChestOpened ? spritesRef.current.chest_open : spritesRef.current.chest_closed;
    if (chestImg && chestImg.complete && chestImg.naturalWidth > 0) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(chestImg, chestX, chestY, chestW, chestH);
      ctx.imageSmoothingEnabled = true;
    } else {
      // Fallback high-polish teak chest rendering
      ctx.fillStyle = '#78350F';
      ctx.fillRect(chestX, chestY + 10, chestW, chestH - 10);
      ctx.fillStyle = '#D97706';
      ctx.fillRect(chestX, chestY + 6, chestW, 10);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(chestX + chestW / 2 - 4, chestY + 16, 8, 10);
      ctx.strokeStyle = '#FEF08A';
      ctx.strokeRect(chestX, chestY + 6, chestW, chestH - 6);
    }

    if (!isChestOpened) {
      // Shimmering golden aura pulse around closed chest
      const auraPulse = (Math.sin(waterTickRef.current * 3.5) + 1) * 0.5;
      const auraGrad = ctx.createRadialGradient(
        chestX + chestW / 2, chestY + chestH / 2, 6,
        chestX + chestW / 2, chestY + chestH / 2, 36
      );
      auraGrad.addColorStop(0, `rgba(251, 191, 36, ${0.45 * auraPulse})`);
      auraGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(chestX + chestW / 2, chestY + chestH / 2, 36, 0, Math.PI * 2);
      ctx.fill();

      // Shimmer sparkle gleam
      const sparkX = chestX + 8 + ((waterTickRef.current * 24) % (chestW - 16));
      const sparkY = chestY + 10 + Math.sin(waterTickRef.current * 4) * 6;
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(sparkX, sparkY, 3, 3);
    } else {
      // Ascending golden light rays from open chest
      for (let r = 0; r < 5; r++) {
        const rayAngle = -Math.PI / 2 + (r - 2) * 0.25;
        const rayLen = 28 + Math.sin(waterTickRef.current * 5 + r) * 8;
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(chestX + chestW / 2, chestY + 16);
        ctx.lineTo(
          chestX + chestW / 2 + Math.cos(rayAngle) * rayLen,
          chestY + 16 + Math.sin(rayAngle) * rayLen
        );
        ctx.stroke();
      }
    }

    // Nameplate above chest
    ctx.fillStyle = isChestOpened ? '#94A3B8' : '#FDE047';
    ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isChestOpened ? '✓ Peti Terbuka' : '👑 Peti Pusaka Batavia', chestX + chestW / 2, chestY - 6);
    ctx.textAlign = 'left';

    // 8. Express Elevator Lobby to Peak Observation Deck (115M)
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(440, 20, 80, 60);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.strokeRect(440, 20, 80, 60);

    // Brass Elevator Sliding Doors
    ctx.fillStyle = '#78350F';
    ctx.fillRect(446, 26, 32, 50);
    ctx.fillRect(482, 26, 32, 50);
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 1;
    ctx.strokeRect(446, 26, 32, 50);
    ctx.strokeRect(482, 26, 32, 50);

    // Elevator Indicator Display
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(446, 4, 68, 14);
    ctx.fillStyle = '#22C55E';
    ctx.font = 'bold 9px "Silkscreen", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('▲ LIFT 115M', 480, 15);
    ctx.textAlign = 'left';

    // Render Indoor NPCs
    indoorNPCs.forEach(npc => {
      renderHighQualityNPC(ctx, npc);
    });
  };

  // ========================================================================
  // SCENE 3: PEAK OBSERVATION DECK & 50-KG GOLD FLAME (115M - 132M)
  // ========================================================================
  const renderPeakObservationScene = (ctx: CanvasRenderingContext2D, p: Player) => {
    // 1. High-Altitude Twilight Sky Panorama
    const skyGrad = ctx.createLinearGradient(0, 0, 0, VIEWPORT_HEIGHT);
    skyGrad.addColorStop(0, '#0F172A');
    skyGrad.addColorStop(0.35, '#1E3A8A');
    skyGrad.addColorStop(0.7, '#D97706');
    skyGrad.addColorStop(1, '#FED7AA');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, VIEWPORT_WIDTH, VIEWPORT_HEIGHT);

    // Drifting Soft Cloud Tufts
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    const cloudOffset = (waterTickRef.current * 15) % VIEWPORT_WIDTH;
    ctx.beginPath();
    ctx.ellipse(cloudOffset, 120, 90, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(cloudOffset + 50, 110, 70, 30, 0, 0, Math.PI * 2);
    ctx.ellipse((cloudOffset + 480) % VIEWPORT_WIDTH, 140, 110, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Distant Jakarta Skyline Silhouettes with Glowing Window Grids
    const buildings = [
      { x: 40, w: 60, h: 140 }, { x: 120, w: 75, h: 190 }, { x: 215, w: 50, h: 120 },
      { x: 670, w: 70, h: 160 }, { x: 760, w: 85, h: 210 }, { x: 865, w: 55, h: 130 }
    ];
    buildings.forEach(b => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      ctx.fillRect(b.x, VIEWPORT_HEIGHT - b.h, b.w, b.h);
      // Windows
      ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
      for (let wx = b.x + 8; wx < b.x + b.w - 8; wx += 12) {
        for (let wy = VIEWPORT_HEIGHT - b.h + 12; wy < VIEWPORT_HEIGHT - 20; wy += 18) {
          ctx.fillRect(wx, wy, 4, 6);
        }
      }
    });

    // 3. Observation Deck Platform (115 Meter High Deck)
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(240, 220, 480, 280);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 4;
    ctx.strokeRect(240, 220, 480, 280);

    // Decorative Compass Rose on Deck Floor
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(480, 360, 60, 0, Math.PI * 2);
    ctx.stroke();

    // Panoramic Safety Glass Barrier with Sky Reflections
    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.fillRect(250, 230, 460, 260);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
    ctx.lineWidth = 3;
    ctx.strokeRect(250, 230, 460, 260);

    // Brass Coin Sightseeing Telescopes on Platform Edges
    [270, 480, 690].forEach(tx => {
      ctx.fillStyle = '#B45309';
      ctx.fillRect(tx - 3, 215, 6, 20); // Stand
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(tx, 212, 12, 5, -0.3, 0, Math.PI * 2);
      ctx.fill();

      // Eyepiece lens reflection
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(tx - 6, 214, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Glowing observation beacon marker
      const tPulse = (Math.sin(waterTickRef.current * 4) + 1) * 0.5;
      ctx.fillStyle = `rgba(56, 189, 248, ${0.45 + 0.45 * tPulse})`;
      ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔭 TEROPONG 360° [E]', tx, 196);
      ctx.textAlign = 'left';
    });

    // 4. Colossal 132-Meter Lidah Api Kemerdekaan (50-Kg Pure Gold Flame)
    const flameFlicker = Math.sin(waterTickRef.current * 4) * 3;

    // Radiant Solar Flare Glow Aura
    const flareGrad = ctx.createRadialGradient(480, 75, 10, 480, 75, 110);
    flareGrad.addColorStop(0, 'rgba(251, 191, 36, 0.85)');
    flareGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.35)');
    flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = flareGrad;
    ctx.beginPath();
    ctx.arc(480, 75, 110, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Golden Flame Curves (Pure Gold Leaf)
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(480 + flameFlicker, 20);
    ctx.quadraticCurveTo(550, 60, 520, 160);
    ctx.lineTo(440, 160);
    ctx.quadraticCurveTo(410, 60, 480 + flameFlicker, 20);
    ctx.closePath();
    ctx.fill();

    // Inner Radiant Yellow Core
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.moveTo(480 + flameFlicker, 35);
    ctx.quadraticCurveTo(530, 75, 505, 150);
    ctx.lineTo(455, 150);
    ctx.quadraticCurveTo(430, 75, 480 + flameFlicker, 35);
    ctx.closePath();
    ctx.fill();

    // Ascending Shimmering Gold Ember Particles
    ctx.fillStyle = '#FFFFFF';
    for (let e = 0; e < 12; e++) {
      const ex = 450 + ((e * 23 + waterTickRef.current * 30) % 60);
      const ey = 30 + ((e * 37 - waterTickRef.current * 25) % 110 + 110) % 110;
      ctx.fillRect(ex, ey, 3, 3);
    }

    // Indonesian Flag on Mast
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(495, 160, 26, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(495, 168, 26, 8);
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(493, 155, 2, 28);

    // Peak NPCs
    peakNPCs.forEach(npc => {
      renderHighQualityNPC(ctx, npc);
    });

    // Victory Confetti
    if (isVictory) {
      const confColors = ['#DC2626', '#FFFFFF', '#F59E0B', '#10B981', '#38BDF8'];
      for (let i = 0; i < 60; i++) {
        const cx = 250 + ((i * 37) % 460);
        const cy = 230 + ((i * 53 + stepTickRef.current * 3) % 250);
        ctx.fillStyle = confColors[i % confColors.length];
        ctx.fillRect(cx, cy, 6, 6);
      }
    }
  };

  // ========================================================================
  // RENDER INTERACTION PROMPT BALLOON
  // ========================================================================
  const renderProximityHint = (ctx: CanvasRenderingContext2D, p: Player) => {
    if (
      activeDialogue ||
      inspectedHeritage ||
      showProklamasiModal ||
      showChestLootModal ||
      isTelescopeMode ||
      showInventoryModal
    ) {
      return;
    }

    const { npcs, objects } = getSceneEntities();
    let promptTarget: { x: number; y: number; text: string } | null = null;

    // Check NPC
    for (const npc of npcs) {
      if (Math.hypot(p.x - npc.x, p.y - npc.y) < 55) {
        promptTarget = {
          x: npc.x,
          y: npc.y - 28,
          text: `[E / Spasi] Bicara: ${npc.name}`
        };
        break;
      }
    }

    // Check Object
    if (!promptTarget) {
      for (const obj of objects) {
        const ox = obj.x + obj.width / 2;
        const oy = obj.y + obj.height / 2;
        if (Math.hypot(p.x - ox, p.y - oy) < 65) {
          promptTarget = {
            x: ox - 50,
            y: oy - 32,
            text: `[E / Spasi] ${obj.interactPrompt}`
          };
          break;
        }
      }
    }

    if (promptTarget) {
      const text = promptTarget.text;
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      const width = ctx.measureText(text).width + 32;
      ctx.fillStyle = 'rgba(11, 19, 34, 0.95)';
      ctx.beginPath();
      ctx.roundRect(promptTarget.x - width / 2, promptTarget.y - 6, width, 28, 8);
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#FEF08A';
      ctx.textAlign = 'center';
      ctx.fillText(text, promptTarget.x, promptTarget.y + 13);
      ctx.textAlign = 'left';
    }
  };

  // ========================================================================
  // RENDER SCREEN-SPACE MINIMAP RADAR
  // ========================================================================
  const renderMinimap = (ctx: CanvasRenderingContext2D, p: Player) => {
    const mw = 140;
    const mh = 104;
    const mx = VIEWPORT_WIDTH - mw - 16;
    const my = VIEWPORT_HEIGHT - mh - 16;

    // Minimap Background
    ctx.fillStyle = 'rgba(11, 19, 34, 0.94)';
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 10);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Landmarks on Minimap
    // Monas Base
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(mx + (740 / WORLD_WIDTH) * mw, my + (280 / WORLD_HEIGHT) * mh, 14, 14);

    // Water Fountain
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(mx + (1100 / WORLD_WIDTH) * mw, my + (850 / WORLD_HEIGHT) * mh, 20, 15);

    // Deer Pasture
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(mx + (150 / WORLD_WIDTH) * mw, my + (450 / WORLD_HEIGHT) * mh, 25, 20);

    // Lenggang Jakarta
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(mx + (160 / WORLD_WIDTH) * mw, my + (860 / WORLD_HEIGHT) * mh, 25, 15);

    // Player Blip (Red Pulse)
    const px = mx + (p.x / WORLD_WIDTH) * mw;
    const py = my + (p.y / WORLD_HEIGHT) * mh;
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PETA MEDAN MERDEKA', mx + 8, my + 15);
  };

  // Compass Heading Name Helper
  const getCompassHeading = (deg: number): string => {
    const normalized = ((deg % 360) + 360) % 360;
    if (normalized >= 337.5 || normalized < 22.5) return 'UTARA (0°)';
    if (normalized >= 22.5 && normalized < 67.5) return 'TIMUR LAUT (45°)';
    if (normalized >= 67.5 && normalized < 112.5) return 'TIMUR (90°)';
    if (normalized >= 112.5 && normalized < 157.5) return 'TENGGARA (135°)';
    if (normalized >= 157.5 && normalized < 202.5) return 'SELATAN (180°)';
    if (normalized >= 202.5 && normalized < 247.5) return 'BARAT DAYA (225°)';
    if (normalized >= 247.5 && normalized < 292.5) return 'BARAT (270°)';
    return 'BARAT LAUT (315°)';
  };

  // Pointer & Touch Drag Interaction for Telescope 360 Mode (setPointerCapture ensures no lost drag!)
  const handleTelescopePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch (_) {}
    isTelescopeDragging.current = true;
    telescopeDragStartX.current = e.clientX;
    telescopeDragStartAngle.current = telescopeAngleRef.current;
    setIsAutoRotating(false);
  };

  const handleTelescopePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isTelescopeDragging.current) return;
    const deltaX = e.clientX - telescopeDragStartX.current;
    // Responsive speed: 1px drag = ~0.26 degrees
    const deltaAngle = deltaX * 0.26;
    const newAngle = ((telescopeDragStartAngle.current - deltaAngle) % 360 + 360) % 360;
    telescopeAngleRef.current = newAngle;
    setTelescopeAngle(Math.round(newAngle));
  };

  const handleTelescopePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch (_) {}
    isTelescopeDragging.current = false;
  };

  // Click on skyline canvas to inspect clicked landmark directly
  const handleTelescopeCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = telescopeCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * canvas.height;

    const W = canvas.width;
    const H = canvas.height;
    const centerX = W / 2;
    const FOV = 60;
    const curAngle = telescopeAngleRef.current;

    for (const lm of SKYLINE_LANDMARKS) {
      const diff = ((lm.angle - curAngle + 540) % 360) - 180;
      if (Math.abs(diff) < 30) {
        const pinX = centerX + (diff / (FOV / 2)) * centerX;
        const pinY = H - 240;
        const d = Math.hypot(clickX - pinX, clickY - pinY);
        if (d < 50) {
          playRetroSound('blip');
          setActiveLandmark(lm);
          return;
        }
      }
    }
  };

  // Telescope Panorama 360 Canvas Renderer Loop
  useEffect(() => {
    if (!isTelescopeMode) return;

    const canvas = telescopeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let tick = 0;

    const renderTelescope = () => {
      tick += 1;

      // Continuous keyboard rotation (A / D or Arrow keys)
      if (keysPressed.current['arrowleft'] || keysPressed.current['a']) {
        telescopeAngleRef.current = (telescopeAngleRef.current - 1.2 + 360) % 360;
        if (tick % 6 === 0) setTelescopeAngle(Math.round(telescopeAngleRef.current));
      } else if (keysPressed.current['arrowright'] || keysPressed.current['d']) {
        telescopeAngleRef.current = (telescopeAngleRef.current + 1.2) % 360;
        if (tick % 6 === 0) setTelescopeAngle(Math.round(telescopeAngleRef.current));
      } else if (isAutoRotatingRef.current && !isTelescopeDragging.current) {
        // Continuous smooth auto-rotation tour
        telescopeAngleRef.current = (telescopeAngleRef.current + 0.18) % 360;
        if (tick % 8 === 0) setTelescopeAngle(Math.round(telescopeAngleRef.current));
      }

      const currentAngle = telescopeAngleRef.current;
      const W = canvas.width;
      const H = canvas.height;
      const centerX = W / 2;
      const centerY = H / 2;
      const FOV = 60; // 60 degrees in viewport

      const degToPixel = (deg: number) => {
        const diff = ((deg - currentAngle + 540) % 360) - 180;
        return centerX + (diff / (FOV / 2)) * centerX;
      };

      // 1. Sky Gradient based on heading direction
      const currentNorm = ((currentAngle % 360) + 360) % 360;
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);

      // Interpolate sky colors based on cardinal angles
      if (currentNorm >= 135 && currentNorm <= 225) {
        // South: Twilight megapolitan warm glow
        skyGrad.addColorStop(0, '#0F172A');
        skyGrad.addColorStop(0.4, '#1E293B');
        skyGrad.addColorStop(0.7, '#C2410C');
        skyGrad.addColorStop(1, '#FDE047');
      } else if (currentNorm >= 45 && currentNorm <= 135) {
        // East: Golden morning dawn
        skyGrad.addColorStop(0, '#0F172A');
        skyGrad.addColorStop(0.4, '#1E3A8A');
        skyGrad.addColorStop(0.75, '#D97706');
        skyGrad.addColorStop(1, '#FED7AA');
      } else if (currentNorm >= 225 && currentNorm <= 315) {
        // West: Fiery sunset
        skyGrad.addColorStop(0, '#180B22');
        skyGrad.addColorStop(0.4, '#4A044E');
        skyGrad.addColorStop(0.7, '#991B1B');
        skyGrad.addColorStop(1, '#FBBF24');
      } else {
        // North: Clear oceanic deep azure
        skyGrad.addColorStop(0, '#021B38');
        skyGrad.addColorStop(0.45, '#0369A1');
        skyGrad.addColorStop(0.8, '#38BDF8');
        skyGrad.addColorStop(1, '#BAE6FD');
      }

      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Drifting high clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      for (let c = 0; c < 6; c++) {
        const cloudAngle = (c * 60 + tick * 0.05) % 360;
        const cx = degToPixel(cloudAngle);
        if (cx > -150 && cx < W + 150) {
          ctx.beginPath();
          ctx.ellipse(cx, 100 + (c % 3) * 25, 90, 24, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 40, 95 + (c % 3) * 25, 70, 28, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Far Background Layer: South Mountain (Gunung Salak / Gede) & North Sea (Laut Jawa)
      // Gunung Salak in the South (180°)
      const mtnX = degToPixel(180);
      if (mtnX > -300 && mtnX < W + 300) {
        ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
        ctx.beginPath();
        ctx.moveTo(mtnX - 240, H - 150);
        ctx.lineTo(mtnX - 80, H - 320); // Peak 1
        ctx.lineTo(mtnX - 20, H - 260);
        ctx.lineTo(mtnX + 90, H - 340); // Peak 2 (Gunung Gede)
        ctx.lineTo(mtnX + 260, H - 150);
        ctx.closePath();
        ctx.fill();
      }

      // Laut Jawa & Kepulauan Seribu in the North (0°)
      const seaX = degToPixel(0);
      if (seaX > -350 && seaX < W + 350) {
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(seaX - 350, H - 190, 700, 50);
        // Sea waves
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.5;
        for (let w = 0; w < 8; w++) {
          const wy = H - 180 + w * 5;
          ctx.beginPath();
          ctx.moveTo(seaX - 320, wy);
          ctx.lineTo(seaX + 320, wy);
          ctx.stroke();
        }
        // Island dots
        ctx.fillStyle = '#15803D';
        [-180, -70, 60, 190].forEach(ix => {
          ctx.beginPath();
          ctx.ellipse(seaX + ix, H - 188, 22, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Dense 360° Procedural Skyline Silhouettes
      for (let a = 0; a < 360; a += 4) {
        const sx = degToPixel(a);
        if (sx > -60 && sx < W + 60) {
          const seed = Math.sin(a * 12.9898) * 43758.5453;
          const pseudo = seed - Math.floor(seed);
          const bHeight = 90 + Math.floor(pseudo * 160);
          const bWidth = 24 + Math.floor(pseudo * 18);

          // Facade gradient
          const bGrad = ctx.createLinearGradient(sx, H - bHeight, sx + bWidth, H);
          bGrad.addColorStop(0, '#1E293B');
          bGrad.addColorStop(1, '#0F172A');
          ctx.fillStyle = bGrad;
          ctx.fillRect(sx, H - bHeight, bWidth, bHeight);

          // Antenna spire
          if (pseudo > 0.65) {
            ctx.fillStyle = '#94A3B8';
            ctx.fillRect(sx + bWidth / 2 - 1, H - bHeight - 20, 2, 20);
            if (tick % 40 < 20) {
              ctx.fillStyle = '#EF4444';
              ctx.beginPath();
              ctx.arc(sx + bWidth / 2, H - bHeight - 20, 2.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Illuminated Windows
          ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
          for (let wx = sx + 4; wx < sx + bWidth - 4; wx += 6) {
            for (let wy = H - bHeight + 8; wy < H - 20; wy += 12) {
              const winSeed = Math.sin(wx * 11 + wy * 17);
              if (winSeed > 0.1) {
                ctx.fillRect(wx, wy, 3, 5);
              }
            }
          }
        }
      }

      // 4. Cultural Landmark Custom Architectures
      // A. Sunda Kelapa & Kapal Pinisi (Angle: 5°)
      const skX = degToPixel(5);
      if (skX > -80 && skX < W + 80) {
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.moveTo(skX - 35, H - 150);
        ctx.lineTo(skX + 35, H - 150);
        ctx.lineTo(skX + 22, H - 130);
        ctx.lineTo(skX - 25, H - 130);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#451A03';
        ctx.fillRect(skX - 12, H - 220, 3, 70);
        ctx.fillRect(skX + 14, H - 210, 3, 60);
        ctx.fillStyle = '#FEF3C7';
        ctx.beginPath();
        ctx.moveTo(skX - 10, H - 215);
        ctx.lineTo(skX - 32, H - 165);
        ctx.lineTo(skX - 10, H - 165);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(skX + 16, H - 205);
        ctx.lineTo(skX - 4, H - 165);
        ctx.lineTo(skX + 16, H - 165);
        ctx.closePath();
        ctx.fill();
      }

      // B. Jakarta International Stadium (Angle: 30°)
      const jisX = degToPixel(30);
      if (jisX > -100 && jisX < W + 100) {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.ellipse(jisX, H - 140, 75, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        for (let r = -40; r <= 40; r += 16) {
          ctx.beginPath();
          ctx.moveTo(jisX + r, H - 170);
          ctx.lineTo(jisX + r, H - 110);
          ctx.stroke();
        }
      }

      // C. Masjid Istiqlal Jakarta (Angle: 78°)
      const istX = degToPixel(78);
      if (istX > -90 && istX < W + 90) {
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(istX - 45, H - 180, 90, 70);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.strokeRect(istX - 45, H - 180, 90, 70);
        // Gigantic Silver Dome (45m)
        ctx.fillStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.arc(istX, H - 180, 36, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#FDE047';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Crescent pinnacle
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(istX - 1.5, H - 228, 3, 14);
        ctx.beginPath();
        ctx.arc(istX, H - 230, 4, 0, Math.PI * 2);
        ctx.fill();
        // 66.66m Minaret Tower
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(istX + 48, H - 250, 10, 140);
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(istX + 46, H - 254, 14, 4);
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(istX + 52, H - 264, 2, 10);
      }

      // D. Gereja Katedral Jakarta (Angle: 88°)
      const katX = degToPixel(88);
      if (katX > -80 && katX < W + 80) {
        ctx.fillStyle = '#991B1B';
        ctx.fillRect(katX - 30, H - 170, 60, 60);
        // Central rosette window
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(katX, H - 145, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Twin openwork iron spires (60m)
        ctx.fillStyle = '#475569';
        [-20, 20].forEach(sx => {
          ctx.beginPath();
          ctx.moveTo(katX + sx - 8, H - 170);
          ctx.lineTo(katX + sx, H - 265);
          ctx.lineTo(katX + sx + 8, H - 170);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#FDE047';
          ctx.fillRect(katX + sx - 1, H - 275, 2, 10);
          ctx.fillRect(katX + sx - 4, H - 272, 8, 2);
        });
      }

      // E. Stasiun Kereta Api Gambir (Angle: 115°)
      const gamX = degToPixel(115);
      if (gamX > -80 && gamX < W + 80) {
        ctx.fillStyle = '#475569';
        ctx.fillRect(gamX - 45, H - 150, 90, 45);
        ctx.fillStyle = '#334155';
        ctx.fillRect(gamX - 12, H - 210, 24, 60);
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(gamX, H - 185, 7, 0, Math.PI * 2);
        ctx.fill();
        // Elevated train viaduct
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(gamX - 60, H - 105, 120, 10);
        // Speeding train
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(gamX - 50 + ((tick * 1.5) % 80), H - 118, 48, 12);
        ctx.fillStyle = '#F97316';
        ctx.fillRect(gamX - 50 + ((tick * 1.5) % 80), H - 114, 48, 3);
      }

      // F. Bundaran HI & Patung Selamat Datang (Angle: 180°)
      const hiX = degToPixel(180);
      if (hiX > -100 && hiX < W + 100) {
        // Wisma 46 (Sail skyscraper)
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.moveTo(hiX - 65, H - 120);
        ctx.lineTo(hiX - 65, H - 290);
        ctx.quadraticCurveTo(hiX - 35, H - 290, hiX - 30, H - 120);
        ctx.closePath();
        ctx.fill();
        // Autograph Tower (Tallest building)
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(hiX + 35, H - 330, 36, 220);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1;
        ctx.strokeRect(hiX + 35, H - 330, 36, 220);

        // Circular Water Basin
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.ellipse(hiX, H - 105, 55, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Water Fountain Jet Spray
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        const fountainPulse = Math.sin(tick * 0.2) * 6;
        ctx.beginPath();
        ctx.moveTo(hiX, H - 105);
        ctx.quadraticCurveTo(hiX - 18, H - 145 + fountainPulse, hiX - 30, H - 105);
        ctx.quadraticCurveTo(hiX + 18, H - 145 + fountainPulse, hiX + 30, H - 105);
        ctx.fill();

        // Patung Selamat Datang Pedestal & Figures
        ctx.fillStyle = '#64748B';
        ctx.fillRect(hiX - 6, H - 150, 12, 45);
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(hiX - 3, H - 158, 3.5, 0, Math.PI * 2);
        ctx.arc(hiX + 3, H - 158, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(hiX - 3, H - 154);
        ctx.lineTo(hiX - 10, H - 166);
        ctx.moveTo(hiX + 3, H - 154);
        ctx.lineTo(hiX + 10, H - 166);
        ctx.stroke();
      }

      // G. Museum Nasional Indonesia / Gedung Gajah (Angle: 265°)
      const musX = degToPixel(265);
      if (musX > -80 && musX < W + 80) {
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(musX - 42, H - 150, 84, 45);
        ctx.beginPath();
        ctx.moveTo(musX - 46, H - 150);
        ctx.lineTo(musX, H - 175);
        ctx.lineTo(musX + 46, H - 150);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#94A3B8';
        for (let col = -36; col <= 36; col += 12) {
          ctx.fillRect(musX + col, H - 150, 4, 45);
        }
        // Bronze Elephant Statue
        ctx.fillStyle = '#78350F';
        ctx.fillRect(musX - 8, H - 118, 16, 12);
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.ellipse(musX, H - 124, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(musX + 6, H - 124);
        ctx.lineTo(musX + 11, H - 128);
        ctx.stroke();
      }

      // 5. Interactive Target Pins for Visible Landmarks
      SKYLINE_LANDMARKS.forEach(lm => {
        const diff = ((lm.angle - currentAngle + 540) % 360) - 180;
        if (Math.abs(diff) < 26) {
          const pinX = degToPixel(lm.angle);
          const pinY = H - 240;

          // Target reticle
          const pulse = (Math.sin(tick * 0.1) + 1) * 0.5;
          ctx.strokeStyle = lm.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(pinX, pinY, 18 + pulse * 6, 0, Math.PI * 2);
          ctx.stroke();

          // Reticle ticks
          ctx.beginPath();
          ctx.moveTo(pinX - 26, pinY);
          ctx.lineTo(pinX - 12, pinY);
          ctx.moveTo(pinX + 12, pinY);
          ctx.lineTo(pinX + 26, pinY);
          ctx.moveTo(pinX, pinY - 26);
          ctx.lineTo(pinX, pinY - 12);
          ctx.moveTo(pinX, pinY + 12);
          ctx.lineTo(pinX, pinY + 26);
          ctx.stroke();

          // Card pill above target
          const pillText = `${lm.icon} ${lm.name}`;
          ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
          const textW = ctx.measureText(pillText).width;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.beginPath();
          ctx.roundRect(pinX - textW / 2 - 8, pinY - 42, textW + 16, 24, 8);
          ctx.fill();
          ctx.strokeStyle = lm.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText(pillText, pinX, pinY - 26);
          ctx.fillStyle = lm.color;
          ctx.font = 'bold 9px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(lm.distance, pinX, pinY - 12);
          ctx.textAlign = 'left';
        }
      });

      // 6. Telescope Circular Lens Vignette & Dark Brass Bezel
      const lensRadius = Math.min(W, H) * 0.44;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.arc(centerX, centerY, lensRadius, 0, Math.PI * 2, true);
      ctx.fillStyle = '#080604';
      ctx.fill();

      // Brass Rim Bezel
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(centerX, centerY, lensRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, lensRadius - 4, 0, Math.PI * 2);
      ctx.stroke();

      // Brass Rivets around lens
      for (let r = 0; r < 16; r++) {
        const rAng = (r * Math.PI) / 8;
        const rx = centerX + Math.cos(rAng) * (lensRadius + 14);
        const ry = centerY + Math.sin(rAng) * (lensRadius + 14);
        ctx.fillStyle = '#78350F';
        ctx.beginPath();
        ctx.arc(rx, ry, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(rx - 1, ry - 1, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 7. Center Crosshair Reticle & Rangefinder Rings
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - 40, centerY);
      ctx.lineTo(centerX + 40, centerY);
      ctx.moveTo(centerX, centerY - 40);
      ctx.lineTo(centerX, centerY + 40);
      ctx.stroke();

      [50, 110, 175].forEach((rad, idx) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.beginPath();
        ctx.arc(centerX, centerY, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.font = '8px monospace';
        ctx.fillText(`${idx === 0 ? '500M' : idx === 1 ? '2.0KM' : '5.0KM'}`, centerX + rad + 4, centerY - 2);
      });

      // 8. Compass Ribbon at the top of the lens
      const tapeY = centerY - lensRadius + 28;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(centerX - 160, tapeY - 14, 320, 26);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(centerX - 160, tapeY - 14, 320, 26);

      for (let a = -30; a <= 30; a += 5) {
        const markerDeg = (Math.round(currentAngle) + a + 360) % 360;
        const mx = centerX + (a / 30) * 140;

        ctx.strokeStyle = a === 0 ? '#EF4444' : 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = a % 15 === 0 ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(mx, tapeY - 10);
        ctx.lineTo(mx, a % 15 === 0 ? tapeY + 4 : tapeY - 2);
        ctx.stroke();

        if (markerDeg % 45 === 0) {
          const card =
            markerDeg === 0
              ? 'U'
              : markerDeg === 45
              ? 'TL'
              : markerDeg === 90
              ? 'T'
              : markerDeg === 135
              ? 'TG'
              : markerDeg === 180
              ? 'S'
              : markerDeg === 225
              ? 'BD'
              : markerDeg === 270
              ? 'B'
              : 'BL';
          ctx.fillStyle = '#FDE047';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(card, mx, tapeY + 10);
          ctx.textAlign = 'left';
        }
      }

      // Red Center Pointer Arrow
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(centerX, tapeY + 12);
      ctx.lineTo(centerX - 5, tapeY + 20);
      ctx.lineTo(centerX + 5, tapeY + 20);
      ctx.closePath();
      ctx.fill();

      // 9. Telemetry HUD Text
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`ALTITUDE : 115.0 METER DPL`, centerX - lensRadius + 20, centerY + lensRadius - 30);
      ctx.fillText(`OPTIC    : 360° RESOLUSI TINGGI`, centerX - lensRadius + 20, centerY + lensRadius - 16);
      ctx.textAlign = 'right';
      ctx.fillText(`ARAH: ${getCompassHeading(currentAngle)}`, centerX + lensRadius - 20, centerY + lensRadius - 30);
      ctx.fillText(`KOORDINAT: 6.1754° S, 106.8272° E`, centerX + lensRadius - 20, centerY + lensRadius - 16);
      ctx.textAlign = 'left';

      animId = requestAnimationFrame(renderTelescope);
    };

    animId = requestAnimationFrame(renderTelescope);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isTelescopeMode]);

  // Kerak Telor Wok Heat Meter Oscillation
  useEffect(() => {
    if (!showKerakTelorMinigame || kerakStep !== 3 || !isMeterRunning) return;
    let dir = 1;
    const interval = setInterval(() => {
      setWokHeatMeter((prev) => {
        let next = prev + dir * 3.5;
        if (next >= 94) {
          next = 94;
          dir = -1;
        } else if (next <= 8) {
          next = 8;
          dir = 1;
        }
        return next;
      });
    }, 35);
    return () => clearInterval(interval);
  }, [showKerakTelorMinigame, kerakStep, isMeterRunning]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[3000] w-screen h-screen bg-[#070D18] flex flex-col select-none overflow-hidden animate-in fade-in duration-150">
      {/* ==================================================================== */}
      {/* TOP HUD BAR: HARVEST MOON RETRO TIME, STATUS & INVENTORY BANNER       */}
      {/* ==================================================================== */}
      <div className="h-14 bg-gradient-to-r from-stone-950 via-[#0B1528] to-stone-950 border-b border-amber-400/30 px-4 sm:px-6 flex items-center justify-between shrink-0 text-white z-20">
        {/* Left: Quest Tracker */}
        <div className="flex items-center space-x-3">
          <span className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 text-lg font-black shadow-inner">
            🎮
          </span>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-sm sm:text-base text-amber-300 tracking-wide">
                Petualangan Pusaka Monas
              </span>
              <span className="text-[11px] font-['Plus_Jakarta_Sans'] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase tracking-wider">
                {scene === 'outdoor'
                  ? 'Taman Medan Merdeka 80Ha'
                  : scene === 'indoor_cawan'
                  ? 'Ruang Cawan Museum'
                  : 'Pelataran Puncak 115M'}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] truncate max-w-sm sm:max-w-xl hidden sm:block">
              {questStep === 1 && '🎯 Jelajahi taman, temui Bang Jampang & cicipi kuliner di Lenggang Jakarta.'}
              {questStep === 2 && '🥞 Kerak Telor & Tiket didapat! Pergi ke utara menuju lorong masuk Monas.'}
              {questStep === 3 && '🏛️ Telusuri 51 Diorama & Ruang Kemerdekaan di museum cawan.'}
              {questStep === 4 && '📜 Amati Naskah Asli Proklamasi 1945 di kotak kaca lapis emas.'}
              {questStep === 5 && '🏆 Meluncur dengan lift ke Pelataran Puncak & Lidah Api Emas!'}
            </p>
          </div>
        </div>

        {/* Right: Clock & Kantong Pusaka & Window Controls */}
        <div className="flex items-center space-x-2.5 sm:space-x-3">
          {/* Direct Telescope Launcher at Peak */}
          {scene === 'peak_monas' && (
            <button
              onClick={() => {
                playRetroSound('item');
                setIsTelescopeMode(true);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:brightness-110 text-stone-950 font-['Plus_Jakarta_Sans'] font-extrabold text-xs flex items-center space-x-1.5 cursor-pointer shadow-xl border border-amber-300 active:scale-95 transition-all animate-pulse"
              title="Buka Teropong Observasi 360° Jakarta"
            >
              <span>🔭</span>
              <span>Teropong 360°</span>
            </button>
          )}

          {/* Kamera Saku Petualang Snapshot Button */}
          <button
            onClick={takePhotoSnapshot}
            className="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-300 font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-lg active:scale-95 transition-all"
            title="Ambil Foto Polaroid [C]"
          >
            <Camera className="w-4 h-4 text-sky-400" />
            <span className="hidden md:inline font-semibold">Foto</span>
            <kbd className="hidden lg:inline px-1 py-0.2 rounded bg-black/40 text-[10px] font-mono border border-sky-400/30">C</kbd>
          </button>

          {/* Kantong Pusaka Icon Button (Direct user request: di sebelah kanan jadi icon, no scroll) */}
          <button
            onClick={() => setShowInventoryModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-300 font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center space-x-2 cursor-pointer shadow-lg active:scale-95 transition-all"
            title="Buka Kantong Pusaka"
          >
            <span className="text-base">🎒</span>
            <span className="hidden md:inline font-semibold">Kantong Pusaka</span>
            <span className="w-5 h-5 rounded-full bg-amber-400 text-stone-950 font-black text-[11px] flex items-center justify-center shadow">
              {inventory.length}
            </span>
          </button>

          {/* Interactive Clock & Day-Night Cycler Widget */}
          <button
            onClick={cycleGameTime}
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#050C16] hover:bg-slate-900 border border-amber-400/40 hover:border-amber-400 font-['Plus_Jakarta_Sans'] font-bold text-xs text-amber-300 shadow-inner cursor-pointer transition-all active:scale-95 group"
            title="Klik untuk Mengubah Siklus Waktu (Pagi / Siang / Senja / Malam) [T]"
          >
            <span className="group-hover:rotate-12 transition-transform text-sm">
              {gameTime.period.includes('Pagi') ? '🌅' : gameTime.period.includes('Siang') ? '☀️' : gameTime.period.includes('Senja') ? '🌇' : '🌙'}
            </span>
            <span>{gameTime.period}</span>
            <span className="text-white/40">•</span>
            <span className="text-amber-400 font-extrabold">
              {String(gameTime.hour).padStart(2, '0')}:{String(gameTime.minute).padStart(2, '0')} WIB
            </span>
            <span className="text-[10px] text-amber-400/60 ml-0.5 font-mono group-hover:text-amber-300">↻</span>
          </button>

          {/* Minimap toggle */}
          <button
            onClick={() => setShowMinimap(!showMinimap)}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-amber-400 border border-white/10 hidden sm:flex items-center justify-center cursor-pointer transition-colors"
            title="Toggle Peta Radar"
          >
            <MapPin className="w-4 h-4" />
          </button>

          {/* BGM Chiptune Music Toggle */}
          <button
            onClick={() => {
              setIsBgmEnabled(!isBgmEnabled);
              playRetroSound('blip');
            }}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
              isBgmEnabled && !isMuted
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-400/40'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-500 border-white/10'
            }`}
            title={isBgmEnabled ? 'Matikan Musik Latar Tradisional (BGM) [M]' : 'Nyalakan Musik Latar Tradisional (BGM) [M]'}
          >
            <Music className="w-4 h-4" />
          </button>

          {/* Audio Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-amber-400 border border-white/10 flex items-center justify-center cursor-pointer transition-colors"
            title={isMuted ? 'Nyalakan Audio 8-Bit' : 'Matikan Audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-rose-600/80 hover:bg-rose-500 text-white flex items-center justify-center cursor-pointer transition-colors"
            title="Tutup Petualangan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* GAME SCREEN MAIN STAGE (FULL SCREEN CANVAS WITH AUTO ZOOM)          */}
      {/* ==================================================================== */}
      <div className="relative flex-1 w-full h-full bg-[#050C16] overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={VIEWPORT_WIDTH}
          height={VIEWPORT_HEIGHT}
          className="w-full h-full object-contain shadow-2xl"
        />

        {/* ================================================================ */}
        {/* MODERN RPG DIALOGUE BOX (SPACIOUS, HIGH-LEGIBILITY TYPOGRAPHY)   */}
        {/* ================================================================ */}
        {activeDialogue && (
          <div className="absolute bottom-5 left-4 right-4 sm:left-16 sm:right-16 md:left-24 md:right-24 z-30 animate-in slide-in-from-bottom-4 duration-200">
            <div className="relative rounded-3xl border-2 border-amber-400/90 bg-[#0A1324]/95 backdrop-blur-xl p-5 sm:p-6 shadow-[0_15px_50px_rgba(0,0,0,0.9)] flex items-start gap-4 sm:gap-5 text-white">
              {/* Speaker Avatar Portrait */}
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shrink-0 shadow-inner border-2 border-amber-400/60 bg-gradient-to-b from-slate-800 to-slate-900"
                style={{ borderColor: activeDialogue.avatarColor }}
              >
                {activeDialogue.portrait}
              </div>

              {/* Dialogue Text Content */}
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                  <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-base sm:text-lg text-amber-300 tracking-wide drop-shadow">
                    {activeDialogue.speaker}
                  </span>
                  <span className="text-xs font-['Plus_Jakarta_Sans'] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 border border-emerald-400/40 px-3 py-0.5 rounded-full">
                    {activeDialogue.role}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-['Plus_Jakarta_Sans'] text-slate-100 leading-relaxed font-normal pt-0.5">
                  “{activeDialogue.text}”
                </p>

                {/* Interactive Dialogue Action Options */}
                {activeDialogue.options && activeDialogue.options.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {activeDialogue.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={opt.action}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-extrabold text-xs sm:text-sm flex items-center space-x-2 cursor-pointer shadow-lg active:scale-95 transition-all border border-emerald-300/50"
                      >
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Continue Prompt */}
              <button
                onClick={handleAdvanceDialogue}
                className="self-end px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm flex items-center space-x-2 shrink-0 cursor-pointer shadow-lg active:scale-95 transition-all border border-amber-300/60"
              >
                <span>LANJUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* KANTONG PUSAKA MODAL (FULL POPUP DRAWER)                          */}
        {/* ================================================================ */}
        {showInventoryModal && (
          <div
            onClick={() => setShowInventoryModal(false)}
            className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-[#0B1528] border-2 border-amber-400/60 rounded-3xl p-6 sm:p-7 text-white space-y-5 shadow-2xl relative"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-xl">
                    🎒
                  </div>
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-lg text-amber-300">
                      Kantong Pusaka Petualang
                    </h3>
                    <p className="text-xs text-slate-400 font-['Plus_Jakarta_Sans']">
                      Koleksi artefak, kuliner, dan perlengkapan penjelajahan Monas ({inventory.length} barang)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowInventoryModal(false)}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid of items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
                {inventory.map((item, idx) => {
                  const isKamera = item.includes('Kamera');
                  const isPeta = item.includes('Peta');
                  const isKerak = item.includes('Kerak Telor');
                  const isTiket = item.includes('Tiket');
                  const isSelendang = item.includes('Selendang');
                  const isMedali = item.includes('Medali');
                  const isKoin = item.includes('Koin');
                  const isGiok = item.includes('Giok');
                  const isProklamasi = item.includes('Proklamasi');
                  const isWortel = item.includes('Wortel');
                  const isApel = item.includes('Apel');

                  const icon = isKamera
                    ? '📷'
                    : isPeta
                    ? '🗺️'
                    : isKerak
                    ? '🥞'
                    : isTiket
                    ? '🎫'
                    : isSelendang
                    ? '🍧'
                    : isMedali
                    ? '🥇'
                    : isKoin
                    ? '🪙'
                    : isGiok
                    ? '💎'
                    : isProklamasi
                    ? '📜'
                    : isWortel
                    ? '🥕'
                    : isApel
                    ? '🍎'
                    : '📦';

                  const desc = isKamera
                    ? 'Kamera saku vintage untuk memotret relief peradaban dan lidah api kemerdekaan.'
                    : isPeta
                    ? 'Peta arsip Medan Merdeka 80Ha lengkap dengan panduan lorong bawah tanah.'
                    : isKerak
                    ? 'Kuliner otentik Betawi dengan kelapa sangrai dan telor bebek gurih dari Bang Udin.'
                    : isTiket
                    ? 'Tiket resmi untuk membuka portal gerbang bawah tanah menuju Cawan dan Museum Monas.'
                    : isSelendang
                    ? 'Minuman segar tiga warna pelepas dahaga dari Mpok Siti di Lenggang Jakarta.'
                    : isMedali
                    ? 'Medali kehormatan emas berukir api kemerdekaan dari peti jati Batavia kuno.'
                    : isKoin
                    ? 'Mata uang perak abad ke-18 peninggalan era perdagangan rempah Batavia.'
                    : isGiok
                    ? 'Batu mulia alami lambang kekayaan mineral zamrud khatulistiwa Indonesia.'
                    : isProklamasi
                    ? 'Naskah otentik Proklamasi Kemerdekaan RI 17 Agustus 1945 berstempel resmi.'
                    : isWortel
                    ? 'Wortel segar renyah dari kebun taman Monas, santapan favorit kawanan Rusa Totol.'
                    : isApel
                    ? 'Apel merah manis pemberian kawanan rusa totol sebagai tanda persahabatan sejati.'
                    : 'Dokumen cagar budaya nusantara.';

                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-900/80 border border-amber-400/30 hover:border-amber-400/70 transition-all flex items-start space-x-3.5 group shadow-md"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                        {icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-amber-200 truncate">
                          {item}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed pt-1 font-['Plus_Jakarta_Sans']">
                          {desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer hint & Passport Button */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                <span className="text-xs text-slate-400 font-['Plus_Jakarta_Sans'] text-center sm:text-left">
                  💡 Temui penduduk Betawi di sekitar Monas untuk melengkapi pusakamu!
                </span>
                {onOpenPassport && (
                  <button
                    onClick={() => {
                      setShowInventoryModal(false);
                      onOpenPassport();
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center space-x-1.5 shrink-0 cursor-pointer shadow-md active:scale-95 transition-all"
                  >
                    <span>🛂</span>
                    <span>Buka Paspor Kelana</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PETI HARTA KARUN LOOT REWARD MODAL                               */}
        {/* ================================================================ */}
        {showChestLootModal && (
          <div
            onClick={() => setShowChestLootModal(false)}
            className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in zoom-in-95 duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full bg-gradient-to-b from-[#181109] via-[#231709] to-[#0F0C08] border-2 border-amber-400 rounded-3xl p-6 sm:p-7 text-white space-y-5 shadow-[0_25px_60px_rgba(245,158,11,0.35)] relative text-center"
            >
              {/* Animated Open Chest Sprite */}
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-xl animate-pulse" />
                <img
                  src="/game/assets/chest_open.png"
                  alt="Peti Terbuka"
                  className="w-16 h-16 object-contain image-rendering-pixelated drop-shadow-[0_8px_16px_rgba(251,191,36,0.6)] animate-bounce"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>

              <div>
                <span className="text-xs font-['Plus_Jakarta_Sans'] font-extrabold uppercase tracking-widest text-amber-400">
                  HARTA KARUN PUSAKA DITEMUKAN!
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-black text-amber-200 pt-1">
                  Peti Kayu Jati Batavia Abad ke-18
                </h3>
                <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] pt-1">
                  Peti pusaka jati Jepara berukir sulur flora tempo doeloe berhasil dibuka. Berikut koleksi pusaka berharga yang kamu peroleh:
                </p>
              </div>

              {/* Loot Grid */}
              <div className="space-y-2.5 text-left">
                <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-400/40 flex items-center space-x-3.5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0">
                    <img
                      src="/game/assets/loot01.png"
                      alt="Medali Emas"
                      className="w-7 h-7 object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-amber-200">
                        Medali Emas Pusaka Monas
                      </span>
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full font-bold">
                        Pusaka Luhur
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] leading-relaxed pt-0.5">
                      Medali kehormatan emas berukir lambang kobaran api kemerdekaan, simbol jiwa patriotisme dan cinta budaya bangsa.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-400/40 flex items-center space-x-3.5 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shrink-0">
                    <img
                      src="/game/assets/loot02.png"
                      alt="Koin Kuno VOC"
                      className="w-7 h-7 object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-amber-200">
                        Koin Kuno Batavia VOC 1745
                      </span>
                      <span className="text-[10px] bg-sky-400/20 text-sky-300 px-2 py-0.5 rounded-full font-bold">
                        Numismatik Kuno
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] leading-relaxed pt-0.5">
                      Mata uang perak Hindia Belanda era Batavia tempo doeloe, saksi bisu pelayaran jalur rempah maritim Nusantara.
                    </p>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowChestLootModal(false)}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
              >
                🎒 Simpan ke Kantong Pusaka & Lanjutkan
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* NASKAH ASLI PROKLAMASI 1945: AGED PARCHMENT PAPER MODAL          */}
        {/* ================================================================ */}
        {showProklamasiModal && (
          <div
            onClick={() => setShowProklamasiModal(false)}
            className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full bg-[#1A120B] border-2 border-amber-600/70 rounded-3xl p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.9)] space-y-4 relative my-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-amber-800/40 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl">
                    📜
                  </div>
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-base sm:text-lg text-amber-300">
                      Naskah Pusaka Proklamasi Kemerdekaan RI 1945
                    </h3>
                    <p className="text-xs text-amber-200/60 font-['Plus_Jakarta_Sans']">
                      Arsip Nasional Republik Indonesia • Cagar Budaya Peringkat Nasional
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                    setIsPlayingSpeech(false);
                    setShowProklamasiModal(false);
                  }}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tabs Switcher */}
              <div className="grid grid-cols-2 gap-2 bg-[#0C0804] p-1.5 rounded-2xl border border-amber-900/50">
                <button
                  onClick={() => setProklamasiTab('typewriter')}
                  className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-['Plus_Jakarta_Sans'] font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                    proklamasiTab === 'typewriter'
                      ? 'bg-amber-400 text-stone-950 shadow-md'
                      : 'text-amber-300/70 hover:text-amber-200 hover:bg-white/5'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Naskah Otentik Ketikan Sayuti Melik</span>
                </button>
                <button
                  onClick={() => setProklamasiTab('handwritten')}
                  className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-['Plus_Jakarta_Sans'] font-bold transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                    proklamasiTab === 'handwritten'
                      ? 'bg-amber-400 text-stone-950 shadow-md'
                      : 'text-amber-300/70 hover:text-amber-200 hover:bg-white/5'
                  }`}
                >
                  <span>✍️</span>
                  <span>Draft Tulisan Tangan Asli Bung Karno</span>
                </button>
              </div>

              {/* Historical Voice Narration Player (Ir. Soekarno 17 Agustus 1945) */}
              <div className="bg-[#0E0904] border border-amber-600/40 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={toggleProklamasiSpeech}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer shadow-lg active:scale-95 ${
                      isPlayingSpeech
                        ? 'bg-red-600 hover:bg-red-500 text-white animate-pulse'
                        : 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-black'
                    }`}
                    title={isPlayingSpeech ? 'Hentikan Audio' : 'Dengarkan Pembacaan Naskah Proklamasi'}
                  >
                    {isPlayingSpeech ? '⏹️' : '🎙️'}
                  </button>
                  <div>
                    <div className="text-xs font-['Plus_Jakarta_Sans'] font-extrabold text-amber-300 flex items-center space-x-2">
                      <span>{isPlayingSpeech ? 'Sedang Membacakan Proklamasi...' : 'Dengarkan Pembacaan Naskah Proklamasi'}</span>
                      {isPlayingSpeech && (
                        <span className="flex space-x-0.5 items-end h-3.5">
                          <span className="w-1 bg-amber-400 h-2 animate-bounce" />
                          <span className="w-1 bg-amber-400 h-3.5 animate-bounce delay-75" />
                          <span className="w-1 bg-amber-400 h-1.5 animate-bounce delay-150" />
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-amber-200/70 font-['Plus_Jakarta_Sans']">
                      Narasi orisinal Bung Karno • Siaran Radio Gelombang Pendek Hosokanu Kyoku 1945
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center space-x-1.5 font-mono text-[10px] text-amber-400/90 bg-black/60 px-2.5 py-1.5 rounded-lg border border-amber-500/30">
                  <span>📻 17 AGUSTUS 1945</span>
                  <span>•</span>
                  <span>10:00 WIB</span>
                </div>
              </div>

              {/* Authentic Aged Sepia Parchment Paper Container */}
              <div className="relative rounded-2xl p-6 sm:p-8 bg-[#FBF6E9] text-[#29180C] shadow-2xl border-4 border-[#8B5A2B]/40 overflow-hidden font-serif">
                {/* Vintage Paper Texture & Creases Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-25"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 50% 50%, rgba(180, 83, 9, 0.15) 0%, rgba(120, 53, 15, 0.45) 100%)'
                  }}
                />
                {/* Horizontal fold crease */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-amber-900/10 pointer-events-none" />

                {/* Red Official State Stamp */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 border-2 border-red-700 text-red-700 rounded-full w-20 h-20 flex flex-col items-center justify-center text-center p-1 font-sans rotate-[-12deg] opacity-80 pointer-events-none select-none">
                  <div className="text-[7px] font-black uppercase tracking-widest">REPUBLIK</div>
                  <div className="text-[9px] font-black tracking-tight border-y border-red-700/60 my-0.5 w-full">
                    INDONESIA
                  </div>
                  <div className="text-[6px] font-bold">17 AGUSTUS 1945</div>
                </div>

                {proklamasiTab === 'typewriter' ? (
                  /* TYPEWRITER AUTHENTIC MANUSCRIPT (Sayuti Melik) */
                  <div className="relative z-10 space-y-5 font-mono">
                    <div className="text-center">
                      <h2 className="text-xl sm:text-2xl font-black tracking-[0.25em] text-[#22170D]">
                        P R O K L A M A S I
                      </h2>
                    </div>

                    <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-[#2B1B10] font-semibold text-justify tracking-wide pt-2">
                      <p className="indent-8">
                        Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia.
                      </p>
                      <p className="indent-8">
                        Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara seksama dan dalam tempo jang sesingkat-singkatnja.
                      </p>
                    </div>

                    {/* Signatures & Place */}
                    <div className="pt-6 flex justify-end">
                      <div className="text-center space-y-1 text-xs sm:text-sm text-[#2B1B10]">
                        <p className="tracking-wide">Djakarta, hari 17 boelan 8 tahoen '05</p>
                        <p className="font-bold text-[11px] uppercase tracking-wider text-[#78350F]">
                          Atas nama bangsa Indonesia.
                        </p>
                        <div className="pt-3 font-serif italic text-base sm:text-lg text-[#1C1109] font-black">
                          Soekarno / Hatta.
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* HANDWRITTEN DRAFT (Klad Bung Karno with Historical Strikethroughs) */
                  <div className="relative z-10 space-y-4 font-serif">
                    <div className="text-center border-b border-amber-900/20 pb-2">
                      <h2 className="text-xl sm:text-2xl italic font-black text-[#371E0B]">
                        Proklamasi (Draft Klad)
                      </h2>
                      <span className="text-[11px] font-sans text-amber-800 font-semibold">
                        Ditulis tangan langsung oleh Ir. Soekarno di Jl. Imam Bonjol No. 1
                      </span>
                    </div>

                    <div className="space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#2A1808] italic text-justify pt-1">
                      <p className="indent-6">
                        Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia.
                      </p>
                      <p className="indent-6">
                        Hal2 jang mengenai pemindahan kekoeasaan d-l-l, diselenggarakan dengan tjara seksama dan dalam{' '}
                        <span className="line-through decoration-red-700 decoration-2 text-stone-500 font-normal">
                          tempoh
                        </span>{' '}
                        <span className="font-bold underline decoration-amber-800">tempo</span> jang sesingkat-singkatnja.
                      </p>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <div className="text-right space-y-1 text-xs text-[#2A1808] italic">
                        <p>Djakarta, 17 - 8 - '05</p>
                        <p className="line-through decoration-red-700 decoration-1 text-stone-500">
                          wakil2 bangsa Indonesia
                        </p>
                        <p className="font-bold">Atas nama bangsa Indonesia</p>
                        <p className="text-base font-black pt-1">Soekarno / Hatta</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Historical Context Callout */}
              <div className="p-3.5 rounded-2xl bg-[#261A11] border border-amber-700/40 text-xs text-amber-200/90 space-y-1.5 font-['Plus_Jakarta_Sans']">
                <div className="flex items-center space-x-2 text-amber-300 font-bold">
                  <span>💡</span>
                  <span>Catatan Sejarah Penting:</span>
                </div>
                <p className="leading-relaxed text-[11.5px] text-slate-300">
                  {proklamasiTab === 'typewriter'
                    ? "Tahun '05 merupakan singkatan kalender Jepang Kōki 2605 (bertepatan tahun 1945 Masehi). Mesin tik buatan Jerman dipinjam Sayuti Melik dari kantor perwakilan Angkatan Laut Jerman Kriegsmarine di Batavia karena rumah Maeda hanya memiliki mesin tik bertulisan kanji."
                    : "Setelah naskah diketik oleh Sayuti Melik, draft asli tulisan tangan Bung Karno ini sempat terbuang ke tempat sampah. Wartawan pejuang B.M. Diah memungut dan menyimpannya rapi di buku catatannya selama 47 tahun hingga diserahkan kepada negara pada tahun 1992!"}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => {
                  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                  setIsPlayingSpeech(false);
                  setShowProklamasiModal(false);
                }}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
              >
                Tutup Dokumen Sejarah
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MODE OBSERVASI TEROPONG PANORAMA 360° PUNCAK MONAS (115M)         */}
        {/* ================================================================ */}
        {isTelescopeMode && (
          <div className="absolute inset-0 z-50 bg-[#060A12] flex flex-col select-none animate-in fade-in duration-200">
            {/* Top Telescope HUD */}
            <div className="h-14 bg-gradient-to-r from-stone-950 via-[#130E07] to-stone-950 border-b border-amber-500/40 px-4 sm:px-6 flex items-center justify-between shrink-0 text-white z-20">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-400 text-lg shadow-inner">
                  🔭
                </div>
                <div>
                  <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-sm sm:text-base text-amber-300">
                    Teropong Observasi 360° Pelataran Puncak Monas
                  </h3>
                  <div className="flex items-center space-x-2 text-xs text-slate-300 font-['Plus_Jakarta_Sans']">
                    <span>Elevasi: 115m dpl</span>
                    <span>•</span>
                    <span className="text-amber-400 font-bold">{getCompassHeading(telescopeAngle)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                {/* Auto Rotate Toggle Button */}
                <button
                  onClick={() => setIsAutoRotating(prev => !prev)}
                  className={`px-3 py-1.5 rounded-xl font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-md transition-all ${
                    isAutoRotating
                      ? 'bg-amber-400 text-stone-950 shadow-amber-400/50'
                      : 'bg-white/10 hover:bg-white/20 text-amber-300 border border-white/10'
                  }`}
                  title="Nyalakan / Matikan Putar Otomatis 360°"
                >
                  <RotateCcw className={`w-3.5 h-3.5 ${isAutoRotating ? 'animate-spin' : ''}`} />
                  <span>{isAutoRotating ? 'Auto-Rotate ON' : 'Putar Otomatis 360°'}</span>
                </button>

                <button
                  onClick={() => setIsTelescopeMode(false)}
                  className="px-3.5 py-1.5 rounded-xl bg-rose-600/80 hover:bg-rose-500 text-white font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center space-x-1.5 cursor-pointer shadow-lg transition-all"
                >
                  <X className="w-4 h-4" />
                  <span>Kembali ke Pelataran [ESC]</span>
                </button>
              </div>
            </div>

            {/* Telescope Main Viewport Stage */}
            <div className="relative flex-1 w-full h-full bg-black overflow-hidden flex items-center justify-center">
              <canvas
                ref={telescopeCanvasRef}
                width={960}
                height={540}
                onPointerDown={handleTelescopePointerDown}
                onPointerMove={handleTelescopePointerMove}
                onPointerUp={handleTelescopePointerUp}
                onClick={handleTelescopeCanvasClick}
                className="w-full h-full object-contain cursor-grab active:cursor-grabbing touch-none select-none"
              />

              {/* Floating Left Rotation Arrow Button */}
              <button
                onPointerDown={() => {
                  keysPressed.current['arrowleft'] = true;
                  setIsAutoRotating(false);
                }}
                onPointerUp={() => { keysPressed.current['arrowleft'] = false; }}
                onPointerLeave={() => { keysPressed.current['arrowleft'] = false; }}
                onClick={() => {
                  telescopeAngleRef.current = (telescopeAngleRef.current - 15 + 360) % 360;
                  setTelescopeAngle(Math.round(telescopeAngleRef.current));
                  setIsAutoRotating(false);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-20 rounded-2xl bg-black/75 hover:bg-black/90 text-amber-300 hover:text-amber-200 border-2 border-amber-400/50 flex flex-col items-center justify-center space-y-1 shadow-2xl active:scale-95 cursor-pointer backdrop-blur-md"
                title="Tahan atau Klik untuk Putar Kiri [A / ◄]"
              >
                <span className="text-xl font-black">◄</span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider">Kiri</span>
              </button>

              {/* Floating Right Rotation Arrow Button */}
              <button
                onPointerDown={() => {
                  keysPressed.current['arrowright'] = true;
                  setIsAutoRotating(false);
                }}
                onPointerUp={() => { keysPressed.current['arrowright'] = false; }}
                onPointerLeave={() => { keysPressed.current['arrowright'] = false; }}
                onClick={() => {
                  telescopeAngleRef.current = (telescopeAngleRef.current + 15) % 360;
                  setTelescopeAngle(Math.round(telescopeAngleRef.current));
                  setIsAutoRotating(false);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-20 rounded-2xl bg-black/75 hover:bg-black/90 text-amber-300 hover:text-amber-200 border-2 border-amber-400/50 flex flex-col items-center justify-center space-y-1 shadow-2xl active:scale-95 cursor-pointer backdrop-blur-md"
                title="Tahan atau Klik untuk Putar Kanan [D / ►]"
              >
                <span className="text-xl font-black">►</span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider">Kanan</span>
              </button>

              {/* Drag Hint Overlay */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-['Plus_Jakarta_Sans'] text-amber-300 font-semibold pointer-events-none flex items-center space-x-2 shadow-lg">
                <span>👈</span>
                <span>Tahan & Geser Kiri / Kanan atau Gunakan Tombol Panah 360°</span>
                <span>👉</span>
              </div>

              {/* Active Landmark Detail Cultural Lore Card */}
              {activeLandmark && (
                <div className="absolute bottom-20 left-4 right-4 sm:left-16 sm:right-16 md:left-24 md:right-24 z-30 animate-in slide-in-from-bottom-4 duration-200">
                  <div className="rounded-3xl border-2 border-amber-400/90 bg-[#0A1324]/95 backdrop-blur-xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.95)] text-white space-y-3 relative">
                    <div className="flex items-start justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner border"
                          style={{ borderColor: activeLandmark.color, backgroundColor: `${activeLandmark.color}20` }}
                        >
                          {activeLandmark.icon}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-['Plus_Jakarta_Sans'] font-extrabold text-base sm:text-lg text-white">
                              {activeLandmark.name}
                            </h4>
                            <span
                              className="text-[10px] font-['Plus_Jakarta_Sans'] font-bold px-2 py-0.5 rounded-full uppercase"
                              style={{ backgroundColor: `${activeLandmark.color}25`, color: activeLandmark.color }}
                            >
                              {activeLandmark.distance}
                            </span>
                          </div>
                          <p className="text-xs text-amber-300 font-['Plus_Jakarta_Sans'] font-medium">
                            {activeLandmark.category}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveLandmark(null)}
                        className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-200 font-['Plus_Jakarta_Sans'] leading-relaxed">
                      {activeLandmark.description}
                    </p>

                    <div className="p-3 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200 font-['Plus_Jakarta_Sans'] flex items-start space-x-2">
                      <span className="text-sm">🌟</span>
                      <p className="leading-relaxed">
                        <strong className="text-amber-300">Fakta Menarik: </strong>
                        {activeLandmark.fact}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Telescope Control Bar */}
            <div className="bg-[#0B1528] border-t border-amber-500/30 px-4 py-3 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
              {/* Quick Jump Landmark Chips */}
              <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
                <span className="text-[11px] font-['Plus_Jakarta_Sans'] text-slate-400 uppercase font-bold shrink-0">
                  Sorot Cepat:
                </span>
                {SKYLINE_LANDMARKS.map((lm) => (
                  <button
                    key={lm.id}
                    onClick={() => {
                      telescopeAngleRef.current = lm.angle;
                      setTelescopeAngle(lm.angle);
                      setActiveLandmark(lm);
                      setIsAutoRotating(false);
                      playRetroSound('blip');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-['Plus_Jakarta_Sans'] font-bold flex items-center space-x-1.5 shrink-0 transition-all cursor-pointer ${
                      activeLandmark?.id === lm.id
                        ? 'bg-amber-400 text-stone-950 shadow-md'
                        : 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-white/10'
                    }`}
                  >
                    <span>{lm.icon}</span>
                    <span>{lm.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              {/* Slider & Fine Tune Controls */}
              <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
                <button
                  onClick={() => {
                    telescopeAngleRef.current = (telescopeAngleRef.current - 15 + 360) % 360;
                    setTelescopeAngle(Math.round(telescopeAngleRef.current));
                    setIsAutoRotating(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-white/10 text-xs font-['Plus_Jakarta_Sans'] font-bold cursor-pointer transition-colors"
                >
                  ◄ 15°
                </button>
                <div className="flex items-center space-x-2">
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={Math.round(telescopeAngle)}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      telescopeAngleRef.current = val;
                      setTelescopeAngle(val);
                      setIsAutoRotating(false);
                    }}
                    className="w-28 sm:w-36 accent-amber-400 cursor-pointer"
                  />
                  <span className="font-mono text-xs font-bold text-amber-300 w-12 text-right">
                    {Math.round(telescopeAngle)}°
                  </span>
                </div>
                <button
                  onClick={() => {
                    telescopeAngleRef.current = (telescopeAngleRef.current + 15) % 360;
                    setTelescopeAngle(Math.round(telescopeAngleRef.current));
                    setIsAutoRotating(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-white/10 text-xs font-['Plus_Jakarta_Sans'] font-bold cursor-pointer transition-colors"
                >
                  15° ►
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* HISTORICAL HERITAGE INSPECTION MODAL                            */}
        {/* ================================================================ */}
        {inspectedHeritage && (
          <div
            onClick={() => setInspectedHeritage(null)}
            className="absolute inset-0 z-40 bg-black/85 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-150"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full bg-[#0D182A] border-2 border-amber-400/60 rounded-3xl p-6 sm:p-7 text-white space-y-4 shadow-2xl relative"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-lg text-amber-300">
                    {inspectedHeritage.title}
                  </h3>
                </div>
                <button
                  onClick={() => setInspectedHeritage(null)}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {inspectedHeritage.imageUrl && (
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                  <img
                    src={inspectedHeritage.imageUrl}
                    alt={inspectedHeritage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-sm text-slate-200 font-['Plus_Jakarta_Sans'] leading-relaxed">
                {inspectedHeritage.description}
              </p>

              {inspectedHeritage.quote && (
                <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-xs sm:text-sm font-serif italic text-amber-200 leading-relaxed">
                  "{inspectedHeritage.quote}"
                </div>
              )}

              <button
                onClick={() => setInspectedHeritage(null)}
                className="w-full h-11 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
              >
                Tutup & Lanjutkan Petualangan
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* WAROENG KERAK TELOR INTERACTIVE COOKING MINIGAME MODAL           */}
        {/* ================================================================ */}
        {showKerakTelorMinigame && (
          <div
            onClick={() => setShowKerakTelorMinigame(false)}
            className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in zoom-in-95 duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-xl w-full bg-gradient-to-b from-[#1C130B] via-[#2A1808] to-[#120B05] border-2 border-amber-500 rounded-3xl p-6 sm:p-7 text-white space-y-5 shadow-[0_25px_60px_rgba(245,158,11,0.35)] relative"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-2xl shadow-inner">
                    🍳
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-lg text-amber-300">
                        Waroeng Kerak Telor Bang Udin
                      </h3>
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded-full font-bold uppercase">
                        Tahap {kerakStep} / 4
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans']">
                      Warisan Kuliner Legendaris Betawi Tempo Doeloe
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowKerakTelorMinigame(false)}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Minigame Content based on kerakStep */}
              {kerakStep === 1 && (
                <div className="space-y-4 text-center">
                  <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-950/60 border-2 border-amber-500/40 flex items-center justify-center text-5xl shadow-lg">
                    🍚
                  </div>
                  <div>
                    <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-amber-200">
                      Langkah 1: Racik Bahan Utama
                    </h4>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] max-w-md mx-auto pt-1 leading-relaxed">
                      Siapkan beras ketan putih yang telah direndam semalaman, lalu pecahkan sebutir telur bebek segar langsung ke wajan cekung tanpa minyak!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      playRetroSound('sizzle');
                      setKerakStep(2);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
                  >
                    🥣 Tuang Ketan Putih & Pecahkan Telur Bebek
                  </button>
                </div>
              )}

              {kerakStep === 2 && (
                <div className="space-y-4 text-center">
                  <div className="w-24 h-24 mx-auto rounded-3xl bg-amber-950/60 border-2 border-amber-500/40 flex items-center justify-center text-5xl shadow-lg">
                    🧂
                  </div>
                  <div>
                    <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-amber-200">
                      Langkah 2: Bumbui Rempah Khas Betawi
                    </h4>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] max-w-md mx-auto pt-1 leading-relaxed">
                      Taburkan ebi sangrai halus asal Cirebon, cabai merah, lada, garam, dan serundeng kelapa sangrai aroma harum gurih ke dalam adonan ketan!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      playRetroSound('blip');
                      setKerakStep(3);
                      setIsMeterRunning(true);
                      setWokHeatMeter(50);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
                  >
                    ✨ Taburkan Ebi Sangrai & Serundeng Gurih
                  </button>
                </div>
              )}

              {kerakStep === 3 && (
                <div className="space-y-4 text-center">
                  <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-red-600/20 blur-xl animate-pulse" />
                    <div
                      className={`text-6xl transition-transform duration-300 ${
                        isWokFlipped ? 'rotate-180 scale-110' : ''
                      }`}
                    >
                      🥘
                    </div>
                  </div>
                  <div>
                    <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-amber-200">
                      Langkah 3: Balik Wajan ke Bara Anglo Arang Batok!
                    </h4>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] max-w-md mx-auto pt-1 leading-relaxed">
                      Teknik sakti khas Betawi: balik wajan menghadap ke bawah langsung ke bara arang batok kelapa saat indikator panas berada di zona hijau!
                    </p>
                  </div>

                  {/* Heat Timing Meter */}
                  <div className="space-y-1.5 p-3 rounded-2xl bg-black/60 border border-amber-500/40">
                    <div className="flex justify-between text-[11px] font-['Plus_Jakarta_Sans'] font-bold px-1">
                      <span className="text-slate-400">Kurang Panas</span>
                      <span className="text-emerald-400 animate-pulse">🔥 ZONA GURIH OPTIMAL (55% - 85%) 🔥</span>
                      <span className="text-rose-400">Gosong</span>
                    </div>
                    <div className="relative h-6 bg-slate-800 rounded-full overflow-hidden border border-white/20">
                      {/* Sweet Spot Target Zone */}
                      <div className="absolute top-0 bottom-0 left-[55%] right-[15%] bg-emerald-500/40 border-x-2 border-emerald-400" />
                      {/* Active Meter Needle */}
                      <div
                        className="absolute top-0 bottom-0 w-2.5 bg-amber-300 shadow-[0_0_10px_#FCD34D] transition-all"
                        style={{ left: `${wokHeatMeter}%` }}
                      />
                    </div>
                    <div className="text-[11px] font-mono text-amber-300 font-bold">
                      Tingkat Panas Bara: {Math.round(wokHeatMeter)}%
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsMeterRunning(false);
                      setIsWokFlipped(true);
                      playRetroSound('sizzle');

                      // Calculate score based on wokHeatMeter
                      let score = 1;
                      if (wokHeatMeter >= 55 && wokHeatMeter <= 85) {
                        score = 3;
                      } else if ((wokHeatMeter >= 40 && wokHeatMeter < 55) || (wokHeatMeter > 85 && wokHeatMeter <= 92)) {
                        score = 2;
                      }
                      setCookingScore(score);

                      setTimeout(() => {
                        playRetroSound('fanfare');
                        setKerakStep(4);
                        // Add items to inventory & restore stamina
                        setInventory((prev) => {
                          const updated = [...prev];
                          if (!updated.includes('Kerak Telor Betawi')) updated.push('Kerak Telor Betawi');
                          if (!updated.includes('Tiket Cawan Monas')) updated.push('Tiket Cawan Monas');
                          if (!updated.includes('Tiket Masuk Cawan Monas')) updated.push('Tiket Masuk Cawan Monas');
                          return updated;
                        });
                        setStamina(100);
                        if (onUnlockStamp) {
                          onUnlockStamp({
                            id: 'STAMP-KERAK-TELOR',
                            item_id: 'KULINER-KERAK-TELOR',
                            item_name: 'Kerak Telor Betawi Bang Udin',
                            province: 'DKI Jakarta',
                            category: 'kuliner',
                            stamp_color: '#EA580C',
                            unlocked_at: new Date().toISOString(),
                            icon: '🍳'
                          });
                        }
                        if (questStep === 1) setQuestStep(2);
                      }, 750);
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-amber-400 hover:brightness-110 text-stone-950 font-['Plus_Jakarta_Sans'] font-extrabold text-sm cursor-pointer shadow-lg active:scale-95 transition-all uppercase tracking-wider"
                  >
                    🔥 BALIK WAJAN KE BARA ARANG SEKARANG! 🔥
                  </button>
                </div>
              )}

              {kerakStep === 4 && (
                <div className="space-y-4 text-center">
                  <div className="text-6xl animate-bounce">🥞</div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center space-x-1 text-2xl text-amber-400">
                      {'⭐'.repeat(cookingScore)}
                      {'☆'.repeat(3 - cookingScore)}
                    </div>
                    <h4 className="font-['Plus_Jakarta_Sans'] font-extrabold text-lg text-amber-300">
                      {cookingScore === 3
                        ? 'Kerak Telor Matang Sempurna! Harum Gurih Berkerak Emas!'
                        : cookingScore === 2
                        ? 'Kerak Telor Lezat & Renyah Memikat Selera!'
                        : 'Kerak Telor Matang Eksotis dengan Aroma Arang Tradisional!'}
                    </h4>
                    <p className="text-xs text-slate-300 font-['Plus_Jakarta_Sans'] max-w-md mx-auto pt-1 leading-relaxed">
                      Bang Udin terkesima dengan kelihaianmu memanggang kerak telor! Sebagai tanda apresiasi, Bang Udin memberikan Kerak Telor Betawi hangat dan Tiket Masuk Cawan Monas!
                    </p>
                  </div>

                  {/* Rewards received banner */}
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center space-x-2">
                      <span className="text-xl">🥞</span>
                      <div>
                        <div className="text-xs font-bold text-amber-200">Kerak Telor Betawi</div>
                        <div className="text-[10px] text-slate-300">Stamina +100 (Penuh)</div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center space-x-2">
                      <span className="text-xl">🎫</span>
                      <div>
                        <div className="text-xs font-bold text-amber-200">Tiket Cawan Monas</div>
                        <div className="text-[10px] text-slate-300">Akses Pintu Masuk Monas</div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowKerakTelorMinigame(false)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-sm cursor-pointer shadow-lg active:scale-95 transition-all"
                  >
                    🎒 Simpan ke Kantong Pusaka & Lanjutkan
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* VINTAGE POLAROID CAMERA SNAPSHOT CARD MODAL                       */}
        {/* ================================================================ */}
        {isCameraMode && capturedPhotoUrl && (
          <div
            onClick={() => setIsCameraMode(false)}
            className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in zoom-in-95 duration-200 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full bg-[#111827] border-2 border-sky-400/60 rounded-3xl p-5 sm:p-6 text-white space-y-4 shadow-2xl relative my-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-xl text-sky-400">
                    📷
                  </div>
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-base sm:text-lg text-sky-300">
                      Kamera Saku Petualang Monas
                    </h3>
                    <p className="text-xs text-slate-400 font-['Plus_Jakarta_Sans']">
                      Jepretan Kenangan Otentik Kawasan Monas
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCameraMode(false)}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Filter Switcher Tabs */}
              <div className="grid grid-cols-3 gap-2 bg-slate-900 p-1.5 rounded-2xl border border-white/10 text-xs font-['Plus_Jakarta_Sans'] font-bold">
                <button
                  onClick={() => setPhotoFilter('vintage')}
                  className={`py-1.5 rounded-xl transition-all cursor-pointer ${
                    photoFilter === 'vintage' ? 'bg-amber-400 text-stone-950 shadow' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Kodachrome
                </button>
                <button
                  onClick={() => setPhotoFilter('sepia')}
                  className={`py-1.5 rounded-xl transition-all cursor-pointer ${
                    photoFilter === 'sepia' ? 'bg-amber-400 text-stone-950 shadow' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Sepia 1945
                </button>
                <button
                  onClick={() => setPhotoFilter('vibrant')}
                  className={`py-1.5 rounded-xl transition-all cursor-pointer ${
                    photoFilter === 'vibrant' ? 'bg-amber-400 text-stone-950 shadow' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Warna Alami
                </button>
              </div>

              {/* Realistic Polaroid Photo Frame */}
              <div className="bg-[#FAF8F5] p-3 sm:p-4 rounded-2xl shadow-2xl text-stone-900 space-y-3 border-4 border-[#E5E0D8]">
                {/* Photo Viewport with applied CSS filter */}
                <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-black border border-stone-300">
                  <img
                    src={capturedPhotoUrl}
                    alt="Monas Snapshot"
                    className="w-full h-full object-cover transition-all duration-300"
                    style={{
                      filter:
                        photoFilter === 'vintage'
                          ? 'sepia(0.35) contrast(1.15) brightness(1.05) saturate(1.2)'
                          : photoFilter === 'sepia'
                          ? 'sepia(0.9) contrast(1.2) brightness(0.88)'
                          : 'none'
                    }}
                  />
                  {/* Watermark in corner */}
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-[9px] font-mono text-white/80">
                    BUDAYAGO • JAKARTA
                  </div>
                </div>

                {/* Polaroid Caption bottom border (Handwritten feel) */}
                <div className="pt-1 text-center font-serif">
                  <div className="text-sm font-black italic tracking-wide text-stone-800">
                    "Kelana Monumen Nasional — Waktu {gameTime.period}"
                  </div>
                  <div className="text-[11px] font-sans text-stone-500 font-medium pt-0.5">
                    Jakarta Pusat • {String(gameTime.hour).padStart(2, '0')}:{String(gameTime.minute).padStart(2, '0')} WIB • 17 Agustus 1961 - 2026
                  </div>
                </div>
              </div>

              {/* Download & Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={capturedPhotoUrl}
                  download={`Monas-Adventure-${gameTime.period}-${Date.now()}.png`}
                  className="h-11 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-lg active:scale-95 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Foto PNG</span>
                </a>
                <button
                  onClick={() => setIsCameraMode(false)}
                  className="h-11 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-['Plus_Jakarta_Sans'] font-bold text-xs cursor-pointer border border-white/10 active:scale-95 transition-all"
                >
                  Kembali Menjelajah
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* VICTORY CELEBRATION MODAL                                        */}
        {/* ================================================================ */}
        {isVictory && (
          <div className="absolute inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-md animate-in zoom-in-95 duration-200">
            <div className="max-w-md w-full bg-gradient-to-b from-[#0F1E36] to-[#0A1322] border-2 border-amber-400 rounded-3xl p-6 sm:p-7 text-center text-white space-y-4 shadow-[0_25px_60px_rgba(245,158,11,0.25)]">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center text-3xl shadow-lg shadow-amber-400/30 animate-bounce">
                🏆
              </div>
              <div className="space-y-1">
                <span className="text-xs font-['Plus_Jakarta_Sans'] font-extrabold uppercase tracking-widest text-amber-400">
                  MISI OPEN WORLD SELESAI
                </span>
                <h2 className="text-2xl font-serif font-black text-white">
                  Gelar Penjelajah Monas
                </h2>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed font-['Plus_Jakarta_Sans']">
                Selamat! Kamu telah menjelajahi seluruh kawasan akbar Monas: dari gerbang selatan,
                Lenggang Jakarta, Taman Rusa Totol, Air Mancur Menari, Museum Sejarah Bawah Tanah,
                hingga mencapai Lidah Api Emas 132 meter!
              </p>

              {/* Unlocked Stamp Badge */}
              <div className="p-3.5 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-between text-left">
                <div className="flex items-center space-x-2.5">
                  <Award className="w-8 h-8 text-amber-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-amber-300 font-serif">
                      Cap Paspor Monas Emas Merdeka
                    </div>
                    <div className="text-[10px] text-slate-300 font-['Plus_Jakarta_Sans']">
                      Otomatis tersimpan di Paspor Kelana Budaya
                    </div>
                  </div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>

              {onOpenPassport && (
                <button
                  onClick={() => {
                    setIsVictory(false);
                    onClose();
                    onOpenPassport();
                  }}
                  className="w-full h-11 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-white font-['Plus_Jakarta_Sans'] font-extrabold text-xs flex items-center justify-center space-x-2 cursor-pointer shadow-lg active:scale-95 transition-all border border-emerald-300/40"
                >
                  <span>🛂 Buka Paspor & Lihat Cap Koleksi Monas</span>
                </button>
              )}

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={() => {
                    setIsVictory(false);
                    setScene('outdoor');
                    playerRef.current.x = 800;
                    playerRef.current.y = 1100;
                  }}
                  className="h-11 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center justify-center space-x-1.5 cursor-pointer border border-white/10 active:scale-95 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Main Lagi</span>
                </button>

                <button
                  onClick={onClose}
                  className="h-11 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-xs flex items-center justify-center space-x-1.5 cursor-pointer shadow-lg active:scale-95 transition-all"
                >
                  <span>Selesai</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================== */}
      {/* BOTTOM CONTROLS BAR (CLEAN, NO HORIZONTAL SCROLL)                    */}
      {/* ==================================================================== */}
      <div className="h-11 bg-gradient-to-r from-stone-950 via-[#0A1322] to-stone-950 border-t border-white/10 px-4 sm:px-6 shrink-0 flex items-center justify-between text-white text-xs z-20">
        {/* Quest milestone info */}
        <div className="flex items-center space-x-2 text-slate-300 font-['Plus_Jakarta_Sans'] text-xs truncate max-w-sm sm:max-w-md">
          <span className="text-amber-400 font-bold">Misi Aktif:</span>
          <span className="truncate">
            {questStep === 1 && 'Temui Bang Jampang di gerbang atau Bang Udin di Lenggang Jakarta'}
            {questStep === 2 && 'Bawa Kerak Telor & Tiket Masuk ke Lorong Pintu Cawan Monas'}
            {questStep === 3 && 'Jelajahi Museum Sejarah & 51 Diorama Cawan Monas'}
            {questStep === 4 && 'Amati Naskah Asli Proklamasi 1945'}
            {questStep === 5 && 'Naik lift ke Pelataran Puncak 115M'}
          </span>
        </div>

        {/* Keyboard Controls Guide */}
        <div className="hidden sm:flex items-center space-x-3 text-slate-400 font-['Plus_Jakarta_Sans'] text-xs">
          <span className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/10 font-mono text-[11px]">WASD / ⬆️⬇️⬅️➡️</kbd>
            <span>Jalan</span>
          </span>
          <span className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/10 font-mono text-[11px]">Shift</kbd>
            <span>Lari</span>
          </span>
          <span className="flex items-center space-x-1">
            <kbd className="px-2 py-0.5 rounded bg-amber-400 text-black font-bold font-mono text-[11px]">Spasi / E</kbd>
            <span>Aksi</span>
          </span>
          <span className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 rounded bg-sky-900/60 text-sky-200 border border-sky-400/30 font-mono text-[11px]">C</kbd>
            <span>Foto</span>
          </span>
          <span className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 rounded bg-amber-900/60 text-amber-200 border border-amber-400/30 font-mono text-[11px]">T</kbd>
            <span>Waktu</span>
          </span>
          <span className="flex items-center space-x-1">
            <kbd className="px-1.5 py-0.5 rounded bg-emerald-900/60 text-emerald-200 border border-emerald-400/30 font-mono text-[11px]">M</kbd>
            <span>Musik</span>
          </span>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex sm:hidden items-center space-x-2">
          <button
            onClick={checkInteraction}
            className="h-8 px-4 rounded-xl bg-amber-400 text-stone-950 font-['Plus_Jakarta_Sans'] font-bold text-xs shadow-md active:scale-95"
          >
            Aksi [E]
          </button>
        </div>
      </div>
    </div>
  );
};
