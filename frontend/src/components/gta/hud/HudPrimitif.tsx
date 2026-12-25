import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { pewarna, type Pewarna } from '../../shared/LembarPusaka';

/* ==========================================================================
   PRIMITIF HUD

   Sebelum ini setiap bagian HUD memilih permukaannya sendiri: bilah atas
   hitam 85%, radar biru tua bergaris cyan, speedometer hitam bergaris oranye,
   sementara ajakan interaksi dan legenda kendali sudah memakai kertas terang.
   Satu layar dengan dua bahasa permukaan terbaca sebagai cacat. Semua panel
   HUD sekarang memakai primitif di bawah ini, yang memakai token yang sama
   dengan lembar koleksi.
   ========================================================================== */

/** Panel kertas melayang di atas dunia 3D. */
export const Panel: React.FC<{
  className?: string;
  children: React.ReactNode;
  interaktif?: boolean;
}> = ({ className = '', children, interaktif }) => (
  <div
    className={`bg-kertas border border-garis rounded-xl elevasi-tinggi font-sans ${
      interaktif ? 'pointer-events-auto' : 'pointer-events-none'
    } ${className}`}
  >
    {children}
  </div>
);

/** Garis rambut pemisah di dalam bilah. */
export const Pemisah: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`h-4 w-px bg-garis shrink-0 ${className}`} aria-hidden="true" />
);

/** Label kapital kecil — penanda bagian yang sama dengan lembar koleksi. */
export const Label: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => (
  <span
    className={`font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-abu ${className}`}
  >
    {children}
  </span>
);

/** Angka: selalu mono dan rata lebar supaya tidak bergoyang saat berubah. */
export const Angka: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => (
  <span className={`font-mono tabular-nums ${className}`}>{children}</span>
);

/** Tombol HUD tenang — tanpa bidang warna sampai disentuh. */
export const TombolHud: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { ikon?: LucideIcon; rapat?: boolean }
> = ({ ikon: Ikon, rapat, className = '', children, ...rest }) => (
  <button
    type="button"
    {...rest}
    className={`cincin-fokus h-8 ${
      rapat ? 'w-8 justify-center' : 'px-2.5'
    } rounded-lg font-sans text-[11.5px] font-semibold text-tinta-2 hover:text-nila hover:bg-kertas-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-default shrink-0 ${className}`}
  >
    {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />}
    {children}
  </button>
);

/** Tombol HUD berbidang penuh — satu tindakan utama per kelompok. */
export const TombolHudIsi: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { ikon?: LucideIcon; warna?: Pewarna }
> = ({ ikon: Ikon, warna = 'nila', className = '', children, ...rest }) => {
  const w = pewarna(warna);
  return (
    <button
      type="button"
      {...rest}
      className={`cincin-fokus h-8 px-3 rounded-lg ${w.isi} ${w.isiHover} ${w.atas} font-sans text-[11.5px] font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0 ${className}`}
    >
      {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
      {children}
    </button>
  );
};

/** Tombol HUD bergaris — tindakan sekunder yang tetap perlu terlihat. */
export const TombolHudGaris: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { ikon?: LucideIcon; warna?: Pewarna }
> = ({ ikon: Ikon, warna = 'nila', className = '', children, ...rest }) => {
  const w = pewarna(warna);
  return (
    <button
      type="button"
      {...rest}
      className={`cincin-fokus h-8 px-2.5 rounded-lg border ${w.garis} ${w.lembut} ${w.teks} font-sans text-[11.5px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0 hover:brightness-95 ${className}`}
    >
      {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />}
      {children}
    </button>
  );
};
