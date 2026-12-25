import React from 'react';
import { Sparkles, Compass } from 'lucide-react';

interface GtaDimensionLoadingScreenProps {
  active: boolean;
  mode: 'enter' | 'exit';
  progress: number;
  tipIndex?: number;
}

const CULTURAL_TIPS = [
  'Di dalam Bilik Suci bersemayam Pusaka Keris Naga Sasra yang melambangkan kedaulatan dwipantara.',
  'Gerbang Narnia Nusantara menghubungkan dimensi pusaka masa silam dengan denyut metropolitan Jakarta.',
  'Mahkota Kencana Hayam Wuruk merupakan mahakarya logam mulia dari era keemasan Majapahit abad ke-14.',
  'Aksara Kawi pada Prasasti Kuno menyimpan wasiat leluhur tentang kearifan menjaga bumi dan hutan pusaka.',
  'Getaran gong perunggu purba dipercaya mampu menyelaraskan energi mikrokosmos dan makrokosmos.'
];

export const GtaDimensionLoadingScreen: React.FC<GtaDimensionLoadingScreenProps> = ({
  active,
  mode,
  progress,
  tipIndex = 0
}) => {
  if (!active) return null;

  const currentTip = CULTURAL_TIPS[tipIndex % CULTURAL_TIPS.length];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-2xl text-white select-none transition-opacity duration-300">
      {/* Background Radial Glow & Animated Mystic Rings */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-amber-600/15 via-emerald-600/15 to-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        
        {/* Rotating Outer Sacred Mandala Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-amber-400/20 border-dashed animate-[spin_28s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border-2 border-emerald-400/25 border-dotted animate-[spin_18s_linear_infinite_reverse]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-amber-300/30 animate-[spin_12s_linear_infinite]" />
      </div>

      {/* Center Portal Core Graphic */}
      <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center">
        {/* Mystic Portal Emblem */}
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border-2 border-amber-400/60 shadow-[0_0_50px_rgba(245,158,11,0.4)] flex items-center justify-center backdrop-blur-md rotate-3 hover:rotate-0 transition-transform">
            <span className="text-4xl animate-bounce">
              {mode === 'enter' ? '🌀' : '🌳'}
            </span>
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-xs font-bold shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-mono font-bold tracking-widest uppercase mb-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>
            {mode === 'enter' ? '✨ GERBANG DIMENSI NARNIA TERBUKA' : '🚪 TRANSISI KE DUNIA NYATA'}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 mb-2">
          {mode === 'enter'
            ? 'MEMASUKI BILIK DIMENSI PUSAKA'
            : 'KEMBALI KE MEDAN MERDEKA MONAS'}
        </h2>

        {/* Subtitle */}
        <p className="text-slate-400 text-sm font-sans mb-8 leading-relaxed max-w-md">
          {mode === 'enter'
            ? 'Menembus tabir ruang dan waktu menuju Bilik Suci Kencana tempat pusaka agung para raja Nusantara bersemayam...'
            : 'Melangkah keluar dari bilik gaib dan kembali menjejakkan kaki di pelataran rumput Monumen Nasional Jakarta.'}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-slate-800/80 rounded-full h-3.5 p-0.5 border border-slate-700/80 shadow-inner mb-3 relative overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 transition-all duration-150 ease-out relative shadow-[0_0_15px_rgba(245,158,11,0.6)]"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          >
            {/* Shimmer light bar */}
            <div className="absolute inset-0 bg-white/25 animate-[pulse_1s_infinite]" />
          </div>
        </div>

        {/* Percentage & Status Label */}
        <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400 mb-8">
          <span className="flex items-center space-x-1.5 text-amber-300/90 font-semibold">
            <Compass className="w-3.5 h-3.5 animate-spin" />
            <span>
              {progress < 40
                ? 'Menyelaraskan Cakra Dimensi...'
                : progress < 80
                ? 'Membuka Segel Pintu Narnia...'
                : 'Menstabilkan Ruang Dimensi...'}
            </span>
          </span>
          <span className="font-bold text-amber-400 font-mono text-sm">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Wisdom / Trivia Quote Box */}
        <div className="w-full p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left flex items-start space-x-3">
          <span className="text-xl">📜</span>
          <div className="flex-1 text-xs text-slate-300 font-sans leading-relaxed">
            <span className="font-bold text-amber-300 uppercase tracking-wider block mb-0.5 font-mono text-[10px]">
              Kearifan Pusaka Nusantara:
            </span>
            {currentTip}
          </div>
        </div>
      </div>
    </div>
  );
};
