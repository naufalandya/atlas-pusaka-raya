import React from 'react';

/**
 * ORNAMEN NUSANTARA
 * ============================================================================
 * Aset latar untuk halaman katalog. Semua motif digambar sebagai SVG (bukan
 * gambar raster) supaya tajam di layar apa pun, mewarisi warna token lewat
 * `currentColor`, dan ringan.
 *
 * Motif yang dipakai semuanya punya rujukan nyata pada wastra Nusantara:
 *   kawung       - empat lingkaran saling kunci, batik Jawa kuno
 *   parang        - deretan bilah miring, motif larangan keraton
 *   mega mendung  - awan berlapis khas Cirebon
 *   tumpal        - deret segitiga pada kepala kain
 *   truntum       - taburan bintang kecil, lambang cinta yang tumbuh kembali
 *
 * Aturan pakai: selalu `aria-hidden`, selalu `pointer-events-none`, dan
 * opacity rendah. Ornamen ini latar, bukan konten — tidak boleh bersaing
 * dengan teks di atasnya.
 */

/** Garis bergelombang untuk awan mega mendung. */
const garisAwan = (lebar: number, y: number, r: number): string => {
  let d = `M 0 ${y}`;
  for (let x = 0; x < lebar; x += r * 2) {
    d += ` a ${r} ${r} 0 0 1 ${r * 2} 0`;
  }
  return d;
};

/** Mega mendung — awan berlapis Cirebon. */
export const MegaMendung: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 480 220" fill="none" className={className} aria-hidden="true" focusable="false">
    {[0, 1, 2, 3, 4].map((i) => (
      <path
        key={i}
        d={garisAwan(480, 180 - i * 30, 26 + i * 4)}
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

/** Parang — deret bilah miring. */
export const Parang: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 480" fill="none" className={className} aria-hidden="true" focusable="false">
    <defs>
      <pattern id="ornamen-parang" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M 14 0 q 14 14 0 28 q -14 14 0 28" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="42" cy="28" r="3.5" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="240" height="480" fill="url(#ornamen-parang)" />
  </svg>
);

/** Kawung — empat lingkaran saling kunci. */
export const Kawung: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 320 320" fill="none" className={className} aria-hidden="true" focusable="false">
    <defs>
      <pattern id="ornamen-kawung" width="80" height="80" patternUnits="userSpaceOnUse">
        <ellipse cx="20" cy="40" rx="17" ry="27" stroke="currentColor" strokeWidth="2" fill="none" />
        <ellipse cx="60" cy="40" rx="17" ry="27" stroke="currentColor" strokeWidth="2" fill="none" />
        <ellipse cx="40" cy="20" rx="27" ry="17" stroke="currentColor" strokeWidth="2" fill="none" />
        <ellipse cx="40" cy="60" rx="27" ry="17" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="40" cy="40" r="3" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="320" height="320" fill="url(#ornamen-kawung)" />
  </svg>
);

/** Truntum — taburan bintang kecil. */
export const Truntum: React.FC<{ className?: string }> = ({ className = '' }) => {
  const bintang = (cx: number, cy: number, r: number) => {
    const titik: string[] = [];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i;
      const rr = i % 2 === 0 ? r : r * 0.42;
      titik.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
    }
    return titik.join(' ');
  };
  const benih: [number, number, number][] = [
    [30, 40, 9], [110, 22, 6], [180, 62, 8], [62, 108, 7],
    [148, 130, 10], [24, 170, 6], [196, 178, 7], [96, 192, 8]
  ];
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true" focusable="false">
      {benih.map(([cx, cy, r], i) => (
        <polygon key={i} points={bintang(cx, cy, r)} fill="currentColor" />
      ))}
    </svg>
  );
};

/**
 * Tumpal — deret segitiga pada kepala kain.
 * Dipakai sebagai pita pembatas antara panel kepala dan badan katalog,
 * jadi pembatasnya membawa arti, bukan sekadar garis.
 */
export const PitaTumpal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full overflow-hidden leading-[0] ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="w-full h-7" focusable="false">
      <defs>
        <pattern id="ornamen-tumpal" width="48" height="28" patternUnits="userSpaceOnUse">
          <rect width="48" height="28" fill="var(--nila)" />
          <path d="M 0 28 L 24 3 L 48 28 Z" fill="var(--emas)" />
          <path d="M 12 28 L 24 15 L 36 28 Z" fill="var(--merah)" />
          <circle cx="24" cy="9" r="2.2" fill="var(--mori)" />
        </pattern>
      </defs>
      <rect width="1200" height="28" fill="url(#ornamen-tumpal)" />
    </svg>
  </div>
);

/**
 * Lapis latar halaman katalog.
 *
 * Disusun supaya ornamen mengintip dari balik kartu konten, bukan tersebar
 * rata di tengah bidang baca: motif ditempel ke tepi kanvas dan sebagian
 * keluar layar. Semuanya di belakang konten (z-0) dan tidak bisa diklik.
 */
export const LatarOrnamen: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
    {/* ---- Pendar: memberi kedalaman tanpa gambar, disebar sepanjang halaman ---- */}
    <div
      className="absolute -top-40 -right-32 w-[680px] h-[680px] rounded-full opacity-[0.55]"
      style={{ background: 'radial-gradient(circle, var(--soga-soft) 0%, rgba(0,0,0,0) 68%)' }}
    />
    <div
      className="absolute top-[380px] -left-48 w-[560px] h-[560px] rounded-full opacity-[0.5]"
      style={{ background: 'radial-gradient(circle, var(--nila-soft) 0%, rgba(0,0,0,0) 70%)' }}
    />
    <div
      className="absolute top-[38%] -right-56 w-[620px] h-[620px] rounded-full opacity-[0.45]"
      style={{ background: 'radial-gradient(circle, var(--nila-soft) 0%, rgba(0,0,0,0) 70%)' }}
    />
    <div
      className="absolute top-[70%] -left-52 w-[580px] h-[580px] rounded-full opacity-[0.45]"
      style={{ background: 'radial-gradient(circle, var(--soga-soft) 0%, rgba(0,0,0,0) 70%)' }}
    />

    {/* ---- Kepala halaman ---- */}
    <MegaMendung className="absolute -top-6 right-[-60px] w-[520px] text-nila opacity-[0.10]" />
    <Parang className="absolute top-[120px] -left-16 w-[220px] h-[460px] text-soga opacity-[0.07]" />
    <Truntum className="absolute top-[300px] left-[46%] w-[190px] text-soga opacity-[0.09]" />
    <Kawung className="absolute top-[620px] right-[-70px] w-[340px] h-[340px] text-nila opacity-[0.07]" />

    {/* ---- Sepanjang badan katalog: motif berganti-ganti kiri-kanan supaya
            ornamen tetap mengintip di sela kartu, bukan berhenti di hero ---- */}
    <Truntum className="absolute top-[26%] left-[6%] w-[150px] text-nila opacity-[0.07]" />
    <Parang className="absolute top-[32%] right-[-70px] w-[210px] h-[440px] text-nila opacity-[0.06]" />
    <Kawung className="absolute top-[46%] -left-24 w-[320px] h-[320px] text-soga opacity-[0.06]" />
    <MegaMendung className="absolute top-[56%] left-[-80px] w-[460px] text-soga opacity-[0.08]" />
    <Truntum className="absolute top-[62%] right-[10%] w-[170px] text-soga opacity-[0.08]" />
    <Parang className="absolute top-[72%] -left-20 w-[200px] h-[420px] text-soga opacity-[0.06]" />
    <Kawung className="absolute top-[84%] right-[-60px] w-[300px] h-[300px] text-nila opacity-[0.07]" />
    <Truntum className="absolute top-[90%] left-[12%] w-[150px] text-nila opacity-[0.07]" />

    {/* ---- Kaki halaman ---- */}
    <MegaMendung className="absolute bottom-[-40px] right-[-70px] w-[500px] text-nila opacity-[0.09] rotate-180" />
  </div>
);
