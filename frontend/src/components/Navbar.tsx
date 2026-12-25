import React from 'react';
import { Compass, Award, Volume2, VolumeX, Sparkles, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenPassport: () => void;
  stampCount: number;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  selectedProvince?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPassport,
  stampCount,
  isPlayingAudio,
  onToggleAudio,
  selectedProvince
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#EAE5DC] h-16 select-none">
      <div className="w-full h-full px-4 sm:px-6 flex items-center justify-between">
        {/* Brand: Museum Editorial Typography */}
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-stone-900 text-stone-100 flex items-center justify-center shadow-xs border border-stone-800">
            <Compass className="w-5 h-5 text-amber-400 stroke-[1.75]" />
          </div>
          <div>
            <div className="flex items-center space-x-2.5">
              <h1 className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 leading-none">
                ATLAS PUSAKA NUSANTARA
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase bg-stone-100 text-stone-600 border border-stone-200">
                Katalog Digital
              </span>
            </div>
            <p className="text-[11px] font-sans font-normal text-stone-500 tracking-wide mt-0.5 hidden sm:block">
              Eksplorasi Warisan Budaya Adiluhung Indonesia
            </p>
          </div>
        </div>

        {/* Center: Live Inspection Indicator */}
        {selectedProvince && (
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-white/80 border border-stone-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-[11px] font-sans font-medium text-stone-600">
              Menjelajahi: <strong className="font-serif font-semibold text-stone-900">{selectedProvince}</strong>
            </span>
          </div>
        )}

        {/* Right Action Tools: Pure Discovery & Taste */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Audio Ambiance Toggle */}
          <button
            onClick={onToggleAudio}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl text-xs font-sans font-medium border transition-all ${
              isPlayingAudio
                ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-xs'
                : 'bg-white hover:bg-stone-50 text-stone-600 border-stone-200 shadow-xs'
            }`}
            title="Musik Suasana Tradisi Nusantara"
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                <span className="hidden sm:inline">Gamelan Suasana</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-stone-400" />
                <span className="hidden sm:inline">Audio Hening</span>
              </>
            )}
          </button>

          {/* Passport Booklet Modal Button */}
          <button
            onClick={onOpenPassport}
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 text-xs font-sans font-medium transition-all shadow-xs"
            title="Buka Paspor Kelana Saya"
          >
            <Award className="w-3.5 h-3.5 text-amber-700" />
            <span>Paspor Kelana</span>
            <span className="font-mono text-[10px] font-semibold px-1.5 py-0.2 rounded-md bg-stone-100 text-stone-700 border border-stone-200">
              {stampCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};