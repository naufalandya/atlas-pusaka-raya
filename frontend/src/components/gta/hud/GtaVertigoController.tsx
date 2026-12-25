import React from 'react';

interface GtaVertigoControllerProps {
  currentZone?: 'park' | 'museum' | 'peak' | 'sanctum';
  isVertigoView: boolean;
  vertigoSide: 'south' | 'north' | 'east' | 'west';
  onToggleVertigo: () => void;
  onSelectSide: (side: 'south' | 'north' | 'east' | 'west') => void;
}

export const GtaVertigoController: React.FC<GtaVertigoControllerProps> = ({
  currentZone = 'peak',
  isVertigoView,
  vertigoSide,
  onToggleVertigo,
  onSelectSide
}) => {
  if (currentZone !== 'peak') return null;
  return (
    <div className="absolute top-20 right-4 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      <button
        onClick={onToggleVertigo}
        className={`px-4 py-2.5 rounded-2xl font-sans font-black text-xs cursor-pointer shadow-2xl transition-all flex items-center space-x-2 ${
          isVertigoView
            ? 'bg-red-600 hover:bg-red-500 text-white ring-2 ring-red-300'
            : 'bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-stone-950 hover:brightness-110 ring-2 ring-amber-300 animate-pulse'
        }`}
      >
        <span className="text-base">{isVertigoView ? '✖' : '🏙️'}</span>
        <span>{isVertigoView ? 'Keluar Mode Vertigo [V / ESC]' : 'Mode Lihat ke Bawah dari Puncak [V]'}</span>
      </button>

      {isVertigoView && (
        <div className="bg-stone-950/95 backdrop-blur-xl border border-amber-400/80 rounded-2xl p-3.5 text-xs text-white shadow-[0_0_35px_rgba(245,158,11,0.35)] flex flex-col gap-2.5 w-80 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-amber-400/30 pb-2">
            <div className="flex items-center space-x-2">
              <span className="text-lg">🔭</span>
              <span className="font-bold text-amber-300 tracking-wide">Pemandangan Vertigo 265m</span>
            </div>
            <span className="text-[10px] bg-amber-400 text-stone-950 px-2 py-0.5 rounded-full font-mono font-black">
              -82° Plunge
            </span>
          </div>
          <p className="text-[11px] text-stone-300 leading-snug">
            Kamera berada tepat di tepi luar pagar balkon, memandang curam ke bawah menembus tiang obelisk, cawan, dan kota!
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onSelectSide('south')}
              className={`py-1.5 px-2 rounded-xl font-bold text-[11px] cursor-pointer transition-all ${
                vertigoSide === 'south'
                  ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
              }`}
            >
              ⬇️ Sisi Selatan (Sudirman)
            </button>
            <button
              onClick={() => onSelectSide('north')}
              className={`py-1.5 px-2 rounded-xl font-bold text-[11px] cursor-pointer transition-all ${
                vertigoSide === 'north'
                  ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
              }`}
            >
              ⬆️ Sisi Utara (Istana)
            </button>
            <button
              onClick={() => onSelectSide('east')}
              className={`py-1.5 px-2 rounded-xl font-bold text-[11px] cursor-pointer transition-all ${
                vertigoSide === 'east'
                  ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
              }`}
            >
              ➡️ Sisi Timur (Gambir)
            </button>
            <button
              onClick={() => onSelectSide('west')}
              className={`py-1.5 px-2 rounded-xl font-bold text-[11px] cursor-pointer transition-all ${
                vertigoSide === 'west'
                  ? 'bg-amber-400 text-stone-950 shadow-md ring-1 ring-amber-200'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
              }`}
            >
              ⬅️ Sisi Barat (Museum)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
