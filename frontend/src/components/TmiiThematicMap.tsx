import React, { useState } from 'react';
import { CulturalItem } from '../types/heritage';
import { PROVINCE_REPRESENTATIONS } from '../data/provinceRepresentations';
import { 
  Compass, 
  MapPin, 
  Volume2, 
  VolumeX, 
  BookOpen, 
  Sparkles, 
  Info 
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface TmiiThematicMapProps {
  items: CulturalItem[];
  onOpenProvince: (provName: string) => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onOpenGuideline: () => void;
  onSwitchMode: (mode: 'geo' | 'tmii') => void;
  currentMode: 'geo' | 'tmii';
  onOpenPassport?: () => void;
  stampCount?: number;
  onOpenGameHub?: (province?: string) => void;
  onOpenChatbot?: () => void;
}

interface PavilionHotspot {
  id: string;
  name: string;
  xPct: number;
  yPct: number;
  badgeColor: string;
}

const TMII_PAVILIONS: PavilionHotspot[] = [
  // Sumatera
  { id: 'SM-ACH', name: 'Aceh', xPct: 31.5, yPct: 30.5, badgeColor: '#10B981' },
  { id: 'SM-SUMUT', name: 'Sumatera Utara', xPct: 35.5, yPct: 24.5, badgeColor: '#06B6D4' },
  { id: 'SM-SUMBAR', name: 'Sumatera Barat', xPct: 43.5, yPct: 32.5, badgeColor: '#F97316' },
  { id: 'SM-RIAU', name: 'Riau', xPct: 36.5, yPct: 34.0, badgeColor: '#84CC16' },
  { id: 'SM-JAMBI', name: 'Jambi', xPct: 30.0, yPct: 32.0, badgeColor: '#A855F7' },
  { id: 'SM-SUMSEL', name: 'Sumatera Selatan', xPct: 34.5, yPct: 37.0, badgeColor: '#F59E0B' },
  { id: 'SM-BKL', name: 'Bengkulu', xPct: 32.0, yPct: 38.5, badgeColor: '#EC4899' },
  { id: 'SM-LPG', name: 'Lampung', xPct: 39.5, yPct: 38.5, badgeColor: '#3B82F6' },

  // Jawa
  { id: 'JW-BANTEN', name: 'Banten', xPct: 45.5, yPct: 39.0, badgeColor: '#F43F5E' },
  { id: 'JW-DKI', name: 'DKI Jakarta', xPct: 33.5, yPct: 43.5, badgeColor: '#F59E0B' },
  { id: 'JW-JABAR', name: 'Jawa Barat', xPct: 40.5, yPct: 51.5, badgeColor: '#84CC16' },
  { id: 'JW-JATENG', name: 'Jawa Tengah', xPct: 47.5, yPct: 56.5, badgeColor: '#F59E0B' },
  { id: 'JW-DIY', name: 'DI Yogyakarta', xPct: 49.5, yPct: 60.5, badgeColor: '#EC4899' },
  { id: 'JW-JATIM', name: 'Jawa Timur', xPct: 52.5, yPct: 61.5, badgeColor: '#F97316' },

  // Bali & Nusa Tenggara
  { id: 'BN-BALI', name: 'Bali', xPct: 52.5, yPct: 55.5, badgeColor: '#F43F5E' },
  { id: 'BN-NTB', name: 'Nusa Tenggara Barat', xPct: 56.5, yPct: 61.0, badgeColor: '#8B5CF6' },
  { id: 'BN-NTT', name: 'Nusa Tenggara Timur', xPct: 59.5, yPct: 61.0, badgeColor: '#06B6D4' },

  // Kalimantan
  { id: 'KL-KALBAR', name: 'Kalimantan Barat', xPct: 50.5, yPct: 31.5, badgeColor: '#10B981' },
  { id: 'KL-KALTENG', name: 'Kalimantan Tengah', xPct: 55.5, yPct: 32.5, badgeColor: '#F59E0B' },
  { id: 'KL-KALSEL', name: 'Kalimantan Selatan', xPct: 57.5, yPct: 30.5, badgeColor: '#84CC16' },
  { id: 'KL-KALTIM', name: 'Kalimantan Timur', xPct: 54.5, yPct: 25.5, badgeColor: '#3B82F6' },

  // Sulawesi
  { id: 'SL-SULUT', name: 'Sulawesi Utara', xPct: 62.5, yPct: 22.5, badgeColor: '#EC4899' },
  { id: 'SL-SULTENG', name: 'Sulawesi Tengah', xPct: 62.5, yPct: 44.0, badgeColor: '#84CC16' },
  { id: 'SL-SULSEL', name: 'Sulawesi Selatan', xPct: 63.5, yPct: 58.5, badgeColor: '#06B6D4' },
  { id: 'SL-SULTRA', name: 'Sulawesi Tenggara', xPct: 66.5, yPct: 59.0, badgeColor: '#8B5CF6' },

  // Maluku & Papua
  { id: 'ML-MALUKU', name: 'Maluku', xPct: 67.5, yPct: 35.5, badgeColor: '#F59E0B' },
  { id: 'PP-PAPUA', name: 'Papua', xPct: 79.5, yPct: 53.5, badgeColor: '#F43F5E' }
];

export const TmiiThematicMap: React.FC<TmiiThematicMapProps> = ({
  items,
  onOpenProvince,
  isPlayingAudio,
  onToggleAudio,
  onOpenGuideline,
  onSwitchMode,
  currentMode,
  onOpenPassport,
  stampCount,
  onOpenGameHub,
  onOpenChatbot
}) => {
  const [hoveredPavilion, setHoveredPavilion] = useState<PavilionHotspot | null>(null);

  return (
    <div className="relative w-screen h-screen select-none overflow-hidden bg-[#7BB3CF] font-sans flex flex-col justify-center items-center">
      {/* 
        ========================================================================
        TOP CONTROLS ROW: RIGIDLY FIXED & BALANCED
        ========================================================================
      */}
      <div className="absolute top-4 left-4 right-4 z-[1000] flex items-center justify-between pointer-events-none">
        {/* Left: Mode Switcher */}
        <div className="flex items-center space-x-2.5 pointer-events-auto">
          <div className="bg-[#121E2A]/90 backdrop-blur-md p-1 rounded-2xl border border-white/20 shadow-2xl flex items-center space-x-1">
            <button
              onClick={() => onSwitchMode('geo')}
              className={`h-9 px-3.5 rounded-xl text-xs font-sans font-medium transition-all ${
                currentMode === 'geo'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-md'
                  : 'text-stone-300 hover:bg-white/10'
              }`}
            >
              🗺️ Peta Nusantara Fixed
            </button>
            <button
              onClick={() => onSwitchMode('tmii')}
              className={`h-9 px-3.5 rounded-xl text-xs font-sans font-medium transition-all ${
                currentMode === 'tmii'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-md'
                  : 'text-stone-300 hover:bg-white/10'
              }`}
            >
              🏛️ Denah Taman Jelajah TMII
            </button>
          </div>
        </div>

        {/* Right: Paspor, Audio, Theme Toggle & Guideline */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          {onOpenPassport && (
            <button
              onClick={onOpenPassport}
              className="h-10 px-3.5 rounded-2xl border text-xs font-sans font-bold flex items-center space-x-2 transition-all shadow-xl active:scale-95 cursor-pointer bg-gradient-to-r from-amber-500/30 to-amber-600/40 border-amber-400/60 text-amber-200 hover:brightness-110"
              title="Buka Paspor Kelana Budaya"
            >
              <span className="text-sm">🛂</span>
              <span className="hidden sm:inline">Paspor Budaya</span>
              {typeof stampCount === 'number' && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-400 text-stone-950 font-black text-[10px] shadow">
                  {stampCount}
                </span>
              )}
            </button>
          )}

          <ThemeToggle />

          <button
            onClick={onToggleAudio}
            className={`h-10 px-3.5 rounded-2xl text-xs font-sans font-medium border flex items-center space-x-2 transition-all shadow-xl active:scale-95 ${
              isPlayingAudio
                ? 'bg-amber-400 text-stone-950 border-amber-300 font-semibold'
                : 'bg-[#121E2A]/90 backdrop-blur-md hover:bg-white/10 text-stone-200 border-white/15'
            }`}
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="w-4 h-4 text-stone-950 animate-pulse" />
                <span className="hidden sm:inline">Gamelan Suasana</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-stone-400" />
                <span className="hidden sm:inline">Audio Hening</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenGuideline}
            className="h-10 px-3.5 rounded-2xl border border-white/15 bg-[#121E2A]/90 backdrop-blur-md hover:bg-white/10 text-white text-xs font-sans font-medium flex items-center space-x-1.5 transition-all shadow-xl active:scale-95"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Guideline</span>
          </button>
        </div>
      </div>

      {/* 
        ========================================================================
        CENTRAL ILLUSTRATED MAP CONTAINER (RIGIDLY FIXED TO INDONESIA / TMII)
        ========================================================================
      */}
      <div className="relative w-full h-full max-w-[1400px] max-h-[850px] p-2 sm:p-6 flex items-center justify-center">
        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 bg-[#80C2E8]">
          <img
            src="/tmii_map.png"
            alt="Denah Taman Jelajah Nusantara TMII"
            className="w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Central Danau Archipelago Callout */}
          <div 
            className="absolute left-[41%] top-[37%] w-[18%] h-[17%] rounded-full cursor-pointer group flex items-center justify-center"
            title="Danau Archipelago TMII (Miniatur Kepulauan Indonesia)"
            onClick={() => onOpenProvince('Jawa Tengah')}
          >
            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900/95 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1.5 rounded-xl border border-teal-400 shadow-2xl pointer-events-none whitespace-nowrap -translate-y-8 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              <span>Danau Archipelago • Miniatur Nusantara</span>
            </div>
          </div>

          {/* Interactive Cultural Hotspots */}
          {TMII_PAVILIONS.map((pav) => {
            const count = items.filter(i => i.province.toLowerCase().includes(pav.name.toLowerCase())).length;
            const isHovered = hoveredPavilion?.id === pav.id;
            const rep = PROVINCE_REPRESENTATIONS.find(r => r.provinceName.toLowerCase().includes(pav.name.toLowerCase()) && r.isPopular) ||
              PROVINCE_REPRESENTATIONS.find(r => r.provinceName.toLowerCase().includes(pav.name.toLowerCase()));

            return (
              <div
                key={pav.id}
                style={{
                  left: `${pav.xPct}%`,
                  top: `${pav.yPct}%`
                }}
                onMouseEnter={() => setHoveredPavilion(pav)}
                onMouseLeave={() => setHoveredPavilion(null)}
                onClick={() => onOpenProvince(pav.name)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
              >
                <div className="relative flex flex-col items-center">
                  {/* Floating Pulsing Glow Dot */}
                  <div 
                    className="w-4 h-4 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-150 border-2 border-white"
                    style={{ backgroundColor: pav.badgeColor }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>

                  {/* Province Tag Label with Cultural Emoji */}
                  <div 
                    className={`mt-1 px-2 py-0.5 rounded-md text-[10px] font-sans font-bold text-white shadow-xl whitespace-nowrap transition-all duration-200 border border-white/30 flex items-center space-x-1 ${
                      isHovered
                        ? 'scale-110 -translate-y-1 z-40 ring-2 ring-amber-300'
                        : 'opacity-90'
                    }`}
                    style={{ backgroundColor: pav.badgeColor }}
                  >
                    {rep && <span>{rep.emoji}</span>}
                    <span>{pav.name}</span>
                  </div>

                  {/* Expanded Hover Dossier Flyout */}
                  {isHovered && rep && (
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 bg-[#0E1622]/95 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/20 shadow-2xl min-w-[210px] pointer-events-none transform -translate-y-1 animate-in fade-in zoom-in-95 duration-150">
                      <div className="flex items-center justify-between pb-1.5 border-b border-white/10 text-[10px] font-mono text-stone-400">
                        <span>REPRESENTASI DAERAH</span>
                        <span className="text-amber-400 font-bold">{count} Ragam</span>
                      </div>
                      <div className="mt-2 flex items-center space-x-2">
                        <span className="text-2xl">{rep.emoji}</span>
                        <div>
                          <span className="font-serif font-black text-sm text-white block leading-tight">
                            {rep.title}
                          </span>
                          <span className="text-[11px] text-amber-300 font-sans block mt-0.5">
                            Provinsi {rep.provinceName}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-stone-300 font-sans mt-2 leading-relaxed">
                        {rep.description}
                      </p>
                      <div className="mt-2 text-[9px] font-mono uppercase tracking-wider text-teal-300 flex items-center justify-between pt-1.5 border-t border-white/10">
                        <span>{rep.secondaryTitle}</span>
                        <span className="font-bold underline">Buka Halaman &rarr;</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Status Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <div className="bg-[#121E2A]/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15 text-stone-300 text-xs font-mono shadow-2xl flex items-center space-x-2">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Klik anjungan provinsi mana saja untuk membuka anjungan budaya digital & 3D WebGL</span>
        </div>
      </div>
    </div>
  );
};
