import React, { useState } from 'react';
import { CulturalItem } from '../types/heritage';
import { MapPin, Sparkles, Shield, ChevronRight } from 'lucide-react';

interface CulturalMapProps {
  items: CulturalItem[];
  onSelectItem: (item: CulturalItem) => void;
  onFilterProvince: (province: string) => void;
}

const ISLAND_REGIONS = [
  { name: 'Sumatera', code: 'SM', color: 'from-blue-600 to-indigo-700', provinces: ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Bangka Belitung', 'Bengkulu', 'Lampung'] },
  { name: 'Jawa', code: 'JW', color: 'from-amber-600 to-orange-700', provinces: ['DKI Jakarta', 'Jawa Barat', 'Banten', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur'] },
  { name: 'Bali & Nusa Tenggara', code: 'BN', color: 'from-emerald-600 to-teal-700', provinces: ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'] },
  { name: 'Kalimantan', code: 'KL', color: 'from-rose-600 to-pink-700', provinces: ['Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara'] },
  { name: 'Sulawesi', code: 'SL', color: 'from-cyan-600 to-blue-700', provinces: ['Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara'] },
  { name: 'Maluku & Papua', code: 'MP', color: 'from-purple-600 to-violet-700', provinces: ['Maluku', 'Maluku Utara', 'Papua', 'Papua Barat', 'Papua Selatan', 'Papua Tengah', 'Papua Pegunungan', 'Papua Barat Daya'] },
];

export const CulturalMap: React.FC<CulturalMapProps> = ({ items, onSelectItem, onFilterProvince }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('Jawa');

  const activeRegionData = ISLAND_REGIONS.find(r => r.name === selectedRegion) || ISLAND_REGIONS[1];
  const regionItems = items.filter(i => 
    activeRegionData.provinces.some(p => p.toLowerCase() === i.province.toLowerCase()) ||
    i.island_group.toLowerCase().includes(selectedRegion.toLowerCase().split(' ')[0])
  );

  return (
    <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-slate-900/60 my-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
              <MapPin className="w-4 h-4" />
            </span>
            <h3 className="text-lg font-bold text-white">Geospasial Budaya Nusantara (38 Provinsi)</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Peta sebaran penetapan Warisan Budaya Takbenda (WBTb) dan Objek Pemajuan Kebudayaan dari Sabang sampai Merauke.
          </p>
        </div>

        {/* Region Selector Pills */}
        <div className="flex flex-wrap gap-1.5">
          {ISLAND_REGIONS.map((r) => (
            <button
              key={r.name}
              onClick={() => setSelectedRegion(r.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedRegion === r.name
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Region Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Region Summary & Province List */}
        <div className="lg:col-span-1 space-y-4">
          <div className={`p-4 rounded-xl bg-gradient-to-br ${activeRegionData.color} text-white shadow-xl`}>
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider opacity-80">Gugus Kepulauan</span>
                <h4 className="text-xl font-black">{activeRegionData.name}</h4>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold">
                {activeRegionData.provinces.length} Provinsi
              </span>
            </div>
            <p className="text-xs opacity-90 mt-3">
              Menampilkan {regionItems.length} karya budaya terdata di platform dari kawasan ini.
            </p>
          </div>

          <div className="space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Daftar Provinsi di Kawasan Ini:
            </span>
            {activeRegionData.provinces.map((prov) => {
              const countInProv = items.filter(i => i.province.toLowerCase() === prov.toLowerCase()).length;
              return (
                <div
                  key={prov}
                  onClick={() => onFilterProvince(prov)}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 cursor-pointer transition-all group"
                >
                  <span className="text-xs text-slate-200 group-hover:text-amber-300 transition-colors">
                    {prov}
                  </span>
                  <div className="flex items-center space-x-1.5">
                    {countInProv > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {countInProv} WBTb
                      </span>
                    )}
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Featured Cultural Items in Selected Region */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Karya Budaya Unggulan di Kawasan {activeRegionData.name}
            </h5>
            <span className="text-xs text-amber-400 font-medium">
              {regionItems.length} Karya Terdaftar
            </span>
          </div>

          {regionItems.length === 0 ? (
            <div className="p-8 rounded-xl bg-slate-800/30 border border-slate-800 text-center">
              <p className="text-sm text-slate-400">
                Belum ada rekaman khusus untuk wilayah ini dalam sampel cepat. Anda dapat mengajukan tradisi lokal melalui tombol "Ajukan Budaya"!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {regionItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 hover:border-amber-500/50 cursor-pointer transition-all group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        {item.province}
                      </span>
                      <h6 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                        {item.name}
                      </h6>
                    </div>
                    {item.is_unesco && (
                      <span className="shrink-0 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40">
                        UNESCO
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-700/50 text-[11px] text-slate-400">
                    <span className="truncate max-w-[150px]">{item.domain}</span>
                    <span className="font-semibold text-slate-300 group-hover:text-amber-400">Detail →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
