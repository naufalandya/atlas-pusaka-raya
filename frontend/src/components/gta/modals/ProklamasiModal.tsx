import { API_ORIGIN } from '../../../lib/apiBase';
import React, { useState, useEffect, useRef } from 'react';
import {
  FileText,
  PenLine,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Mic,
  Landmark
} from 'lucide-react';
import {
  Selubung,
  Lembar,
  Kepala,
  Cap,
  Tab,
  Badan,
  Subjudul,
  Baris,
  Uraian,
  Catatan,
  Tombol,
  Tautan,
  Kaki
} from '../../shared/LembarPusaka';

interface ProklamasiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaySpeech?: () => void;
}

type TabNaskah = 'otentik' | 'klad';

/** Ruang Kemerdekaan memakai pewarna merah — kode kategori yang sama dengan
 *  "senjata & perjuangan" pada katalog di luar peta. */
const WARNA = 'merah' as const;

export const ProklamasiModal: React.FC<ProklamasiModalProps> = ({ isOpen, onClose, onPlaySpeech }) => {
  const [tab, setTab] = useState<TabNaskah>('otentik');
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(49);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [audioSourceUrl, setAudioSourceUrl] = useState<string>(`${API_ORIGIN}/storage/audio/proklamasi_sukarno_asli.ogg`);
  const [oratorName, setOratorName] = useState<string>('Ir. Soekarno (Bung Karno)');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Fetch dynamic proklamasi asset from backend
  useEffect(() => {
    if (!isOpen) return;

    fetch(`${API_ORIGIN}/api/v1/proklamasi`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.audio_url) {
          const fullUrl = data.audio_url.startsWith('http')
            ? data.audio_url
            : `${API_ORIGIN}${data.audio_url}`;
          setAudioSourceUrl(fullUrl);
          if (data.orator) setOratorName(data.orator);
        }
      })
      .catch(() => {
        // Fallback to local public file
        setAudioSourceUrl('/audio/proklamasi_sukarno_asli.ogg');
      });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isOpen]);

  // Bisu kini benar-benar diterapkan ke elemen audio; pada versi sebelumnya
  // keadaan ini disimpan tapi tidak pernah dipakai.
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = isMuted;
  }, [isMuted]);

  const togglePlayAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        if (onPlaySpeech) onPlaySpeech();
      }).catch(() => {
        // Fallback to /audio/proklamasi_sukarno_asli.ogg if http failed
        if (audioRef.current && audioRef.current.src !== window.location.origin + '/audio/proklamasi_sukarno_asli.ogg') {
          audioRef.current.src = '/audio/proklamasi_sukarno_asli.ogg';
          audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      });
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  /* ------------------------------------------------------------------ */
  /* PELAT — naskah sebagai dokumen di atas kertas, bukan kartu krem.   */
  /* ------------------------------------------------------------------ */
  const renderPelat = () => (
    <div className="w-full h-full flex flex-col justify-center p-5 sm:p-8">
      <figure>
        <div className="relative bg-kertas border border-garis rounded-xl elevasi-kartu overflow-hidden">
          <div className="absolute inset-0 bidang-kawung opacity-[0.12]" aria-hidden="true" />
          <div className="relative tekstur-kertas px-6 sm:px-9 py-7 sm:py-9 select-text">
            {tab === 'otentik' ? (
              <>
                <div className="text-center font-mono text-[15px] sm:text-[17px] font-medium tracking-[0.34em] text-tinta border-b border-garis pb-3">
                  PROKLAMASI
                </div>
                <div className="mt-5 space-y-4 font-mono text-[12.5px] sm:text-[13.5px] leading-[1.9] text-tinta-2 text-justify">
                  <p>Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia.</p>
                  <p>
                    Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan
                    dengan tjara seksama dan dalam tempo jang sesingkat-singkatnja.
                  </p>
                </div>
                <div className="mt-7 pt-4 border-t border-garis text-right font-mono text-[12px] leading-relaxed text-tinta-2">
                  <div>Djakarta, hari 17 boelan 8 tahoen &lsquo;05</div>
                  <div className="mt-1">Atas nama bangsa Indonesia,</div>
                  <div className="mt-2 font-serif italic text-[16px] text-tinta">Soekarno / Hatta.</div>
                </div>
              </>
            ) : (
              <>
                <div className="text-center font-serif text-[18px] sm:text-[21px] font-semibold tracking-[0.08em] text-tinta border-b border-garis pb-3">
                  Proklamasi
                </div>
                <div className="mt-5 space-y-4 font-serif italic text-[14.5px] sm:text-[15.5px] leading-[1.85] text-tinta-2 text-justify">
                  <p>Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia.</p>
                  <p>
                    Hal2 jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan
                    dengan tjara saksama dan dalam tempo jang sesingkat-singkatnja.
                  </p>
                </div>
                <div className="mt-7 pt-4 border-t border-garis text-right font-mono text-[12px] leading-relaxed text-tinta-2">
                  <div>Djakarta, 17 - 8 - &lsquo;05</div>
                  <div className="mt-1">Wakil2 bangsa Indonesia.</div>
                </div>
              </>
            )}
          </div>
        </div>

        <figcaption className="mt-3 flex items-center justify-between gap-4 font-sans text-xs text-tinta-2">
          <span className="font-medium">
            <span className="uppercase tracking-wider text-merah font-semibold">
              {tab === 'otentik' ? 'Naskah otentik' : 'Naskah klad'}
            </span>
            {' '}&mdash; {tab === 'otentik' ? 'ketikan Sayuti Melik' : 'tulisan tangan Bung Karno'}
          </span>
          <span className="font-mono text-[10.5px] text-abu shrink-0">17 — 8 — 1945</span>
        </figcaption>
      </figure>
    </div>
  );

  /* ------------------------------------------------------------------ */
  /* URAIAN — keterangan naskah, rekaman suara, makna, registrasi.      */
  /* ------------------------------------------------------------------ */
  const renderUraian = () => (
    <div className="px-5 sm:px-8 py-6 space-y-6">
      <section>
        <Subjudul>Keterangan naskah</Subjudul>
        {tab === 'otentik' ? (
          <Uraian>
            Naskah yang dibacakan pada 17 Agustus 1945 pukul 10.00 WIB di Jalan
            Pegangsaan Timur 56. Teks ini diketik ulang oleh Sayuti Melik dengan
            tiga perubahan redaksi dari naskah tulisan tangan, lalu ditandatangani
            atas nama bangsa Indonesia.
          </Uraian>
        ) : (
          <>
            <Uraian>
              Konsep pertama yang ditulis tangan langsung oleh Ir. Soekarno pada
              dini hari 17 Agustus 1945 pukul 03.00 WIB.
            </Uraian>
            <div className="mt-4">
              <Catatan label="Catatan arsip" warna="soga">
                Ditulis di rumah Laksamana Tadashi Maeda, Jalan Imam Bonjol No. 1,
                didampingi Drs. Mohammad Hatta dan Mr. Achmad Soebardjo.
              </Catatan>
            </div>
          </>
        )}
      </section>

      {/* Rekaman suara — satu kartu tenang, bukan kartu bergradien merah-emas. */}
      <section className="pt-6 border-t border-garis">
        <Subjudul>Rekaman suara proklamator</Subjudul>
        <div className="bg-kertas-2 border border-garis rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-merah-soft border border-merah flex items-center justify-center text-merah shrink-0">
              <Mic className="w-4 h-4" strokeWidth={1.8} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-sans text-[12.5px] font-bold text-tinta leading-snug">{oratorName}</p>
              <p className="font-sans text-[11.5px] text-abu leading-snug mt-0.5">
                Arsip sejarah RRI, 17 Agustus 1945
              </p>
            </div>
            {isPlaying && (
              <span className="flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                <span className="w-0.5 h-3 bg-merah animate-pulse" />
                <span className="w-0.5 h-2 bg-merah animate-pulse" />
                <span className="w-0.5 h-3.5 bg-merah animate-pulse" />
              </span>
            )}
          </div>

          <div className="mt-3.5">
            <input
              type="range"
              min="0"
              max={duration || 49}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              aria-label="Posisi pemutaran rekaman"
              className="cincin-fokus w-full h-1 rounded-full appearance-none cursor-pointer bg-garis accent-merah"
            />
            <div className="mt-1.5 flex items-center justify-between font-mono text-[10.5px] text-abu tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-6 border-t border-garis">
        <Subjudul>Gerbang kemerdekaan emas</Subjudul>
        <Uraian>
          Di dinding barat Ruang Kemerdekaan tersimpan pintu mekanik berlapis emas
          murni yang secara berkala terbuka diiringi lagu <em>Indonesia Raya</em> dan
          pembacaan teks Proklamasi oleh Bung Karno.
        </Uraian>
        <Uraian className="mt-3">
          Di atas gerbang bertengger lambang negara Garuda Pancasila berlapis
          perunggu dan emas seberat 3,5 ton, lengkap dengan semboyan{' '}
          <em>Bhinneka Tunggal Ika</em>.
        </Uraian>
      </section>

      <section className="pt-6 border-t border-garis">
        <Subjudul>Rekaman registrasi</Subjudul>
        <dl className="border-t border-garis">
          <Baris label="Peristiwa">Proklamasi Kemerdekaan Republik Indonesia</Baris>
          <Baris label="Tanggal">
            <span className="font-mono tabular-nums">17 Agustus 1945</span>
          </Baris>
          <Baris label="Pembaca">{oratorName}</Baris>
          <Baris label="Ruang">Ruang Kemerdekaan, Monumen Nasional</Baris>
          <Baris label="Arsip">Dokumen & rekaman dikelola dinamis via panel admin</Baris>
        </dl>
      </section>
    </div>
  );

  return (
    <Selubung onClose={onClose} posisi="fixed" lapis="z-[4500]">
      <Lembar
        label="Naskah Proklamasi Kemerdekaan Republik Indonesia"
        lebar="max-w-5xl"
        tinggi="h-[88vh] max-h-[880px] min-h-[520px]"
      >
        <audio
          ref={audioRef}
          src={audioSourceUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleAudioEnded}
          onError={() => {
            if (audioRef.current && !audioRef.current.src.endsWith('/audio/proklamasi_sukarno_asli.ogg')) {
              audioRef.current.src = '/audio/proklamasi_sukarno_asli.ogg';
            }
          }}
        />

        <Kepala
          warna={WARNA}
          judul="Naskah Proklamasi Kemerdekaan"
          tagline="Djakarta, 17 Agustus 1945"
          caps={
            <>
              <Cap nada="isi" warna={WARNA} ikon={Landmark}>
                Ruang Kemerdekaan
              </Cap>
              <Cap nada="netral">Monumen Nasional</Cap>
              <Cap nada="garis" angka>
                17 — 8 — 1945
              </Cap>
            </>
          }
          meta={
            <>
              Penetapan <span className="text-tinta-2 font-semibold">Arsip Nasional RI</span> — dokumen pendiri negara
            </>
          }
          onClose={onClose}
        />

        <Badan
          bobot={7}
          pelat={renderPelat()}
          uraian={
            <>
              <Tab<TabNaskah>
                warna={WARNA}
                aktif={tab}
                onPilih={setTab}
                item={[
                  { id: 'otentik', label: 'Naskah Otentik', ikon: FileText },
                  { id: 'klad', label: 'Naskah Klad', ikon: PenLine }
                ]}
              />
              {renderUraian()}
            </>
          }
        />

        <Kaki>
          <Tombol
            warna={WARNA}
            ikon={isPlaying ? Pause : Play}
            onClick={togglePlayAudio}
          >
            {isPlaying ? 'Jeda rekaman' : 'Putar suara asli'}
          </Tombol>

          <Tautan
            ikon={isMuted ? VolumeX : Volume2}
            aktif={!isMuted}
            aria-pressed={isMuted}
            onClick={() => setIsMuted((m) => !m)}
          >
            {isMuted ? 'Suara dibisukan' : 'Suara aktif'}
          </Tautan>
        </Kaki>
      </Lembar>
    </Selubung>
  );
};
