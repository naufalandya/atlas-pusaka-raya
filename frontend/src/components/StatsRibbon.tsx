import React from 'react';
import { DapobudStats } from '../types/heritage';
import { ShieldCheck, AlertCircle, MapPin, Globe, Award } from 'lucide-react';

interface StatsRibbonProps {
  stats: DapobudStats;
}

export const StatsRibbon: React.FC<StatsRibbonProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
      {/* Metric 1 */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs hover:border-stone-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-500">Warisan Budaya Terdata</span>
          <Award className="w-4 h-4 text-amber-600" />
        </div>
        <div className="mt-2 flex items-baseline space-x-1.5">
          <span className="text-2xl font-black text-stone-900">{stats.total_records.toLocaleString()}</span>
          <span className="text-[11px] text-stone-400 font-medium">SK Resmi WBTb</span>
        </div>
      </div>

      {/* Metric 2 */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs hover:border-stone-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-500">Pengakuan Dunia</span>
          <Globe className="w-4 h-4 text-sky-600" />
        </div>
        <div className="mt-2 flex items-baseline space-x-1.5">
          <span className="text-2xl font-black text-stone-900">{stats.total_unesco}</span>
          <span className="text-[11px] text-sky-700 font-medium">UNESCO World Heritage</span>
        </div>
      </div>

      {/* Metric 3 */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs hover:border-stone-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-500">Cakupan Wilayah</span>
          <MapPin className="w-4 h-4 text-emerald-600" />
        </div>
        <div className="mt-2 flex items-baseline space-x-1.5">
          <span className="text-2xl font-black text-stone-900">{stats.total_provinces}</span>
          <span className="text-[11px] text-stone-400 font-medium">Provinsi Nusantara</span>
        </div>
      </div>

      {/* Metric 4 */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs hover:border-stone-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-stone-500">Status Kritis / Langka</span>
          <AlertCircle className="w-4 h-4 text-rose-500" />
        </div>
        <div className="mt-2 flex items-baseline space-x-1.5">
          <span className="text-2xl font-black text-rose-600">{stats.total_endangered}</span>
          <span className="text-[11px] text-rose-500 font-medium">Prioritas Pelestarian</span>
        </div>
      </div>
    </div>
  );
};
