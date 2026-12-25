import React from 'react';
import { MessageSquare, Landmark } from 'lucide-react';
import { Tuts } from '../../shared/LembarPusaka';

interface GtaInteractionPromptProps {
  nearbyNpc: { name: string; avatar: string } | null;
  monasInteractionPrompt: string | null;
  hasActiveDialog: boolean;
  onMonasInteract?: () => void;
}

/** Ajakan interaksi: satu pil kertas dengan tuts [E]. Menggantikan kotak hitam
 *  bergaris amber yang memantul — gerakan memantul membuat teks sulit dibaca
 *  dan tidak ada padanannya di bagian lain produk. */
export const GtaInteractionPrompt: React.FC<GtaInteractionPromptProps> = ({
  nearbyNpc,
  monasInteractionPrompt,
  hasActiveDialog,
  onMonasInteract
}) => {
  if (hasActiveDialog) return null;

  return (
    <>
      {/* Ajakan bicara dengan warga [E] */}
      {nearbyNpc && (
        <div className="absolute bottom-24 left-1/2 z-[3850] px-4 py-2.5 rounded-full bg-kertas border border-garis elevasi-tinggi anim-bilah-tengah flex items-center gap-2.5 pointer-events-none">
          <MessageSquare className="w-3.5 h-3.5 text-nila shrink-0" strokeWidth={1.9} />
          <span className="font-sans text-[12.5px] text-tinta-2 leading-snug">
            Tekan <Tuts>E</Tuts> untuk bicara dengan{' '}
            <span className="font-semibold text-tinta">{nearbyNpc.name}</span>
          </span>
        </div>
      )}

      {/* Ajakan interaksi Monas [E] */}
      {monasInteractionPrompt && !nearbyNpc && (
        <button
          type="button"
          onClick={onMonasInteract}
          className="cincin-fokus absolute bottom-24 left-1/2 z-[3850] pl-3.5 pr-3 py-2.5 rounded-xl bg-kertas border border-garis elevasi-tinggi anim-bilah-tengah flex items-center gap-3 text-left cursor-pointer hover:border-nila transition-colors pointer-events-auto"
        >
          <span className="w-8 h-8 rounded-lg bg-nila-soft border border-nila flex items-center justify-center text-nila shrink-0">
            <Landmark className="w-4 h-4" strokeWidth={1.8} />
          </span>
          <span className="flex flex-col">
            <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-abu">
              Aktivitas Monas
            </span>
            <span className="font-sans text-[13px] font-semibold text-tinta leading-snug">
              {monasInteractionPrompt}
            </span>
          </span>
          <Tuts>E</Tuts>
        </button>
      )}
    </>
  );
};
