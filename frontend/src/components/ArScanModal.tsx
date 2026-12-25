import React, { useMemo, useState } from 'react';
import { CulturalItem } from '../types/heritage';
import {
  X,
  Smartphone,
  Check,
  Link2,
  Compass,
  ExternalLink,
  TriangleAlert,
  ShieldCheck,
  Pencil,
  RotateCcw
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { QrSymbol } from './QrSymbol';
import {
  buildArUrl,
  getArBaseUrl,
  getArHostOverride,
  inspectArUrl,
  setArHostOverride
} from '../lib/arLink';

interface ArScanModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: CulturalItem;
}

export const ArScanModal: React.FC<ArScanModalProps> = ({ isOpen, onClose, item }) => {
  const { isDark } = useTheme();
  const [isCopied, setIsCopied] = useState(false);
  const [hostRevision, setHostRevision] = useState(0);
  const [isEditingHost, setIsEditingHost] = useState(false);
  const [hostDraft, setHostDraft] = useState('');

  // Regenerated whenever the item or the chosen host changes; the QR itself is
  // cached per URL in lib/qr, so re-opening the modal is instant.
  const arUrl = useMemo(
    () => buildArUrl(item),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.id, item.name, item.province, item.artifact_3d_type, hostRevision]
  );
  const diagnosis = useMemo(() => inspectArUrl(arUrl), [arUrl]);
  const activeOverride = useMemo(() => getArHostOverride(), [hostRevision]);

  if (!isOpen) return null;

  const copyLink = () => {
    navigator.clipboard?.writeText(arUrl).catch(() => undefined);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const saveHost = () => {
    setArHostOverride(hostDraft);
    setHostDraft('');
    setIsEditingHost(false);
    setHostRevision((v) => v + 1);
  };

  const resetHost = () => {
    setArHostOverride(null);
    setHostDraft('');
    setIsEditingHost(false);
    setHostRevision((v) => v + 1);
  };

  const steps = [
    'Buka aplikasi Kamera di ponsel (iOS/Safari atau Android/Chrome).',
    'Arahkan lensa ke kode QR, lalu ketuk tautan yang muncul.',
    'Ketuk "Mulai AR di Ruangan" dan izinkan akses kamera.',
    `Arahkan ke meja atau lantai yang rata, ketuk layar, dan ${item.name} akan berdiri di ruangan Anda.`
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in zoom-in-95 duration-200 border transition-colors ${
          isDark
            ? 'bg-[#0B1526]/98 border-amber-400/30 text-stone-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)]'
            : 'bg-white border-stone-200 text-stone-900'
        }`}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-xl transition-all cursor-pointer ${
            isDark
              ? 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-white/10'
              : 'bg-stone-100 text-stone-500 hover:text-stone-900 hover:bg-stone-200'
          }`}
          title="Tutup Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1 pr-10">
          <div className="flex items-center space-x-2">
            <span
              className={`p-1 rounded-lg border ${
                isDark
                  ? 'bg-amber-400/15 text-amber-300 border-amber-400/30'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              <Compass className="w-4 h-4" />
            </span>
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                isDark ? 'text-amber-400/90' : 'text-stone-500'
              }`}
            >
              Augmented Reality (WebXR Spatial Viewer)
            </span>
          </div>
          <h3 className={`text-2xl font-bold font-serif ${isDark ? 'text-white' : 'text-stone-900'}`}>
            Pindai QR untuk Melihat Artefak 3D di Ruangan Nyata
          </h3>
          <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-stone-500'}`}>
            Hadirkan artefak{' '}
            <strong className={isDark ? 'text-amber-300' : 'text-stone-800'}>{item.name}</strong>{' '}
            langsung ke atas meja ruangan Anda menggunakan kamera ponsel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Left: live-generated QR */}
          <div
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border space-y-3 ${
              isDark ? 'bg-slate-900/90 border-white/10' : 'bg-stone-50 border-stone-200'
            }`}
          >
            <div
              className={`relative p-3 rounded-xl shadow-md border bg-white ${
                isDark ? 'border-white/20' : 'border-stone-200'
              }`}
            >
              <QrSymbol value={arUrl} size={176} className="w-44 h-44 block" />
            </div>

            <span
              className={`text-[11px] font-semibold flex items-center space-x-1 ${
                isDark ? 'text-amber-300' : 'text-stone-600'
              }`}
            >
              <Smartphone className={`w-3.5 h-3.5 ${isDark ? 'text-amber-400' : 'text-stone-500'}`} />
              <span>Arahkan Kamera HP ke QR Ini</span>
            </span>

            <code
              className={`w-full text-center text-[10px] font-mono break-all leading-relaxed px-2 py-1.5 rounded-lg ${
                isDark ? 'bg-slate-950/70 text-slate-400' : 'bg-white text-stone-500 border border-stone-200'
              }`}
            >
              {arUrl.replace(/^https?:\/\//, '')}
            </code>
          </div>

          {/* Right: steps + actions */}
          <div className="space-y-4">
            <h4
              className={`text-xs font-bold uppercase tracking-wider ${
                isDark ? 'text-amber-400' : 'text-stone-500'
              }`}
            >
              Panduan Menampilkan AR:
            </h4>

            <ol className={`space-y-2.5 text-xs ${isDark ? 'text-slate-200' : 'text-stone-700'}`}>
              {steps.map((step, index) => (
                <li key={index} className="flex items-start space-x-2.5">
                  <span
                    className={`w-5 h-5 rounded-full font-bold flex items-center justify-center shrink-0 text-[10px] ${
                      isDark ? 'bg-amber-400 text-stone-950 font-black' : 'bg-stone-900 text-white'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href={arUrl}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isDark
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 hover:from-amber-300 hover:to-amber-400'
                    : 'bg-stone-900 text-white hover:bg-stone-800'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka AR di Perangkat Ini</span>
              </a>

              <button
                onClick={copyLink}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/30'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                }`}
              >
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Link2 className="w-3.5 h-3.5" />
                )}
                <span>{isCopied ? 'Tautan Tersalin!' : 'Salin Tautan WebXR'}</span>
              </button>
            </div>

            {/* Reachability diagnosis — the QR is only useful if a phone can open it */}
            {!diagnosis.reachableFromPhone ? (
              <div
                className={`p-3 rounded-2xl border text-[11px] leading-relaxed space-y-2 ${
                  isDark
                    ? 'bg-amber-400/10 border-amber-400/30 text-amber-100'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <p className="flex items-start gap-1.5 font-semibold">
                  <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    Situs sedang dibuka dari <code className="font-mono">localhost</code>, jadi ponsel
                    tidak bisa membuka tautan ini. Isi alamat LAN komputer Anda (mis.{' '}
                    <code className="font-mono">192.168.1.5:5177</code>) atau URL tunnel HTTPS supaya QR
                    langsung tertuju ke sana.
                  </span>
                </p>
                {isEditingHost ? (
                  <div className="flex flex-wrap gap-2">
                    <input
                      value={hostDraft}
                      onChange={(e) => setHostDraft(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveHost()}
                      placeholder="192.168.1.5:5177 atau https://demo.trycloudflare.com"
                      autoFocus
                      className={`flex-1 min-w-[200px] px-2.5 py-1.5 rounded-xl text-[11px] font-mono outline-none border ${
                        isDark
                          ? 'bg-slate-950/80 border-white/15 text-slate-100 focus:border-amber-400/60'
                          : 'bg-white border-stone-300 text-stone-800 focus:border-amber-500'
                      }`}
                    />
                    <button
                      onClick={saveHost}
                      className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-amber-400 text-stone-950 hover:bg-amber-300"
                    >
                      Terapkan
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditingHost(true)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold ${
                      isDark ? 'bg-slate-800 text-amber-200 hover:bg-slate-700' : 'bg-white text-amber-900 border border-amber-200'
                    }`}
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Atur Alamat Demo</span>
                  </button>
                )}
              </div>
            ) : (
              <div
                className={`p-3 rounded-2xl border text-[11px] leading-relaxed ${
                  diagnosis.cameraAllowed
                    ? isDark
                      ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : isDark
                    ? 'bg-amber-400/10 border-amber-400/30 text-amber-100'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {diagnosis.cameraAllowed ? (
                  <p className="flex items-start gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      QR aktif menuju <strong className="font-mono">{diagnosis.host}</strong>. Kamera dan
                      WebXR diizinkan, artefak dapat ditanam di permukaan nyata.
                    </span>
                  </p>
                ) : (
                  <p className="flex items-start gap-1.5">
                    <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      QR menuju <strong className="font-mono">{diagnosis.host}</strong> lewat HTTP. Browser
                      ponsel hanya mengizinkan kamera/WebXR pada HTTPS, jadi halaman akan terbuka dalam mode
                      3D imersif. Gunakan domain HTTPS (hasil deploy) untuk AR penuh.
                    </span>
                  </p>
                )}
                {activeOverride && (
                  <button
                    onClick={resetHost}
                    className={`mt-2 flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[10px] font-semibold ${
                      isDark ? 'bg-slate-800 text-slate-200 hover:bg-slate-700' : 'bg-white text-stone-700 border border-stone-200'
                    }`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Kembali ke domain otomatis ({getArBaseUrl().replace(/^https?:\/\//, '')})</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className={`pt-4 border-t flex flex-wrap gap-3 items-center justify-between text-xs ${
            isDark ? 'border-white/10 text-slate-400' : 'border-stone-100 text-stone-500'
          }`}
        >
          <span>Standar: WebXR Device API + hit-test permukaan (fallback kamera & giroskop)</span>
          <button
            onClick={onClose}
            className={`px-4 py-1.5 rounded-xl font-semibold transition-all text-xs cursor-pointer ${
              isDark
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-bold hover:from-amber-300 hover:to-amber-400 shadow-md'
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
