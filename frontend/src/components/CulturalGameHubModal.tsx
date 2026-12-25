import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  X, 
  Gamepad2, 
  Download, 
  CheckCircle2, 
  Zap, 
  Play, 
  RefreshCw, 
  Sparkles, 
  Flame, 
  Music, 
  Layers, 
  Compass, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  Award, 
  Info, 
  HardDrive, 
  Search,
  ExternalLink,
  RotateCw,
  Utensils
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Interactive3DViewer } from './Interactive3DViewer';
import { GtaJakarta3DGame } from './GtaJakarta3DGame';
import { PassportStamp } from '../types/heritage';

export interface GameInfo {
  id: string;
  title: string;
  province: string;
  island: string;
  genre: '16-Bit RPG' | '3D WebGL' | 'Virtual Live' | 'Kuliner Sim' | 'Akustik Etnik' | 'Kriya & Irama';
  genreBadge: string;
  rating: number;
  playCount: string;
  assetSize: string;
  description: string;
  lore: string;
  controls: { key: string; action: string }[];
  bannerImg: string;
  bgGradient: string;
  mode: 'rpg_monas' | 'gta_jakarta' | '3d_borobudur' | 'live_kecak' | 'sim_rendang' | 'sasando_rote' | 'tifa_honai';
}

export const CULTURAL_GAMES: GameInfo[] = [
  {
    id: 'game_jakarta_monas',
    title: 'Kelana Pusaka Monas: Kisah Cawan Kemerdekaan',
    province: 'DKI Jakarta',
    island: 'Jawa',
    genre: '16-Bit RPG',
    genreBadge: '16-BIT RPG HARVEST MOON',
    rating: 4.95,
    playCount: '24.8k',
    assetSize: '8.4 MB',
    description: 'Petualangan RPG retro 16-bit Harvest Moon di kawasan Monas 80 Ha: masak kerak telor gurih bersama Bang Udin, beri makan rusa totol istana, tembus cawan museum bawah tanah, amati naskah Proklamasi 1945, dan naiki lift menuju api kemerdekaan berlapis emas.',
    lore: 'Monumen Nasional (Monas) diprakarsai Presiden Soekarno tahun 1961 sebagai lambang perjuangan bangsa. Kawasan cawan menyimpan 51 diorama sejarah dan naskah asli Proklamasi yang dibacakan 17 Agustus 1945.',
    controls: [
      { key: 'W / A / S / D', action: 'Berjalan menjelajahi taman 80 Ha & cawan museum' },
      { key: 'Spasi / Enter', action: 'Interaksi NPC, masak kerak telor & baca naskah' },
      { key: 'Tombol Layar', action: 'D-Pad & tombol Aksi sentuh untuk layar smartphone' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-amber-600/30 via-emerald-600/20 to-slate-900',
    mode: 'rpg_monas'
  },
  {
    id: 'game_jakarta_gta',
    title: 'GTA Jakarta 3D: Kelana Metropolitan (Roblox Open-World)',
    province: 'DKI Jakarta',
    island: 'Jawa',
    genre: '3D WebGL',
    genreBadge: 'GTA & ROBLOX 3D OPEN WORLD',
    rating: 4.98,
    playCount: '46.2k',
    assetSize: '9.4 MB',
    description: 'Eksplorasi kota Jakarta dalam 3D bebas orang ketiga ala GTA & Roblox: kemudikan Bajaj Oranye keliling jalanan Medan Merdeka, dengarkan Radio Nusantara, lompat karakter 3D berpeci Betawi, dan selesaikan misi laser di Monas & Bundaran HI!',
    lore: 'Medan Merdeka dan bundaran megapolitan Jakarta adalah simbol perjumpaan sejarah kolonial dan modernitas bangsa. Transportasi rakyat seperti Bajaj Oranye 2-tak dan Patung Selamat Datang telah menjadi warisan kultural tak tergantikan.',
    controls: [
      { key: 'W / A / S / D', action: 'Berjalan / Lari (Shift) / Menyetir Bajaj' },
      { key: 'Spasi', action: 'Lompat karakter 3D physics' },
      { key: 'F / Enter', action: 'Naiki / Turun dari kendaraan Bajaj Oranye' },
      { key: 'H', action: 'Klakson khas Bajaj: Tin-Tin!' },
      { key: 'R', action: 'Ganti saluran stasiun Radio Nusantara' },
      { key: 'T', action: 'Beralih mode pencahayaan Siang / Malam kota' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-orange-600/30 via-amber-600/20 to-slate-900',
    mode: 'gta_jakarta'
  },
  {
    id: 'game_jateng_borobudur',
    title: 'Misteri Stūpa Borobudur & Tempa Keris Luk 7',
    province: 'Jawa Tengah',
    island: 'Jawa',
    genre: '3D WebGL',
    genreBadge: '3D WEBGL INTERAKTIF',
    rating: 4.92,
    playCount: '18.3k',
    assetSize: '12.8 MB',
    description: 'Eksplorasi cagar Candi Borobudur dan pusaka Keris Luk 7 dalam ruang 3D WebGL real-time interaktif. Putar orbit 360°, aktifkan sinar kawat (wireframe), amati relief batu andesit, dan tempa bilah pusaka pamor beras wutah.',
    lore: 'Candi Borobudur dibangun wangsa Syailendra abad ke-8 Masehi dengan 504 arca Buddha dan 2.672 panel relief. Keris Jawa adalah mahakarya senjata tikam asimetris bergelombang luhur pengakuan Warisan Dunia UNESCO 2005.',
    controls: [
      { key: 'Drag Mouse', action: 'Rotasi orbit 360° mengelilingi stupa & bilah keris' },
      { key: 'Scroll Wheel', action: 'Zoom in ke detail pahatan batu andesit' },
      { key: 'Tombol Wireframe', action: 'Beralih ke tampilan struktur geometris WebGL' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-sky-600/30 via-indigo-600/20 to-slate-900',
    mode: '3d_borobudur'
  },
  {
    id: 'game_bali_kecak',
    title: 'Pentas Virtual Live Tari Kecak & Barong Uluwatu',
    province: 'Bali',
    island: 'Bali & Nusa Tenggara',
    genre: 'Virtual Live',
    genreBadge: 'VIRTUAL LIVE & RHYTHM',
    rating: 4.97,
    playCount: '31.2k',
    assetSize: '9.6 MB',
    description: 'Panggung Virtual Live tebing Uluwatu saat senja matahari terbenam. Pimpin 50 penari Kecak melantunkan koor vokal sakral "Cak-Cak-Cak!", kendalikan kobaran api suci Hanoman, dan ikuti ketukan irama gamelan gong kebyar secara real-time!',
    lore: 'Tari Kecak diciptakan tahun 1930-an oleh Wayan Limbak dan Walter Spies berdasarkan tradisi Sanghyang penolak bala. Puluhan pria duduk melingkar mengisahkan epos Ramayana tanpa gamelan instrumen melainkan koor vokal ritmis bertingkat.',
    controls: [
      { key: 'Spasi / Klik CAK', action: 'Ketuk tepat pada lingkaran beat irama vokal' },
      { key: 'Geser Api Unggun', action: 'Atur kobaran api obor sakral panggung' },
      { key: 'Tombol Mantra', action: 'Lepaskan gelombang energi tari barong mistis' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-rose-600/30 via-orange-600/20 to-slate-900',
    mode: 'live_kecak'
  },
  {
    id: 'game_sumbar_rendang',
    title: 'Master Rendang Minangkabau & Lembah Jam Gadang',
    province: 'Sumatera Barat',
    island: 'Sumatera',
    genre: 'Kuliner Sim',
    genreBadge: 'SIMULASI KULINER MINANG',
    rating: 4.89,
    playCount: '15.9k',
    assetSize: '6.7 MB',
    description: 'Uji keahlianmu meracik hidangan terenak sedunia warisan UNESCO! Lalui 3 fase otentik Minang: dari Gulai berkuah santan kuning, diaduk menjadi Kalio cokelat kental berminyak, hingga Rendang hitam pekat beraroma rempah kelapa sangrai.',
    lore: 'Rendang (Randang) berasal dari kata marandang (memasak santan perlahan hingga kering). Menjadi bekal wajib perantau Minang karena tahan berminggu-minggu berkat rempah antibakteri alami seperti jahe, laos, serai, dan cabai merah.',
    controls: [
      { key: 'Aduk Kancah', action: 'Tahan tombol aduk agar santan tidak pecah atau gosong' },
      { key: 'Atur Kayu Bakar', action: 'Kecilkan api saat memasuki fase kalio menuju rendang' },
      { key: 'Tabur Rempah', action: 'Racik serai, daun kunyit, asam kandis & pala tepat waktu' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-amber-600/30 via-red-600/20 to-slate-900',
    mode: 'sim_rendang'
  },
  {
    id: 'game_ntt_sasando',
    title: 'Harmoni Dawai Sasando Rote & Komodo Safari',
    province: 'Nusa Tenggara Timur',
    island: 'Bali & Nusa Tenggara',
    genre: 'Akustik Etnik',
    genreBadge: 'AKUSTIK ETNIK LIVE',
    rating: 4.88,
    playCount: '11.4k',
    assetSize: '5.9 MB',
    description: 'Petik dawai alat musik daun lontar Sasando tradisional khas Pulau Rote! Pelajari tangga nada pentatonik Slendro/Pelog Rote dan mainkan tembang syahdu Bolelebo diiringi desir angin pantai Nembrala.',
    lore: 'Sasando (Sasandu) dibuat dari tabung bambu melingkar yang dibungkus anyaman daun pohon lontar (Haumeta) yang berfungsi sebagai kotak resonansi suara alami akustik tercantik di kepulauan Nusa Tenggara.',
    controls: [
      { key: 'Dawai 1 s/d 7', action: 'Petik dawai bambu bernada pentatonik merdu' },
      { key: 'Tembang Bolelebo', action: 'Mainkan harmoni lagu daerah otomatis' },
      { key: 'Mode Resonansi', action: 'Buka tutup daun lontar untuk efek reverb akustik' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-teal-600/30 via-emerald-600/20 to-slate-900',
    mode: 'sasando_rote'
  },
  {
    id: 'game_papua_tifa',
    title: 'Honai Lembah Baliem & Irama Tifa Papua',
    province: 'Papua',
    island: 'Papua',
    genre: 'Kriya & Irama',
    genreBadge: 'KRIYA ADAT & IRAMA TIFA',
    rating: 4.91,
    playCount: '13.7k',
    assetSize: '7.2 MB',
    description: 'Masuki eksotisme Lembah Baliem! Tabuh instrumen Tifa kayu kelapa berkulit biawak untuk memandu tari perang persaudaraan, dan bangun atap jerami alang-alang rumah adat Honai pelindung dingin pegunungan Jayawijaya.',
    lore: 'Tifa adalah instrumen perkusi ritmis sakral masyarakat Papua dan Maluku. Kayu bulat dilubangi lalu ditutup kulit soa-soa (biawak) yang direkatkan dengan damar. Honai berbentuk bulat tanpa jendela untuk menghangatkan suhu di lembah tinggi.',
    controls: [
      { key: 'Pukul Bass Tifa', action: 'Ketuk pusat kulit tifa untuk dentum ritme rendah' },
      { key: 'Pukul Slap Tifa', action: 'Ketuk tepi tifa untuk aksen tinggi tajam tari perang' },
      { key: 'Anyam Atap Honai', action: 'Susun jerami alang-alang melingkar lapis demi lapis' }
    ],
    bannerImg: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&auto=format&fit=crop&q=80',
    bgGradient: 'from-amber-700/30 via-yellow-600/20 to-slate-900',
    mode: 'tifa_honai'
  }
];

interface CulturalGameHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProvince?: string;
  onLaunchMonasGame: () => void;
  onLaunchGtaGame?: () => void;
  onUnlockStamp?: (stamp: PassportStamp) => void;
}

export const CulturalGameHubModal: React.FC<CulturalGameHubModalProps> = ({
  isOpen,
  onClose,
  preselectedProvince,
  onLaunchMonasGame,
  onLaunchGtaGame,
  onUnlockStamp
}) => {
  const { isDark } = useTheme();

  // Find game corresponding to preselected province or default to Monas
  const initialGame = useMemo(() => {
    if (!preselectedProvince) return CULTURAL_GAMES[0];
    const prov = preselectedProvince.toLowerCase();
    const found = CULTURAL_GAMES.find(g => 
      g.province.toLowerCase().includes(prov) || prov.includes(g.province.toLowerCase())
    );
    return found || CULTURAL_GAMES[0];
  }, [preselectedProvince]);

  const [selectedGame, setSelectedGame] = useState<GameInfo>(initialGame);
  const [activeTab, setActiveTab] = useState<'catalog' | 'detail' | 'play'>('detail');
  const [filterGenre, setFilterGenre] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // CrazyGames Asset Download & Fast-Loading Local Cache State
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadStageText, setDownloadStageText] = useState<string>('');
  const [cachedGames, setCachedGames] = useState<Record<string, boolean>>({});

  // Sync selected game when preselectedProvince changes
  useEffect(() => {
    if (preselectedProvince) {
      const prov = preselectedProvince.toLowerCase();
      const found = CULTURAL_GAMES.find(g => 
        g.province.toLowerCase().includes(prov) || prov.includes(g.province.toLowerCase())
      );
      if (found) {
        setSelectedGame(found);
        setActiveTab('detail');
      }
    }
  }, [preselectedProvince]);

  // Load cache flags from localStorage
  useEffect(() => {
    const cacheMap: Record<string, boolean> = {};
    CULTURAL_GAMES.forEach(g => {
      const stored = localStorage.getItem(`budayago_cache_${g.id}`);
      if (stored) cacheMap[g.id] = true;
    });
    setCachedGames(cacheMap);
  }, []);

  const isCurrentGameCached = !!cachedGames[selectedGame.id];

  // CrazyGames simulated fast asset download & storage
  const handleStartDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadProgress(0);
    setDownloadStageText('Menyiapkan koneksi CDN & buffer alokasi memori...');

    const stages = [
      { pct: 15, text: 'Mengunduh Sprite Sheet Karakter & Tekstur HD... (1.8 MB / ' + selectedGame.assetSize + ')' },
      { pct: 42, text: 'Mengompilasi Audio Pentatonik Slendro & Instrumen Etnik... (4.2 MB / ' + selectedGame.assetSize + ')' },
      { pct: 75, text: 'Menyimpan Aset ke Local Cache Laptop (IndexedDB & LocalStorage)...' },
      { pct: 95, text: 'Verifikasi hash integritas berkas data game...' },
      { pct: 100, text: 'Selesai! Mode Fast-Loading (0.1 detik) Aktif.' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < stages.length) {
        setDownloadProgress(stages[currentStep].pct);
        setDownloadStageText(stages[currentStep].text);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsDownloading(false);
        // Persist to laptop localStorage
        localStorage.setItem(`budayago_cache_${selectedGame.id}`, JSON.stringify({
          cachedAt: new Date().toISOString(),
          version: '2.4.0',
          gameTitle: selectedGame.title
        }));
        setCachedGames(prev => ({ ...prev, [selectedGame.id]: true }));
      }
    }, 450);
  };

  const handleClearCache = (gameId: string) => {
    localStorage.removeItem(`budayago_cache_${gameId}`);
    setCachedGames(prev => {
      const copy = { ...prev };
      delete copy[gameId];
      return copy;
    });
  };

  // Launch Game Action
  const handleLaunchGame = () => {
    if (selectedGame.mode === 'rpg_monas') {
      onClose();
      onLaunchMonasGame();
    } else if (selectedGame.mode === 'gta_jakarta') {
      if (onLaunchGtaGame) {
        onClose();
        onLaunchGtaGame();
      } else {
        setActiveTab('play');
      }
    } else {
      setActiveTab('play');
    }
  };

  // Filtered games
  const filteredGames = useMemo(() => {
    return CULTURAL_GAMES.filter(g => {
      const matchGenre = filterGenre === 'semua' || g.genre === filterGenre;
      const matchSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          g.genre.toLowerCase().includes(searchQuery.toLowerCase());
      return matchGenre && matchSearch;
    });
  }, [filterGenre, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div className={`relative w-full max-w-6xl h-[92vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
        isDark ? 'bg-[#09111E] border-amber-400/30 text-white' : 'bg-[#FAF8F5] border-amber-500/30 text-stone-900'
      }`}>
        
        {/* ====================================================================
            TOP HEADER NAVIGATION (CrazyGames Style)
            ==================================================================== */}
        <header className={`px-5 py-3.5 border-b flex items-center justify-between shrink-0 ${
          isDark ? 'bg-[#060D18] border-white/10' : 'bg-white border-stone-200'
        }`}>
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-emerald-500 to-teal-400 p-0.5 shadow-lg flex items-center justify-center">
              <div className="w-full h-full rounded-[14px] bg-[#071322] flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-amber-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-serif font-black text-base sm:text-lg tracking-wide uppercase bg-gradient-to-r from-amber-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
                  CRAZYGAMES BUDAYA RI
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  MULTI-GENRE PER PROVINSI
                </span>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Hub Game Warisan Nusantara • Download Asset & Fast Loading 0.1s di Laptop
              </p>
            </div>
          </div>

          {/* Navigation Tabs & Close */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className={`p-1 rounded-2xl border flex items-center space-x-1 ${
              isDark ? 'bg-white/5 border-white/10' : 'bg-stone-100 border-stone-200'
            }`}>
              <button
                onClick={() => setActiveTab('catalog')}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer ${
                  activeTab === 'catalog'
                    ? 'bg-amber-400 text-stone-950 shadow-md'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                🎮 Katalog ({CULTURAL_GAMES.length})
              </button>
              <button
                onClick={() => setActiveTab('detail')}
                className={`px-3 py-1.5 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer ${
                  activeTab === 'detail'
                    ? 'bg-amber-400 text-stone-950 shadow-md'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                📥 Preloader & Unduh
              </button>
              {activeTab === 'play' && (
                <button
                  onClick={() => setActiveTab('play')}
                  className="px-3 py-1.5 rounded-xl text-xs font-sans font-bold bg-emerald-500 text-white shadow-md cursor-pointer animate-pulse"
                >
                  ▶ Sedang Main
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white border border-white/10 cursor-pointer active:scale-95"
              title="Tutup Hub Game"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* ====================================================================
            MAIN BODY VIEWS
            ==================================================================== */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">

          {/* ------------------------------------------------------------------
              VIEW 1: CATALOG GRID (CrazyGames Wall of Games)
              ------------------------------------------------------------------ */}
          {activeTab === 'catalog' && (
            <div className="p-5 sm:p-7 space-y-6">
              {/* Category Filter Chips & Search Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap w-full sm:w-auto">
                  {['semua', '16-Bit RPG', '3D WebGL', 'Virtual Live', 'Kuliner Sim', 'Akustik Etnik', 'Kriya & Irama'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setFilterGenre(g)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold transition-all cursor-pointer ${
                        filterGenre === g
                          ? 'bg-amber-400 text-stone-950 font-bold shadow-md'
                          : (isDark ? 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10' : 'bg-stone-200 hover:bg-stone-300 text-stone-800')
                      }`}
                    >
                      {g === 'semua' ? 'Semua Genre' : g}
                    </button>
                  ))}
                </div>

                {/* Search input */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari game atau provinsi..."
                    className={`w-full h-10 pl-9 pr-3 rounded-2xl text-xs font-sans border outline-none transition-all ${
                      isDark ? 'bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-amber-400' : 'bg-white border-stone-200 text-stone-900 placeholder-stone-400'
                    }`}
                  />
                </div>
              </div>

              {/* Game Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGames.map((game) => {
                  const isCached = !!cachedGames[game.id];
                  const isSelected = selectedGame.id === game.id;

                  return (
                    <div
                      key={game.id}
                      onClick={() => {
                        setSelectedGame(game);
                        setActiveTab('detail');
                      }}
                      className={`group relative rounded-3xl border overflow-hidden transition-all duration-200 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer ${
                        isSelected
                          ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-amber-500/20'
                          : (isDark ? 'border-white/10 bg-[#0B1526]/80 hover:border-amber-400/50' : 'border-stone-200 bg-white hover:border-amber-500')
                      }`}
                    >
                      {/* Banner Image with overlay */}
                      <div className="relative h-44 overflow-hidden">
                        <img 
                          src={game.bannerImg} 
                          alt={game.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526] via-black/40 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold bg-amber-400 text-stone-950 shadow-md">
                            {game.genreBadge}
                          </span>

                          {/* Fast Loading local badge */}
                          {isCached ? (
                            <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-emerald-500/90 text-white flex items-center space-x-1 shadow-md">
                              <Zap className="w-3 h-3 fill-current" />
                              <span>Laptop Ready (0.1s)</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-lg text-[10px] font-mono font-medium bg-black/60 text-slate-300 border border-white/20">
                              {game.assetSize}
                            </span>
                          )}
                        </div>

                        {/* Province pill bottom left */}
                        <div className="absolute bottom-3 left-3 flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-black/80 backdrop-blur-md text-amber-300 border border-amber-400/30 text-xs font-sans font-semibold">
                          <span>📍</span>
                          <span>{game.province}</span>
                        </div>

                        {/* Rating bottom right */}
                        <div className="absolute bottom-3 right-3 flex items-center space-x-1 text-xs font-mono font-bold text-amber-400 bg-black/70 px-2 py-0.5 rounded-lg">
                          <span>★</span>
                          <span>{game.rating}</span>
                          <span className="text-[10px] text-slate-400">({game.playCount})</span>
                        </div>
                      </div>

                      {/* Content Details */}
                      <div className="p-4 space-y-2.5">
                        <h3 className="font-serif font-bold text-sm leading-snug line-clamp-1 group-hover:text-amber-300 transition-colors">
                          {game.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {game.description}
                        </p>

                        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                            <Compass className="w-3.5 h-3.5 text-amber-400" />
                            {game.island}
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedGame(game);
                              if (isCached) {
                                if (game.mode === 'rpg_monas') {
                                  onClose();
                                  onLaunchMonasGame();
                                } else {
                                  setActiveTab('play');
                                }
                              } else {
                                setActiveTab('detail');
                              }
                            }}
                            className={`h-8 px-3 rounded-xl text-xs font-sans font-bold flex items-center space-x-1 transition-all shadow-md active:scale-95 ${
                              isCached 
                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white' 
                                : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                            }`}
                          >
                            {isCached ? (
                              <>
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Main</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>Unduh</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------
              VIEW 2: GAME DETAIL & PRELOADER (CrazyGames Asset Downloader)
              ------------------------------------------------------------------ */}
          {activeTab === 'detail' && (
            <div className="p-5 sm:p-8 space-y-6 max-w-5xl mx-auto">
              {/* Back to catalog button */}
              <button
                onClick={() => setActiveTab('catalog')}
                className="text-xs font-sans font-semibold text-slate-400 hover:text-amber-300 flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Katalog Pilihan Game Budaya</span>
              </button>

              {/* Game Hero Spotlight Card */}
              <div className={`relative rounded-3xl border overflow-hidden p-6 sm:p-8 shadow-2xl bg-gradient-to-br ${selectedGame.bgGradient} ${
                isDark ? 'border-amber-400/40 text-white' : 'border-amber-500/40 text-stone-900'
              }`}>
                {/* Background decorative image with blur */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
                  style={{ backgroundImage: `url(${selectedGame.bannerImg})` }}
                />

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <span className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-amber-400 text-stone-950 shadow-md">
                        {selectedGame.genreBadge}
                      </span>
                      <span className="px-3 py-1 rounded-xl text-xs font-sans font-semibold bg-black/60 border border-white/20 text-white backdrop-blur-sm">
                        📍 {selectedGame.province} • {selectedGame.island}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl text-xs font-mono text-amber-300 bg-amber-950/60 border border-amber-400/30">
                        ⭐ {selectedGame.rating} ({selectedGame.playCount} Dimainkan)
                      </span>
                    </div>

                    <h2 className="font-serif font-black text-2xl sm:text-3xl tracking-tight leading-tight">
                      {selectedGame.title}
                    </h2>

                    <p className="text-sm text-slate-300 leading-relaxed font-sans">
                      {selectedGame.description}
                    </p>
                  </div>

                  {/* Thumbnail Preview Card */}
                  <div className="w-full md:w-64 h-40 rounded-2xl overflow-hidden border border-white/20 shadow-xl shrink-0 relative group">
                    <img 
                      src={selectedGame.bannerImg} 
                      alt={selectedGame.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                      <span className="text-[11px] font-mono text-amber-300 font-bold">
                        Studio BudayaGo RI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ================================================================
                  CRAZYGAMES ASSET DOWNLOADER & LOCAL CACHE ENGINE
                  ================================================================ */}
              <div className={`rounded-3xl border p-6 space-y-5 ${
                isDark ? 'bg-[#0B1526]/90 border-white/10' : 'bg-white border-stone-200 shadow-md'
              }`}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isCurrentGameCached ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/40' : 'bg-amber-500/20 text-amber-400 border border-amber-400/40'
                    }`}>
                      <HardDrive className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-base flex items-center space-x-2">
                        <span>Penyimpanan Lokal Laptop (Fast Loading 0.1s)</span>
                        {isCurrentGameCached && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />
                        )}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">
                        Ukuran Paket Asset: <span className="text-amber-400 font-bold">{selectedGame.assetSize}</span> • Termasuk Sprite, 3D Mesh, & Audio Tradisional
                      </p>
                    </div>
                  </div>

                  {/* Cache Status Badge */}
                  {isCurrentGameCached ? (
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold flex items-center space-x-1.5 shadow-md">
                        <Zap className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                        <span>ASET TERSIMPAN DI LAPTOP</span>
                      </span>
                      <button
                        onClick={() => handleClearCache(selectedGame.id)}
                        className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-rose-300 border border-white/10 text-[11px] font-mono transition-colors cursor-pointer"
                        title="Hapus cache untuk menguji unduh ulang"
                      >
                        Reset Cache
                      </button>
                    </div>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-mono font-bold">
                      BELUM DIUNDUH
                    </span>
                  )}
                </div>

                {/* Downloading Progress Bar (CrazyGames Style) */}
                {isDownloading && (
                  <div className="space-y-2.5 p-4 rounded-2xl bg-black/40 border border-amber-400/30">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-300 font-bold flex items-center gap-1.5">
                        <RotateCw className="w-3.5 h-3.5 animate-spin" />
                        <span>{downloadStageText}</span>
                      </span>
                      <span className="font-bold text-white text-sm">{downloadProgress}%</span>
                    </div>

                    <div className="w-full h-3.5 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-white/10">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-400 transition-all duration-300 shadow-md"
                        style={{ width: `${downloadProgress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Kecepatan: ~4.2 MB/s</span>
                      <span>Target: Laptop Browser LocalStorage & Cache</span>
                    </div>
                  </div>
                )}

                {/* Primary Action Button Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-slate-400 flex items-center space-x-1.5">
                    <Info className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Setelah diunduh sekali, game akan terbuka instan 0.1 detik tanpa jeda jaringan!</span>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    {!isCurrentGameCached && !isDownloading && (
                      <button
                        onClick={handleStartDownload}
                        className="w-full sm:w-auto h-12 px-6 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-sans font-black text-sm flex items-center justify-center space-x-2 shadow-xl shadow-amber-950/50 active:scale-95 cursor-pointer transition-all"
                      >
                        <Download className="w-4 h-4" />
                        <span>Unduh Aset ke Laptop ({selectedGame.assetSize})</span>
                      </button>
                    )}

                    <button
                      onClick={handleLaunchGame}
                      className={`w-full sm:w-auto h-12 px-8 rounded-2xl font-sans font-black text-sm flex items-center justify-center space-x-2.5 shadow-xl active:scale-95 cursor-pointer transition-all ${
                        isCurrentGameCached
                          ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-white shadow-emerald-950/60 ring-2 ring-emerald-300/40 animate-pulse'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                      }`}
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isCurrentGameCached ? 'MAINKAN GAME SEKARANG' : 'Mainkan Mode Ringan (Streaming)'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Controls and Historical Lore Deck */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Controls Preview */}
                <div className={`p-5 rounded-3xl border space-y-3.5 ${
                  isDark ? 'bg-[#0B1526]/80 border-white/10' : 'bg-white border-stone-200 shadow-sm'
                }`}>
                  <h4 className="font-serif font-bold text-sm flex items-center space-x-2 text-amber-300">
                    <Gamepad2 className="w-4 h-4" />
                    <span>Petunjuk Kontrol & Interaksi</span>
                  </h4>
                  <div className="space-y-2">
                    {selectedGame.controls.map((ctrl, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-1.5 border-b border-white/5">
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-amber-300 border border-white/10">
                          {ctrl.key}
                        </span>
                        <span className="text-slate-300 text-right">{ctrl.action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cultural Lore & UNESCO Identity */}
                <div className={`p-5 rounded-3xl border space-y-3.5 ${
                  isDark ? 'bg-[#0B1526]/80 border-white/10' : 'bg-white border-stone-200 shadow-sm'
                }`}>
                  <h4 className="font-serif font-bold text-sm flex items-center space-x-2 text-amber-300">
                    <Award className="w-4 h-4" />
                    <span>Nilai Warisan Budaya & Sejarah</span>
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {selectedGame.lore}
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-emerald-400 flex items-center space-x-1.5">
                    <span>🛡️ Terdaftar di Inventarisasi Budaya Nasional Kemendikbudristek RI</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ------------------------------------------------------------------
              VIEW 3: IN-GAME ACTIVE ARENA (Different game per province!)
              ------------------------------------------------------------------ */}
          {activeTab === 'play' && (
            <div className="relative w-full h-full flex flex-col">
              {/* Back to detail bar */}
              <div className="px-5 py-2.5 bg-black/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between shrink-0">
                <button
                  onClick={() => setActiveTab('detail')}
                  className="text-xs font-sans font-bold text-amber-300 hover:text-amber-200 flex items-center space-x-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Keluar ke Menu Game</span>
                </button>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-white uppercase">{selectedGame.title}</span>
                </div>
              </div>

              {/* GAME VIEWPORTS BY PROVINCE/MODE */}
              <div className="flex-1 relative overflow-hidden bg-slate-950 flex items-center justify-center">

                {/* MODE: JAKARTA GTA & ROBLOX 3D OPEN WORLD */}
                {selectedGame.mode === 'gta_jakarta' && (
                  <div className="w-full h-full relative">
                    <GtaJakarta3DGame
                      isOpen={true}
                      onClose={() => setActiveTab('detail')}
                      onUnlockStamp={onUnlockStamp}
                    />
                  </div>
                )}

                {/* MODE: JAWA TENGAH 3D BOROBUDUR & KERIS */}
                {selectedGame.mode === '3d_borobudur' && (
                  <div className="w-full h-full p-4 flex flex-col items-center justify-center">
                    <div className="w-full max-w-4xl h-[520px] rounded-3xl overflow-hidden border border-amber-400/40 relative shadow-2xl bg-[#030914]">
                      <Interactive3DViewer
                        artifactType="stupa_candi"
                        artifactName="Stūpa Candi Borobudur Abad ke-8"
                        onOpenARScan={() => {}}
                      />
                      <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-amber-400/40 text-xs font-mono text-amber-300">
                        🧊 Mode 3D WebGL: Stūpa Utama Candi Borobudur
                      </div>
                    </div>
                  </div>
                )}

                {/* MODE: BALI VIRTUAL LIVE TARI KECAK */}
                {selectedGame.mode === 'live_kecak' && (
                  <BaliKecakRhythmStage onUnlockStamp={onUnlockStamp} />
                )}

                {/* MODE: SUMATERA BARAT RENDANG COOKING SIMULATION */}
                {selectedGame.mode === 'sim_rendang' && (
                  <MinangRendangSimulator onUnlockStamp={onUnlockStamp} />
                )}

                {/* MODE: NTT SASANDO ROTE LIVE HARP */}
                {selectedGame.mode === 'sasando_rote' && (
                  <SasandoRoteAcousticStage onUnlockStamp={onUnlockStamp} />
                )}

                {/* MODE: PAPUA TIFA & HONAI BUILDER */}
                {selectedGame.mode === 'tifa_honai' && (
                  <PapuaTifaHonaiArena onUnlockStamp={onUnlockStamp} />
                )}

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

/* ============================================================================
   MINIGAME SUB-COMPONENTS FOR EACH PROVINCE
   ============================================================================ */

/**
 * 1. BALI: Pentas Virtual Live Tari Kecak Uluwatu (Rhythm Stage)
 */
const BaliKecakRhythmStage: React.FC<{ onUnlockStamp?: (s: PassportStamp) => void }> = ({ onUnlockStamp }) => {
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [beatHitFeedback, setBeatHitFeedback] = useState<string>('SIAPKAN IRAMA!');
  const [firePower, setFirePower] = useState<number>(60);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playCakSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      // Synthesize rhythmic vocal chant "CAK!" burst
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140 + Math.random() * 40, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(70, ctx.currentTime + 0.12);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800 + Math.random() * 200, ctx.currentTime);
      filter.Q.setValueAtTime(3, ctx.currentTime);

      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // AudioCtx fallback
    }
  };

  const handleHitBeat = () => {
    playCakSound();
    setScore(s => s + 50);
    setCombo(c => c + 1);
    setFirePower(f => Math.min(100, f + 5));
    const hits = ['CAK!', 'SEMPURNA! +50', 'MAGIS SAKRAL!', 'KECURAHAN DEWATA!'];
    setBeatHitFeedback(hits[Math.floor(Math.random() * hits.length)]);

    if (score + 50 >= 500 && onUnlockStamp) {
      onUnlockStamp({
        id: 'stamp_bali_kecak',
        item_id: 'SENI-01',
        item_name: 'Pentas Tari Kecak Uluwatu',
        province: 'Bali',
        category: 'seni_pertunjukan',
        stamp_color: '#E11D48',
        unlocked_at: new Date().toLocaleDateString('id-ID'),
        icon: 'music'
      });
    }
  };

  return (
    <div className="w-full max-w-3xl p-6 rounded-3xl bg-[#070D18] border border-amber-400/40 text-center space-y-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="text-left">
          <span className="text-xs font-mono text-amber-300 font-bold uppercase">Panggung Virtual Live Uluwatu</span>
          <h3 className="font-serif text-lg font-bold text-white">Pentas Tari Kecak & Barong Sakral</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">Energi Magis Penonton</span>
          <div className="text-xl font-mono font-black text-amber-400">{score} Poin</div>
        </div>
      </div>

      {/* Virtual Stage Visualizer */}
      <div className="relative h-64 rounded-2xl bg-gradient-to-t from-red-950 via-slate-900 to-black overflow-hidden flex items-center justify-center border border-amber-500/20">
        {/* Sacred bonfire in center */}
        <div 
          className="w-24 h-24 rounded-full bg-gradient-to-t from-red-600 via-amber-400 to-yellow-200 blur-md transition-all duration-200"
          style={{ transform: `scale(${firePower / 50})` }}
        />
        <Flame className="w-16 h-16 text-yellow-300 absolute animate-bounce" />

        {/* 50 Concentric Kecak Dancers */}
        <div className="absolute inset-x-0 bottom-4 flex justify-around text-xl opacity-80">
          <span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span>
          <span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span><span>🧘‍♂️</span>
        </div>

        {/* Beat hit target ripple */}
        <div className="absolute top-4 px-4 py-1.5 rounded-full bg-black/70 border border-amber-400 text-xs font-mono font-bold text-amber-300 animate-pulse">
          {beatHitFeedback} (Combo: {combo}x)
        </div>
      </div>

      {/* Action Beat Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={handleHitBeat}
          className="w-full sm:w-auto h-14 px-8 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-stone-950 font-sans font-black text-base shadow-xl active:scale-95 cursor-pointer transition-all flex items-center justify-center space-x-2"
        >
          <Sparkles className="w-5 h-5 text-stone-950" />
          <span>KETUK VOKAL "CAK-CAK-CAK!" (SPASI)</span>
        </button>

        <button
          onClick={() => setFirePower(f => Math.min(100, f + 15))}
          className="h-14 px-5 rounded-2xl bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/30 text-xs font-sans font-bold flex items-center space-x-1.5 cursor-pointer"
        >
          <Flame className="w-4 h-4 text-orange-400" />
          <span>Kobarkan Obor Suci Hanoman</span>
        </button>
      </div>

      <p className="text-xs text-slate-400 font-mono">
        Tekan tombol berulang kali mengikuti ketukan untuk menaikkan energi magis hingga 500 poin!
      </p>
    </div>
  );
};

/**
 * 2. SUMATERA BARAT: Master Rendang Minangkabau (Simulasi Kuliner)
 */
const MinangRendangSimulator: React.FC<{ onUnlockStamp?: (s: PassportStamp) => void }> = ({ onUnlockStamp }) => {
  const [phase, setPhase] = useState<'gulai' | 'kalio' | 'rendang'>('gulai');
  const [stirCount, setStirCount] = useState<number>(0);
  const [heatLevel, setHeatLevel] = useState<'kecil' | 'sedang' | 'besar'>('sedang');
  const [spiceAdded, setSpiceAdded] = useState<boolean>(false);

  const handleStir = () => {
    setStirCount(c => {
      const next = c + 1;
      if (next >= 10 && phase === 'gulai') {
        setPhase('kalio');
      } else if (next >= 22 && phase === 'kalio') {
        setPhase('rendang');
        if (onUnlockStamp) {
          onUnlockStamp({
            id: 'stamp_sumbar_rendang',
            item_id: 'KULINER-01',
            item_name: 'Master Rendang Minangkabau',
            province: 'Sumatera Barat',
            category: 'kuliner',
            stamp_color: '#C25E38',
            unlocked_at: new Date().toLocaleDateString('id-ID'),
            icon: 'utensils'
          });
        }
      }
      return next;
    });
  };

  return (
    <div className="w-full max-w-3xl p-6 rounded-3xl bg-[#0D1016] border border-amber-400/40 text-center space-y-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="text-left">
          <span className="text-xs font-mono text-amber-300 font-bold uppercase">Simulasi Kuliner Minang</span>
          <h3 className="font-serif text-lg font-bold text-white">Master Kancah Rendang Daging Sapi</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">Fase Masak</span>
          <div className="text-base font-mono font-black text-amber-400 uppercase">
            {phase === 'gulai' ? '1. Gulai Kuning' : phase === 'kalio' ? '2. Kalio Berminyak' : '3. Rendang Hitam Legam UNESCO'}
          </div>
        </div>
      </div>

      {/* Kuali / Kancah Rendering */}
      <div className="relative h-60 rounded-2xl bg-gradient-to-b from-stone-900 to-black overflow-hidden flex flex-col items-center justify-center border border-white/10 p-4">
        {/* Big circular wok */}
        <div className={`w-48 h-48 rounded-full border-4 border-stone-700 shadow-2xl flex items-center justify-center transition-colors duration-700 ${
          phase === 'gulai' 
            ? 'bg-amber-400/90 shadow-amber-500/30' 
            : phase === 'kalio' 
              ? 'bg-amber-800 shadow-amber-900/50' 
              : 'bg-[#1C120C] shadow-black'
        }`}>
          <div className="text-4xl animate-spin" style={{ animationDuration: '6s' }}>
            🍲
          </div>
        </div>

        {/* Fire below wok */}
        <div className="flex items-center space-x-1 mt-3">
          <Flame className={`w-6 h-6 transition-all ${heatLevel === 'besar' ? 'text-red-500 scale-125' : heatLevel === 'sedang' ? 'text-amber-500' : 'text-blue-400 scale-90'}`} />
          <span className="text-xs font-mono text-slate-300">Kayu Bakar: {heatLevel.toUpperCase()}</span>
        </div>
      </div>

      {/* Control Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={handleStir}
          className="h-12 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-sans font-black text-xs flex items-center justify-center space-x-2 shadow-lg active:scale-95 cursor-pointer"
        >
          <Utensils className="w-4 h-4" />
          <span>Aduk Kancah ({stirCount}x)</span>
        </button>

        <button
          onClick={() => setHeatLevel(h => h === 'besar' ? 'sedang' : h === 'sedang' ? 'kecil' : 'besar')}
          className="h-12 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-sans font-bold text-xs border border-white/15 flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Flame className="w-4 h-4 text-amber-400" />
          <span>Ubah Api: {heatLevel}</span>
        </button>

        <button
          onClick={() => setSpiceAdded(true)}
          className={`h-12 rounded-2xl font-sans font-bold text-xs border flex items-center justify-center space-x-2 cursor-pointer ${
            spiceAdded ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' : 'bg-white/10 text-amber-300 border-white/15'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{spiceAdded ? 'Rempah Lengkap ✓' : 'Tabur Serai & Lengkuas'}</span>
        </button>
      </div>

      <p className="text-xs text-slate-400 font-mono">
        Aduk terus kancah hingga mencapai 22 kali adukan untuk karamelisasi menjadi Rendang hitam UNESCO!
      </p>
    </div>
  );
};

/**
 * 3. NTT: Harmoni Dawai Sasando Rote (Live Acoustic Stage)
 */
const SasandoRoteAcousticStage: React.FC<{ onUnlockStamp?: (s: PassportStamp) => void }> = ({ onUnlockStamp }) => {
  const [activeString, setActiveString] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Pentatonic notes for Sasando (Do, Re, Mi, Sol, La, etc.)
  const SASANDO_FREQUENCIES = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33];

  const pluckString = (index: number) => {
    setActiveString(index);
    setTimeout(() => setActiveString(null), 300);

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(SASANDO_FREQUENCIES[index], ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.9);
    } catch (e) {
      // AudioCtx fallback
    }

    if (onUnlockStamp) {
      onUnlockStamp({
        id: 'stamp_ntt_sasando',
        item_id: 'SENI-02',
        item_name: 'Dawai Sasando Rote',
        province: 'Nusa Tenggara Timur',
        category: 'seni_pertunjukan',
        stamp_color: '#0D9488',
        unlocked_at: new Date().toLocaleDateString('id-ID'),
        icon: 'music'
      });
    }
  };

  return (
    <div className="w-full max-w-3xl p-6 rounded-3xl bg-[#09121E] border border-amber-400/40 text-center space-y-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="text-left">
          <span className="text-xs font-mono text-teal-300 font-bold uppercase">Instrumen Daun Lontar Rote</span>
          <h3 className="font-serif text-lg font-bold text-white">Harmoni Dawai Akustik Sasando</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">Pulau Asal</span>
          <div className="text-base font-mono font-black text-amber-400">Pulau Rote, NTT</div>
        </div>
      </div>

      {/* Sasando Body & 7 Strings visualizer */}
      <div className="h-64 rounded-2xl bg-gradient-to-b from-[#112338] to-[#08111D] border border-cyan-400/20 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Palm leaf fan silhouette */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-300 via-teal-900 to-black pointer-events-none" />

        {/* 7 Pluckable Strings */}
        <div className="relative z-10 w-full flex items-center justify-around h-full">
          {SASANDO_FREQUENCIES.map((freq, idx) => (
            <div
              key={idx}
              onClick={() => pluckString(idx)}
              className="group h-full flex flex-col items-center justify-between cursor-pointer px-3 transition-transform hover:scale-105"
            >
              <span className="text-[10px] font-mono font-bold text-amber-300">Dawai {idx + 1}</span>
              {/* Vertical string line */}
              <div className={`w-1 rounded-full transition-all duration-200 ${
                activeString === idx 
                  ? 'bg-amber-300 shadow-[0_0_15px_#F59E0B] scale-x-150' 
                  : 'bg-teal-300/60 group-hover:bg-amber-400'
              }`} style={{ height: '70%' }} />
              <span className="text-[10px] font-mono text-slate-400">{Math.round(freq)} Hz</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-300 font-sans">
        Klik masing-masing dawai (1 s/d 7) untuk melantunkan tangga nada pentatonik Sasando daun lontar!
      </p>
    </div>
  );
};

/**
 * 4. PAPUA: Tifa & Honai Lembah Baliem Arena
 */
const PapuaTifaHonaiArena: React.FC<{ onUnlockStamp?: (s: PassportStamp) => void }> = ({ onUnlockStamp }) => {
  const [honaiProgress, setHonaiProgress] = useState<number>(30);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const beatTifa = (type: 'bass' | 'slap') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(type === 'bass' ? 90 : 280, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(type === 'bass' ? 45 : 120, ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.38);
    } catch (e) {}

    setHonaiProgress(p => {
      const next = Math.min(100, p + 10);
      if (next >= 100 && onUnlockStamp) {
        onUnlockStamp({
          id: 'stamp_papua_tifa',
          item_id: 'ARSIT-01',
          item_name: 'Honai & Tifa Lembah Baliem',
          province: 'Papua',
          category: 'arsitektur',
          stamp_color: '#D97706',
          unlocked_at: new Date().toLocaleDateString('id-ID'),
          icon: 'landmark'
        });
      }
      return next;
    });
  };

  return (
    <div className="w-full max-w-3xl p-6 rounded-3xl bg-[#140E0A] border border-amber-400/40 text-center space-y-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="text-left">
          <span className="text-xs font-mono text-amber-400 font-bold uppercase">Lembah Baliem Pegunungan Jayawijaya</span>
          <h3 className="font-serif text-lg font-bold text-white">Irama Tifa Kulit Biawak & Rumah Honai</h3>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">Konstruksi Honai</span>
          <div className="text-base font-mono font-black text-amber-400">{honaiProgress}%</div>
        </div>
      </div>

      {/* Visualizer */}
      <div className="h-60 rounded-2xl bg-gradient-to-t from-stone-900 to-black border border-amber-500/20 flex flex-col items-center justify-center p-6 space-y-3">
        <div className="text-5xl animate-bounce">
          🛖
        </div>
        <div className="w-full max-w-md h-3 rounded-full bg-slate-800 overflow-hidden border border-white/10">
          <div 
            className="h-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-300 transition-all duration-300"
            style={{ width: `${honaiProgress}%` }}
          />
        </div>
        <span className="text-xs font-mono text-amber-300">
          {honaiProgress >= 100 ? 'Honai Berdiri Megah Melindungi Dingin Malam!' : 'Anyam atap jerami alang-alang dengan menabuh Tifa...'}
        </span>
      </div>

      {/* Tifa Beat Buttons */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => beatTifa('bass')}
          className="h-12 px-6 rounded-2xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-sans font-black text-xs shadow-lg active:scale-95 cursor-pointer"
        >
          🥁 Tabuh Dentum Rendah (Bass Tifa)
        </button>

        <button
          onClick={() => beatTifa('slap')}
          className="h-12 px-6 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-stone-950 font-sans font-black text-xs shadow-lg active:scale-95 cursor-pointer"
        >
          🥁 Tabuh Aksen Tajam (Slap Tifa)
        </button>
      </div>
    </div>
  );
};
