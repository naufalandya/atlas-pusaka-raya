import React, { useState, useEffect, useRef } from 'react';
import { CulturalItem } from '../types/heritage';
import { Interactive3DViewer } from './Interactive3DViewer';
import { resolveArtifactType } from '../lib/artifactModels';
import { resolveDocumentaryVideo } from '../lib/documentaryVideos';
import {
  Play,
  Volume2,
  VolumeX,
  Sparkles,
  Star,
  Shirt,
  Utensils,
  Music,
  Shield,
  Landmark,
  Dices,
  Leaf,
  Award,
  QrCode,
  Check,
  X,
  Ticket,
  Layers,
  BookOpen,
  FileText,
  ImageOff,
  Camera
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { pewarna, type Pewarna } from './shared/LembarPusaka';

interface CulturalDetailDossierProps {
  item: CulturalItem;
  onOpenARScan: () => void;
  onOpenBooking: () => void;
  onUnlockStamp: () => void;
  onClose?: () => void;
  onOpenAIInsight?: (item: CulturalItem) => void;
}

const CATEGORY_META: Record<string, { label: string; icon: LucideIcon }> = {
  senjata: { label: 'Senjata Pusaka', icon: Shield },
  kuliner: { label: 'Kuliner & Rasa', icon: Utensils },
  pakaian: { label: 'Busana & Wastra', icon: Shirt },
  baju: { label: 'Busana & Wastra', icon: Shirt },
  seni_pertunjukan: { label: 'Seni Pertunjukan', icon: Music },
  alat_musik: { label: 'Alat Musik', icon: Music },
  arsitektur: { label: 'Arsitektur & Cagar', icon: Landmark },
  tempat: { label: 'Tempat & Cagar', icon: Landmark },
  permainan: { label: 'Permainan Rakyat', icon: Dices },
  gaya_hidup: { label: 'Gaya Hidup & Jamu', icon: Leaf },
  hewan: { label: 'Satwa Khas', icon: Leaf },
  upacara_adat: { label: 'Upacara Adat', icon: Layers }
};

/** "upacara_adat" -> "Upacara Adat". Kunci yang belum terdaftar tidak pernah
 *  ditampilkan mentah ke pembaca. */
const rapikanKunci = (raw: string) =>
  raw
    .split('_')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

type TabId = 'foto' | '3d_ar' | 'video_gallery' | 'literacy' | 'aksara' | 'experience';

/** Pewarna batik per kategori. Tabel pewarnanya sendiri tinggal di
 *  `shared/LembarPusaka`, dipakai bersama oleh lembar ini dan setiap popup di
 *  dalam peta 3D — sebelumnya tabel yang sama ditulis dua kali dan keduanya
 *  mulai berbeda. */
const warnaKategori = (cat: string) => {
  const peta: Record<string, Pewarna> = {
    tempat: 'nila', arsitektur: 'nila',
    senjata: 'merah', permainan: 'merah',
    kuliner: 'soga', upacara_adat: 'soga', gaya_hidup: 'soga',
    pakaian: 'emas', baju: 'emas',
    seni_pertunjukan: 'hijau', alat_musik: 'hijau', hewan: 'hijau'
  };
  return pewarna(peta[cat] || 'nila');
};

/** Subjudul kapital kecil — satu-satunya penanda bagian. Menggantikan
 *  tumpukan kotak bereyebrow monospace di versi sebelumnya. */
const Subjudul: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-abu mb-2">
    {children}
  </h4>
);

/** Baris data pada rekaman registrasi. */
const Baris: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-[104px_1fr] gap-4 py-2.5 border-b border-garis">
    <dt className="font-sans text-[12.5px] text-abu">{label}</dt>
    <dd className="font-sans text-[13.5px] text-tinta-2">{children}</dd>
  </div>
);

export const CulturalDetailDossier: React.FC<CulturalDetailDossierProps> = ({
  item,
  onOpenARScan,
  onOpenBooking,
  onUnlockStamp,
  onClose,
  onOpenAIInsight
}) => {
  const resolvedArtifact = resolveArtifactType(item.artifact_3d_type, item.category, item.name);
  const hasValid3D = Boolean(item.has_3d_model && resolvedArtifact);

  // Tab 1 (Default): Authentic Cultural Photography. Page 2: 3D/AR model (strictly if authentic data exists).
  const [activeTab, setActiveTab] = useState<TabId>('foto');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [stampCollected, setStampCollected] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const catMeta = CATEGORY_META[item.category] ||
    { label: rapikanKunci(item.category || '') || 'Objek Pemajuan Kebudayaan', icon: Layers };
  const CatIcon = catMeta.icon;
  const w = warnaKategori(item.category);

  // Basis data kerap menyalin deskripsi ke kolom makna filosofis. Kalau isinya
  // identik, kutipan tidak dicetak dua kali di layar yang sama.
  const maknaBerbeda =
    !!item.philosophical_meaning &&
    item.philosophical_meaning.trim() !== (item.description || '').trim();

  // Esc menutup lembar, dan fokus awal masuk ke panel agar pembaca layar
  // tidak tertinggal di belakang overlay.
  useEffect(() => {
    if (!onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCollect = () => {
    setStampCollected(true);
    onUnlockStamp();
    setTimeout(() => setStampCollected(false), 2500);
  };

  const tabs: { id: TabId; label: string; icon: LucideIcon; show: boolean }[] = [
    { id: 'foto', label: 'Foto Arsip', icon: Camera, show: true },
    { id: '3d_ar', label: 'Artefak 3D & AR', icon: Layers, show: hasValid3D },
    { id: 'video_gallery', label: 'Dokumentasi', icon: Play, show: true },
    { id: 'literacy', label: 'Kisah', icon: BookOpen, show: true },
    { id: 'aksara', label: 'Aksara', icon: FileText, show: true },
    { id: 'experience', label: 'Sanggar', icon: Ticket, show: !!item.workshop_experience }
  ];

  /* ------------------------------------------------------------------ */
  /* PELAT — kolom kiri. Bidang datar, tanpa gradien atau halo blur.     */
  /* ------------------------------------------------------------------ */
  const renderPelat = () => {
    // TAB 1 (HERO): Authentic High-Res Photography Gallery
    if (activeTab === 'foto') {
      const currentPhoto = item.gallery_photos && item.gallery_photos.length > selectedPhotoIndex
        ? item.gallery_photos[selectedPhotoIndex]
        : (item.media_thumbnail || '');

      return (
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-10 overflow-y-auto custom-scrollbar">
          <div className="flex-1 flex flex-col justify-center">
            <figure className="relative group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-kertas-2 border border-garis shadow-sm">
                <div className="absolute inset-0 bidang-kawung opacity-25" aria-hidden="true" />
                {currentPhoto ? (
                  <img
                    src={currentPhoto}
                    alt={item.name}
                    className="relative w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    onError={(e) => { (e.target as HTMLElement).style.visibility = 'hidden'; }}
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center gap-2.5 text-abu">
                    <ImageOff className="w-8 h-8" strokeWidth={1.2} />
                    <p className="font-sans text-[12.5px]">Arsip visual belum tersedia.</p>
                  </div>
                )}

                {/* Cultural Badges overlay */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10 pointer-events-none">
                  {item.is_unesco && (
                    <span className="px-2.5 py-1 rounded-md bg-stone-900/90 text-amber-300 border border-amber-400/30 text-[10px] font-mono uppercase tracking-wider font-bold shadow-md backdrop-blur-sm">
                      UNESCO WBTB
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-md bg-stone-900/80 text-white/90 text-[10px] font-sans font-medium uppercase tracking-wider shadow-sm backdrop-blur-sm">
                    Pelat Visual {selectedPhotoIndex + 1}
                  </span>
                </div>
              </div>

              <figcaption className="mt-3 flex items-center justify-between text-tinta-2 font-sans text-xs">
                <span className="font-medium line-clamp-1">
                  <span className="uppercase tracking-wider text-nila font-semibold">Fotografi Warisan</span>
                  {' '}&mdash; {item.name}, {item.province}.
                </span>
                <span className="font-mono text-[10.5px] text-abu shrink-0">
                  {item.decree_year ? `SK ${item.decree_year}` : 'Koleksi Budaya'}
                </span>
              </figcaption>
            </figure>

            {/* Gallery thumbnails strip (if multiple photos) */}
            {item.gallery_photos && item.gallery_photos.length > 1 && (
              <div className="mt-4 pt-3 border-t border-garis flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar">
                {item.gallery_photos.map((ph, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`relative w-16 h-12 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      selectedPhotoIndex === idx
                        ? 'border-nila ring-2 ring-nila/30 scale-105'
                        : 'border-garis opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={ph} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick-action to switch to 3D/AR tab (strictly when item actually has 3D asset) */}
          {hasValid3D && (
            <div className="mt-5 pt-3 border-t border-garis flex items-center justify-between bg-kertas-2/80 p-3.5 rounded-xl border border-garis/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-sans text-xs font-bold text-tinta">Tersedia Replika Artefak 3D &amp; AR</p>
                  <p className="font-sans text-[11px] text-abu">Putar artefak 360&deg; atau tampilkan di ruangan via AR</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('3d_ar')}
                className="px-3 py-1.5 rounded-lg bg-nila text-mori font-sans text-xs font-semibold hover:bg-nila-2 transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <span>Buka 3D &amp; AR</span>
                <span>&rarr;</span>
              </button>
            </div>
          )}
        </div>
      );
    }

    // TAB 2: 3D AR Model View
    if (activeTab === '3d_ar') {
      return (
        <Interactive3DViewer
          artifactType={resolvedArtifact || 'keris_pusaka'}
          artifactName={item.name}
          onOpenARScan={onOpenARScan}
        />
      );
    }

    if (activeTab === 'video_gallery') {
      const doc = (item.video_url && item.video_url.trim() !== '')
        ? { embedUrl: item.video_url, title: item.video_title || item.name, channel: 'Dokumenter Resmi' }
        : resolveDocumentaryVideo(item.name, item.category, item.province);

      return (
        <div className="w-full h-full overflow-y-auto custom-scrollbar p-6 sm:p-8">
          <div className="relative aspect-video w-full overflow-hidden bg-kertas-2 border border-garis rounded-lg shadow-sm">
            <iframe
              src={`${doc.embedUrl}?autoplay=0&rel=0`}
              title={doc.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="font-sans text-[12px] text-tinta-2 font-medium line-clamp-1">
              <span className="uppercase tracking-[0.14em] text-nila font-semibold text-[11px]">Dokumenter</span>
              {' '}&mdash; {doc.title}
            </p>
            {doc.channel && (
              <span className="text-[10px] text-abu font-mono shrink-0 px-2 py-0.5 rounded-full bg-garis/50 border border-garis">
                {doc.channel}
              </span>
            )}
          </div>

          {item.gallery_photos.length > 0 && (
            <div className="mt-7">
              <Subjudul>Dokumentasi pendukung</Subjudul>
              <div className="grid grid-cols-3 gap-3">
                {item.gallery_photos.slice(0, 3).map((photo, idx) => (
                  <figure key={idx}>
                    <div className="relative aspect-square overflow-hidden bg-kertas-2 border border-garis">
                      <img
                        src={photo}
                        alt={`${item.name}, dokumentasi ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-1.5 font-mono text-[10px] text-abu tabular-nums">
                      Pelat {['II', 'III', 'IV'][idx]}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'aksara') {
      return (
        <div className="w-full h-full flex flex-col justify-center p-8 sm:p-12">
          <Subjudul>Aksara {item.aksara?.script_name || 'Nusantara'}</Subjudul>
          <div className="relative border-y border-garis-2 py-10 overflow-hidden">
            <div className="absolute inset-0 bidang-kawung" aria-hidden="true" />
            <p className="relative font-serif text-4xl sm:text-5xl leading-[1.5] text-tinta break-words">
              {item.aksara?.original_script || 'ꦤꦸꦱꦤ꧀ꦠꦫ'}
            </p>
          </div>
          <p className="mt-5 font-mono text-[13px] tracking-wide text-nila">
            {item.aksara?.transliteration || item.name}
          </p>
          <p className="mt-3 font-serif italic text-[16px] leading-relaxed text-tinta-2 max-w-[46ch]">
            {item.aksara?.meaning || item.philosophical_meaning}
          </p>
        </div>
      );
    }

    if (activeTab === 'experience' && item.workshop_experience) {
      const w = item.workshop_experience;
      return (
        <div className="w-full h-full flex flex-col justify-center p-8 sm:p-12">
          <Subjudul>Pemberdayaan maestro &amp; sanggar</Subjudul>
          <h3 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-tinta leading-tight text-balance">
            {w.title}
          </h3>
          <p className="mt-3 font-serif text-[16px] leading-relaxed text-tinta-2 max-w-[46ch]">
            Belajar langsung tata cara pembuatan dan filosofi pusaka ini bersama
            maestro di {w.host_sanggar}.
          </p>

          <dl className="mt-7 border-t border-garis-2">
            <Baris label="Sanggar">{w.host_sanggar}</Baris>
            <Baris label="Lokasi">{w.location}</Baris>
            <Baris label="Durasi">{w.duration}</Baris>
            <Baris label="Biaya">
              <span className="font-mono tabular-nums text-tinta">Rp {w.price_idr.toLocaleString('id-ID')}</span>
            </Baris>
            <Baris label="Penilaian">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-soga fill-current" />
                <span className="font-mono tabular-nums">{w.rating}</span>
                <span className="text-abu">({w.reviews_count} ulasan)</span>
              </span>
            </Baris>
          </dl>

          <button
            onClick={onOpenBooking}
            className="mt-7 self-start h-11 px-6 rounded-md bg-nila text-mori font-sans text-sm font-semibold hover:bg-nila-2 transition-colors cursor-pointer elevasi-kartu"
          >
            Reservasi pengalaman ini
          </button>
        </div>
      );
    }

    // literacy — transkrip kisah & makna filosofis
    return (
      <div className="w-full min-h-full flex flex-col justify-center p-8 sm:p-12">
        <Subjudul>Transkrip Kisah &amp; Makna Luhur</Subjudul>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-tinta leading-snug">
          {item.folklore?.title || `Warisan Luhur ${item.name}`}
        </h3>
        {item.folklore?.myth_origin && (
          <p className="mt-1 font-mono text-xs text-nila">Asal Tutur: {item.folklore.myth_origin}</p>
        )}

        <blockquote className="mt-6 pl-5 border-l-2 border-soga max-w-[46ch]">
          <p className="font-serif italic text-[17px] leading-relaxed text-tinta-2">
            {item.philosophical_meaning || item.description}
          </p>
          <cite className="not-italic font-sans text-[11px] uppercase tracking-[0.16em] text-abu mt-2 block">
            Filosofi &amp; Makna Budi Pekerti
          </cite>
        </blockquote>

        {item.folklore?.moral_lesson && (
          <div className="mt-6 p-4 rounded-xl bg-kertas-2 border border-garis">
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-soga block mb-1">
              Amanat Luhur
            </span>
            <p className="font-serif text-sm leading-relaxed text-tinta-2">
              {item.folklore.moral_lesson}
            </p>
          </div>
        )}
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /* URAIAN — kolom kanan, mengikuti pelat yang sedang dibuka.           */
  /* ------------------------------------------------------------------ */
  const renderUraian = () => {
    if (activeTab === 'video_gallery') {
      return (
        <section>
          <Subjudul>Sinopsis dokumentasi</Subjudul>
          <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
            {item.video_title || item.name} merekam praktik para empu dan tetua adat
            dalam merawat tradisi ini, termasuk tahapan pengerjaan dan konteks
            upacara yang menyertainya.
          </p>
        </section>
      );
    }

    if (activeTab === 'aksara') {
      return (
        <section>
          <Subjudul>Kajian makna</Subjudul>
          <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
            {item.aksara?.meaning || item.philosophical_meaning}
          </p>
        </section>
      );
    }

    if (activeTab === 'experience') {
      return (
        <section>
          <Subjudul>Catatan pelestarian</Subjudul>
          <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
            Program sanggar mengalirkan pendapatan langsung ke pelaku tradisi,
            sehingga keahlian ini terus diwariskan melalui praktik, bukan hanya
            melalui arsip.
          </p>
        </section>
      );
    }

    if (activeTab === '3d_ar') {
      return (
        <>
          <section>
            <Subjudul>Keterangan artefak</Subjudul>
            <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
              {item.description}
            </p>
          </section>

          {(item.traditional_attire_info || item.culinary_taste_profile) && (
            <section className="pt-7 border-t border-garis">
              <Subjudul>Konteks penggunaan</Subjudul>
              <dl className="border-t border-garis">
                {item.traditional_attire_info && (
                  <Baris label="Busana adat">{item.traditional_attire_info}</Baris>
                )}
                {item.culinary_taste_profile && (
                  <Baris label="Cita rasa">{item.culinary_taste_profile}</Baris>
                )}
              </dl>
            </section>
          )}
        </>
      );
    }

    // literacy
    return (
      <>
        <section>
          <Subjudul>Konteks budaya</Subjudul>
          <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
            {item.description}
          </p>
        </section>

        {item.folklore && (
          <section className="pt-7 border-t border-garis">
            <Subjudul>Cerita rakyat</Subjudul>
            <h5 className="font-serif text-xl font-semibold tracking-[-0.015em] text-tinta text-balance">
              {item.folklore.title}
            </h5>
            <p className="mt-1 font-sans text-[12.5px] text-abu">
              Asal naskah: {item.folklore.myth_origin}
            </p>
            <blockquote className="mt-4 pl-5 border-l-2 border-soga">
              <p className="font-serif text-[16px] leading-[1.65] text-tinta-2">
                {item.folklore.moral_lesson}
              </p>
              <cite className="not-italic font-sans text-[11px] uppercase tracking-[0.16em] text-abu mt-2 block">
                Amanat budi pekerti
              </cite>
            </blockquote>
          </section>
        )}
      </>
    );
  };

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`Lembar entri ${item.name}`}
      className="relative bg-kertas border border-garis rounded-xl overflow-hidden elevasi-angkat font-sans text-tinta flex flex-col w-full h-[88vh] max-h-[920px] min-h-[580px] outline-none"
    >
      {/* ---------------- Kepala lembar ---------------- */}
      <header className="relative shrink-0 bg-kertas border-b border-garis px-6 sm:px-8 py-5 flex items-start justify-between gap-6">
        <span className={`absolute inset-x-0 top-0 h-1.5 ${w.isi}`} aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full ${w.isi} ${w.atas} font-sans text-[11px] font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5`}>
              <CatIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
              {catMeta.label}
            </span>
            <span className="px-3 py-1 rounded-full bg-kertas-2 text-tinta-2 font-sans text-[11px] font-semibold">
              {item.province}
            </span>
            {item.is_unesco && item.unesco_year && (
              <span className="px-3 py-1 rounded-full bg-nila text-white font-sans text-[11px] font-bold tabular-nums">
                UNESCO {item.unesco_year}
              </span>
            )}
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-[38px] font-semibold tracking-[-0.03em] leading-[1.05] text-tinta text-balance">
            {item.name}
          </h2>

          {item.tagline && (
            <p className={`mt-1.5 font-serif italic text-[16px] ${w.teks}`}>
              {item.tagline}
            </p>
          )}

          <p className="mt-3 font-sans text-[12.5px] text-abu">
            Penetapan <span className="text-tinta-2 font-semibold">WBTb Nasional</span>
            {item.is_endangered && <span className="ml-3 text-merah font-bold">Terancam punah</span>}
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="shrink-0 w-10 h-10 rounded-md border border-garis-2 flex items-center justify-center text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer"
            title="Tutup lembar (Esc)"
            aria-label="Tutup lembar entri"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </header>

      {/* ---------------- Badan: pelat | uraian ---------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0">

        {/* Pelat */}
        <div className="lg:col-span-7 min-h-0 bg-mori border-b lg:border-b-0 lg:border-r border-garis overflow-y-auto custom-scrollbar">
          {renderPelat()}
        </div>

        {/* Uraian */}
        <div className="lg:col-span-5 min-h-0 overflow-y-auto custom-scrollbar bg-kertas">
          {/* Penanda bagian — tab teks bergaris bawah */}
          <nav className="sticky top-0 z-10 bg-kertas border-b border-garis px-6 sm:px-8">
            <div className="flex items-center gap-5 overflow-x-auto scrollbar-none -mb-px">
              {tabs.filter(t => t.show).map((t) => {
                const on = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    aria-pressed={on}
                    className={`shrink-0 h-11 border-b-[3px] font-sans text-[13px] transition-colors cursor-pointer ${
                      on
                        ? `${w.garis} ${w.teks} font-bold`
                        : 'border-transparent text-tinta-2 hover:text-tinta font-medium'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="px-6 sm:px-8 py-7 space-y-7">
            {renderUraian()}

            {/* Rekaman registrasi */}
            <section className="pt-7 border-t border-garis">
              <Subjudul>Rekaman registrasi</Subjudul>
              <dl className="border-t border-garis">
                <Baris label="Domain">{item.domain || 'Warisan budaya'}</Baris>
                <Baris label="Kategori OPK">{rapikanKunci(item.category_opk || '') || catMeta.label}</Baris>
                <Baris label="Provinsi">{item.province}</Baris>
                <Baris label="Gugus pulau">{item.island_group}</Baris>
                {item.decree_year ? (
                  <Baris label="Tahun SK">
                    <span className="font-mono tabular-nums">{item.decree_year}</span>
                  </Baris>
                ) : null}
                {item.decree_number ? (
                  <Baris label="Nomor SK">
                    <span className="font-mono tabular-nums">{item.decree_number}</span>
                  </Baris>
                ) : null}
              </dl>
            </section>

            {item.tags && item.tags.length > 0 && (
              <section>
                <Subjudul>Tautan subjek</Subjudul>
                <p className="font-sans text-[13px] text-tinta-2 leading-relaxed">
                  {item.tags.filter(Boolean).join(' · ')}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- Kaki lembar: tindakan ---------------- */}
      <footer className="shrink-0 bg-kertas border-t border-garis px-6 sm:px-8 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          onClick={handleCollect}
          className={`h-10 px-5 rounded-full font-sans text-[13px] font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            stampCollected
              ? `${w.lembut} ${w.teks} border ${w.garis}`
              : `${w.isi} ${w.isiHover} ${w.atas}`
          }`}
        >
          {stampCollected ? <Check className="w-4 h-4 shrink-0" /> : <Award className="w-4 h-4 shrink-0" />}
          <span>{stampCollected ? 'Tersimpan di paspor' : 'Cap paspor kelana'}</span>
        </button>

        {onOpenAIInsight && (
          <button
            onClick={() => onOpenAIInsight(item)}
            className="font-sans text-[13px] text-tinta-2 underline decoration-garis-2 decoration-1 underline-offset-[5px] hover:text-nila hover:decoration-nila transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Kurasi AI</span>
          </button>
        )}

        <button
          onClick={() => setIsPlayingAudio(!isPlayingAudio)}
          aria-pressed={isPlayingAudio}
          className={`font-sans text-[13px] underline decoration-1 underline-offset-[5px] transition-colors cursor-pointer flex items-center gap-1.5 ${
            isPlayingAudio
              ? 'text-nila decoration-nila font-semibold'
              : 'text-tinta-2 decoration-garis-2 hover:text-nila hover:decoration-nila'
          }`}
        >
          {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5 shrink-0" /> : <VolumeX className="w-3.5 h-3.5 shrink-0" />}
          <span>{isPlayingAudio ? 'Suasana aktif' : 'Suasana gamelan'}</span>
        </button>

        <button
          onClick={onOpenARScan}
          className="font-sans text-[13px] text-tinta-2 underline decoration-garis-2 decoration-1 underline-offset-[5px] hover:text-nila hover:decoration-nila transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <QrCode className="w-3.5 h-3.5 shrink-0" />
          <span>Pindai AR</span>
        </button>

        {item.workshop_experience && (
          <button
            onClick={onOpenBooking}
            className="font-sans text-[13px] text-tinta-2 underline decoration-garis-2 decoration-1 underline-offset-[5px] hover:text-nila hover:decoration-nila transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Ticket className="w-3.5 h-3.5 shrink-0" />
            <span>Workshop sanggar</span>
          </button>
        )}

        <span className="ml-auto hidden sm:block font-mono text-[11px] text-abu">
          Esc untuk menutup
        </span>
      </footer>
    </div>
  );
};
