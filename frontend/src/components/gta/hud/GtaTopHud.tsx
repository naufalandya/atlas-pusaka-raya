import React from 'react';
import {
  Volume2,
  VolumeX,
  Radio,
  Maximize2,
  Minimize2,
  HelpCircle,
  X,
  Palette,
  Landmark,
  Wallet,
  Star,
  Sun,
  Moon,
  Trees,
  ArrowUpFromLine,
  ArrowDownToLine,
  Sparkles,
  TowerControl
} from 'lucide-react';
import { RadioStation, JourneyStage } from '../types';
import { RADIO_STATIONS } from '../constants/gameData';
import { Panel, Pemisah, TombolHud, TombolHudIsi, TombolHudGaris, Angka } from './HudPrimitif';
import { GtaQuestTracker } from './GtaQuestTracker';

interface GtaTopHudProps {
  karmaStars: number;
  rupiahCoins: number;
  activeRadio: RadioStation;
  isRadioPlaying: boolean;
  isNightMode: boolean;
  isFullscreen: boolean;
  isTimeTransitioning: boolean;
  currentZone?: 'park' | 'museum' | 'peak' | 'sanctum';
  onExitToPark?: () => void;
  onTakeElevatorToPeak?: () => void;
  onTakeElevatorToMuseum?: () => void;
  onToggleRadio: (playing: boolean) => void;
  onCycleRadio: () => void;
  onToggleDayNight: () => void;
  onToggleFullscreen: () => void;
  onOpenShop: () => void;
  onOpenHelp: () => void;
  onClose: () => void;
  /* Pelacak misi ikut di baris ini. Sebelumnya ia dipasang terpisah dengan
     `left-1/2 -translate-x-1/2`, sehingga pada layar sempit ia menimpa panel
     kiri dan kanan — teks babak dan instruksi terpotong. Satu baris flex
     membuat ketiganya tidak mungkin bertabrakan. */
  currentStage: JourneyStage;
  timeTrialTimer: number | null;
  timeTrialCheckpoint: number;
}

const ZONA = {
  museum: { ikon: Landmark, label: 'Ruang Kemerdekaan', ket: '−50 m' },
  sanctum: { ikon: Sparkles, label: 'Sanctum Pusaka', ket: '−180 m' },
  peak: { ikon: TowerControl, label: 'Dek Observasi Puncak', ket: '115 m' }
} as const;

export const GtaTopHud: React.FC<GtaTopHudProps> = ({
  karmaStars,
  rupiahCoins,
  activeRadio,
  isRadioPlaying,
  isNightMode,
  isFullscreen,
  isTimeTransitioning,
  currentZone,
  onExitToPark,
  onTakeElevatorToPeak,
  onTakeElevatorToMuseum,
  onToggleRadio,
  onCycleRadio,
  onToggleDayNight,
  onToggleFullscreen,
  onOpenShop,
  onOpenHelp,
  onClose,
  currentStage,
  timeTrialTimer,
  timeTrialCheckpoint
}) => {
  const namaRadio = RADIO_STATIONS.find((s) => s.id === activeRadio)?.name || 'Radio Nusantara';
  const zona = currentZone && currentZone !== 'park' ? ZONA[currentZone] : null;
  const IkonZona = zona?.ikon;

  return (
    <div className="absolute top-4 left-4 right-4 z-40 flex items-start justify-between gap-3 pointer-events-none">
      {/* ------------------ Kiri: identitas, dompet, bengkel ------------------ */}
      <div className="flex flex-col items-start gap-2 min-w-0 shrink-0">
        <Panel interaktif className="h-11 pl-3.5 pr-2 flex items-center gap-3">
          <span className="flex items-center gap-2 shrink-0">
            <Landmark className="w-4 h-4 text-nila shrink-0" strokeWidth={1.9} />
            <span className="font-serif text-[15px] font-semibold tracking-[-0.01em] text-tinta">
              GTA Jakarta
            </span>
          </span>

          <span className="flex items-center gap-0.5 shrink-0" title={`Karma ${karmaStars} dari 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < karmaStars ? 'text-emas-teks fill-current' : 'text-garis-2'}`}
                strokeWidth={1.8}
              />
            ))}
          </span>

          <Pemisah />

          <span className="flex items-center gap-1.5 shrink-0" title="Saldo dompet">
            <Wallet className="w-3.5 h-3.5 text-abu shrink-0" strokeWidth={1.9} />
            <Angka className="text-[12.5px] font-medium text-tinta">
              Rp {rupiahCoins.toLocaleString('id-ID')}
            </Angka>
          </span>

          <Pemisah />

          <TombolHudIsi
            warna="soga"
            ikon={Palette}
            onClick={onOpenShop}
            title="Buka bengkel modifikasi & kostum [B]"
          >
            Bengkel
          </TombolHudIsi>
        </Panel>

        {/* Bilah lokasi — hanya saat berada di dalam ruang */}
        {zona && IkonZona && (
          <Panel interaktif className="h-9 px-3 flex items-center gap-2.5 anim-bilah">
            <span className="flex items-center gap-1.5 shrink-0">
              <IkonZona className="w-3.5 h-3.5 text-nila shrink-0" strokeWidth={1.9} />
              <span className="font-sans text-[12px] font-semibold text-tinta">{zona.label}</span>
              <Angka className="text-[11px] text-abu">{zona.ket}</Angka>
            </span>

            <Pemisah className="h-3.5" />

            {currentZone === 'sanctum' && onExitToPark && (
              <TombolHudGaris warna="hijau" ikon={Trees} onClick={onExitToPark} title="Keluar ke taman Monas">
                Keluar
              </TombolHudGaris>
            )}

            {currentZone === 'museum' && (
              <>
                {onExitToPark && (
                  <TombolHudGaris warna="hijau" ikon={Trees} onClick={onExitToPark} title="Keluar ke taman Monas">
                    Keluar
                  </TombolHudGaris>
                )}
                {onTakeElevatorToPeak && (
                  <TombolHudGaris
                    warna="nila"
                    ikon={ArrowUpFromLine}
                    onClick={onTakeElevatorToPeak}
                    title="Naik lift ke dek puncak"
                  >
                    Naik puncak
                  </TombolHudGaris>
                )}
              </>
            )}

            {currentZone === 'peak' && (
              <>
                {onTakeElevatorToMuseum && (
                  <TombolHudGaris
                    warna="nila"
                    ikon={ArrowDownToLine}
                    onClick={onTakeElevatorToMuseum}
                    title="Turun lift ke museum"
                  >
                    Turun museum
                  </TombolHudGaris>
                )}
                {onExitToPark && (
                  <TombolHudGaris warna="hijau" ikon={Trees} onClick={onExitToPark} title="Keluar ke taman Monas">
                    Keluar
                  </TombolHudGaris>
                )}
              </>
            )}
          </Panel>
        )}
      </div>

      {/* ------------------ Tengah: pelacak misi ------------------ */}
      <div className="hidden md:flex min-w-0 flex-1 justify-center">
        <GtaQuestTracker
          currentStage={currentStage}
          timeTrialTimer={timeTrialTimer}
          timeTrialCheckpoint={timeTrialCheckpoint}
        />
      </div>

      {/* ------------------ Kanan: radio, waktu, layar, bantuan ------------------ */}
      <Panel interaktif className="h-11 px-1.5 flex items-center gap-0.5 shrink-0">
        <span className="hidden lg:flex items-center">
          <TombolHud ikon={Radio} onClick={onCycleRadio} title="Ganti stasiun radio">
            <span className="uppercase tracking-[0.1em] text-[10.5px]">
              {namaRadio.replace(' FM', '')}
            </span>
          </TombolHud>
          <TombolHud
            rapat
            onClick={() => onToggleRadio(!isRadioPlaying)}
            title={isRadioPlaying ? 'Bisukan radio' : 'Putar radio'}
            aria-pressed={isRadioPlaying}
          >
            {isRadioPlaying ? (
              <Volume2 className="w-3.5 h-3.5 text-nila" strokeWidth={1.9} />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-abu" strokeWidth={1.9} />
            )}
          </TombolHud>
        </span>

        <Pemisah className="hidden lg:block mx-1" />

        <TombolHud
          ikon={isNightMode ? Moon : Sun}
          onClick={onToggleDayNight}
          disabled={isTimeTransitioning}
          title="Ubah waktu siang / malam [T]"
        >
          {isNightMode ? 'Malam' : 'Siang'}
        </TombolHud>

        <Pemisah className="mx-1" />

        <TombolHud
          rapat
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </TombolHud>

        <TombolHud rapat onClick={onOpenHelp} title="Panduan kendali">
          <HelpCircle className="w-3.5 h-3.5" />
        </TombolHud>

        <Pemisah className="mx-1" />

        <TombolHudIsi warna="merah" ikon={X} onClick={onClose} title="Keluar dari GTA Jakarta">
          <span className="hidden sm:inline">Keluar</span>
        </TombolHudIsi>
      </Panel>
    </div>
  );
};
