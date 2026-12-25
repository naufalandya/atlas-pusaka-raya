import { API_ORIGIN } from '../../../lib/apiBase';
import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  Landmark,
  BookOpen,
  ImagePlus,
  Upload,
  Link as LinkIcon,
  Check,
  Frame,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Sparkles
} from 'lucide-react';
import { DioramaData, DioramaPhoto, PRESET_HERITAGE_ARTWORKS } from '../constants/gameData';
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
  Bilah,
  Tombol,
  TombolHalus,
  TautanLuar,
  Tuts,
  Kaki,
  Pesan
} from '../../shared/LembarPusaka';

interface DioramaModalProps {
  diorama: DioramaData | null;
  onClose: () => void;
  onUpdateImage?: (id: string, newUrl: string) => void;
}

const PRESET_ARTWORKS = PRESET_HERITAGE_ARTWORKS;

type TabDiorama = 'narasi' | 'kurasi';

/** Pelat diorama memakai pewarna nila — kode kategori yang sama dengan
 *  "tempat & cagar" pada katalog di luar peta. */
const WARNA = 'nila' as const;

export const DioramaModal: React.FC<DioramaModalProps> = ({ diorama, onClose, onUpdateImage }) => {
  const [activeTab, setActiveTab] = useState<TabDiorama>('narasi');
  const [photoList, setPhotoList] = useState<DioramaPhoto[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [inputUrl, setInputUrl] = useState<string>('');
  const [inputTitle, setInputTitle] = useState<string>('');
  const [inputCaption, setInputCaption] = useState<string>('');
  const [successNotice, setSuccessNotice] = useState<string | null>(null);
  const [isApplying3D, setIsApplying3D] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (diorama) {
      const initialPhotos: DioramaPhoto[] = diorama.photos && diorama.photos.length > 0
        ? [...diorama.photos]
        : [{
            id: `${diorama.id}_def`,
            url: diorama.imageUrl || 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
            title: diorama.title,
            caption: diorama.desc
          }];

      setPhotoList(initialPhotos);
      setCurrentIndex(diorama.activePhotoIndex ?? 0);
      setInputUrl('');
      setInputTitle('');
      setInputCaption('');
      setSuccessNotice(null);
      setActiveTab('narasi');
    }
  }, [diorama]);

  // Synchronize 3D Texture onto Monas Museum wall in real time
  const syncTo3DWall = (url: string, label: string) => {
    if (!url || !diorama) return;
    setIsApplying3D(true);
    const safeUrl = url.startsWith('/storage') ? `${API_ORIGIN}${url}` : url;

    try {
      const mats = (window as any).__gtaDioramaMaterials;
      if (mats && mats[diorama.id]) {
        const mat = mats[diorama.id];
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');
        loader.load(
          safeUrl,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.emissiveMap = tex;
            mat.needsUpdate = true;
            setIsApplying3D(false);
          },
          undefined,
          () => {
            // Resilient fallback to local public asset
            const fallbackUrl = `/images/dioramas/${diorama.id}_0${(currentIndex % 3) + 1}.jpg`;
            loader.load(
              fallbackUrl,
              (tex) => {
                tex.colorSpace = THREE.SRGBColorSpace;
                mat.map = tex;
                mat.emissiveMap = tex;
                mat.needsUpdate = true;
                setIsApplying3D(false);
              },
              undefined,
              () => {
                setIsApplying3D(false);
              }
            );
          }
        );
      } else {
        setIsApplying3D(false);
      }
    } catch (e) {
      console.warn('Failed to update 3D diorama canvas:', e);
      setIsApplying3D(false);
    }

    if (onUpdateImage) {
      onUpdateImage(diorama.id, url);
    }

    setSuccessNotice(`Terpajang di dinding vitrin 3D: ${label}`);
    setTimeout(() => setSuccessNotice(null), 3500);
  };

  const handleSelectPhoto = (idx: number, autoSync: boolean = true) => {
    if (idx < 0 || idx >= photoList.length) return;
    setCurrentIndex(idx);
    const target = photoList[idx];
    if (autoSync && target) {
      syncTo3DWall(target.url, target.title || `Pelat ${idx + 1}`);
    }
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (photoList.length === 0) return;
    const nextIdx = (currentIndex - 1 + photoList.length) % photoList.length;
    handleSelectPhoto(nextIdx, true);
  };

  const handleNextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (photoList.length === 0) return;
    const nextIdx = (currentIndex + 1) % photoList.length;
    handleSelectPhoto(nextIdx, true);
  };

  // Navigasi papan ketik [<-] & [->]. Esc ditangani oleh Selubung.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!diorama) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft') {
        handlePrevPhoto();
      } else if (e.key === 'ArrowRight') {
        handleNextPhoto();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, photoList, diorama]);

  if (!diorama) return null;

  const currentPhoto: DioramaPhoto | undefined = photoList[currentIndex] || photoList[0];

  const handleAddCustomPhoto = (url: string, title?: string, caption?: string) => {
    if (!url.trim()) return;
    const newPhoto: DioramaPhoto = {
      id: `custom_${Date.now()}`,
      url: url.trim(),
      title: title?.trim() || `Koleksi Tambahan ${photoList.length + 1}`,
      caption: caption?.trim() || 'Foto dokumentasi arsip sejarah yang diunggah kurator.'
    };
    const updated = [...photoList, newPhoto];
    setPhotoList(updated);
    const newIdx = updated.length - 1;
    setCurrentIndex(newIdx);
    syncTo3DWall(newPhoto.url, newPhoto.title || 'Pelat baru');
    setInputUrl('');
    setInputTitle('');
    setInputCaption('');
    setActiveTab('narasi');

    // Persist to backend database (zero external CDN, local SQLite)
    if (diorama) {
      fetch(`${API_ORIGIN}/api/v1/dioramas/${diorama.id}/photos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: newPhoto.url,
          title: newPhoto.title,
          caption: newPhoto.caption
        })
      }).catch(() => {
        // Safe offline mode
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Send file to backend storage and register as photo
    if (diorama) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
      formData.append('caption', `Foto arsip lokal: ${file.name}`);

      fetch(`${API_ORIGIN}/api/v1/dioramas/${diorama.id}/upload-photo`, {
        method: 'POST',
        body: formData
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && data.url) {
            const fullUrl = data.url.startsWith('http') ? data.url : `${API_ORIGIN}${data.url}`;
            const newPhoto: DioramaPhoto = {
              id: String(data.id || Date.now()),
              url: fullUrl,
              title: file.name.replace(/\.[^/.]+$/, ''),
              caption: `Foto arsip lokal: ${file.name}`
            };
            setPhotoList((prev) => [...prev, newPhoto]);
            syncTo3DWall(fullUrl, newPhoto.title || 'Pelat baru');
            setActiveTab('narasi');
            return;
          }
          throw new Error('Upload photo returned no url');
        })
        .catch(() => {
          // Client-side fallback via FileReader
          const reader = new FileReader();
          reader.onload = (event) => {
            const dataUri = event.target?.result as string;
            if (dataUri) {
              handleAddCustomPhoto(dataUri, file.name.replace(/\.[^/.]+$/, ''), `Foto galeri diunggah dari berkas lokal (${file.name})`);
            }
          };
          reader.readAsDataURL(file);
        });
    } else {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUri = event.target?.result as string;
        if (dataUri) {
          handleAddCustomPhoto(dataUri, file.name.replace(/\.[^/.]+$/, ''), `Foto galeri diunggah dari berkas lokal (${file.name})`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const fallbackFor = (idx: number) => `/images/dioramas/${diorama.id}_0${(idx % 3) + 1}.jpg`;

  /* ------------------------------------------------------------------ */
  /* PELAT — kolom kiri: satu foto besar, sitiran, lalu deret pelat.    */
  /* ------------------------------------------------------------------ */
  const renderPelat = () => (
    <div className="w-full h-full flex flex-col justify-between p-5 sm:p-7">
      <figure className="relative group">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-kertas-2 border border-garis elevasi-kartu">
          <div className="absolute inset-0 bidang-kawung opacity-25" aria-hidden="true" />

          {currentPhoto ? (
            <img
              src={currentPhoto.url}
              alt={currentPhoto.title || diorama.title}
              className="relative w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              onError={(e) => {
                const target = e.currentTarget;
                const fallback = fallbackFor(currentIndex);
                if (!target.src.endsWith(fallback)) target.src = fallback;
              }}
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center gap-2.5 text-abu">
              <ImageOff className="w-8 h-8" strokeWidth={1.2} />
              <p className="font-sans text-[12.5px]">Arsip visual belum tersedia.</p>
            </div>
          )}

          {/* Nomor pelat — satu penanda, bukan tumpukan badge. */}
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <span className="px-2 py-0.5 rounded-md bg-stone-900/80 text-white/90 text-[10px] font-sans font-medium uppercase tracking-wider shadow-sm backdrop-blur-sm">
              Pelat {currentIndex + 1} / {photoList.length}
            </span>
          </div>

          {/* Kendali geser — kertas bergaris, bukan kaca hitam. */}
          {photoList.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevPhoto}
                title="Pelat sebelumnya"
                aria-label="Pelat sebelumnya"
                className="cincin-fokus absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-kertas border border-garis-2 text-tinta-2 hover:text-nila hover:border-nila flex items-center justify-center elevasi-kartu transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                title="Pelat berikutnya"
                aria-label="Pelat berikutnya"
                className="cincin-fokus absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-kertas border border-garis-2 text-tinta-2 hover:text-nila hover:border-nila flex items-center justify-center elevasi-kartu transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <figcaption className="mt-3 flex items-start justify-between gap-4 text-tinta-2 font-sans text-xs">
          <span className="font-medium min-w-0">
            <span className="uppercase tracking-wider text-nila font-semibold">
              {currentPhoto?.title || diorama.title}
            </span>
            {currentPhoto?.caption && (
              <span className="block mt-0.5 text-abu leading-relaxed line-clamp-2">
                {currentPhoto.caption}
              </span>
            )}
          </span>
          <span className="font-sans text-[11px] text-abu shrink-0 whitespace-nowrap">Era {diorama.era}</span>
        </figcaption>
      </figure>

      {/* Deret pelat */}
      {photoList.length > 1 && (
        <div className="mt-4 pt-3 border-t border-garis flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar">
          {photoList.map((photo, idx) => (
            <button
              key={photo.id || idx}
              type="button"
              onClick={() => handleSelectPhoto(idx, true)}
              aria-pressed={idx === currentIndex}
              title={photo.title || `Pelat ${idx + 1}`}
              className={`cincin-fokus relative w-16 h-12 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'border-nila scale-105'
                  : 'border-garis opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={photo.url}
                alt={photo.title || `Pelat ${idx + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  const fallback = fallbackFor(idx);
                  if (!target.src.endsWith(fallback)) target.src = fallback;
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  /* ------------------------------------------------------------------ */
  /* URAIAN — kolom kanan: narasi atau ruang kurasi.                    */
  /* ------------------------------------------------------------------ */
  const renderUraian = () => {
    if (activeTab === 'kurasi') {
      return (
        <div className="px-5 sm:px-8 py-6 space-y-6">
          <section>
            <Subjudul>Tambah pelat ke pameran ini</Subjudul>
            <Uraian>
              Unggah foto dari perangkat atau masukkan tautan gambar. Pelat baru
              langsung masuk galeri dan dapat diproyeksikan ke dinding vitrin 3D.
            </Uraian>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="cincin-fokus mt-4 w-full py-3.5 px-4 rounded-xl bg-kertas-2 border border-dashed border-garis-2 text-tinta-2 hover:text-nila hover:border-nila font-sans text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4" strokeWidth={1.9} />
              <span>Pilih berkas gambar dari perangkat</span>
            </button>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Atau catat tautan arsip</Subjudul>

            <div className="space-y-3.5">
              <label className="block">
                <span className="font-sans text-[12.5px] text-abu block mb-1.5">Tautan gambar (HTTPS)</span>
                <span className="relative block">
                  <LinkIcon className="w-3.5 h-3.5 text-abu absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    placeholder="https://..."
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    className="cincin-fokus w-full h-10 pl-9 pr-3 rounded-md bg-kertas border border-garis-2 font-mono text-[12px] text-tinta placeholder:text-garis-2 focus:border-nila outline-none transition-colors"
                  />
                </span>
              </label>

              <label className="block">
                <span className="font-sans text-[12.5px] text-abu block mb-1.5">Judul pelat</span>
                <input
                  type="text"
                  placeholder="Prasasti & Relief Abad 9"
                  value={inputTitle}
                  onChange={(e) => setInputTitle(e.target.value)}
                  className="cincin-fokus w-full h-10 px-3 rounded-md bg-kertas border border-garis-2 font-sans text-[13px] text-tinta placeholder:text-garis-2 focus:border-nila outline-none transition-colors"
                />
              </label>

              <label className="block">
                <span className="font-sans text-[12.5px] text-abu block mb-1.5">Keterangan sitiran</span>
                <input
                  type="text"
                  placeholder="Keterangan singkat untuk pengunjung"
                  value={inputCaption}
                  onChange={(e) => setInputCaption(e.target.value)}
                  className="cincin-fokus w-full h-10 px-3 rounded-md bg-kertas border border-garis-2 font-sans text-[13px] text-tinta placeholder:text-garis-2 focus:border-nila outline-none transition-colors"
                />
              </label>

              <Tombol
                warna={WARNA}
                ikon={ImagePlus}
                onClick={() => handleAddCustomPhoto(inputUrl, inputTitle, inputCaption)}
                disabled={!inputUrl.trim()}
                className="w-full"
              >
                Catatkan ke galeri pameran
              </Tombol>
            </div>
          </section>

          <section className="pt-6 border-t border-garis">
            <Subjudul>Koleksi kurasi resmi</Subjudul>
            <div className="grid grid-cols-2 gap-3">
              {PRESET_ARTWORKS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAddCustomPhoto(preset.url, preset.name, 'Arsip lukisan kurasi sejarah nasional')}
                  title={preset.name}
                  className="cincin-fokus group text-left cursor-pointer"
                >
                  <span className="block relative aspect-[4/3] overflow-hidden rounded-md bg-kertas-2 border border-garis group-hover:border-nila transition-colors">
                    <img
                      src={preset.url}
                      alt={preset.name}
                      loading="lazy"
                      crossOrigin="anonymous"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="block mt-1.5 font-sans text-[11.5px] font-medium text-tinta-2 leading-snug line-clamp-2 group-hover:text-nila transition-colors">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      );
    }

    return (
      <div className="px-5 sm:px-8 py-6 space-y-6">
        <section>
          <Subjudul>Narasi sejarah &amp; filosofi</Subjudul>
          <Uraian>{diorama.desc}</Uraian>
        </section>

        <section>
          <Catatan label="Artefak pusaka unggulan" warna="soga">
            {diorama.artifact}
          </Catatan>
        </section>

        <section className="pt-6 border-t border-garis">
          <Subjudul>Rekaman registrasi</Subjudul>
          <dl className="border-t border-garis">
            <Baris label="Ruang">Diorama Sejarah, Monumen Nasional</Baris>
            <Baris label="Era">{diorama.era}</Baris>
            <Baris label="Artefak">{diorama.artifact}</Baris>
            <Baris label="Pelat foto">
              <span className="font-mono tabular-nums">{photoList.length}</span> pelat terdaftar
            </Baris>
            <Baris label="Kurator">Tim kurasi Monumen Nasional</Baris>
          </dl>
        </section>

        <section className="pt-6 border-t border-garis">
          <Bilah
            ikon={Frame}
            judul="Dinding vitrin 3D"
            sub="Pelat aktif terpajang di diorama museum."
            warna={WARNA}
            aksi={
              <TombolHalus
                ukuran="kecil"
                warna={WARNA}
                ikon={Sparkles}
                disabled={isApplying3D || !currentPhoto}
                onClick={() => currentPhoto && syncTo3DWall(currentPhoto.url, currentPhoto.title || 'Pelat aktif')}
              >
                {isApplying3D ? 'Memuat…' : 'Pajang'}
              </TombolHalus>
            }
          />
        </section>
      </div>
    );
  };

  return (
    <Selubung onClose={onClose} posisi="fixed" lapis="z-[4000]">
      <Lembar
        label={`Pameran diorama ${diorama.title}`}
        lebar="max-w-5xl"
        tinggi="h-[88vh] max-h-[880px] min-h-[520px]"
      >
        <Kepala
          warna={WARNA}
          judul={diorama.title}
          tagline={`Era ${diorama.era}`}
          caps={
            <>
              <Cap nada="isi" warna={WARNA} ikon={Landmark}>
                Pameran Diorama
              </Cap>
              <Cap nada="netral">Monumen Nasional</Cap>
              <Cap nada="garis" angka>
                {photoList.length} pelat
              </Cap>
            </>
          }
          meta={
            <>
              Koleksi <span className="text-tinta-2 font-semibold">Ruang Diorama Sejarah</span> — dikelola kurator
            </>
          }
          onClose={onClose}
        />

        <Badan
          bobot={7}
          pelat={renderPelat()}
          uraian={
            <>
              <Tab<TabDiorama>
                warna={WARNA}
                aktif={activeTab}
                onPilih={setActiveTab}
                item={[
                  { id: 'narasi', label: 'Narasi & Registrasi', ikon: BookOpen },
                  { id: 'kurasi', label: 'Ruang Kurasi', ikon: ImagePlus }
                ]}
              />
              {renderUraian()}
            </>
          }
        />

        {successNotice && (
          <Pesan ikon={Check} warna="hijau">
            {successNotice}
          </Pesan>
        )}

        <Kaki
          petunjuk={
            <>
              <Tuts>&larr;</Tuts>
              <Tuts>&rarr;</Tuts>
              <span>ganti pelat</span>
              <span className="mx-1 text-garis-2">·</span>
              <Tuts>Esc</Tuts>
              <span>tutup</span>
            </>
          }
        >
          <Tombol warna={WARNA} ikon={Check} onClick={onClose}>
            Selesai menelusuri
          </Tombol>
          {diorama.sourceUrl && (
            <TautanLuar href={diorama.sourceUrl} ikon={ExternalLink}>
              Arsip asli
            </TautanLuar>
          )}
        </Kaki>
      </Lembar>
    </Selubung>
  );
};
