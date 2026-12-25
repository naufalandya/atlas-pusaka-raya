import React from 'react';
import { Tuts } from '../../shared/LembarPusaka';

const KENDALI: { tuts: string; label: string }[] = [
  { tuts: 'WASD', label: 'Gerak' },
  { tuts: 'Spasi', label: 'Lompat' },
  { tuts: 'F', label: 'Bajaj' },
  { tuts: 'R', label: 'Reset' },
  { tuts: 'E', label: 'Interaksi' },
  { tuts: 'B', label: 'Bengkel' }
];

/** Legenda kendali — satu pil kertas, sebahasa dengan ajakan interaksi dan
 *  bilah pemberitahuan di layar yang sama. */
export const GtaControlsGuide: React.FC = () => (
  <div className="absolute bottom-6 right-6 z-[3800] hidden sm:block pointer-events-none">
    <div className="px-3.5 py-2 rounded-full bg-kertas border border-garis elevasi-tinggi flex items-center gap-3.5">
      {KENDALI.map((k) => (
        <span key={k.tuts} className="flex items-center gap-1.5">
          <Tuts>{k.tuts}</Tuts>
          <span className="font-sans text-[11.5px] text-tinta-2">{k.label}</span>
        </span>
      ))}
    </div>
  </div>
);
