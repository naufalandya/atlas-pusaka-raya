import React from 'react';
import { PaintBucket, Wallet, Check, UserRound, Briefcase, Shirt, HardHat, Medal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Selubung,
  Lembar,
  Kepala,
  Cap,
  Subjudul,
  Tombol,
  Kaki,
  pewarna
} from '../../shared/LembarPusaka';
import type { Pewarna } from '../../shared/LembarPusaka';

export type BajajSkinId = 'classic_orange' | 'batik_gold' | 'neon_cyber' | 'merah_putih';

interface ShopModalProps {
  isOpen: boolean;
  rupiahCoins: number;
  bajajSkin: BajajSkinId;
  unlockedSkins: string[];
  characterSkin?: string;
  onClose: () => void;
  onSelectSkin: (skinId: BajajSkinId, cost: number, isUnlocked: boolean) => void;
  onSelectCharacterSkin?: (skinId: string) => void;
}

/** Bengkel memakai pewarna soga — kode kategori kriya/kerajinan pada katalog. */
const WARNA = 'soga' as const;

const rupiah = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

/** Baris pilihan: satu bidang penuh, keadaan terpilih ditandai pewarna lembut
 *  dan satu ikon centang — bukan cincin neon di sekeliling kartu. */
const Pilihan: React.FC<{
  terpilih: boolean;
  onClick: () => void;
  warna?: Pewarna;
  kiri: React.ReactNode;
  judul: string;
  sub?: string;
  kanan: React.ReactNode;
}> = ({ terpilih, onClick, warna = WARNA, kiri, judul, sub, kanan }) => {
  const w = pewarna(warna);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={terpilih}
      className={`cincin-fokus w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-colors cursor-pointer ${
        terpilih ? `${w.lembut} ${w.garis}` : 'bg-kertas border-garis hover:border-garis-2'
      }`}
    >
      <span className="shrink-0">{kiri}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-sans text-[13px] font-bold text-tinta leading-snug">{judul}</span>
        {sub && <span className="block font-sans text-[11.5px] text-abu leading-snug mt-0.5">{sub}</span>}
      </span>
      <span className="shrink-0 flex items-center gap-1.5">
        {kanan}
        {terpilih && <Check className={`w-4 h-4 ${w.teks}`} strokeWidth={2.2} />}
      </span>
    </button>
  );
};

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  rupiahCoins,
  bajajSkin,
  unlockedSkins,
  characterSkin = 'casual',
  onClose,
  onSelectSkin,
  onSelectCharacterSkin
}) => {
  if (!isOpen) return null;

  // `cat` adalah warna cat yang benar-benar dipakai bodi bajaj di dunia 3D
  // (lihat vehicleManager), jadi contoh warna di sini tidak berbohong soal
  // hasilnya. `warna` hanya menentukan pewarna batik untuk keadaan terpilih.
  const skins: { id: BajajSkinId; name: string; desc: string; cost: number; cat: string; warna: Pewarna }[] = [
    { id: 'classic_orange', name: 'Oranye Klasik Batavia', desc: 'Cat baku bajaj kota lama', cost: 0, cat: '#EA580C', warna: 'soga' },
    { id: 'batik_gold', name: 'Batik Emas Keraton', desc: 'Prada emas dengan motif parang', cost: 15000, cat: '#D97706', warna: 'emas' },
    { id: 'neon_cyber', name: 'Cyberpunk Neon Cyan', desc: 'Cat metalik pendar malam', cost: 25000, cat: '#06B6D4', warna: 'nila' },
    { id: 'merah_putih', name: 'Merah Putih Kemerdekaan', desc: 'Livery peringatan proklamasi', cost: 30000, cat: '#DC2626', warna: 'merah' }
  ];

  const charSkins: { id: string; name: string; desc: string; ikon: LucideIcon }[] = [
    { id: 'casual', name: 'Pemuda Santai Batavia', desc: 'Jaket, jeans, dan sepatu kets', ikon: UserRound },
    { id: 'suit', name: 'Eksekutif Sudirman', desc: 'Setelan jas formal berdasi', ikon: Briefcase },
    { id: 'woman', name: 'Nona Manis Metropolitan', desc: 'Gaya kasual modern Jakarta', ikon: Shirt },
    { id: 'worker', name: 'Mandor Proyek Jakarta', desc: 'Rompi proyek dan helm kerja', ikon: HardHat },
    { id: 'soldier', name: 'Pasukan Pengawal Monas', desc: 'Seragam pelindung pusaka', ikon: Medal }
  ];

  return (
    <Selubung onClose={onClose} posisi="absolute" lapis="z-[4000]">
      <Lembar label="Bengkel modifikasi dan butik Batavia" lebar="max-w-2xl" tinggi="max-h-[90vh]">
        <Kepala
          warna={WARNA}
          judul="Bengkel &amp; Butik Batavia"
          tagline="Cat bajaj dan kostum penjelajah"
          caps={
            <>
              <Cap nada="isi" warna={WARNA} ikon={PaintBucket}>
                Bengkel Modifikasi
              </Cap>
              <Cap nada="garis" ikon={Wallet} angka>
                {rupiah(rupiahCoins)}
              </Cap>
            </>
          }
          onClose={onClose}
        />

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 sm:px-8 py-6 space-y-6">
          <section>
            <Subjudul>Cat bodi bajaj</Subjudul>
            <div className="space-y-2">
              {skins.map((skin) => {
                const isUnlocked = unlockedSkins.includes(skin.id);
                const isActive = bajajSkin === skin.id;
                const w = pewarna(skin.warna);

                return (
                  <Pilihan
                    key={skin.id}
                    terpilih={isActive}
                    warna={skin.warna}
                    onClick={() => onSelectSkin(skin.id, skin.cost, isUnlocked)}
                    kiri={
                      <span
                        className="block w-7 h-7 rounded-full border border-garis-2"
                        style={{ backgroundColor: skin.cat }}
                        aria-hidden="true"
                      />
                    }
                    judul={skin.name}
                    sub={skin.desc}
                    kanan={
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? w.teks : isUnlocked ? 'text-abu' : 'text-tinta-2'
                        }`}
                      >
                        {isUnlocked ? (isActive ? 'Terpasang' : 'Pasang') : rupiah(skin.cost)}
                      </span>
                    }
                  />
                );
              })}
            </div>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Kostum penjelajah</Subjudul>
            <div className="space-y-2">
              {charSkins.map((cs) => {
                const isSelected = characterSkin === cs.id;
                const Ikon = cs.ikon;

                return (
                  <Pilihan
                    key={cs.id}
                    terpilih={isSelected}
                    warna="nila"
                    onClick={() => onSelectCharacterSkin?.(cs.id)}
                    kiri={
                      <span
                        className={`flex w-7 h-7 rounded-lg items-center justify-center border ${
                          isSelected ? 'bg-nila-soft border-nila text-nila' : 'bg-kertas-2 border-garis text-abu'
                        }`}
                      >
                        <Ikon className="w-3.5 h-3.5" strokeWidth={1.9} />
                      </span>
                    }
                    judul={cs.name}
                    sub={cs.desc}
                    kanan={
                      <span
                        className={`font-mono text-[11px] ${isSelected ? 'text-nila' : 'text-abu'}`}
                      >
                        {isSelected ? 'Dipakai' : 'Pilih'}
                      </span>
                    }
                  />
                );
              })}
            </div>
          </section>
        </div>

        <Kaki>
          <Tombol warna={WARNA} ikon={Check} onClick={onClose}>
            Selesai &amp; kembali bermain
          </Tombol>
        </Kaki>
      </Lembar>
    </Selubung>
  );
};
