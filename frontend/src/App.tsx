import React, { useState, useEffect, useRef } from 'react';
import { InteractiveIndonesiaMap, REGIONS } from './components/InteractiveIndonesiaMap';
import { TmiiThematicMap } from './components/TmiiThematicMap';
import { ProvinceCulturalPage } from './components/ProvinceCulturalPage';
import { CulturalDetailDossier } from './components/CulturalDetailDossier';
import { DapobudExplorer } from './components/DapobudExplorer';
import { AiHeritageInsight } from './components/AiHeritageInsight';
import { CrowdsourceModal } from './components/CrowdsourceModal';
import { ArScanModal } from './components/ArScanModal';
import { PasporKelanaModal } from './components/PasporKelanaModal';
import { GuidelineModal } from './components/GuidelineModal';
import { ExperienceBookingModal } from './components/ExperienceBookingModal';
import { CulturalGameHubModal } from './components/CulturalGameHubModal';
import { MonasAdventureGame } from './components/MonasAdventureGame';
import { GtaJakarta3DGame } from './components/GtaJakarta3DGame';
import { PusakaAiChatbotModal } from './components/PusakaAiChatbotModal';
import { Sparkles, Bot } from 'lucide-react';
import { INITIAL_CULTURAL_ITEMS, INITIAL_CROWDSOURCE } from './data/mockHeritage';
import { CulturalItem, PassportStamp, CrowdsourceItem } from './types/heritage';
import { useTheme } from './context/ThemeContext';
import { prewarmArQrCache } from './lib/arLink';
import { resolveArtifactType } from './lib/artifactModels';
import { API_ORIGIN, ADMIN_URL } from './lib/apiBase';

const INITIAL_STAMPS: PassportStamp[] = [
  {
    id: 'STAMP-01',
    item_id: 'SENJATA-01',
    item_name: 'Keris Luk 7 Jawa',
    province: 'Jawa Tengah',
    category: 'senjata',
    stamp_color: '#B45309',
    unlocked_at: 'Koleksi Tersimpan',
    icon: 'shield'
  },
  {
    id: 'STAMP-02',
    item_id: 'KULINER-01',
    item_name: 'Rendang Minangkabau',
    province: 'Sumatera Barat',
    category: 'kuliner',
    stamp_color: '#C25E38',
    unlocked_at: 'Koleksi Tersimpan',
    icon: 'utensils'
  },
  {
    id: 'STAMP-03',
    item_id: 'SENI-01',
    item_name: 'Tari Kecak Uluwatu',
    province: 'Bali',
    category: 'seni_pertunjukan',
    stamp_color: '#E11D48',
    unlocked_at: 'Koleksi Tersimpan',
    icon: 'music'
  }
];

export function App() {
  const { isDark } = useTheme();
  const [items, setItems] = useState<CulturalItem[]>(INITIAL_CULTURAL_ITEMS);
  const [selectedItem, setSelectedItem] = useState<CulturalItem>(INITIAL_CULTURAL_ITEMS[0]);
  const [selectedProvince, setSelectedProvince] = useState<string>('Jawa Tengah');
  const [currentView, setCurrentView] = useState<'map' | 'province'>('map');
  const [currentMapMode, setCurrentMapMode] = useState<'geo' | 'tmii'>('geo');
  const [stamps, setStamps] = useState<PassportStamp[]>(INITIAL_STAMPS);

  // Load dynamic provinces and representations from SQLite backend (zero CDN, 100% local database)
  useEffect(() => {
    fetch(`${API_ORIGIN}/api/v1/provinces`)
      .then((res) => {
        if (!res.ok) throw new Error('Backend offline');
        return res.json();
      })
      .then((provincesData: any[]) => {
        if (Array.isArray(provincesData) && provincesData.length > 0) {
          const dbItems: CulturalItem[] = [];
          provincesData.forEach((p) => {
            if (Array.isArray(p.representations)) {
              p.representations.forEach((r: any) => {
                const img = r.image_url?.startsWith('/storage')
                  ? `${API_ORIGIN}${r.image_url}`
                  : (r.image_url || 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800');
                dbItems.push({
                  id: r.id || `rep_${r.province_name}_${r.title}`,
                  name: r.title,
                  category: (r.category || 'senjata') as any,
                  province: r.province_name || p.name,
                  island_group: r.island || p.island,
                  domain: r.secondary_title || 'Warisan Budaya',
                  category_opk: r.category || 'Objek Pemajuan Kebudayaan',
                  decree_year: 2024,
                  is_unesco: !!r.unesco_status,
                  unesco_year: r.unesco_status ? 2021 : null,
                  is_endangered: false,
                  tagline: r.secondary_title || r.title,
                  description: r.description || '',
                  philosophical_meaning: r.description || '',
                  latitude: r.lat || p.lat || 0,
                  longitude: r.lng || p.lng || 0,
                  media_thumbnail: img,
                  tags: r.tags || ['Budaya', r.category],
                  video_url: r.video_url || r.videoUrl || '',
                  video_title: r.video_title || r.videoTitle || r.title,
                  artifact_3d_type: (resolveArtifactType(r.asset_key, r.category, r.title) || undefined) as any,
                  has_3d_model: Boolean(r.model_3d_url || resolveArtifactType(r.asset_key, r.category, r.title)),
                  gallery_photos: [img],
                  isPopular: r.is_popular
                } as any);
              });
            }
          });

          if (dbItems.length > 0) {
            setItems((prev) => {
              const existingKeys = new Set(prev.map((i) => `${i.name}_${i.province}`.toLowerCase()));
              const filteredNew = dbItems.filter((i) => !existingKeys.has(`${i.name}_${i.province}`.toLowerCase()));
              return [...prev, ...filteredNew];
            });
          }
        }
      })
      .catch(() => {
        // Safe offline mode: INITIAL_CULTURAL_ITEMS constants remain available
      });
  }, []);

  // Pre-generate + cache the AR QR symbols while the browser is idle, so every
  // "Lihat AR" modal opens with its code already drawn. Keyed by the final URL,
  // therefore automatically invalidated when the deploy domain changes.
  useEffect(() => {
    prewarmArQrCache(items);
  }, [items]);

  // Modals & Detailed Inspection
  const [inspectedItem, setInspectedItem] = useState<CulturalItem | null>(null);
  const [arModalItem, setArModalItem] = useState<CulturalItem | null>(null);
  const [bookingModalItem, setBookingModalItem] = useState<CulturalItem | null>(null);
  const [isPassportOpen, setIsPassportOpen] = useState(false);
  const [isGuidelineOpen, setIsGuidelineOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  // Auto-inspect item via URL query or hash param (e.g. ?inspect=SENJATA-01 or ?dossier=keris)
  useEffect(() => {
    if (typeof window !== 'undefined' && items.length > 0) {
      const searchParams = new URLSearchParams(window.location.search);
      const hashQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '';
      const hashParams = new URLSearchParams(hashQuery);
      const targetParam = searchParams.get('inspect') || hashParams.get('inspect') || searchParams.get('dossier') || hashParams.get('dossier');
      if (targetParam) {
        const found = items.find(
          (i) =>
            i.id.toLowerCase() === targetParam.toLowerCase() ||
            i.name.toLowerCase().includes(targetParam.toLowerCase()) ||
            (i as any).title?.toLowerCase().includes(targetParam.toLowerCase())
        );
        if (found) {
          setInspectedItem(found);
        }
      }
    }
  }, [items]);

  // Cultural Game Hub Modal (CrazyGames style with laptop fast-loading)
  const [isGameHubOpen, setIsGameHubOpen] = useState(false);
  const [gameHubProvince, setGameHubProvince] = useState<string>('DKI Jakarta');
  const [isMonasGameOpen, setIsMonasGameOpen] = useState(false);
  const [isGtaJakartaOpen, setIsGtaJakartaOpen] = useState(false);

  const handleOpenGameHub = (province?: string) => {
    if (province) setGameHubProvince(province);
    setIsGameHubOpen(true);
  };

  // Redirect /admin to standalone Admin Frontend (Port 5178)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname.toLowerCase() === '/admin') {
      window.location.href = ADMIN_URL;
    }
  }, []);

  // Dapobud Explorer Modal
  const [isDapobudOpen, setIsDapobudOpen] = useState(false);

  // AI Heritage Insight Modal
  const [isAiInsightOpen, setIsAiInsightOpen] = useState(false);
  const [aiInsightItem, setAiInsightItem] = useState<CulturalItem | null>(null);

  // Crowdsource & Community Curation Modal
  const [isCrowdsourceOpen, setIsCrowdsourceOpen] = useState(false);
  const [crowdsourceItems, setCrowdsourceItems] = useState<CrowdsourceItem[]>(INITIAL_CROWDSOURCE);

  // Ambient Gamelan Pentatonic Soundscape (Web Audio API)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioIntervalRef = useRef<any>(null);

  // Ambient Gamelan sound player
  const toggleAudioAmbiance = () => {
    if (isPlayingAudio) {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setIsPlayingAudio(false);
    } else {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      setIsPlayingAudio(true);

      // Pentatonic Slendro scale notes (Hz)
      const notes = [523.25, 587.33, 698.46, 783.99, 932.33, 1046.50];

      const playChime = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') return;
        const note = notes[Math.floor(Math.random() * notes.length)];
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, audioCtxRef.current.currentTime);

        gain.gain.setValueAtTime(0.0001, audioCtxRef.current.currentTime);
        gain.gain.linearRampToValueAtTime(0.06, audioCtxRef.current.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 2.8);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        osc.stop(audioCtxRef.current.currentTime + 2.9);
      };

      playChime();
      audioIntervalRef.current = setInterval(() => {
        playChime();
        if (Math.random() > 0.4) {
          setTimeout(playChime, 300 + Math.random() * 500);
        }
      }, 2600);
    }
  };

  // Stamp collector
  const handleUnlockStamp = (item: CulturalItem) => {
    if (stamps.some(s => s.item_id === item.id)) return;
    const newStamp: PassportStamp = {
      id: `STAMP-${Date.now()}`,
      item_id: item.id,
      item_name: item.name,
      province: item.province,
      category: item.category,
      stamp_color: item.category === 'senjata' ? '#B45309' : item.category === 'kuliner' ? '#C25E38' : '#2563EB',
      unlocked_at: 'Baru saja dikunjungi',
      icon: item.category
    };
    setStamps(prev => [newStamp, ...prev]);
  };

  const handleOpenProvince = (provName: string, specificItem?: CulturalItem) => {
    setSelectedProvince(provName);
    const matched = specificItem || items.find(i => i.province.toLowerCase().includes(provName.toLowerCase()));
    if (matched) setSelectedItem(matched);
    setCurrentView('province');
  };

  // AI Insight Trigger (Opens PusakaAI RAG Chatbot)
  const handleOpenAIInsight = (item?: CulturalItem) => {
    setAiInsightItem(item || selectedItem || items[0]);
    setIsChatbotOpen(true);
  };

  // Crowdsource Actions
  const handleUpvoteCrowdsource = (id: string) => {
    setCrowdsourceItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, upvotes: item.upvotes + 1 };
      }
      return item;
    }));
  };

  const handleSubmitCrowdsource = (newItem: Omit<CrowdsourceItem, 'id' | 'upvotes' | 'status' | 'created_at'>) => {
    const created: CrowdsourceItem = {
      ...newItem,
      id: `CS-${Date.now()}`,
      upvotes: 1,
      status: 'verified_community',
      created_at: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setCrowdsourceItems(prev => [created, ...prev]);

    // Award immediate contributor passport stamp
    const contributorStamp: PassportStamp = {
      id: `STAMP-KONTRIBUTOR-${Date.now()}`,
      item_id: created.id,
      item_name: `Urun Daya: ${created.title}`,
      province: created.province,
      category: created.category,
      stamp_color: '#10B981',
      unlocked_at: 'Kontributor Komunitas Terverifikasi',
      icon: 'heart'
    };
    setStamps(prev => [contributorStamp, ...prev.filter(s => s.id !== contributorStamp.id)]);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-200 ${
      isDark 
        ? 'bg-[#070D18] text-stone-100 selection:bg-amber-400 selection:text-black' 
        : 'bg-[#FAF8F5] text-stone-900 selection:bg-amber-100 selection:text-stone-900'
    }`}>
      {/* VIEW 1: PURE 100% FULLSCREEN MAP (NO TOP NAVBAR STRIP, NO RIGHT MENU COVERING MAP) */}
      {currentView === 'map' && currentMapMode === 'geo' && (
        <InteractiveIndonesiaMap
          items={items}
          selectedItem={selectedItem}
          onSelectItem={(item) => setSelectedItem(item)}
          onOpenProvince={handleOpenProvince}
          onInspectItem={(item) => {
            setSelectedProvince(item.province);
            setSelectedItem(item);
            setCurrentView('province');
          }}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={toggleAudioAmbiance}
          onOpenGuideline={() => setIsGuidelineOpen(true)}
          currentMode={currentMapMode}
          onSwitchMode={(mode) => setCurrentMapMode(mode)}
          onOpenPassport={() => setIsPassportOpen(true)}
          stampCount={stamps.length}
          onOpenGameHub={handleOpenGameHub}
          onOpenChatbot={() => setIsChatbotOpen(true)}
        />
      )}

      {currentView === 'map' && currentMapMode === 'tmii' && (
        <TmiiThematicMap
          items={items}
          onOpenProvince={handleOpenProvince}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={toggleAudioAmbiance}
          onOpenGuideline={() => setIsGuidelineOpen(true)}
          currentMode={currentMapMode}
          onSwitchMode={(mode) => setCurrentMapMode(mode)}
          onOpenPassport={() => setIsPassportOpen(true)}
          stampCount={stamps.length}
          onOpenGameHub={handleOpenGameHub}
          onOpenChatbot={() => setIsChatbotOpen(true)}
        />
      )}

      {/* VIEW 2: DEDICATED PROVINCE CULTURAL PAGE (PRESTIGE IMOST/PLTS IKN AESTHETIC) */}
      {currentView === 'province' && (
        <ProvinceCulturalPage
          provinceName={selectedProvince}
          items={items}
          onBackToMap={() => setCurrentView('map')}
          onInspectItem={(item) => setInspectedItem(item)}
          onOpenARScan={(item) => setArModalItem(item)}
          onOpenGuideline={() => setIsGuidelineOpen(true)}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={toggleAudioAmbiance}
          availableProvinces={REGIONS.map(r => ({ name: r.name, island: r.island }))}
          onSelectProvince={(pName) => setSelectedProvince(pName)}
          onUnlockStamp={(customStamp) => {
            setStamps(prev => [customStamp, ...prev.filter(s => s.id !== customStamp.id)]);
          }}
          onOpenPassport={() => setIsPassportOpen(true)}
          stampCount={stamps.length}
          onOpenGameHub={handleOpenGameHub}
          onOpenGtaGame={() => setIsGtaJakartaOpen(true)}
        />
      )}

      {/* FULLSCREEN CULTURAL DOSSIER MODAL (Opened from Province Page, Map, or Dapobud) */}
      {inspectedItem && (
        <div
          onClick={() => setInspectedItem(null)}
          className="fixed inset-0 z-[2000] flex items-center justify-center p-3 sm:p-6 bg-[#1A1A17]/55 overflow-y-auto custom-scrollbar animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1180px] my-auto"
          >
            <CulturalDetailDossier
              item={inspectedItem}
              onOpenARScan={() => setArModalItem(inspectedItem)}
              onOpenBooking={() => setBookingModalItem(inspectedItem)}
              onUnlockStamp={() => handleUnlockStamp(inspectedItem)}
              onClose={() => setInspectedItem(null)}
              onOpenAIInsight={(item) => handleOpenAIInsight(item)}
            />
          </div>
        </div>
      )}

      {/* DAPOBUD RI Cultural Explorer Fullscreen Modal */}
      {isDapobudOpen && (
        <div 
          onClick={() => setIsDapobudOpen(false)}
          className="fixed inset-0 z-[2000] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto custom-scrollbar animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl my-auto animate-in zoom-in-95 duration-200"
          >
            <DapobudExplorer
              items={items}
              selectedItem={selectedItem}
              setSelectedItem={(item) => {
                if (item) {
                  setInspectedItem(item);
                  setIsDapobudOpen(false);
                }
              }}
              onInspectItem={(item) => {
                setInspectedItem(item);
                setIsDapobudOpen(false);
              }}
              onExploreAI={(item) => {
                setAiInsightItem(item);
                setIsAiInsightOpen(true);
              }}
              onClose={() => setIsDapobudOpen(false)}
            />
          </div>
        </div>
      )}

      {/* AI Heritage Insight Modal */}
      {isAiInsightOpen && (
        <div 
          onClick={() => setIsAiInsightOpen(false)}
          className="fixed inset-0 z-[2500] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto custom-scrollbar animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl my-auto animate-in zoom-in-95 duration-200"
          >
            <AiHeritageInsight
              items={items}
              preselectedItem={aiInsightItem}
              onClose={() => setIsAiInsightOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Urun Daya Komunitas Modal */}
      <CrowdsourceModal
        isOpen={isCrowdsourceOpen}
        onClose={() => setIsCrowdsourceOpen(false)}
        onSubmit={handleSubmitCrowdsource}
        communityItems={crowdsourceItems}
        onUpvote={handleUpvoteCrowdsource}
      />

      {/* AR QR Scan Modal */}
      {arModalItem && (
        <ArScanModal
          isOpen={!!arModalItem}
          onClose={() => setArModalItem(null)}
          item={arModalItem}
        />
      )}

      {/* Sanggar Workshop Booking Modal */}
      {bookingModalItem && (
        <ExperienceBookingModal
          isOpen={!!bookingModalItem}
          onClose={() => setBookingModalItem(null)}
          item={bookingModalItem}
        />
      )}

      {/* Paspor Kelana Budaya Modal */}
      <PasporKelanaModal
        isOpen={isPassportOpen}
        onClose={() => setIsPassportOpen(false)}
        stamps={stamps}
      />

      {/* Guideline / Panduan Jelajah Modal */}
      <GuidelineModal
        isOpen={isGuidelineOpen}
        onClose={() => setIsGuidelineOpen(false)}
      />

      {/* CRAZYGAMES BUDAYA RI MULTI-GAME HUB MODAL */}
      <CulturalGameHubModal
        isOpen={isGameHubOpen}
        onClose={() => setIsGameHubOpen(false)}
        preselectedProvince={gameHubProvince}
        onLaunchMonasGame={() => setIsMonasGameOpen(true)}
        onLaunchGtaGame={() => setIsGtaJakartaOpen(true)}
        onUnlockStamp={(customStamp) => {
          setStamps(prev => [customStamp, ...prev.filter(s => s.id !== customStamp.id)]);
        }}
      />

      {/* MONAS ADVENTURE RETRO WORLD GAME (16-Bit Harvest Moon RPG) */}
      <MonasAdventureGame
        isOpen={isMonasGameOpen}
        onClose={() => setIsMonasGameOpen(false)}
        onUnlockStamp={(customStamp) => {
          setStamps(prev => [customStamp, ...prev.filter(s => s.id !== customStamp.id)]);
        }}
        onOpenPassport={() => setIsPassportOpen(true)}
      />

      {/* GTA & ROBLOX JAKARTA 3D METROPOLITAN (Open-World 3D WebGL) */}
      <GtaJakarta3DGame
        isOpen={isGtaJakartaOpen}
        onClose={() => setIsGtaJakartaOpen(false)}
        onUnlockStamp={(customStamp) => {
          setStamps(prev => [customStamp, ...prev.filter(s => s.id !== customStamp.id)]);
        }}
      />

      {/* FLOATING PUSAKAAI RAG CHATBOT LAUNCHER */}
      <button
        type="button"
        onClick={() => setIsChatbotOpen(true)}
        className="fixed bottom-6 right-6 z-[1800] group flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 text-stone-950 font-serif font-black text-xs sm:text-sm shadow-[0_8px_30px_rgba(217,119,6,0.45)] hover:shadow-[0_12px_40px_rgba(217,119,6,0.65)] hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/70 cursor-pointer select-none"
        title="Tanya PusakaAI (Gemini RAG Budaya Nusantara)"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stone-950 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-stone-950"></span>
        </span>
        <span className="flex items-center gap-1.5 font-bold tracking-tight">
          <Sparkles className="w-4 h-4 text-stone-950" />
          <span>Tanya PusakaAI</span>
        </span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-stone-950/15 font-mono uppercase font-black tracking-wider">
          RAG
        </span>
      </button>

      {/* PUSAKAAI RAG CHATBOT MODAL */}
      <PusakaAiChatbotModal
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        currentProvince={currentView === 'province' ? selectedProvince : undefined}
        items={items}
        onInspectItem={(item) => setInspectedItem(item)}
        onOpenProvince={(provinceName) => {
          setSelectedProvince(provinceName);
          setCurrentView('province');
        }}
      />
    </div>
  );
}

export default App;
