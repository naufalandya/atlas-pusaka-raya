import React from 'react';

interface GtaTimeTransitionOverlayProps {
  isTimeTransitioning: boolean;
  isNightMode: boolean;
}

export const GtaTimeTransitionOverlay: React.FC<GtaTimeTransitionOverlayProps> = ({
  isTimeTransitioning,
  isNightMode
}) => {
  if (!isTimeTransitioning) return null;

  return (
    <div className="fixed inset-0 z-[4500] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200 pointer-events-auto">
      <div className="relative mb-5">
        <div className="w-20 h-20 rounded-3xl bg-amber-400/20 border-2 border-amber-400/60 flex items-center justify-center text-4xl shadow-[0_0_40px_rgba(245,158,11,0.4)] animate-bounce">
          {isNightMode ? '☀️' : '🌙'}
        </div>
        <div className="absolute -inset-1 rounded-3xl border border-amber-400/30 animate-ping pointer-events-none" />
      </div>

      <h3 className="text-xl sm:text-2xl font-serif font-black text-amber-200 tracking-wide mb-2">
        {isNightMode ? 'Menerbitkan Mentari Pagi Jakarta...' : 'Menyalakan Gemerlap Malam Metropolitan...'}
      </h3>
      <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-md mb-5 leading-relaxed">
        {isNightMode
          ? 'Menyesuaikan pencahayaan panorama Monas, langit biru cerah, bayangan terik, dan kabut hangat ibu kota.'
          : 'Mengaktifkan 18 lampu jalan PJU Sudirman, sorot cawan emas Monas, lampu kota, dan atraksi air mancur Bundaran HI.'}
      </p>

      <div className="flex items-center space-x-2.5 text-xs font-mono text-amber-300 bg-amber-400/15 border border-amber-400/40 px-4 py-2 rounded-xl">
        <div className="w-3.5 h-3.5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <span>Memperbarui Atmosfer & Pencahayaan...</span>
      </div>
    </div>
  );
};
