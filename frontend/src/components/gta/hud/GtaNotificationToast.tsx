import React from 'react';
import { Sparkles } from 'lucide-react';

interface GtaNotificationToastProps {
  notificationMsg: string | null;
}

/** Pesan dari pemanggil kadang masih diawali emoji (mis. "🏆 Cap Paspor…").
 *  Awalan itu dilepas di sini supaya bilah ini tetap satu bahasa dengan
 *  lembar koleksi, tanpa perlu menyentuh setiap pemanggil. */
const tanpaEmojiAwal = (teks: string) =>
  teks.replace(/^[^\p{L}\p{N}([]+/u, '').trim() || teks;

export const GtaNotificationToast: React.FC<GtaNotificationToastProps> = ({ notificationMsg }) => {
  if (!notificationMsg) return null;

  return (
    <div
      role="status"
      className="absolute top-20 left-1/2 z-[3900] max-w-[min(92vw,30rem)] px-4 py-2.5 rounded-full bg-kertas border border-garis elevasi-tinggi anim-bilah-tengah flex items-center gap-2.5 pointer-events-none"
    >
      <Sparkles className="w-3.5 h-3.5 text-nila shrink-0" strokeWidth={2} />
      <span className="font-sans text-[12.5px] font-medium text-tinta leading-snug">
        {tanpaEmojiAwal(notificationMsg)}
      </span>
    </div>
  );
};
