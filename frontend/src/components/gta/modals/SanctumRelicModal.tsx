import React from 'react';
import {
  Award,
  Check,
  Compass,
  Crown,
  Gem,
  ScrollText,
  Shield,
  Swords
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SanctumRelicData } from '../types';
import { PassportStamp } from '../../../types/heritage';
import {
  Selubung,
  Lembar,
  Kepala,
  Cap,
  Subjudul,
  Baris,
  Uraian,
  Kutipan,
  Tombol,
  TombolHalus,
  Kaki
} from '../../shared/LembarPusaka';

interface SanctumRelicModalProps {
  relic: SanctumRelicData | null;
  onClose: () => void;
  onClaimStamp?: (stamp: PassportStamp) => void;
}

/** Relik memakai pewarna emas — sejalan dengan kode kategori "busana & regalia"
 *  pada katalog, dan menjauhkan lembar ini dari halo amber versi lama. */
const WARNA = 'emas' as const;

/** Emoji pada data relik tidak pernah dirender; kategori dipetakan ke ikon
 *  garis yang sama bahasanya dengan katalog di luar peta. */
const ikonKategori = (kategori: string): LucideIcon => {
  const k = (kategori || '').toLowerCase();
  if (k.includes('senjata')) return Swords;
  if (k.includes('regalia') || k.includes('mahkota')) return Crown;
  if (k.includes('aksara') || k.includes('prasasti') || k.includes('arkeolog') || k.includes('naskah')) return ScrollText;
  return Gem;
};

export const SanctumRelicModal: React.FC<SanctumRelicModalProps> = ({
  relic,
  onClose,
  onClaimStamp
}) => {
  const [claimed, setClaimed] = React.useState(false);

  React.useEffect(() => {
    setClaimed(false);
  }, [relic?.id]);

  if (!relic) return null;

  const IkonRelik = ikonKategori(relic.category);

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);
    if (onClaimStamp) {
      onClaimStamp({
        id: `stamp-${relic.id}`,
        item_id: relic.id,
        item_name: `Cap Pusaka: ${relic.name}`,
        province: relic.origin,
        category: 'senjata',
        stamp_color: '#B8810F',
        unlocked_at: new Date().toISOString(),
        icon: relic.icon
      });
    }
  };

  return (
    <Selubung onClose={onClose} posisi="fixed" lapis="z-[4000]">
      <Lembar label={`Lembar relik ${relic.name}`} lebar="max-w-2xl" tinggi="max-h-[90vh]">
        <Kepala
          warna={WARNA}
          judul={relic.name}
          tagline={relic.era}
          caps={
            <>
              <Cap nada="isi" warna={WARNA} ikon={IkonRelik}>
                {relic.category}
              </Cap>
              <Cap nada="netral" ikon={Compass}>
                {relic.origin}
              </Cap>
            </>
          }
          meta={
            <>
              Koleksi <span className="text-tinta-2 font-semibold">Bilik Dimensi Pusaka</span> — pemeriksaan dekat
            </>
          }
          onClose={onClose}
        />

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 sm:px-8 py-6 space-y-6">
          <section>
            <Subjudul>Deskripsi &amp; karakteristik</Subjudul>
            <Uraian>{relic.desc}</Uraian>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Filosofi &amp; nilai luhur</Subjudul>
            <Kutipan warna="soga" sumber="Makna & budi pekerti Nusantara">
              {relic.philosophicalMeaning}
            </Kutipan>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Rekaman registrasi</Subjudul>
            <dl className="border-t border-garis">
              <Baris label="Kategori">{relic.category}</Baris>
              <Baris label="Asal">{relic.origin}</Baris>
              <Baris label="Era">{relic.era}</Baris>
              <Baris label="Status">
                <span className="inline-flex items-start gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-hijau shrink-0 mt-0.5" strokeWidth={1.9} />
                  <span>{relic.statusOPK}</span>
                </span>
              </Baris>
            </dl>
          </section>
        </div>

        <Kaki>
          {claimed ? (
            <TombolHalus warna="hijau" aktif ikon={Check} disabled>
              Tersimpan di paspor kelana
            </TombolHalus>
          ) : (
            <Tombol warna={WARNA} ikon={Award} onClick={handleClaim}>
              Cap paspor pusaka
            </Tombol>
          )}
        </Kaki>
      </Lembar>
    </Selubung>
  );
};
