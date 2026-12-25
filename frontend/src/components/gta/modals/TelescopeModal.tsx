import React from 'react';
import {
  Telescope,
  RotateCcw,
  RotateCw,
  Ship,
  Church,
  TrainFront,
  Trees,
  Building2,
  Store,
  Landmark,
  Anchor,
  X
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Subjudul, Uraian, TombolHalus, Tombol, Cap, Tuts } from '../../shared/LembarPusaka';

interface TelescopeModalProps {
  isOpen: boolean;
  angle: number;
  zoom: number;
  onClose: () => void;
  onRotate: (delta: number) => void;
  onSetAngle?: (targetAngle: number) => void;
  onZoom: (zoomLevel: number) => void;
}

/* ==========================================================================
   Dek observasi dibangun dari primitif Lembar Pusaka yang sama, tetapi tidak
   memakai <Lembar> yang memusatkan panel: teropong harus tetap
   memperlihatkan dunia di belakangnya, jadi kendali dibagi menjadi bilah atas
   dan bilah bawah dengan selubung tipis di antaranya.
   ========================================================================== */

interface Sektor {
  nama: string;
  ikon: LucideIcon;
  judul: string;
  uraian: string;
  /** Benar bila sudut masuk sektor ini. */
  cocok: (a: number) => boolean;
}

const SEKTOR: Sektor[] = [
  {
    nama: 'Utara',
    ikon: Ship,
    judul: 'Teluk Jakarta & Pelabuhan Tanjung Priok',
    uraian:
      'Pemandangan menghadap Laut Jawa ke arah utara. Terlihat deretan crane kapal peti kemas Tanjung Priok dan siluet Kepulauan Seribu.',
    cocok: (a) => a >= 335 || a <= 25
  },
  {
    nama: 'Timur Laut',
    ikon: Church,
    judul: 'Masjid Istiqlal & Gereja Katedral Jakarta',
    uraian:
      'Dua rumah ibadah agung nusantara yang berdiri berdampingan dan dihubungkan oleh Terowongan Silaturahmi bawah tanah.',
    cocok: (a) => a > 25 && a <= 70
  },
  {
    nama: 'Timur',
    ikon: TrainFront,
    judul: 'Stasiun Gambir & Lapangan Banteng',
    uraian:
      'Jantung stasiun kereta api eksekutif bersejarah dan Monumen Pembebasan Irian Barat di Lapangan Banteng.',
    cocok: (a) => a > 70 && a <= 125
  },
  {
    nama: 'Tenggara',
    ikon: Trees,
    judul: 'Menteng Heritage & Tugu Proklamasi',
    uraian:
      'Kawasan cagar budaya asri Menteng, tempat kediaman para pahlawan kemerdekaan, dan koridor hijau teduh Jakarta Pusat.',
    cocok: (a) => a > 125 && a <= 160
  },
  {
    nama: 'Selatan',
    ikon: Building2,
    judul: 'Bundaran HI & Pencakar Langit Sudirman-Thamrin',
    uraian:
      'Pusat gemerlap ibu kota dengan Patung Selamat Datang, atraksi air mancur Bundaran HI, dan deretan gedung pencakar langit Sudirman-Thamrin.',
    cocok: (a) => a > 160 && a <= 210
  },
  {
    nama: 'Barat Daya',
    ikon: Store,
    judul: 'Kawasan Niaga Tanah Abang & Segitiga Emas',
    uraian:
      'Sentra perdagangan garmen & tekstil terbesar se-Asia Tenggara, menghubungkan denyut komersial legendaris ibu kota.',
    cocok: (a) => a > 210 && a <= 245
  },
  {
    nama: 'Barat',
    ikon: Landmark,
    judul: 'Museum Nasional (Gedung Gajah) & Balai Kota',
    uraian:
      'Cagar budaya nasional penyimpan 140.000 artefak prasejarah, arca Buddha, keramik dinasti kuno, serta Balai Kota Jakarta.',
    cocok: (a) => a > 245 && a <= 300
  },
  {
    nama: 'Barat Laut',
    ikon: Anchor,
    judul: 'Pelabuhan Sunda Kelapa & Kota Tua Batavia',
    uraian:
      'Muara bersejarah Sungai Ciliwung dengan kapal pinisi kayu tradisional dan deretan gedung kolonial megah Kota Tua.',
    cocok: (a) => a > 300 && a < 335
  }
];

const ARAH: { label: string; singkat: string; batas: number }[] = [
  { label: 'Utara', singkat: 'N', batas: 22.5 },
  { label: 'Timur Laut', singkat: 'NE', batas: 67.5 },
  { label: 'Timur', singkat: 'E', batas: 112.5 },
  { label: 'Tenggara', singkat: 'SE', batas: 157.5 },
  { label: 'Selatan', singkat: 'S', batas: 202.5 },
  { label: 'Barat Daya', singkat: 'SW', batas: 247.5 },
  { label: 'Barat', singkat: 'W', batas: 292.5 },
  { label: 'Barat Laut', singkat: 'NW', batas: 337.5 }
];

const PRESET: { nama: string; angle: number; ikon: LucideIcon }[] = [
  { nama: 'Teluk Jakarta', angle: 0, ikon: Ship },
  { nama: 'Istiqlal', angle: 45, ikon: Church },
  { nama: 'Stasiun Gambir', angle: 90, ikon: TrainFront },
  { nama: 'Menteng', angle: 140, ikon: Trees },
  { nama: 'Bundaran HI', angle: 180, ikon: Building2 },
  { nama: 'Museum Gajah', angle: 270, ikon: Landmark }
];

/** Cincin optik: lingkaran, garis silang, dan gelang mata angin yang ikut
 *  berputar. Warnanya putih tetap di kedua tema karena ini lapisan optik di
 *  atas dunia 3D, bukan permukaan antarmuka. */
const CincinOptik: React.FC<{ angle: number; zoom: number }> = ({ angle, zoom }) => (
  <div
    className="pointer-events-none self-center relative flex items-center justify-center w-[17rem] h-[17rem] sm:w-[23rem] sm:h-[23rem]"
    aria-hidden="true"
  >
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
      <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(255,255,255,.26)" strokeWidth="1" />
      <circle cx="100" cy="100" r="78" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1" />
      <circle cx="100" cy="100" r="17" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1" />
      <line x1="4" y1="100" x2="38" y2="100" stroke="rgba(255,255,255,.42)" strokeWidth="1" />
      <line x1="162" y1="100" x2="196" y2="100" stroke="rgba(255,255,255,.42)" strokeWidth="1" />
      <line x1="100" y1="4" x2="100" y2="38" stroke="rgba(255,255,255,.42)" strokeWidth="1" />
      <line x1="100" y1="162" x2="100" y2="196" stroke="rgba(255,255,255,.42)" strokeWidth="1" />
      <circle cx="100" cy="100" r="1.6" fill="rgba(255,255,255,.8)" />

      {/* Gelang mata angin — berputar berlawanan arah sudut teropong. */}
      <g transform={`rotate(${-angle} 100 100)`}>
        {Array.from({ length: 72 }).map((_, i) => {
          const utama = i % 9 === 0;
          const r1 = utama ? 86 : 91;
          const rad = (i * 5 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={100 + r1 * Math.sin(rad)}
              y1={100 - r1 * Math.cos(rad)}
              x2={100 + 96 * Math.sin(rad)}
              y2={100 - 96 * Math.cos(rad)}
              stroke={utama ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.2)'}
              strokeWidth="1"
            />
          );
        })}
        {ARAH.map((a, i) => {
          const rad = (i * 45 * Math.PI) / 180;
          const x = 100 + 72 * Math.sin(rad);
          const y = 100 - 72 * Math.cos(rad);
          return (
            <text
              key={a.singkat}
              x={x}
              y={y + 3}
              // Gelangnya berputar, hurufnya tidak: tanpa putaran balik ini
              // label mata angin terbaca miring sampai terbalik.
              transform={`rotate(${angle} ${x} ${y})`}
              textAnchor="middle"
              fontSize="8"
              fontFamily="'JetBrains Mono', monospace"
              fill={a.singkat === 'N' ? 'rgba(255,255,255,.92)' : 'rgba(255,255,255,.6)'}
              letterSpacing="1"
            >
              {a.singkat}
            </text>
          );
        })}
      </g>
    </svg>

    <span className="absolute -bottom-7 font-mono text-[10px] tracking-[0.2em] text-white/65 whitespace-nowrap">
      {zoom.toFixed(0)}&times; &middot; jarak fokus 1,5 — 18 km
    </span>
  </div>
);

export const TelescopeModal: React.FC<TelescopeModalProps> = ({
  isOpen,
  angle,
  zoom,
  onClose,
  onRotate,
  onSetAngle,
  onZoom
}) => {
  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normal = ((angle % 360) + 360) % 360;
  const arah = ARAH.find((a) => normal < a.batas) || ARAH[0];
  const sektor = SEKTOR.find((s) => s.cocok(normal)) || SEKTOR[0];
  const IkonSektor = sektor.ikon;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="absolute inset-0 z-[4000] bg-selubung-tipis anim-selubung select-none flex flex-col justify-between p-3 sm:p-5"
    >
      {/* ---------------- Bilah atas: identitas dek & arah ---------------- */}
      <div className="max-w-4xl w-full mx-auto bg-kertas border border-garis rounded-xl elevasi-tinggi anim-bilah overflow-hidden">
        <span className="block h-1.5 bg-nila" aria-hidden="true" />
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-nila-soft border border-nila flex items-center justify-center text-nila shrink-0">
              <Telescope className="w-4 h-4" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-abu">
                Dek Observasi Puncak Monas
              </p>
              <h2 className="font-serif text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] text-tinta leading-tight">
                Panorama Batavia 360&deg;
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:flex flex-col items-end">
              <span className="font-mono text-[17px] tabular-nums font-medium text-tinta leading-none">
                {Math.round(normal)}&deg;
              </span>
              <span className="font-sans text-[10.5px] uppercase tracking-[0.14em] text-abu mt-1">
                {arah.label} ({arah.singkat})
              </span>
            </span>
            <span className="sm:hidden">
              <Cap nada="garis" angka>
                {Math.round(normal)}&deg; {arah.singkat}
              </Cap>
            </span>
            <button
              type="button"
              onClick={onClose}
              title="Tutup teropong (Esc)"
              aria-label="Tutup teropong"
              className="cincin-fokus w-10 h-10 rounded-md border border-garis-2 flex items-center justify-center text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <CincinOptik angle={normal} zoom={zoom} />

      {/* ---------------- Bilah bawah: landmark & kendali ---------------- */}
      <div className="max-w-4xl w-full mx-auto bg-kertas border border-garis rounded-xl elevasi-tinggi anim-kaki overflow-hidden">
        {/* Landmark yang sedang dibidik */}
        <div className="px-4 sm:px-6 pt-4 pb-3.5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-kertas-2 border border-garis flex items-center justify-center text-nila shrink-0">
            <IkonSektor className="w-4 h-4" strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <Subjudul>Landmark terbidik &mdash; arah {sektor.nama.toLowerCase()}</Subjudul>
            <h3 className="font-serif text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-tinta leading-snug text-balance">
              {sektor.judul}
            </h3>
            <Uraian className="mt-1.5">{sektor.uraian}</Uraian>
          </div>
        </div>

        {/* Bidikan cepat */}
        <div className="px-4 sm:px-6 py-2.5 border-t border-garis flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-abu whitespace-nowrap pr-1">
            Bidik
          </span>
          {PRESET.map((p) => {
            const terbidik = Math.round(normal) === p.angle;
            return (
              <TombolHalus
                key={p.nama}
                ukuran="kecil"
                ikon={p.ikon}
                aktif={terbidik}
                aria-pressed={terbidik}
                onClick={() => {
                  if (onSetAngle) onSetAngle(p.angle);
                  else onRotate(p.angle - normal);
                }}
                className="whitespace-nowrap"
              >
                {p.nama}
              </TombolHalus>
            );
          })}
        </div>

        {/* Kendali putar, perbesaran, dan keluar */}
        <div className="px-4 sm:px-6 py-3 border-t border-garis flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-2">
            <TombolHalus ukuran="kecil" ikon={RotateCcw} onClick={() => onRotate(-20)}>
              Putar kiri
            </TombolHalus>
            <TombolHalus ukuran="kecil" ikon={RotateCw} onClick={() => onRotate(20)}>
              Putar kanan
            </TombolHalus>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-abu">
              Perbesaran
            </span>
            <div
              role="group"
              aria-label="Tingkat perbesaran"
              className="flex items-center border border-garis-2 rounded-full overflow-hidden"
            >
              {[1, 2, 4].map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => onZoom(z)}
                  aria-pressed={zoom === z}
                  className={`cincin-fokus h-8 px-3.5 font-mono text-[12px] tabular-nums transition-colors cursor-pointer ${
                    zoom === z
                      ? 'bg-nila teks-atas-nila font-medium'
                      : 'bg-kertas text-tinta-2 hover:text-nila'
                  }`}
                >
                  {z}&times;
                </button>
              ))}
            </div>
          </div>

          <Tombol warna="nila" onClick={onClose} className="ml-auto">
            Kembali ke karakter
          </Tombol>

          <span className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-abu">
            <Tuts>Esc</Tuts>
            <span>turun dari dek</span>
          </span>
        </div>
      </div>
    </div>
  );
};
