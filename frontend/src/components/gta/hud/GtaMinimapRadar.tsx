import React from 'react';
import { MapPin, Landmark, Sparkles, TowerControl } from 'lucide-react';
import { Panel, Label } from './HudPrimitif';

interface GtaMinimapRadarProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  currentZone: 'park' | 'museum' | 'peak' | 'sanctum';
}

const ZONA = {
  museum: { ikon: Landmark, label: 'Ruang Kemerdekaan' },
  peak: { ikon: TowerControl, label: 'Dek Puncak 115 m' },
  sanctum: { ikon: Sparkles, label: 'Sanctum Pusaka' },
  park: { ikon: MapPin, label: 'Kawasan Medan Merdeka' }
} as const;

/** Radar. Bingkainya memakai permukaan kertas yang sama dengan panel HUD lain;
 *  isinya digambar di kanvas oleh collectiblesManager dengan palet yang sama. */
export const GtaMinimapRadar: React.FC<GtaMinimapRadarProps> = ({ canvasRef, currentZone }) => {
  const zona = ZONA[currentZone] || ZONA.park;
  const Ikon = zona.ikon;

  return (
    <div className="absolute bottom-6 left-6 z-40 flex flex-col items-start gap-2 pointer-events-none">
      <div className="relative w-36 h-36 rounded-full overflow-hidden border border-garis-2 elevasi-tinggi bg-kertas-2">
        <canvas ref={canvasRef} width={144} height={144} className="w-full h-full" />
        <span className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[9px] font-semibold text-abu">
          U
        </span>
      </div>

      <Panel className="px-2.5 py-1 flex items-center gap-1.5">
        <Ikon className="w-3 h-3 text-nila shrink-0" strokeWidth={1.9} />
        <Label>{zona.label}</Label>
      </Panel>
    </div>
  );
};
