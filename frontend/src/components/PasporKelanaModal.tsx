import React from 'react';
import { PassportStamp, CulturalCategory } from '../types/heritage';
import { 
  X, 
  Award, 
  Share2, 
  Shield, 
  Utensils, 
  Shirt, 
  Music, 
  Landmark, 
  Dices, 
  Leaf, 
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

interface PasporKelanaModalProps {
  isOpen: boolean;
  onClose: () => void;
  stamps: PassportStamp[];
}

export const PasporKelanaModal: React.FC<PasporKelanaModalProps> = ({
  isOpen,
  onClose,
  stamps
}) => {
  const { isDark } = useTheme();

  if (!isOpen) return null;

  const handleShare = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    if (navigator.share) {
      navigator.share({
        title: 'Paspor Kelana Budaya Nusantara Saya',
        text: `Saya telah mengoleksi ${stamps.length} stempel kebudayaan nusantara di Atlas Pusaka Nusantara!`,
        url: window.location.href
      }).catch(() => {});
    }
  };

  const getStampIcon = (cat: CulturalCategory) => {
    switch (cat) {
      case 'senjata': return Shield;
      case 'kuliner': return Utensils;
      case 'pakaian': return Shirt;
      case 'seni_pertunjukan': return Music;
      case 'arsitektur': return Landmark;
      case 'permainan': return Dices;
      case 'gaya_hidup': return Leaf;
      default: return Layers;
    }
  };

  const totalPossible = 10;
  const progressPercent = Math.min(100, Math.round((stamps.length / totalPossible) * 100));

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-sans animate-in fade-in duration-200"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in zoom-in-95 duration-200 border transition-colors ${
          isDark
            ? 'bg-[#0B1526]/98 border-amber-400/30 text-stone-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)]'
            : 'bg-white border-[#EAE5DC] text-stone-900'
        }`}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl transition-all cursor-pointer ${
            isDark
              ? 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-white/10'
              : 'bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200'
          }`}
          title="Tutup Paspor"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Passport Booklet Header */}
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b ${
          isDark ? 'border-white/10' : 'border-[#EAE5DC]'
        }`}>
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shadow-xs">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className={`text-xl font-serif font-semibold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  Paspor Kelana Nusantara
                </h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider border ${
                  isDark ? 'bg-amber-400/15 text-amber-300 border-amber-400/30' : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}>
                  KOLEKSI
                </span>
              </div>
              <p className={`text-xs font-sans mt-0.5 ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                Buku stempel jelajah warisan budaya nusantara dari 38 provinsi.
              </p>
            </div>
          </div>

          <button
            onClick={handleShare}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-sans font-semibold text-xs transition-all shadow-md active:scale-95 cursor-pointer ${
              isDark
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950'
                : 'bg-stone-900 hover:bg-stone-800 text-white'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Bagikan Koleksi</span>
          </button>
        </div>

        {/* Level & Progress Bar */}
        <div className={`p-4 rounded-2xl border space-y-2 ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-[#EAE5DC]'
        }`}>
          <div className="flex items-center justify-between text-xs">
            <span className={isDark ? 'text-slate-300' : 'text-stone-600'}>
              Status Penjelajah: <strong className={`font-serif font-semibold ${isDark ? 'text-amber-300' : 'text-stone-900'}`}>{stamps.length >= 5 ? 'Pengembara Nusantara Utama' : 'Penjelajah Pemula'}</strong>
            </span>
            <span className="font-mono text-xs text-amber-400 font-bold">
              {stamps.length} / {totalPossible} Stempel ({progressPercent}%)
            </span>
          </div>

          <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-stone-200'}`}>
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Stamped Grid */}
        <div>
          <h4 className={`text-xs font-mono uppercase tracking-widest mb-3 ${isDark ? 'text-amber-400' : 'text-stone-400'}`}>
            Cap Stempel Budaya yang Terkoleksi:
          </h4>

          {stamps.length === 0 ? (
            <div className={`p-8 rounded-2xl border text-center space-y-2 ${
              isDark ? 'bg-slate-900/40 border-white/10 text-slate-400' : 'bg-stone-50 border-stone-200 text-stone-500'
            }`}>
              <p className="text-xs">
                Belum ada stempel yang dikoleksi. Jelajahi peta dan klik tombol "Cap" untuk mengoleksi!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
              {stamps.map((stamp) => {
                const Icon = getStampIcon(stamp.category);
                return (
                  <div
                    key={stamp.id}
                    className={`p-4 rounded-2xl border flex flex-col items-center text-center space-y-2 relative group transition-all shadow-xs ${
                      isDark
                        ? 'bg-slate-900/70 border-white/10 hover:border-amber-400/50'
                        : 'bg-[#FAF8F5] border-amber-900/15 hover:border-[#C25E38]'
                    }`}
                  >
                    {/* Circular Rubber Stamp Graphic */}
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-amber-400/80 flex items-center justify-center bg-amber-400/10 text-amber-400 group-hover:rotate-12 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <h5 className={`text-xs font-serif font-semibold line-clamp-1 ${isDark ? 'text-white' : 'text-stone-900'}`}>{stamp.item_name}</h5>
                      <p className="text-[10px] font-sans text-amber-400 font-medium">{stamp.province}</p>
                      <span className={`font-mono text-[9px] block mt-0.5 ${isDark ? 'text-slate-500' : 'text-stone-400'}`}>{stamp.unlocked_at}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`pt-3 border-t flex items-center justify-between text-xs ${
          isDark ? 'border-white/10 text-slate-400' : 'border-stone-100 text-stone-500'
        }`}>
          <span className="font-sans">Klik tombol "Cap" pada objek budaya di peta untuk menambah stempel</span>
          <button
            onClick={onClose}
            className={`px-4 py-1.5 rounded-xl font-sans font-medium text-xs transition-all cursor-pointer ${
              isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
                : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
            }`}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};