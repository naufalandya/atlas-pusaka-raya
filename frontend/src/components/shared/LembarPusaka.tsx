import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ==========================================================================
   LEMBAR PUSAKA
   Satu keluarga komponen untuk setiap lembar/popup di aplikasi — termasuk
   yang muncul di dalam dunia 3D (diorama, pameran, relik, bengkel, panduan).

   Alasan keberadaan berkas ini: lembar detail koleksi di luar peta sudah
   memakai bahasa "Katalog Induk" (kertas, garis rambut, Newsreader, kapital
   kecil, satu pewarna batik per kategori), sementara popup di dalam peta
   tumbuh sendiri dengan slab biru tua, halo amber, dan emoji. Dua bahasa di
   satu produk terbaca sebagai cacat, bukan sebagai variasi. Semua gaya kini
   tinggal di sini supaya keduanya tidak bisa menyimpang lagi.
   ========================================================================== */

export type Pewarna = 'nila' | 'merah' | 'soga' | 'emas' | 'hijau';

export interface SetPewarna {
  /** Bidang penuh — bilah kepala, cap kategori, tombol utama. */
  isi: string;
  isiHover: string;
  /** Teks beraksen — tagline, label bagian. */
  teks: string;
  /** Warna teks DI ATAS bidang `isi`. Membalik bersama tema; emas selalu
   *  bertulisan gelap karena putih di atasnya hanya mencapai 3,4:1. */
  atas: string;
  /** Bidang sangat muda — kartu catatan, keadaan terpilih. */
  lembut: string;
  /** Garis beraksen — tab aktif, batas kutipan. */
  garis: string;
}

const PEWARNA: Record<Pewarna, SetPewarna> = {
  nila:  { isi: 'bg-nila',  isiHover: 'hover:bg-nila-2',  teks: 'text-nila',       atas: 'teks-atas-nila',  lembut: 'bg-nila-soft',  garis: 'border-nila' },
  merah: { isi: 'bg-merah', isiHover: 'hover:bg-merah-2', teks: 'text-merah',      atas: 'teks-atas-merah', lembut: 'bg-merah-soft', garis: 'border-merah' },
  soga:  { isi: 'bg-soga',  isiHover: 'hover:bg-soga-2',  teks: 'text-soga',       atas: 'teks-atas-soga',  lembut: 'bg-soga-soft',  garis: 'border-soga' },
  emas:  { isi: 'bg-emas',  isiHover: 'hover:bg-emas-2',  teks: 'text-emas-teks',  atas: 'teks-atas-emas',  lembut: 'bg-emas-soft',  garis: 'border-emas' },
  hijau: { isi: 'bg-hijau', isiHover: 'hover:bg-hijau-2', teks: 'text-hijau',      atas: 'teks-atas-hijau', lembut: 'bg-hijau-soft', garis: 'border-hijau' }
};

/** Pewarna batik sebagai kode makna, bukan sekadar hiasan. */
export const pewarna = (p: Pewarna = 'nila'): SetPewarna => PEWARNA[p] || PEWARNA.nila;

/* -------------------------------------------------------------------------- */
/* Selubung — latar gelap + penempatan lembar.                                */
/* -------------------------------------------------------------------------- */

interface SelubungProps {
  onClose: () => void;
  /** `absolute` untuk lembar di dalam wadah permainan, `fixed` untuk lembar penuh. */
  posisi?: 'fixed' | 'absolute';
  lapis?: string;
  /** `tengah` memusatkan satu lembar; `tepi` membagi atas-bawah (mis. teropong). */
  tata?: 'tengah' | 'tepi';
  /** `tipis` untuk lembar yang harus tetap memperlihatkan dunia 3D di belakangnya. */
  redam?: 'penuh' | 'tipis';
  children: React.ReactNode;
}

export const Selubung: React.FC<SelubungProps> = ({
  onClose,
  posisi = 'fixed',
  lapis = 'z-[4000]',
  tata = 'tengah',
  redam = 'penuh',
  children
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      // Hanya klik pada selubung itu sendiri yang menutup, sehingga seleksi
      // teks yang berakhir di luar panel tidak ikut menutup lembar.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={[
        posisi,
        'inset-0',
        lapis,
        redam === 'tipis' ? 'bg-selubung-tipis' : 'bg-selubung backdrop-blur-md',
        'anim-selubung select-none',
        tata === 'tengah'
          ? 'flex items-center justify-center p-3 sm:p-6'
          : 'flex flex-col justify-between p-3 sm:p-5'
      ].join(' ')}
    >
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Lembar — panel kertas.                                                     */
/* -------------------------------------------------------------------------- */

interface LembarProps {
  label: string;
  lebar?: string;
  tinggi?: string;
  children: React.ReactNode;
  className?: string;
}

export const Lembar: React.FC<LembarProps> = ({
  label,
  lebar = 'max-w-3xl',
  tinggi = 'max-h-[92vh]',
  children,
  className = ''
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Fokus masuk ke lembar saat terbuka dan kembali ke pemicunya saat ditutup,
  // supaya pengguna papan ketik dan pembaca layar tidak tertinggal di belakang
  // selubung.
  useEffect(() => {
    const sebelumnya = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => {
      if (sebelumnya && typeof sebelumnya.focus === 'function') sebelumnya.focus();
    };
  }, []);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className={`relative w-full ${lebar} ${tinggi} bg-kertas border border-garis rounded-xl overflow-hidden elevasi-tinggi anim-lembar font-sans text-tinta flex flex-col outline-none ${className}`}
    >
      {children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Cap — pelat kecil berbentuk pil. Pengganti badge amber bertumpuk.          */
/* -------------------------------------------------------------------------- */

interface CapProps {
  nada?: 'isi' | 'netral' | 'garis';
  warna?: Pewarna;
  ikon?: LucideIcon;
  angka?: boolean;
  children: React.ReactNode;
}

export const Cap: React.FC<CapProps> = ({ nada = 'netral', warna = 'nila', ikon: Ikon, angka, children }) => {
  const w = pewarna(warna);
  const dasar = 'px-3 py-1 rounded-full font-sans text-[11px] inline-flex items-center gap-1.5 shrink-0';
  const gaya =
    nada === 'isi'
      ? `${w.isi} ${w.atas} font-bold uppercase tracking-[0.1em]`
      : nada === 'garis'
      ? 'border border-garis-2 text-tinta-2 font-semibold'
      : 'bg-kertas-2 text-tinta-2 font-semibold';

  return (
    <span className={`${dasar} ${gaya} ${angka ? 'font-mono tabular-nums' : ''}`}>
      {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
      {children}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* Kepala lembar.                                                             */
/* -------------------------------------------------------------------------- */

interface KepalaProps {
  warna?: Pewarna;
  judul: string;
  tagline?: string;
  caps?: React.ReactNode;
  meta?: React.ReactNode;
  onClose?: () => void;
  ringkas?: boolean;
}

export const Kepala: React.FC<KepalaProps> = ({
  warna = 'nila',
  judul,
  tagline,
  caps,
  meta,
  onClose,
  ringkas
}) => {
  const w = pewarna(warna);

  return (
    <header className="relative shrink-0 bg-kertas border-b border-garis px-5 sm:px-8 pt-5 pb-4 flex items-start justify-between gap-5">
      <span className={`absolute inset-x-0 top-0 h-1.5 ${w.isi}`} aria-hidden="true" />

      <div className="min-w-0">
        {caps && <div className="flex flex-wrap items-center gap-2">{caps}</div>}

        <h2
          className={`${caps ? 'mt-2' : ''} font-serif ${
            ringkas ? 'text-[21px] sm:text-[25px]' : 'text-[25px] sm:text-[31px]'
          } font-semibold tracking-[-0.03em] leading-[1.1] text-tinta text-balance`}
        >
          {judul}
        </h2>

        {tagline && (
          <p className={`mt-1.5 font-serif italic text-[15px] leading-snug ${w.teks}`}>{tagline}</p>
        )}

        {meta && <p className="mt-2.5 font-sans text-[12.5px] text-abu">{meta}</p>}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          title="Tutup lembar (Esc)"
          aria-label="Tutup lembar"
          className="cincin-fokus shrink-0 w-10 h-10 rounded-md border border-garis-2 flex items-center justify-center text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </header>
  );
};

/* -------------------------------------------------------------------------- */
/* Tab teks bergaris bawah — penanda bagian yang sama dengan lembar detail.   */
/* -------------------------------------------------------------------------- */

export interface TabItem {
  id: string;
  label: string;
  ikon?: LucideIcon;
}

interface TabProps<T extends string> {
  item: TabItem[];
  aktif: T;
  onPilih: (id: T) => void;
  warna?: Pewarna;
  lekat?: boolean;
}

export function Tab<T extends string>({ item, aktif, onPilih, warna = 'nila', lekat = true }: TabProps<T>) {
  const w = pewarna(warna);

  return (
    <nav
      role="tablist"
      className={`${lekat ? 'sticky top-0 z-10' : ''} bg-kertas border-b border-garis px-5 sm:px-8 shrink-0`}
    >
      <div className="flex items-center gap-5 overflow-x-auto scrollbar-none -mb-px">
        {item.map((t) => {
          const on = aktif === t.id;
          const Ikon = t.ikon;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onPilih(t.id as T)}
              className={`cincin-fokus shrink-0 h-11 border-b-[3px] font-sans text-[13px] transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                on ? `${w.garis} ${w.teks} font-bold` : 'border-transparent text-tinta-2 hover:text-tinta font-medium'
              }`}
            >
              {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={on ? 2.2 : 1.8} />}
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/* Badan dua kolom — pelat (kiri) dan uraian (kanan).                         */
/* -------------------------------------------------------------------------- */

interface BadanProps {
  pelat: React.ReactNode;
  uraian: React.ReactNode;
  /** Lebar kolom pelat dalam grid 12. */
  bobot?: 6 | 7 | 8;
}

export const Badan: React.FC<BadanProps> = ({ pelat, uraian, bobot = 7 }) => {
  const kiri = bobot === 6 ? 'lg:col-span-6' : bobot === 8 ? 'lg:col-span-8' : 'lg:col-span-7';
  const kanan = bobot === 6 ? 'lg:col-span-6' : bobot === 8 ? 'lg:col-span-4' : 'lg:col-span-5';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0">
      <div
        className={`${kiri} min-h-0 bg-mori border-b lg:border-b-0 lg:border-r border-garis overflow-y-auto custom-scrollbar`}
      >
        {pelat}
      </div>
      <div className={`${kanan} min-h-0 bg-kertas overflow-y-auto custom-scrollbar flex flex-col`}>
        {uraian}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Penanda bagian & baris data.                                               */
/* -------------------------------------------------------------------------- */

export const Subjudul: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-abu mb-2">
    {children}
  </h4>
);

export const Baris: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-[104px_1fr] gap-4 py-2.5 border-b border-garis">
    <dt className="font-sans text-[12.5px] text-abu">{label}</dt>
    <dd className="font-sans text-[13.5px] text-tinta-2">{children}</dd>
  </div>
);

/** Paragraf uraian — serif, ukuran dan tinggi baris sama dengan lembar detail. */
export const Uraian: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => (
  <p className={`font-serif text-[15.5px] leading-[1.65] text-tinta-2 ${className}`}>{children}</p>
);

/** Kutipan beraksen — dipakai untuk makna filosofis dan amanat. */
export const Kutipan: React.FC<{ warna?: Pewarna; sumber?: string; children: React.ReactNode }> = ({
  warna = 'soga',
  sumber,
  children
}) => {
  const w = pewarna(warna);
  return (
    <blockquote className={`pl-5 border-l-2 ${w.garis}`}>
      <p className="font-serif italic text-[16px] leading-relaxed text-tinta-2">{children}</p>
      {sumber && (
        <cite className="not-italic font-sans text-[11px] uppercase tracking-[0.16em] text-abu mt-2 block">
          {sumber}
        </cite>
      )}
    </blockquote>
  );
};

/** Kartu catatan tenang — pengganti kotak berwarna bertumpuk. */
export const Catatan: React.FC<{ label?: string; warna?: Pewarna; children: React.ReactNode }> = ({
  label,
  warna = 'soga',
  children
}) => {
  const w = pewarna(warna);
  return (
    <div className="p-4 rounded-xl bg-kertas-2 border border-garis">
      {label && (
        <span className={`font-sans text-[11px] font-bold uppercase tracking-wider ${w.teks} block mb-1`}>
          {label}
        </span>
      )}
      <div className="font-serif text-[14.5px] leading-relaxed text-tinta-2">{children}</div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Bilah aksi — satu baris: ikon, keterangan, satu tindakan.                  */
/* -------------------------------------------------------------------------- */

interface BilahProps {
  ikon: LucideIcon;
  judul: string;
  sub?: string;
  warna?: Pewarna;
  aksi?: React.ReactNode;
}

export const Bilah: React.FC<BilahProps> = ({ ikon: Ikon, judul, sub, warna = 'nila', aksi }) => {
  const w = pewarna(warna);
  return (
    <div className="flex items-center justify-between gap-3 bg-kertas-2 border border-garis rounded-xl p-3.5">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-lg ${w.lembut} border ${w.garis} flex items-center justify-center ${w.teks} shrink-0`}
        >
          <Ikon className="w-4 h-4" strokeWidth={1.8} />
        </div>
        <div className="min-w-0">
          <p className="font-sans text-[12.5px] font-bold text-tinta leading-snug">{judul}</p>
          {sub && <p className="font-sans text-[11.5px] text-abu leading-snug mt-0.5">{sub}</p>}
        </div>
      </div>
      {aksi && <div className="shrink-0">{aksi}</div>}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Kendali.                                                                   */
/* -------------------------------------------------------------------------- */

type TombolProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  warna?: Pewarna;
  ikon?: LucideIcon;
  ukuran?: 'sedang' | 'kecil';
};

/** Tindakan utama — satu per lembar. */
export const Tombol: React.FC<TombolProps> = ({
  warna = 'nila',
  ikon: Ikon,
  ukuran = 'sedang',
  className = '',
  children,
  ...rest
}) => {
  const w = pewarna(warna);
  const dim = ukuran === 'kecil' ? 'h-8 px-3.5 text-[12px]' : 'h-10 px-5 text-[13px]';
  return (
    <button
      type="button"
      {...rest}
      className={`cincin-fokus ${dim} rounded-full ${w.isi} ${w.isiHover} ${w.atas} font-sans font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default ${className}`}
    >
      {Ikon && <Ikon className="w-4 h-4 shrink-0" strokeWidth={2} />}
      {children}
    </button>
  );
};

/** Tindakan sekunder bergaris — tenang, tidak bersaing dengan tombol utama. */
export const TombolHalus: React.FC<TombolProps & { aktif?: boolean }> = ({
  warna = 'nila',
  ikon: Ikon,
  ukuran = 'sedang',
  aktif,
  className = '',
  children,
  ...rest
}) => {
  const w = pewarna(warna);
  const dim = ukuran === 'kecil' ? 'h-8 px-3 text-[12px]' : 'h-10 px-4 text-[13px]';
  return (
    <button
      type="button"
      {...rest}
      className={`cincin-fokus ${dim} rounded-full border font-sans font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default ${
        aktif ? `${w.lembut} ${w.garis} ${w.teks}` : 'border-garis-2 text-tinta-2 hover:text-nila hover:border-nila'
      } ${className}`}
    >
      {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />}
      {children}
    </button>
  );
};

/** Tautan tindakan bergaris bawah — deret kaki lembar. */
export const Tautan: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { ikon?: LucideIcon; aktif?: boolean }
> = ({ ikon: Ikon, aktif, className = '', children, ...rest }) => (
  <button
    type="button"
    {...rest}
    className={`cincin-fokus font-sans text-[13px] underline decoration-1 underline-offset-[5px] transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
      aktif
        ? 'text-nila decoration-nila font-semibold'
        : 'text-tinta-2 decoration-garis-2 hover:text-nila hover:decoration-nila'
    } ${className}`}
  >
    {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />}
    {children}
  </button>
);

/** Tautan luar dengan gaya yang sama. */
export const TautanLuar: React.FC<{ href: string; ikon?: LucideIcon; children: React.ReactNode }> = ({
  href,
  ikon: Ikon,
  children
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="cincin-fokus font-sans text-[13px] text-tinta-2 underline decoration-garis-2 decoration-1 underline-offset-[5px] hover:text-nila hover:decoration-nila transition-colors cursor-pointer inline-flex items-center gap-1.5"
  >
    {Ikon && <Ikon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />}
    {children}
  </a>
);

/** Tuts papan ketik. */
export const Tuts: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="tuts">{children}</kbd>
);

/* -------------------------------------------------------------------------- */
/* Kaki lembar.                                                               */
/* -------------------------------------------------------------------------- */

export const Kaki: React.FC<{ petunjuk?: React.ReactNode; children?: React.ReactNode }> = ({
  petunjuk,
  children
}) => (
  <footer className="shrink-0 bg-kertas border-t border-garis px-5 sm:px-8 py-3.5 flex flex-wrap items-center gap-x-5 gap-y-3">
    {children}
    <span className="ml-auto hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-abu">
      {petunjuk || (
        <>
          <Tuts>Esc</Tuts>
          <span>untuk menutup</span>
        </>
      )}
    </span>
  </footer>
);

/** Pemberitahuan singkat di dalam lembar — menggantikan banner hijau tebal. */
export const Pesan: React.FC<{ ikon?: LucideIcon; warna?: Pewarna; children: React.ReactNode }> = ({
  ikon: Ikon,
  warna = 'hijau',
  children
}) => {
  const w = pewarna(warna);
  return (
    <div
      role="status"
      className={`shrink-0 mx-5 sm:mx-8 mb-3 px-3.5 py-2.5 rounded-lg ${w.lembut} border ${w.garis} flex items-center gap-2.5 anim-kaki`}
    >
      {Ikon && <Ikon className={`w-4 h-4 shrink-0 ${w.teks}`} strokeWidth={2} />}
      <span className={`font-sans text-[12.5px] font-medium ${w.teks}`}>{children}</span>
    </div>
  );
};
