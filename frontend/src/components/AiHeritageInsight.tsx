import React, { useState, useEffect } from 'react';
import { CulturalItem } from '../types/heritage';
import { useTheme } from '../context/ThemeContext';
import { 
  Sparkles, 
  Send, 
  BookOpen, 
  Share2, 
  Copy, 
  Check, 
  MessageSquare, 
  FileText, 
  Smartphone, 
  GraduationCap,
  X,
  MapPin,
  Lightbulb,
  ExternalLink
} from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';

export interface AiHeritageInsightProps {
  items: CulturalItem[];
  preselectedItem?: CulturalItem | null;
  onClose?: () => void;
}

const SUGGESTED_PROMPTS = [
  "Harmoni Alam & Kosmologi Luhur",
  "Makna Simbolik Ornamen & Warna",
  "Penerapan Gotong Royong Era Digital",
  "Modul Ajar Guru & Penguatan Karakter"
];

export const AiHeritageInsight: React.FC<AiHeritageInsightProps> = ({
  items,
  preselectedItem,
  onClose
}) => {
  const { isDark } = useTheme();
  const [activeItem, setActiveItem] = useState<CulturalItem>(preselectedItem || items[0]);
  const [prompt, setPrompt] = useState(
    preselectedItem
      ? `Jelaskan inspirasi motif dan filosofi mendalam dari ${preselectedItem.name}`
      : 'Jelaskan tradisi nusantara yang mengajarkan gotong royong dan keselarasan dengan alam semesta'
  );
  const [selectedFormat, setSelectedFormat] = useState<'social_narrative' | 'mythology_essay' | 'lesson_plan'>('social_narrative');
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedItem) {
      setActiveItem(preselectedItem);
      setPrompt(`Jelaskan inspirasi motif dan filosofi mendalam dari ${preselectedItem.name}`);
    }
  }, [preselectedItem]);

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedResult(null);

    setTimeout(() => {
      let content = '';
      if (selectedFormat === 'social_narrative') {
        content = `✨ Menguak Makna Luhur: ${activeItem.name} (${activeItem.province})\n\n` +
          `Tahukah Anda mengapa warisan budaya ini begitu dihormati oleh masyarakat ${activeItem.province}?\n\n` +
          `Bukan sekadar tradisi lahiriah, ${activeItem.name} menyimpan filosofi hidup adiluhung: "${activeItem.philosophical_meaning}".\n\n` +
          `📖 Dalam Praktik & Keseharian:\n${activeItem.description}\n\n` +
          `💡 Refleksi Generasi Masa Kini:\nDi tengah percepatan era kecerdasan buatan dan globalisasi, nilai kearifan lokal seperti ${activeItem.name} menjadi kompas moral agar kita tidak kehilangan akar identitas kebajikan nenek moyang.\n\n` +
          `🏷️ #BudayaGo #WarisanNusantara #${activeItem.province.replace(/\s+/g, '')} #BanggaBerbudaya #DapobudRI`;
      } else if (selectedFormat === 'mythology_essay') {
        content = `📜 Telaah Ontologis & Kosmologis: ${activeItem.name}\n\n` +
          `I. Manifestasi Sistem Nilai:\nSecara ontologis, ${activeItem.name} merupakan manifestasi sistem nilai adiluhung masyarakat ${activeItem.province}. Warisan budaya ini bukan sekadar artefak kebendaan, melainkan sintesis antara mikrokosmos (bhuana alit) dan makrokosmos (bhuana agung).\n\n` +
          `II. Intisari Filosofis:\n"${activeItem.philosophical_meaning}". Melalui perwujudan ${activeItem.description}, terjadi transmisi memori kolektif yang menjaga harmoni ekologis dan kohesi sosial masyarakat adat lintas generasi.\n\n` +
          `III. Relevansi Kontemporer:\nPemaknaan ulang terhadap warisan ini menawarkan etika alternatif terhadap krisis keterasingan modern: kembali menautkan jiwa manusia dengan ritme alam dan persaudaraan semesta.`;
      } else {
        content = `🎓 Modul Edukasi Kebudayaan & Penguatan Karakter Profil Pelajar\n\n` +
          `1. Topik Utama: Menelusuri Nilai Karakter dalam ${activeItem.name}\n` +
          `2. Asal Wilayah: ${activeItem.province} (${activeItem.island_group})\n` +
          `3. Domain Kebudayaan: ${activeItem.domain}\n` +
          `4. Intisari Filosofis: "${activeItem.philosophical_meaning}"\n\n` +
          `5. Rencana Aktivitas Pembelajaran:\n` +
          `   • Eksplorasi 3D & Digital Twin melalui portal BudayaGo.id.\n` +
          `   • Diskusi Kelompok: Menganalisis bagaimana nilai "${activeItem.philosophical_meaning}" dapat diterapkan untuk mencegah perundungan (anti-bullying) dan membangun empati di lingkungan sekolah.\n` +
          `   • Proyek Kreatif: Siswa membuat narasi multimedia atau poster digital mengenai pelestarian ${activeItem.name}.\n\n` +
          `6. Rubrik Asesmen: Kemampuan siswa dalam mengartikulasikan nilai kearifan lokal dan mengaitkannya dengan tantangan kehidupan nyata.`;
      }
      setGeneratedResult(content);
      setIsLoading(false);
    }, 550);
  };

  const copyToClipboard = () => {
    if (generatedResult) {
      navigator.clipboard.writeText(generatedResult);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className={`rounded-3xl border shadow-2xl p-6 sm:p-8 space-y-6 relative transition-all ${
      isDark 
        ? 'bg-[#0B1527] border-amber-400/30 text-stone-100 shadow-[0_25px_80px_rgba(0,0,0,0.95)]' 
        : 'bg-white border-stone-200 text-stone-900 shadow-xl'
    }`}>
      {/* Header Bar */}
      <div className={`flex items-center justify-between pb-4 border-b ${isDark ? 'border-white/10' : 'border-stone-100'}`}>
        <div className="flex items-center space-x-3">
          <div className={`p-2.5 rounded-2xl border flex items-center justify-center ${
            isDark ? 'bg-amber-400/20 text-amber-300 border-amber-400/40' : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}>
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-bold font-serif">Kurator AI Kebudayaan</h3>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${
                isDark ? 'bg-amber-400/10 text-amber-300 border-amber-400/30' : 'bg-amber-100 text-amber-900 border-amber-300'
              }`}>
                Kecerdasan Kontekstual
              </span>
            </div>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
              Sintesis mendalam filosofi nusantara, narasi publik, dan modul edukasi kurikulum merdeka.
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-all cursor-pointer ${
              isDark 
                ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-white/10' 
                : 'bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-200'
            }`}
            title="Tutup Kurator AI"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>
              Pilih Objek Warisan Budaya:
            </label>
            <CustomDropdown
              value={activeItem.id}
              onChange={(val) => {
                const found = items.find((i) => i.id === val);
                if (found) {
                  setActiveItem(found);
                  setPrompt(`Jelaskan inspirasi motif dan filosofi mendalam dari ${found.name}`);
                }
              }}
              options={items.map((i) => ({
                value: i.id,
                label: i.name,
                subLabel: i.province,
                group: i.province,
              }))}
              variant={isDark ? 'dark-amber' : 'light'}
              searchable={true}
              searchPlaceholder="Cari objek pusaka..."
              className="w-full"
              triggerClassName="w-full text-xs font-sans justify-between"
              menuClassName="w-full"
            />
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>
              Format Output Kurasi AI:
            </label>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setSelectedFormat('social_narrative')}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer ${
                  selectedFormat === 'social_narrative'
                    ? (isDark ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md font-bold' : 'bg-stone-900 text-white border-stone-900 shadow-xs')
                    : (isDark ? 'bg-slate-900/70 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100')
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-amber-500" />
                <span>Narasi Edukasi Medsos (Instagram/TikTok/X)</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedFormat('mythology_essay')}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer ${
                  selectedFormat === 'mythology_essay'
                    ? (isDark ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md font-bold' : 'bg-stone-900 text-white border-stone-900 shadow-xs')
                    : (isDark ? 'bg-slate-900/70 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100')
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>Esai Filosofi & Kosmologi Luhur</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedFormat('lesson_plan')}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer ${
                  selectedFormat === 'lesson_plan'
                    ? (isDark ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md font-bold' : 'bg-stone-900 text-white border-stone-900 shadow-xs')
                    : (isDark ? 'bg-slate-900/70 text-slate-300 border-white/10 hover:bg-slate-800' : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100')
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
                <span>Modul Pembelajaran Guru / Sekolah</span>
              </button>
            </div>
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1.5 ${isDark ? 'text-slate-300' : 'text-stone-700'}`}>
              Fokus Pertanyaan / Prompt:
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl text-xs transition-all focus:outline-none focus:ring-2 ${
                isDark
                  ? 'bg-slate-900/80 border border-slate-700 text-white placeholder-slate-400 focus:ring-amber-400 focus:bg-slate-900'
                  : 'bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 focus:ring-stone-900 focus:bg-white'
              }`}
              placeholder="Tambahkan fokus pembahasan..."
            />

            {/* Suggested prompt chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {SUGGESTED_PROMPTS.map((sp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPrompt(`Jelaskan ${sp.toLowerCase()} terkait warisan ${activeItem.name}`)}
                  className={`text-[10px] px-2 py-1 rounded-lg border transition-all cursor-pointer ${
                    isDark 
                      ? 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 border-white/10 hover:text-amber-300' 
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-600 border-stone-200'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:brightness-110 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <span className="animate-pulse flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin text-stone-950" />
                <span>Menghubungkan Kecerdasan Budaya...</span>
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-stone-950" />
                <span>Sintesis Makna & Kurasi AI</span>
              </>
            )}
          </button>
        </div>

        {/* Right Output Window (7 Cols) */}
        <div className={`lg:col-span-7 flex flex-col justify-between p-5 sm:p-6 rounded-2xl border transition-all ${
          isDark ? 'bg-slate-900/60 border-white/10' : 'bg-stone-50 border-stone-200'
        }`}>
          <div>
            <div className={`flex items-center justify-between pb-3 border-b ${isDark ? 'border-white/10' : 'border-stone-200'}`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 ${
                isDark ? 'text-amber-300' : 'text-stone-700'
              }`}>
                <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                <span>Hasil Kurasi & Sintesis Makna</span>
              </span>

              {generatedResult && (
                <button
                  onClick={copyToClipboard}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer shadow-xs active:scale-95 ${
                    isCopied
                      ? 'bg-emerald-500 text-white border-emerald-400'
                      : (isDark 
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-white/15' 
                          : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200')
                  }`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? 'Tersalin ke Clipboard' : 'Salin Teks'}</span>
                </button>
              )}
            </div>

            <div className={`mt-4 text-sm leading-relaxed whitespace-pre-line min-h-[260px] font-sans ${
              isDark ? 'text-slate-200' : 'text-stone-800'
            }`}>
              {generatedResult ? (
                <div className="animate-in fade-in duration-300">
                  {generatedResult}
                </div>
              ) : (
                <div className={`flex flex-col items-center justify-center h-64 text-center space-y-3 ${
                  isDark ? 'text-slate-500' : 'text-stone-400'
                }`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                    isDark ? 'bg-slate-800/80 border-white/10 text-amber-400' : 'bg-stone-100 border-stone-200 text-stone-400'
                  }`}>
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-300 font-serif">Kecerdasan Kurasi Budaya Siap</p>
                    <p className="text-xs max-w-sm mt-1">
                      Pilih objek budaya di sisi kiri, tentukan format kurasi, lalu klik tombol "Sintesis Makna & Kurasi AI".
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={`pt-3 mt-4 border-t text-[11px] flex flex-wrap items-center justify-between gap-2 ${
            isDark ? 'border-white/10 text-slate-400' : 'border-stone-200 text-stone-500'
          }`}>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-500" />
              <span>Rujukan: <strong className={isDark ? 'text-white' : 'text-stone-800'}>{activeItem.name}</strong> ({activeItem.province})</span>
            </span>
            <span className="font-mono text-[10px]">Domain: {activeItem.domain}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
