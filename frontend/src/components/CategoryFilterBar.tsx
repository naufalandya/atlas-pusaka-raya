import React from 'react';
import { CulturalCategory } from '../types/heritage';
import { 
  Layers, 
  Shield, 
  Utensils, 
  Shirt, 
  Music, 
  Landmark, 
  Dices, 
  Leaf 
} from 'lucide-react';

interface CategoryFilterBarProps {
  activeCategory: CulturalCategory;
  onSelectCategory: (category: CulturalCategory) => void;
  categoryCounts: Record<string, number>;
}

interface CategoryOption {
  id: CulturalCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'semua', label: 'Semua Ragam', icon: Layers, description: 'Seluruh koleksi pusaka' },
  { id: 'senjata', label: 'Senjata Pusaka', icon: Shield, description: 'Keris, rencong & belati' },
  { id: 'kuliner', label: 'Kuliner & Rasa', icon: Utensils, description: 'Rendang, papeda & rempah' },
  { id: 'pakaian', label: 'Busana & Wastra', icon: Shirt, description: 'Batik, tenun ikat & songket' },
  { id: 'seni_pertunjukan', label: 'Seni Pertunjukan', icon: Music, description: 'Tari, musik tradisi & teater' },
  { id: 'arsitektur', label: 'Arsitektur & Cagar', icon: Landmark, description: 'Rumah adat & candi cagar' },
  { id: 'permainan', label: 'Permainan Rakyat', icon: Dices, description: 'Gasing, egrang & ketangkasan' },
  { id: 'gaya_hidup', label: 'Gaya Hidup & Jamu', icon: Leaf, description: 'Etnomedisin & kearifan lokal' }
];

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  activeCategory,
  onSelectCategory,
  categoryCounts
}) => {
  return (
    <div className="space-y-2.5 my-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Pilah Kategori Warisan:
          </span>
        </div>
        <span className="text-xs text-stone-400 hidden sm:inline">
          Filter peta dan arsip berdasarkan ragam kebudayaan
        </span>
      </div>

      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = activeCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`shrink-0 flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
                isSelected
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                  : 'bg-white text-stone-700 border-stone-200/90 hover:bg-stone-100/80 hover:text-stone-900 hover:border-stone-300'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-stone-500'}`} />
              <span className="font-semibold">{cat.label}</span>
              {count > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                    isSelected 
                      ? 'bg-stone-800 text-stone-300' 
                      : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
