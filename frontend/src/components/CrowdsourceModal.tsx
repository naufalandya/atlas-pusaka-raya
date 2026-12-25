import React, { useState } from 'react';
import { CrowdsourceItem, CulturalCategory } from '../types/heritage';
import { 
  X, 
  Send, 
  Heart, 
  Shield, 
  CheckCircle, 
  PlusCircle, 
  Users, 
  Award, 
  MapPin, 
  Building2, 
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { CustomDropdown } from './CustomDropdown';
import { useTheme } from '../context/ThemeContext';

const CATEGORY_OPTIONS = [
  { value: 'senjata', label: 'Senjata Pusaka' },
  { value: 'kuliner', label: 'Kuliner & Rasa' },
  { value: 'pakaian', label: 'Busana & Wastra' },
  { value: 'seni_pertunjukan', label: 'Seni Pertunjukan' },
  { value: 'arsitektur', label: 'Arsitektur & Cagar' },
  { value: 'permainan', label: 'Permainan Rakyat' },
  { value: 'gaya_hidup', label: 'Gaya Hidup & Jamu' },
];

const DOMAIN_OPTIONS = [
  { value: 'Seni Pertunjukan', label: 'Seni Pertunjukan' },
  { value: 'Kemahiran Kerajinan Tradisional', label: 'Kemahiran Kerajinan Tradisional' },
  { value: 'Tradisi dan Ekspresi Lisan', label: 'Tradisi & Ekspresi Lisan' },
  { value: 'Adat Istiadat Masyarakat, Ritus, dan Perayaan', label: 'Adat Istiadat & Ritus' },
  { value: 'Pengetahuan dan Kebiasaan Mengenai Alam', label: 'Pengetahuan Alam & Jamu' },
  { value: 'Permainan Rakyat dan Olahraga Tradisional', label: 'Permainan Rakyat' },
];

export interface CrowdsourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newItem: Omit<CrowdsourceItem, 'id' | 'upvotes' | 'status' | 'created_at'>) => void;
  communityItems?: CrowdsourceItem[];
  onUpvote?: (id: string) => void;
}

export const CrowdsourceModal: React.FC<CrowdsourceModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  communityItems = [],
  onUpvote
}) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'submit' | 'browse'>('browse');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [province, setProvince] = useState('Jawa Tengah');
  const [cityDistrict, setCityDistrict] = useState('');
  const [category, setCategory] = useState<CulturalCategory>('seni_pertunjukan');
  const [domain, setDomain] = useState('Seni Pertunjukan');
  const [description, setDescription] = useState('');
  const [submitterName, setSubmitterName] = useState('');
  const [submitterOrg, setSubmitterOrg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Local upvote tracker
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(new Set());

  if (!isOpen) return null;

  const handleUpvote = (id: string) => {
    if (upvotedIds.has(id)) return;
    setUpvotedIds(prev => new Set(prev).add(id));
    if (onUpvote) onUpvote(id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !submitterName) return;

    onSubmit({
      title,
      province,
      city_district: cityDistrict || 'Belum dirinci',
      category,
      domain,
      description,
      submitter_name: submitterName,
      submitter_organization: submitterOrg || 'Masyarakat Peduli Budaya'
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setActiveTab('browse');
      // Reset form
      setTitle('');
      setDescription('');
    }, 1800);
  };

  const filteredCommunity = communityItems.filter(item => {
    return searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.submitter_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const inputBgClass = isDark
    ? 'bg-slate-900/80 border-slate-700 text-white placeholder-slate-500 focus:ring-amber-400 focus:bg-slate-900'
    : 'bg-stone-50 border-stone-200 text-stone-900 placeholder-stone-400 focus:ring-stone-900 focus:bg-white';

  const labelClass = isDark ? 'text-slate-300' : 'text-stone-700';

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[3000] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-3xl rounded-3xl border shadow-2xl relative my-auto animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh] ${
          isDark 
            ? 'bg-[#0B1526]/98 border-amber-400/30 text-white shadow-[0_25px_80px_rgba(0,0,0,0.95)]' 
            : 'bg-white border-stone-200 text-stone-900'
        }`}
      >
        {/* Header Bar */}
        <div className={`p-6 pb-4 border-b flex items-start justify-between relative ${
          isDark ? 'border-white/10 bg-slate-900/60' : 'border-stone-100 bg-stone-50'
        }`}>
          <div>
            <div className="flex items-center space-x-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border flex items-center gap-1.5 ${
                isDark ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' : 'bg-emerald-100 text-emerald-800 border-emerald-300'
              }`}>
                <span>🤝</span>
                <span>URUN DAYA & KOMUNITAS ADAT</span>
              </span>
              <span className={`text-[11px] font-mono ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                Kurasi Budaya Partisipatif
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-serif mt-1">
              Gerakan Jaga Budaya Nusantara
            </h3>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
              Dokumentasikan kearifan lokal daerahmu. Setiap usulan yang diverifikasi berhak masuk ke repositori Dapobud RI.
            </p>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-all cursor-pointer ${
              isDark
                ? 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700'
                : 'bg-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-300'
            }`}
            title="Tutup Jendela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className={`flex border-b px-6 pt-3 gap-3 ${isDark ? 'border-white/10' : 'border-stone-100'}`}>
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className={`pb-3 px-1 text-xs font-bold transition-all flex items-center gap-1.5 border-b-2 cursor-pointer ${
              activeTab === 'browse'
                ? (isDark ? 'border-amber-400 text-amber-300' : 'border-stone-900 text-stone-900')
                : (isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-stone-500 hover:text-stone-800')
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Usulan Komunitas Terkini ({communityItems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('submit')}
            className={`pb-3 px-1 text-xs font-bold transition-all flex items-center gap-1.5 border-b-2 cursor-pointer ${
              activeTab === 'submit'
                ? (isDark ? 'border-amber-400 text-amber-300' : 'border-stone-900 text-stone-900')
                : (isDark ? 'border-transparent text-slate-400 hover:text-slate-200' : 'border-transparent text-stone-500 hover:text-stone-800')
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Kirim Usulan Budaya Baru</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-4">
          {activeTab === 'browse' && (
            <div className="space-y-4">
              {/* Search Bar in Community Feed */}
              <div className="relative">
                <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-stone-400'}`} />
                <input
                  type="text"
                  placeholder="Cari tradisi, nama pengusul, atau kabupaten..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs transition-all focus:outline-none focus:ring-2 ${
                    isDark
                      ? 'bg-slate-900/80 border border-slate-700 text-white placeholder-slate-400 focus:ring-amber-400'
                      : 'bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 focus:ring-stone-900'
                  }`}
                />
              </div>

              {/* Feed of Community Submissions */}
              <div className="space-y-3">
                {filteredCommunity.length === 0 ? (
                  <div className={`p-8 text-center rounded-2xl border ${
                    isDark ? 'bg-slate-900/60 border-white/10 text-slate-400' : 'bg-stone-50 border-stone-200 text-stone-500'
                  }`}>
                    <p className="text-sm font-semibold">Belum ada usulan yang cocok dengan pencarian.</p>
                  </div>
                ) : (
                  filteredCommunity.map((item) => {
                    const hasUpvoted = upvotedIds.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                          isDark 
                            ? 'bg-slate-900/60 border-white/10 hover:border-amber-400/40' 
                            : 'bg-stone-50 border-stone-200 hover:border-stone-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {item.status === 'recommended_dapobud' && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 flex items-center gap-1">
                                  <Award className="w-3 h-3 text-amber-400" />
                                  <span>Rekomendasi Dapobud RI</span>
                                </span>
                              )}
                              {item.status === 'verified_community' && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1">
                                  <Shield className="w-3 h-3 text-emerald-400" />
                                  <span>Terverifikasi Komunitas</span>
                                </span>
                              )}
                              {item.status === 'pending_curation' && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-white/10">
                                  Kurasi Berjalan
                                </span>
                              )}

                              <span className={`text-[11px] font-mono flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-stone-500'}`}>
                                <MapPin className="w-3 h-3 text-amber-400" />
                                {item.city_district}, {item.province}
                              </span>
                            </div>

                            <h4 className="text-base font-bold font-serif">{item.title}</h4>
                            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
                              {item.description}
                            </p>

                            <div className={`pt-2 flex flex-wrap items-center gap-3 text-[11px] ${
                              isDark ? 'text-slate-400' : 'text-stone-500'
                            }`}>
                              <span>Pengusul: <strong className={isDark ? 'text-white' : 'text-stone-800'}>{item.submitter_name}</strong></span>
                              {item.submitter_organization && (
                                <span className="flex items-center gap-1">
                                  <Building2 className="w-3 h-3 text-amber-500" />
                                  {item.submitter_organization}
                                </span>
                              )}
                              <span>Domain: {item.domain}</span>
                            </div>
                          </div>

                          {/* Upvote Button */}
                          <div className="shrink-0 flex sm:flex-col items-center gap-1.5 self-end sm:self-center">
                            <button
                              type="button"
                              onClick={() => handleUpvote(item.id)}
                              className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                                hasUpvoted
                                  ? 'bg-rose-500 text-white border-rose-400 shadow-md'
                                  : (isDark 
                                      ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-white/10 hover:text-rose-400' 
                                      : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200 hover:text-rose-600')
                              }`}
                              title="Dukung Usulan Ini Agar Masuk Dapobud RI"
                            >
                              <Heart className={`w-3.5 h-3.5 ${hasUpvoted ? 'fill-current' : ''}`} />
                              <span>{item.upvotes + (hasUpvoted ? 1 : 0)}</span>
                            </button>
                            <span className="text-[10px] text-slate-400 font-mono">Dukungan</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {activeTab === 'submit' && (
            <div>
              {isSubmitted ? (
                <div className={`p-8 rounded-2xl border text-center space-y-3 ${
                  isDark ? 'bg-emerald-950/40 border-emerald-500/40' : 'bg-emerald-50 border-emerald-200'
                }`}>
                  <CheckCircle className={`w-12 h-12 mx-auto animate-bounce ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                  <h4 className="text-xl font-bold font-serif">Usulan Berhasil Dikirimkan!</h4>
                  <p className={`text-xs max-w-md mx-auto ${isDark ? 'text-slate-300' : 'text-stone-600'}`}>
                    Terima kasih telah berkontribusi menjaga kelestarian warisan nusantara. Cap Paspor Kontributor Budaya telah ditambahkan ke Paspor Kelana Anda!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                      Nama Karya / Tradisi Budaya *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Tari Sintren Pesisir Cirebon atau Tenun Ikat Ende"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Provinsi Asal *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Jawa Barat, Maluku, Papua"
                        value={province}
                        onChange={(e) => setProvince(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                      />
                    </div>

                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Kabupaten / Kota *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Kab. Cirebon atau Kota Tidore"
                        value={cityDistrict}
                        onChange={(e) => setCityDistrict(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Ragam Pusaka (Kategori)
                      </label>
                      <CustomDropdown
                        value={category}
                        onChange={(val) => setCategory(val as CulturalCategory)}
                        options={CATEGORY_OPTIONS}
                        variant={isDark ? 'dark-amber' : 'light'}
                        searchable={false}
                        className="w-full"
                        triggerClassName={`w-full text-xs font-sans justify-between ${
                          isDark ? 'bg-slate-900/80 border-slate-700 text-white' : 'bg-stone-50 border-stone-200 text-stone-900'
                        }`}
                        menuClassName="w-full"
                      />
                    </div>

                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Domain Objek Pemajuan Kebudayaan
                      </label>
                      <CustomDropdown
                        value={domain}
                        onChange={(val) => setDomain(val)}
                        options={DOMAIN_OPTIONS}
                        variant={isDark ? 'dark-amber' : 'light'}
                        searchable={false}
                        className="w-full"
                        triggerClassName={`w-full text-xs font-sans justify-between ${
                          isDark ? 'bg-slate-900/80 border-slate-700 text-white' : 'bg-stone-50 border-stone-200 text-stone-900'
                        }`}
                        menuClassName="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                      Deskripsi Tradisi, Makna Filosofis & Kondisi Pelestari Saat Ini *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Ceritakan sejarah, filosofi hidup, dan mengapa warisan ini penting untuk dilindungi..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Nama Pengusul *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap Anda"
                        value={submitterName}
                        onChange={(e) => setSubmitterName(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                      />
                    </div>

                    <div>
                      <label className={`text-xs font-semibold block mb-1 ${labelClass}`}>
                        Komunitas / Lembaga Adat
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Sanggar Remaja Seni atau Masyarakat Adat"
                        value={submitterOrg}
                        onChange={(e) => setSubmitterOrg(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs focus:outline-none focus:ring-2 ${inputBgClass}`}
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('browse')}
                      className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                        isDark
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                          : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                      }`}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-110 text-white cursor-pointer active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Kirimkan Usulan Warisan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
