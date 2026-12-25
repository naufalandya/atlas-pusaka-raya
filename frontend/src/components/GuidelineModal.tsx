import React from 'react';
import { X, Compass, Layers, QrCode, Volume2, MapPin, Sparkles, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface GuidelineModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuidelineModal: React.FC<GuidelineModalProps> = ({ isOpen, onClose }) => {
  const { isDark } = useTheme();

  if (!isOpen) return null;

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
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-5 right-5 p-2 rounded-xl transition-all cursor-pointer ${
            isDark
              ? 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-white/10'
              : 'bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200'
          }`}
          title="Tutup Panduan"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className={`flex items-center space-x-3.5 pb-4 border-b ${
          isDark ? 'border-white/10' : 'border-[#EAE5DC]'
        }`}>
          <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-400/30 text-amber-400 flex items-center justify-center shadow-xs">
            <Compass className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className={`text-xl font-serif font-semibold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                Panduan Eksplorasi Budaya
              </h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase border ${
                isDark ? 'bg-amber-400/15 text-amber-300 border-amber-400/30' : 'bg-stone-100 text-stone-700 border-stone-200'
              }`}>
                Guideline
              </span>
            </div>
            <p className={`text-xs font-sans mt-0.5 ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
              Cara menjelajahi warisan budaya nusantara di anjungan digital layar sentuh.
            </p>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`p-4 rounded-2xl border space-y-2 ${
            isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-[#EAE5DC]'
          }`}>
            <div className="flex items-center space-x-2 text-[#C25E38]">
              <MapPin className="w-4 h-4 text-amber-400" />
              <h4 className={`font-serif font-semibold text-sm ${isDark ? 'text-white' : 'text-stone-900'}`}>
                1. Sentuh Pin Daerah
              </h4>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Sentuh pin kultural di pulau mana saja (Jawa, Sumatera, Bali, Papua, dll) untuk membuka anjungan warisan budaya provinsi tersebut.
            </p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-2 ${
            isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-[#EAE5DC]'
          }`}>
            <div className="flex items-center space-x-2 text-amber-400">
              <Layers className="w-4 h-4 text-amber-400" />
              <h4 className={`font-serif font-semibold text-sm ${isDark ? 'text-white' : 'text-stone-900'}`}>
                2. Studio 3D Interaktif
              </h4>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Setiap karya budaya dilengkapi model 3D WebGL orbit 360°. Anda dapat memutar, memperbesar, dan melihat tekstur pusaka secara presisi.
            </p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-2 ${
            isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-[#EAE5DC]'
          }`}>
            <div className="flex items-center space-x-2 text-sky-400">
              <QrCode className="w-4 h-4 text-sky-400" />
              <h4 className={`font-serif font-semibold text-sm ${isDark ? 'text-white' : 'text-stone-900'}`}>
                3. Pindai AR di Smartphone
              </h4>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Pindai kode QR dengan kamera ponsel untuk memproyeksikan artefak langsung ke atas meja ruangan Anda (WebXR Augmented Reality).
            </p>
          </div>

          <div className={`p-4 rounded-2xl border space-y-2 ${
            isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-[#EAE5DC]'
          }`}>
            <div className="flex items-center space-x-2 text-emerald-400">
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <h4 className={`font-serif font-semibold text-sm ${isDark ? 'text-white' : 'text-stone-900'}`}>
                4. Audio Suasana Gamelan
              </h4>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Nyalakan tombol "Gamelan Suasana" di bilah atas untuk mendengarkan alunan pentatonik slendro/pelog yang menenangkan saat menjelajah.
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <div className={`p-3.5 rounded-2xl border flex items-center space-x-3 text-xs ${
          isDark ? 'bg-amber-400/10 border-amber-400/25 text-amber-200' : 'bg-amber-50/70 border-amber-200/80 text-amber-900'
        }`}>
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Data disinkronkan dengan inventaris resmi <strong>DAPOBUD Kementerian Kebudayaan RI</strong> dan Warisan Budaya Takbenda UNESCO.
          </span>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className={`px-5 py-2.5 rounded-xl font-sans font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer ${
              isDark
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950'
                : 'bg-stone-900 hover:bg-stone-800 text-white'
            }`}
          >
            Mengerti & Mulai Jelajah
          </button>
        </div>
      </div>
    </div>
  );
};