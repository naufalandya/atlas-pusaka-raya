import React from 'react';
import { RotateCcw, Bike, Megaphone } from 'lucide-react';
import { Panel, Pemisah, Label, Angka, TombolHud, TombolHudIsi } from './HudPrimitif';

interface GtaSpeedometerProps {
  inVehicle: boolean;
  vehicleSpeed: number;
  isDrifting: boolean;
  onHonk: () => void;
  onResetVehicle?: () => void;
}

export const GtaSpeedometer: React.FC<GtaSpeedometerProps> = ({
  inVehicle,
  vehicleSpeed,
  isDrifting,
  onHonk,
  onResetVehicle
}) => {
  if (!inVehicle) return null;

  return (
    <div className="absolute bottom-6 left-48 z-40 pointer-events-none">
      <Panel interaktif className="h-14 px-3 flex items-center gap-3 anim-kaki">
        <span className="w-9 h-9 rounded-lg bg-soga-soft border border-soga flex items-center justify-center text-soga shrink-0">
          <Bike className="w-4 h-4" strokeWidth={1.8} />
        </span>

        <span className="flex flex-col shrink-0">
          <span className="flex items-center gap-1.5">
            <Label>Bajaj</Label>
            {isDrifting && (
              <span className="px-1.5 rounded bg-merah-soft border border-merah font-sans text-[9.5px] font-bold uppercase tracking-wider text-merah">
                Drift
              </span>
            )}
          </span>
          <span className="flex items-baseline gap-1">
            <Angka className="text-[19px] font-semibold text-tinta leading-none">{vehicleSpeed}</Angka>
            <span className="font-sans text-[10px] text-abu">km/jam</span>
          </span>
        </span>

        <Pemisah />

        <TombolHudIsi warna="soga" ikon={Megaphone} onClick={onHonk} title="Klakson [H]">
          Tin-tin
        </TombolHudIsi>

        {onResetVehicle && (
          <TombolHud ikon={RotateCcw} onClick={onResetVehicle} title="Kembalikan posisi bajaj [R]">
            Reset
          </TombolHud>
        )}
      </Panel>
    </div>
  );
};
