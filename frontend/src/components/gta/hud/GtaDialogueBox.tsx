import React from 'react';
import { ChevronRight, UserRound } from 'lucide-react';
import { Tombol, Tuts } from '../../shared/LembarPusaka';

interface GtaDialogueBoxProps {
  activeDialog: {
    name: string;
    role: string;
    avatar: string;
    lines: string[];
    step: number;
  } | null;
  onAdvance: () => void;
  onClose: () => void;
}

/** Percakapan warga memakai kartu kertas yang sama dengan lembar koleksi —
 *  hanya lebih ringkas, karena muncul di atas permainan yang sedang berjalan.
 *  Avatar emoji pada data tidak dirender; identitas dibawa oleh nama dan peran. */
export const GtaDialogueBox: React.FC<GtaDialogueBoxProps> = ({
  activeDialog,
  onAdvance,
  onClose
}) => {
  if (!activeDialog) return null;

  const isLastStep = activeDialog.step >= activeDialog.lines.length - 1;

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-[3900] max-w-xl w-[92%] pointer-events-auto">
      <div className="bg-kertas border border-garis rounded-xl elevasi-tinggi anim-kaki overflow-hidden font-sans">
        <span className="block h-1.5 bg-nila" aria-hidden="true" />

        <div className="px-4 sm:px-5 pt-3.5 pb-3 flex items-center justify-between gap-4 border-b border-garis">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-nila-soft border border-nila flex items-center justify-center text-nila shrink-0">
              <UserRound className="w-4 h-4" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <h4 className="font-serif text-[17px] font-semibold tracking-[-0.02em] text-tinta leading-tight truncate">
                {activeDialog.name}
              </h4>
              <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-abu mt-0.5 truncate">
                {activeDialog.role}
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-abu shrink-0">
            {activeDialog.step + 1} / {activeDialog.lines.length}
          </span>
        </div>

        <div className="px-4 sm:px-5 py-4">
          <blockquote className="pl-4 border-l-2 border-soga">
            <p className="font-serif italic text-[15.5px] leading-[1.65] text-tinta-2 min-h-[46px]">
              {activeDialog.lines[activeDialog.step]}
            </p>
          </blockquote>
        </div>

        <div className="px-4 sm:px-5 pb-3.5 flex items-center gap-4">
          <span className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-abu">
            <Tuts>Esc</Tuts>
            <span>tutup percakapan</span>
          </span>
          <Tombol
            warna="nila"
            ukuran="kecil"
            onClick={isLastStep ? onClose : onAdvance}
            className="ml-auto"
          >
            <span>{isLastStep ? 'Selesai' : 'Lanjut'}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </Tombol>
        </div>
      </div>
    </div>
  );
};
