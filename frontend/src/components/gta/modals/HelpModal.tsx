import React from 'react';
import { Gamepad2, Footprints, Car, MessageSquare, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Selubung,
  Lembar,
  Kepala,
  Cap,
  Subjudul,
  Uraian,
  Tombol,
  Tuts,
  Kaki
} from '../../shared/LembarPusaka';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WARNA = 'nila' as const;

/** Satu baris kendali: tuts di kiri, akibatnya di kanan — bentuk yang sama
 *  dengan baris data pada lembar detail koleksi. */
const Kendali: React.FC<{ tuts: string[]; children: React.ReactNode }> = ({ tuts, children }) => (
  <div className="grid grid-cols-[132px_1fr] gap-4 py-2.5 border-b border-garis items-start">
    <dt className="flex flex-wrap items-center gap-1">
      {tuts.map((t, i) => (
        <React.Fragment key={t}>
          {/* Tuts di satu baris adalah pilihan, bukan kombinasi — pemisahnya
              garis miring, bukan tanda tambah. */}
          {i > 0 && <span className="text-garis-2 text-[10px] px-0.5">/</span>}
          <Tuts>{t}</Tuts>
        </React.Fragment>
      ))}
    </dt>
    <dd className="font-sans text-[13.5px] text-tinta-2 leading-snug">{children}</dd>
  </div>
);

const Bagian: React.FC<{ ikon: LucideIcon; judul: string; children: React.ReactNode }> = ({
  ikon: Ikon,
  judul,
  children
}) => (
  <section>
    <div className="flex items-center gap-2 mb-2">
      <Ikon className="w-3.5 h-3.5 text-abu shrink-0" strokeWidth={1.9} />
      <Subjudul>{judul}</Subjudul>
    </div>
    <dl className="border-t border-garis">{children}</dl>
  </section>
);

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Selubung onClose={onClose} posisi="absolute" lapis="z-[4000]">
      <Lembar label="Panduan kendali jelajah Jakarta" lebar="max-w-2xl" tinggi="max-h-[90vh]">
        <Kepala
          warna={WARNA}
          judul="Panduan Jelajah Jakarta"
          tagline="Dunia terbuka Monumen Nasional &amp; sekitarnya"
          caps={
            <>
              <Cap nada="isi" warna={WARNA} ikon={Gamepad2}>
                Panduan Kendali
              </Cap>
              <Cap nada="netral">Dunia 3D</Cap>
            </>
          }
          onClose={onClose}
        />

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 sm:px-8 py-6 space-y-6">
          <Bagian ikon={Footprints} judul="Gerak karakter">
            <Kendali tuts={['W', 'A', 'S', 'D']}>Berjalan ke segala arah</Kendali>
            <Kendali tuts={['Shift']}>Berlari kencang</Kendali>
            <Kendali tuts={['Spasi']}>Melompat</Kendali>
          </Bagian>

          <Bagian ikon={Car} judul="Kendaraan bajaj">
            <Kendali tuts={['F']}>Masuk atau keluar bajaj</Kendali>
            <Kendali tuts={['W', 'S']}>Gas dan rem</Kendali>
            <Kendali tuts={['A', 'D']}>Membelokkan kemudi</Kendali>
            <Kendali tuts={['R']}>Mengembalikan posisi bajaj yang tersangkut</Kendali>
            <Kendali tuts={['B']}>Membuka bengkel modifikasi cat</Kendali>
          </Bagian>

          <Bagian ikon={MessageSquare} judul="Interaksi">
            <Kendali tuts={['E']}>Berbicara dengan warga &amp; membuka pameran Monas</Kendali>
            <Kendali tuts={['Esc']}>Menutup lembar yang sedang terbuka</Kendali>
          </Bagian>

          <section className="pt-6 border-t border-garis">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-abu shrink-0" strokeWidth={1.9} />
              <Subjudul>Penanda di jalan</Subjudul>
            </div>
            <dl className="border-t border-garis">
              <div className="grid grid-cols-[132px_1fr] gap-4 py-2.5 border-b border-garis items-start">
                <dt>
                  <Cap nada="garis">Trampolin kuning</Cap>
                </dt>
                <dd className="font-sans text-[13.5px] text-tinta-2 leading-snug">
                  Melontarkan karakter tinggi ke udara
                </dd>
              </div>
              <div className="grid grid-cols-[132px_1fr] gap-4 py-2.5 border-b border-garis items-start">
                <dt>
                  <Cap nada="garis">Pita biru</Cap>
                </dt>
                <dd className="font-sans text-[13.5px] text-tinta-2 leading-snug">
                  Menambah kecepatan bajaj hingga{' '}
                  <span className="font-mono tabular-nums">130 km/jam</span>
                </dd>
              </div>
            </dl>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Catatan penjelajah</Subjudul>
            <Uraian>
              Setiap diorama, relik, dan dek observasi di dalam dunia ini membuka
              lembar koleksi yang sama dengan katalog di luar peta — lengkap dengan
              narasi, rekaman registrasi, dan cap paspor kelana.
            </Uraian>
          </section>
        </div>

        <Kaki>
          <Tombol warna={WARNA} ikon={Gamepad2} onClick={onClose}>
            Kembali menjelajah
          </Tombol>
        </Kaki>
      </Lembar>
    </Selubung>
  );
};
