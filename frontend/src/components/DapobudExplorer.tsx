import React, { useState } from 'react';
import { CulturalItem, CulturalCategory } from '../types/heritage';
import { useTheme } from '../context/ThemeContext';
import { 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertCircle, 
  X, 
  MapPin, 
  ArrowRight,
  Shield, 
  Utensils, 
  Shirt, 
  Music, 
  Landmark, 
  Dices, 
  Leaf, 
  Layers,
  Sparkles,
  QrCode,
  BookOpen,
  Award
} from 'lucide-react';

export interface DapobudExplorerProps {
  items: CulturalItem[];
  selectedItem?: CulturalItem | null;
  setSelectedItem?: (item: CulturalItem | null) => void;
  onExploreAI: (item: CulturalItem) => void;
  activeCategory?: CulturalCategory;
  onSelectCategory?: (cat: CulturalCategory) => void;
  onInspectItem?: (item: CulturalItem) => void;
  onClose?: () => void;
}

const CATEGORY_TAGS: { id: CulturalCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'semua', label: 'Semua Ragam', icon: Layers },
  { id: 'senjata', label: 'Senjata Pusaka', icon: Shield },
  { id: 'kuliner', label: 'Kuliner & Rasa', icon: Utensils },
  { id: 'pakaian', label: 'Busana & Wastra', icon: Shirt },
  { id: 'seni_pertunjukan', label: 'Seni Pertunjukan', icon: Music },
  { id: 'arsitektur', label: 'Arsitektur & Cagar', icon: Landmark },
  { id: 'permainan', label: 'Permainan Rakyat', icon: Dices },
  { id: 'gaya_hidup', label: 'Gaya Hidup & Jamu', icon: Leaf }
];

export const DapobudExplorer: React.FC<DapobudExplorerProps> = ({
  items,
  selectedItem,
  setSelectedItem,
  onExploreAI,
  activeCategory: propActiveCategory,
  onSelectCategory: propOnSelectCategory,
  onInspectItem,
  onClose
}) => {
  const { isDark } = useTheme();
  const [internalCategory, setInternalCategory] = useState<CulturalCategory>('semua');
  const activeCategory = propActiveCategory !== undefined ? propActiveCategory : internalCategory;

  const handleSelectCategory = (cat: CulturalCategory) => {
    if (propOnSelectCategory) {
      propOnSelectCategory(cat);
    } else {
      setInternalCategory(cat);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUnesco, setOnlyUnesco] = useState(false);
  const [onlyEndangered, setOnlyEndangered] = useState(false);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.philosophical_meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      activeCategory === 'semua' || item.category === activeCategory;

    const matchesUnesco = !onlyUnesco || item.is_unesco;
    const matchesEndangered = !onlyEndangered || item.is_endangered;

    return matchesSearch && matchesCategory && matchesUnesco && matchesEndangered;
  });

  const getCategoryMeta = (cat: CulturalCategory) => {
    switch (cat) {
      case 'senjata': return { label: 'Senjata', icon: Shield, color: 'text-amber-500' };
      case 'kuliner': return { label: 'Kuliner', icon: Utensils, color: 'text-orange-500' };
      case 'pakaian': return { label: 'Busana', icon: Shirt, color: 'text-purple-500' };
      case 'seni_pertunjukan': return { label: 'Seni', icon: Music, color: 'text-rose-500' };
      case 'arsitektur': return { label: 'Arsitektur', icon: Landmark, color: 'text-sky-500' };
      case 'permainan': return { label: 'Permainan', icon: Dices, color: 'text-emerald-500' };
      case 'gaya_hidup': return { label: 'Gaya Hidup', icon: Leaf, color: 'text-teal-500' };
      default: return { label: 'Budaya', icon: Layers, color: 'text-amber-500' };
    }
  };

  const unescoCount = items.filter(i => i.is_unesco).length;
  const endangeredCount = items.filter(i => i.is_endangered).length;

  return (
    <div className={`space-y-6 transition-colors ${isDark ? 'text-stone-100' : 'text-stone-900'}`}>
      {/* 
        ========================================================================
        KEMENDIKBUD DAPOBUD RI OFFICIAL BANNER & KPI STATS
        ========================================================================
      */}
      <div className={`p-6 sm:p-7 rounded-3xl border relative overflow-hidden transition-all shadow-xl ${
        isDark 
          ? 'bg-gradient-to-r from-[#0C1B33] via-[#091528] to-[#070D18] border-amber-400/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)]' 
          : 'bg-gradient-to-r from-[#FFFDF9] via-[#FAF6ED] to-[#F5EFE0] border-amber-200/80 shadow-md'
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold tracking-wider uppercase border flex items-center gap-1.5 ${
                isDark ? 'bg-amber-400/20 text-amber-300 border-amber-400/40' : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                <span>🏛️</span>
                <span>DAPOBUD RI • KEMENTERIAN KEBUDAYAAN</span>
              </span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                Basis Data Warisan Budaya Takbenda (WBTb)
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight">
              Eksplorasi Warisan Budaya Nusantara
            </h2>

            <p className={`text-xs sm:text-sm font-sans leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Jelajahi inventarisasi pusaka adiluhung, seni pertunjukan sakral, busana wastra, hingga kuliner pusaka dari 38 provinsi di bawah kurasi resmi Dapobud RI.
            </p>
          </div>

          {/* KPI Indicators */}
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <div className={`px-3.5 py-2.5 rounded-2xl border text-center min-w-[90px] ${
              isDark ? 'bg-slate-900/80 border-white/10' : 'bg-white border-stone-200 shadow-xs'
            }`}>
              <div className="text-lg font-black font-mono text-amber-400">1.980+</div>
              <div className={`text-[10px] font-medium uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                Warisan WBTb
              </div>
            </div>

            <div className={`px-3.5 py-2.5 rounded-2xl border text-center min-w-[90px] ${
              isDark ? 'bg-sky-950/40 border-sky-400/30' : 'bg-sky-50 border-sky-200 shadow-xs'
            }`}>
              <div className="text-lg font-black font-mono text-sky-400">13</div>
              <div className={`text-[10px] font-medium uppercase tracking-wider ${isDark ? 'text-sky-300' : 'text-sky-800'}`}>
                UNESCO Dunia
              </div>
            </div>

            <div className={`px-3.5 py-2.5 rounded-2xl border text-center min-w-[90px] ${
              isDark ? 'bg-rose-950/40 border-rose-400/30' : 'bg-rose-50 border-rose-200 shadow-xs'
            }`}>
              <div className="text-lg font-black font-mono text-rose-400">47</div>
              <div className={`text-[10px] font-medium uppercase tracking-wider ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>
                Warisan Kritis
              </div>
            </div>

            <div className={`px-3.5 py-2.5 rounded-2xl border text-center min-w-[90px] ${
              isDark ? 'bg-emerald-950/40 border-emerald-400/30' : 'bg-emerald-50 border-emerald-200 shadow-xs'
            }`}>
              <div className="text-lg font-black font-mono text-emerald-400">38</div>
              <div className={`text-[10px] font-medium uppercase tracking-wider ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                Provinsi
              </div>
            </div>
          </div>
        </div>

        {/* Close Button if inside Modal */}
        {onClose && (
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 p-2 rounded-xl transition-all cursor-pointer z-20 ${
              isDark 
                ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-white/10' 
                : 'bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-200'
            }`}
            title="Tutup Dapobud Explorer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 
        ========================================================================
        SEARCH & MULTI-FILTER BAR
        ========================================================================
      */}
      <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-4 ${
        isDark ? 'bg-[#0B1527] border-white/10' : 'bg-white border-stone-200'
      }`}>
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-stone-400'}`} />
            <input
              type="text"
              placeholder="Cari pusaka, tarian, rasa kuliner, atau nama daerah..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-8 py-2.5 rounded-xl text-xs transition-all focus:outline-none focus:ring-2 ${
                isDark
                  ? 'bg-slate-900/80 border border-slate-700 text-white placeholder-slate-400 focus:ring-amber-400 focus:bg-slate-900'
                  : 'bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 focus:ring-stone-900 focus:bg-white'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400 hover:text-white' : 'text-stone-400 hover:text-stone-700'}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setOnlyUnesco(!onlyUnesco)}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                onlyUnesco
                  ? (isDark ? 'bg-sky-500/20 text-sky-300 border-sky-400/50 shadow-xs' : 'bg-sky-50 text-sky-800 border-sky-300')
                  : (isDark ? 'bg-slate-900/60 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50')
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Warisan Dunia UNESCO ({unescoCount})</span>
            </button>

            <button
              onClick={() => setOnlyEndangered(!onlyEndangered)}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                onlyEndangered
                  ? (isDark ? 'bg-rose-500/20 text-rose-300 border-rose-400/50 shadow-xs' : 'bg-rose-50 text-rose-800 border-rose-300')
                  : (isDark ? 'bg-slate-900/60 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50')
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
              <span>Warisan Kritis ({endangeredCount})</span>
            </button>
          </div>
        </div>

        {/* Quick Category Filter Pills */}
        <div className={`flex items-center space-x-2 overflow-x-auto pt-2 border-t scrollbar-none ${
          isDark ? 'border-white/10' : 'border-stone-100'
        }`}>
          {CATEGORY_TAGS.map((tag) => {
            const Icon = tag.icon;
            const isSelected = activeCategory === tag.id;
            return (
              <button
                key={tag.id}
                onClick={() => handleSelectCategory(tag.id)}
                className={`shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer ${
                  isSelected
                    ? (isDark ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md font-bold' : 'bg-stone-900 text-white border-stone-900 shadow-xs')
                    : (isDark ? 'bg-slate-900/70 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100')
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? (isDark ? 'text-stone-950' : 'text-amber-400') : (isDark ? 'text-slate-400' : 'text-stone-500')}`} />
                <span>{tag.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 
        ========================================================================
        GRID OF DAPOBUD CULTURAL CARDS
        ========================================================================
      */}
      {filteredItems.length === 0 ? (
        <div className={`text-center py-16 rounded-3xl border ${
          isDark ? 'bg-[#0B1527] border-white/10 text-slate-400' : 'bg-white border-stone-200 text-stone-500'
        }`}>
          <Layers className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-serif text-lg font-bold">Tidak ada objek budaya yang sesuai.</p>
          <p className="text-xs mt-1">Coba sesuaikan kata kunci pencarian atau matikan filter kategori.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const meta = getCategoryMeta(item.category);
            const MetaIcon = meta.icon;

            const handleCardClick = () => {
              if (onInspectItem) {
                onInspectItem(item);
              } else if (setSelectedItem) {
                setSelectedItem(item);
              }
            };

            return (
              <div
                key={item.id}
                onClick={handleCardClick}
                className={`group rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col cursor-pointer ${
                  isDark 
                    ? 'bg-[#0B1527] border-white/10 hover:border-amber-400/40 hover:shadow-[0_12px_36px_rgba(245,158,11,0.12)]' 
                    : 'bg-white border-stone-200 hover:border-stone-300 hover:shadow-lg'
                }`}
              >
                {/* Card Thumbnail */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={item.media_thumbnail}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>

                  {/* Category Pill on Image */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/95 text-stone-800 shadow-xs backdrop-blur-xs">
                      <MetaIcon className={`w-3 h-3 ${meta.color}`} />
                      <span>{meta.label}</span>
                    </span>
                    {item.is_unesco && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-600 text-white shadow-xs flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>UNESCO</span>
                      </span>
                    )}
                    {item.is_endangered && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-600 text-white shadow-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Kritis</span>
                      </span>
                    )}
                  </div>

                  {/* Province Pill */}
                  <div className="absolute bottom-3 left-3">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-stone-900/90 text-white backdrop-blur-xs border border-white/10">
                      <MapPin className="w-3 h-3 mr-0.5 text-amber-400" />
                      {item.province}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className={`text-base font-bold transition-colors font-serif ${
                      isDark ? 'text-white group-hover:text-amber-300' : 'text-stone-900 group-hover:text-amber-800'
                    }`}>
                      {item.name}
                    </h4>
                    <p className={`text-xs italic mt-0.5 line-clamp-1 ${isDark ? 'text-amber-300/80' : 'text-amber-700'}`}>
                      "{item.tagline}"
                    </p>
                    <p className={`text-xs mt-2 line-clamp-2 leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className={`pt-3 border-t flex items-center justify-between gap-2 ${
                    isDark ? 'border-white/10 text-slate-400' : 'border-stone-100 text-stone-500'
                  }`}>
                    {/* Action 1: Kurasi AI Quick Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onExploreAI(item);
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-all border cursor-pointer active:scale-95 ${
                        isDark 
                          ? 'bg-amber-400/15 hover:bg-amber-400/30 text-amber-300 border-amber-400/40' 
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200'
                      }`}
                      title="Analisis Makna & Filosofi dengan AI"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Kurasi AI</span>
                    </button>

                    {/* Action 2: Inspect Detail / 3D Viewer */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick();
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-all cursor-pointer group-hover:translate-x-0.5 ${
                        isDark 
                          ? 'text-white hover:text-amber-300' 
                          : 'text-stone-900 hover:text-amber-800'
                      }`}
                    >
                      <span>Buka 3D & Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
