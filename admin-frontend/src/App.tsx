import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Shield,
  Volume2,
  Image as ImageIcon,
  MapPin,
  FolderOpen,
  Upload,
  Trash2,
  Edit3,
  Check,
  Plus,
  ArrowLeft,
  LogOut,
  ExternalLink,
  Play,
  Pause,
  Copy,
  RefreshCw,
  Search,
  Sparkles,
  Layers,
  Save,
  Sliders,
  X,
  Box,
  FileText,
  CheckCircle2,
  AlertCircle,
  Eye,
  Filter,
  Globe,
  Database,
  Building2,
  Music,
  Shirt,
  Utensils,
  Landmark,
  Footprints
} from 'lucide-react';

const API_ORIGIN = (import.meta as any).env?.DEV ? 'http://localhost:8077' : '';
const API_BASE = `${API_ORIGIN}/api/v1`;

export default function App() {
  const onBackToApp = () => {
    window.open((import.meta as any).env?.DEV ? 'http://localhost:5177' : '/', '_blank');
  };

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [emailInput, setEmailInput] = useState('andyakuliah@gmail.com');
  const [passwordInput, setPasswordInput] = useState('Phoeblex25*');
  const [authError, setAuthError] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'provinces' | 'proklamasi' | 'dioramas' | 'storage'>('provinces');
  const [toastMsg, setToastMsg] = useState<{ text: string; type?: 'success' | 'error' | 'info' } | null>(null);

  // 1. Proklamasi State
  const [proklamasiData, setProklamasiData] = useState<any>(null);
  const [prokTitle, setProkTitle] = useState('');
  const [prokOrator, setProkOrator] = useState('');
  const [prokYear, setProkYear] = useState('1945');
  const [prokTranscript, setProkTranscript] = useState('');
  const [prokAudioUrl, setProkAudioUrl] = useState('');
  const [isPlayingProk, setIsPlayingProk] = useState(false);
  const prokAudioRef = useRef<HTMLAudioElement | null>(null);

  // 2. Dioramas State
  const [dioramas, setDioramas] = useState<any[]>([]);
  const [selectedDioId, setSelectedDioId] = useState<string>('sangiran');
  const [dioEditing, setDioEditing] = useState<any>(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');

  // 3. Provinces State
  const [provinces, setProvinces] = useState<any[]>([]);
  const [selectedProvinceName, setSelectedProvinceName] = useState<string>('DKI Jakarta');
  const [provinceDetail, setProvinceDetail] = useState<any>(null);
  const [provBgImage, setProvBgImage] = useState('');
  const [provSubtitle, setProvSubtitle] = useState('');
  const [provMotto, setProvMotto] = useState('');
  const [isEditingProvProfile, setIsEditingProvProfile] = useState(false);

  // Search & Filter for representations
  const [repSearchQuery, setRepSearchQuery] = useState('');
  const [repCategoryFilter, setRepCategoryFilter] = useState('semua');

  // 4. Storage State
  const [storageFiles, setStorageFiles] = useState<any[]>([]);
  const [storageStats, setStorageStats] = useState({ total_count: 0, total_size_mb: 0 });
  const [storageCategoryFilter, setStorageCategoryFilter] = useState<string>('all');
  const [uploadCategory, setUploadCategory] = useState<string>('images');
  const fileUploadInputRef = useRef<HTMLInputElement>(null);

  // 5. Representation Modal State
  const [isRepModalOpen, setIsRepModalOpen] = useState(false);
  const [editingRepId, setEditingRepId] = useState<string | null>(null);
  const [repFormTitle, setRepFormTitle] = useState('');
  const [repFormSecondary, setRepFormSecondary] = useState('');
  const [repFormCategory, setRepFormCategory] = useState('senjata');
  const [repFormEmoji, setRepFormEmoji] = useState('🏛️');
  const [repFormCity, setRepFormCity] = useState('');
  const [repFormDesc, setRepFormDesc] = useState('');
  const [repFormImageUrl, setRepFormImageUrl] = useState('');
  const [repFormModel3dUrl, setRepFormModel3dUrl] = useState('');
  const [repFormUnescoStatus, setRepFormUnescoStatus] = useState('WBTb Nasional');
  const [repFormTags, setRepFormTags] = useState('Budaya, Tradisi');
  const [repFormIsPopular, setRepFormIsPopular] = useState(false);
  const repImageInputRef = useRef<HTMLInputElement>(null);
  const repModelInputRef = useRef<HTMLInputElement>(null);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Check Local Auth on Mount
  useEffect(() => {
    const savedToken = localStorage.getItem('budayago_admin_token');
    if (savedToken) {
      setAdminToken(savedToken);
      setIsLoggedIn(true);
    }
  }, []);

  // Fetch Data Once Logged In
  useEffect(() => {
    if (isLoggedIn) {
      fetchProklamasi();
      fetchDioramas();
      fetchProvinces();
      fetchStorageFiles();
    }
  }, [isLoggedIn]);

  // Load Province Detail when selectedProvinceName changes
  useEffect(() => {
    if (selectedProvinceName && isLoggedIn) {
      loadProvinceDetail(selectedProvinceName);
    }
  }, [selectedProvinceName, isLoggedIn]);

  // Auth Handlers
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.trim(), password: passwordInput.trim() })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('budayago_admin_token', data.token);
        setAdminToken(data.token);
        setIsLoggedIn(true);
        showToast('Selamat datang di Pusat Kurasi BudayaGo!', 'success');
      } else {
        setAuthError(data.detail || 'Email atau kata sandi tidak cocok.');
      }
    } catch (err) {
      // Fallback local check if offline
      if (emailInput.trim() === 'andyakuliah@gmail.com' && passwordInput.trim() === 'Phoeblex25*') {
        localStorage.setItem('budayago_admin_token', 'local_demo_token');
        setAdminToken('local_demo_token');
        setIsLoggedIn(true);
        showToast('Login berhasil (Mode Demo Terverifikasi)', 'success');
      } else {
        setAuthError('Gagal menghubungi backend API. Pastikan server berjalan di port 8077.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('budayago_admin_token');
    setAdminToken(null);
    setIsLoggedIn(false);
    showToast('Sesi kurator telah diakhiri.', 'info');
  };

  // 1. Proklamasi Handlers
  const fetchProklamasi = async () => {
    try {
      const res = await fetch(`${API_BASE}/proklamasi`);
      if (res.ok) {
        const data = await res.json();
        setProklamasiData(data);
        setProkTitle(data.title || '');
        setProkOrator(data.orator || '');
        setProkYear(String(data.year || '1945'));
        setProkTranscript(data.transcript || '');
        setProkAudioUrl(data.audio_url || '');
      }
    } catch (e) {
      console.warn('Gagal memuat arsip proklamasi:', e);
    }
  };

  const handleSaveProklamasi = async () => {
    try {
      const res = await fetch(`${API_BASE}/proklamasi`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: prokTitle,
          orator: prokOrator,
          year: parseInt(prokYear) || 1945,
          transcript: prokTranscript,
          audio_url: prokAudioUrl
        })
      });
      if (res.ok) {
        showToast('Naskah Proklamasi & Audio berhasil diperbarui di basis data!', 'success');
        fetchProklamasi();
      }
    } catch (e) {
      showToast('Gagal menyimpan naskah proklamasi.', 'error');
    }
  };

  const handleUploadProklamasiAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('category', 'audio');
    try {
      const res = await fetch(`${API_BASE}/storage/upload`, { method: 'POST', body: fd });
      if (res.ok) {
        const data = await res.json();
        setProkAudioUrl(data.file.url);
        showToast(`Audio pidato ${data.file.filename} berhasil disimpan ke storage lokal!`, 'success');
      }
    } catch (e) {
      showToast('Gagal mengunggah berkas audio.', 'error');
    }
  };

  // 2. Diorama Handlers
  const fetchDioramas = async () => {
    try {
      const res = await fetch(`${API_BASE}/dioramas`);
      if (res.ok) {
        const data = await res.json();
        setDioramas(data);
        if (data.length > 0) {
          const current = data.find((d: any) => d.id === selectedDioId) || data[0];
          setSelectedDioId(current.id);
          setDioEditing(current);
        }
      }
    } catch (e) {
      console.warn('Gagal memuat diorama:', e);
    }
  };

  const handleSelectDiorama = (dioId: string) => {
    setSelectedDioId(dioId);
    const d = dioramas.find((item) => item.id === dioId);
    if (d) setDioEditing(d);
  };

  const handleAddPhotoToDiorama = async () => {
    if (!newPhotoUrl.trim() || !selectedDioId) return;
    try {
      const res = await fetch(`${API_BASE}/dioramas/${selectedDioId}/photos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: newPhotoUrl.trim(),
          title: newPhotoTitle.trim() || 'Foto Koleksi Sejarah',
          caption: newPhotoCaption.trim() || 'Arsip foto dokumentasi pameran diorama Monas.'
        })
      });
      if (res.ok) {
        showToast('Foto baru berhasil ditambahkan ke galeri diorama!', 'success');
        setNewPhotoUrl('');
        setNewPhotoTitle('');
        setNewPhotoCaption('');
        fetchDioramas();
      }
    } catch (e) {
      showToast('Gagal menambahkan foto ke backend.', 'error');
    }
  };

  const handleDeletePhotoFromDiorama = async (photoId: string) => {
    if (!confirm('Hapus foto ini dari galeri diorama?')) return;
    try {
      const res = await fetch(`${API_BASE}/dioramas/${selectedDioId}/photos/${photoId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast('Foto berhasil dihapus dari galeri diorama.', 'info');
        fetchDioramas();
      }
    } catch (e) {
      showToast('Gagal menghapus foto.', 'error');
    }
  };

  // 3. Province Handlers
  const fetchProvinces = async () => {
    try {
      const res = await fetch(`${API_BASE}/provinces`);
      if (res.ok) {
        const data = await res.json();
        setProvinces(data);
        if (data.length > 0 && !selectedProvinceName) {
          setSelectedProvinceName(data[0].name);
        }
      }
    } catch (e) {
      console.warn('Gagal memuat daftar provinsi:', e);
    }
  };

  const loadProvinceDetail = async (pName: string) => {
    try {
      const res = await fetch(`${API_BASE}/provinces/${encodeURIComponent(pName)}`);
      if (res.ok) {
        const data = await res.json();
        setProvinceDetail(data);
        setProvBgImage(data.bg_image || '');
        setProvSubtitle(data.subtitle || '');
        setProvMotto(data.cultural_motto || '');
      }
    } catch (e) {
      console.warn('Gagal memuat detail provinsi:', e);
    }
  };

  const handleSaveProvinceProfile = async () => {
    if (!selectedProvinceName) return;
    try {
      const res = await fetch(`${API_BASE}/provinces/${encodeURIComponent(selectedProvinceName)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bg_image: provBgImage,
          subtitle: provSubtitle,
          cultural_motto: provMotto
        })
      });
      if (res.ok) {
        showToast(`Profil budaya provinsi ${selectedProvinceName} berhasil diperbarui!`, 'success');
        setIsEditingProvProfile(false);
        fetchProvinces();
        loadProvinceDetail(selectedProvinceName);
      }
    } catch (e) {
      showToast('Gagal memperbarui profil provinsi.', 'error');
    }
  };

  // 3.5 Representation Handlers (CRUD)
  const handleOpenAddRepModal = () => {
    setEditingRepId(null);
    setRepFormTitle('');
    setRepFormSecondary('');
    setRepFormCategory('senjata');
    setRepFormEmoji('🏛️');
    setRepFormCity(provinceDetail?.name || '');
    setRepFormDesc('');
    setRepFormImageUrl('');
    setRepFormModel3dUrl('');
    setRepFormUnescoStatus('WBTb Nasional');
    setRepFormTags('Budaya, Tradisi');
    setRepFormIsPopular(false);
    setIsRepModalOpen(true);
  };

  const handleOpenEditRepModal = (rep: any) => {
    setEditingRepId(rep.id);
    setRepFormTitle(rep.title || '');
    setRepFormSecondary(rep.secondary_title || '');
    setRepFormCategory(rep.category || 'senjata');
    setRepFormEmoji(rep.emoji || '🏛️');
    setRepFormCity(rep.city_regency || '');
    setRepFormDesc(rep.description || '');
    setRepFormImageUrl(rep.image_url || '');
    setRepFormModel3dUrl(rep.model_3d_url || '');
    setRepFormUnescoStatus(rep.unesco_status || 'WBTb Nasional');
    setRepFormTags(Array.isArray(rep.tags) ? rep.tags.join(', ') : (rep.tags || ''));
    setRepFormIsPopular(!!rep.is_popular);
    setIsRepModalOpen(true);
  };

  const handleSaveRepresentation = async () => {
    if (!repFormTitle.trim()) {
      showToast('Nama artefak budaya harus diisi.', 'error');
      return;
    }
    const tagsArray = repFormTags.split(',').map((t) => t.trim()).filter(Boolean);

    try {
      if (editingRepId) {
        const res = await fetch(`${API_BASE}/provinces/representations/${editingRepId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: repFormTitle.trim(),
            secondary_title: repFormSecondary.trim(),
            category: repFormCategory,
            emoji: repFormEmoji.trim() || '🏛️',
            description: repFormDesc.trim(),
            city_regency: repFormCity.trim(),
            image_url: repFormImageUrl.trim(),
            model_3d_url: repFormModel3dUrl.trim(),
            unesco_status: repFormUnescoStatus.trim(),
            tags: tagsArray,
            is_popular: repFormIsPopular
          })
        });
        if (res.ok) {
          showToast(`Representasi "${repFormTitle}" berhasil diperbarui!`, 'success');
          setIsRepModalOpen(false);
          loadProvinceDetail(selectedProvinceName);
        } else {
          showToast('Gagal memperbarui representasi.', 'error');
        }
      } else {
        const res = await fetch(`${API_BASE}/provinces/representations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            province_name: selectedProvinceName,
            island: provinceDetail?.island || 'Nusantara',
            title: repFormTitle.trim(),
            secondary_title: repFormSecondary.trim(),
            category: repFormCategory,
            emoji: repFormEmoji.trim() || '🏛️',
            description: repFormDesc.trim(),
            city_regency: repFormCity.trim(),
            image_url: repFormImageUrl.trim(),
            model_3d_url: repFormModel3dUrl.trim(),
            unesco_status: repFormUnescoStatus.trim(),
            tags: tagsArray,
            is_popular: repFormIsPopular
          })
        });
        if (res.ok) {
          showToast(`Representasi baru "${repFormTitle}" berhasil ditambahkan!`, 'success');
          setIsRepModalOpen(false);
          loadProvinceDetail(selectedProvinceName);
        } else {
          showToast('Gagal menambahkan representasi.', 'error');
        }
      }
    } catch (e) {
      showToast('Gagal menghubungi backend API.', 'error');
    }
  };

  const handleDeleteRepresentation = async (repId: string, repTitle: string) => {
    if (!confirm(`Hapus artefak "${repTitle}" secara permanen dari basis data?`)) return;
    try {
      const res = await fetch(`${API_BASE}/provinces/representations/${repId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast(`Artefak "${repTitle}" berhasil dihapus.`, 'info');
        loadProvinceDetail(selectedProvinceName);
      } else {
        showToast('Gagal menghapus representasi.', 'error');
      }
    } catch (e) {
      showToast('Gagal menghubungi backend API.', 'error');
    }
  };

  const handleUploadRepImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('category', 'images');
    try {
      const res = await fetch(`${API_BASE}/storage/upload`, { method: 'POST', body: fd });
      if (res.ok) {
        const data = await res.json();
        setRepFormImageUrl(data.file.url);
        showToast(`Foto ${data.file.filename} berhasil disimpan ke storage lokal!`, 'success');
      }
    } catch (e) {
      showToast('Gagal mengunggah foto.', 'error');
    }
  };

  const handleUploadRep3DModel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('category', 'models_3d');
    try {
      const res = await fetch(`${API_BASE}/storage/upload`, { method: 'POST', body: fd });
      if (res.ok) {
        const data = await res.json();
        setRepFormModel3dUrl(data.file.url);
        showToast(`Model 3D ${data.file.filename} berhasil disimpan ke storage lokal!`, 'success');
      }
    } catch (e) {
      showToast('Gagal mengunggah model 3D.', 'error');
    }
  };

  // 4. File Storage Handlers
  const fetchStorageFiles = async () => {
    try {
      const res = await fetch(`${API_BASE}/storage/files`);
      if (res.ok) {
        const data = await res.json();
        setStorageFiles(data.files || []);
        setStorageStats({
          total_count: data.total_count || 0,
          total_size_mb: data.total_size_mb || 0
        });
      }
    } catch (e) {
      console.warn('Gagal memuat daftar berkas storage:', e);
    }
  };

  const handleGenericFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('category', uploadCategory);
    try {
      const res = await fetch(`${API_BASE}/storage/upload`, { method: 'POST', body: fd });
      if (res.ok) {
        const data = await res.json();
        showToast(`Berkas ${data.file.filename} berhasil diunggah!`, 'success');
        fetchStorageFiles();
      }
    } catch (e) {
      showToast('Gagal mengunggah berkas.', 'error');
    }
  };

  const handleDeleteStorageFile = async (category: string, filename: string) => {
    if (!confirm(`Hapus berkas "${filename}" dari storage server?`)) return;
    try {
      const res = await fetch(`${API_BASE}/storage/files/${category}/${filename}`, { method: 'DELETE' });
      if (res.ok) {
        showToast(`Berkas "${filename}" berhasil dihapus.`, 'info');
        fetchStorageFiles();
      }
    } catch (e) {
      showToast('Gagal menghapus berkas.', 'error');
    }
  };

  // Filter representations based on search & category
  const filteredRepresentations = useMemo(() => {
    if (!provinceDetail?.representations) return [];
    return provinceDetail.representations.filter((rep: any) => {
      const matchSearch = repSearchQuery.trim() === '' ||
        (rep.title || '').toLowerCase().includes(repSearchQuery.toLowerCase()) ||
        (rep.city_regency || '').toLowerCase().includes(repSearchQuery.toLowerCase()) ||
        (rep.description || '').toLowerCase().includes(repSearchQuery.toLowerCase());

      const matchCategory = repCategoryFilter === 'semua' || rep.category === repCategoryFilter;
      return matchSearch && matchCategory;
    });
  }, [provinceDetail, repSearchQuery, repCategoryFilter]);

  // Filter storage files
  const filteredStorageFiles = useMemo(() => {
    if (storageCategoryFilter === 'all') return storageFiles;
    return storageFiles.filter(f => f.category === storageCategoryFilter);
  }, [storageFiles, storageCategoryFilter]);

  // Helper for category icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'kuliner': return Utensils;
      case 'arsitektur': return Landmark;
      case 'senjata': return Shield;
      case 'wastra':
      case 'baju': return Shirt;
      case 'seni_pertunjukan': return Sparkles;
      case 'alat_musik': return Music;
      case 'hewan': return Footprints;
      default: return Landmark;
    }
  };

  // ---------------------------------------------------------------------------
  // LOGIN SCREEN: CRISP, REFINED, MINIMALIST LIGHT DESIGN
  // ---------------------------------------------------------------------------
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 shadow-sm mb-4">
            <Landmark className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            BudayaGo Console
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Pusat Kurasi Warisan Budaya & Repositori Digital RI
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
          <div className="bg-white py-8 px-6 sm:px-10 shadow-sm border border-slate-200/80 rounded-2xl">
            {authError && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Akun Kurator
                </label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="andyakuliah@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Kata Sandi
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono">Phoeblex25*</span>
                </div>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                >
                  Masuk ke Panel Kurasi
                </button>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setEmailInput('andyakuliah@gmail.com');
                    setPasswordInput('Phoeblex25*');
                  }}
                  className="text-xs text-amber-700 hover:text-amber-800 font-medium cursor-pointer"
                >
                  Isi Otomatis Kredensial Demo
                </button>
                <button
                  type="button"
                  onClick={onBackToApp}
                  className="text-xs text-slate-500 hover:text-slate-700 flex items-center space-x-1 cursor-pointer"
                >
                  <span>Buka Portal Publik</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // MAIN DASHBOARD: MODERN LIGHT-MODE SAAS INTERFACE
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className={`px-4 py-3 rounded-xl shadow-lg border text-xs font-medium flex items-center space-x-2.5 ${
            toastMsg.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : toastMsg.type === 'info'
              ? 'bg-slate-900 border-slate-800 text-white'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}>
            {toastMsg.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-red-600" />
            ) : toastMsg.type === 'info' ? (
              <Sparkles className="w-4 h-4 text-amber-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            )}
            <span>{toastMsg.text}</span>
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Mark */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shadow-xs">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-sm tracking-tight text-slate-900">BudayaGo</span>
                <span className="px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-mono font-semibold border border-amber-200">
                  CMS v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Pusat Kurasi Warisan Budaya Nusantara</p>
            </div>
          </div>

          {/* Segmented Tab Controls */}
          <nav className="flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
            <button
              onClick={() => setActiveTab('provinces')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'provinces'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Provinsi & Artefak</span>
            </button>

            <button
              onClick={() => setActiveTab('proklamasi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'proklamasi'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Arsip Proklamasi</span>
            </button>

            <button
              onClick={() => setActiveTab('dioramas')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'dioramas'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>Diorama Monas</span>
            </button>

            <button
              onClick={() => setActiveTab('storage')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                activeTab === 'storage'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Storage Berkas</span>
            </button>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center space-x-2.5">
            <button
              onClick={onBackToApp}
              className="h-8 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium flex items-center space-x-1.5 transition-colors cursor-pointer"
              title="Buka Aplikasi Peta Publik (Port 5177)"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden md:inline">Portal Publik</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </button>

            <button
              onClick={handleLogout}
              className="h-8 px-2.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer text-xs flex items-center space-x-1"
              title="Keluar dari Akun Kurator"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ==================================================================== */}
        {/* TAB 1: PROVINCES & CULTURAL REPRESENTATIONS                          */}
        {/* ==================================================================== */}
        {activeTab === 'provinces' && (
          <div className="space-y-6">
            {/* Action Bar: Province Selection, Search, & Add Button */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Left: Province Picker */}
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Pilih Wilayah Provinsi
                  </label>
                  <select
                    value={selectedProvinceName}
                    onChange={(e) => setSelectedProvinceName(e.target.value)}
                    className="w-full sm:w-64 font-bold text-slate-900 text-sm bg-transparent focus:outline-none cursor-pointer"
                  >
                    {provinces.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} ({p.island})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Middle: Search input */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={repSearchQuery}
                  onChange={(e) => setRepSearchQuery(e.target.value)}
                  placeholder="Cari representasi budaya di provinsi ini..."
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
                {repSearchQuery && (
                  <button
                    onClick={() => setRepSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Right: Add Representation Button */}
              <button
                onClick={handleOpenAddRepModal}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-xs active:scale-[0.98] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Artefak Baru</span>
              </button>
            </div>

            {/* Province Profile Card */}
            {provinceDetail && (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-mono font-bold border border-amber-200">
                        {provinceDetail.island}
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-slate-900">
                        {provinceDetail.name}
                      </h2>
                    </div>
                    <p className="text-xs italic text-amber-700 font-serif">
                      "{provinceDetail.cultural_motto || 'Bhinneka Tunggal Ika'}"
                    </p>
                    <p className="text-xs text-slate-600 max-w-3xl line-clamp-2 leading-relaxed">
                      {provinceDetail.subtitle || 'Belum ada narasi kurasi kearifan lokal.'}
                    </p>
                  </div>

                  <button
                    onClick={() => setIsEditingProvProfile(!isEditingProvProfile)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                    <span>{isEditingProvProfile ? 'Tutup Sunting' : 'Sunting Profil Wilayah'}</span>
                  </button>
                </div>

                {/* Collapsible Province Profile Editor */}
                {isEditingProvProfile && (
                  <div className="p-5 border-t border-slate-100 bg-slate-50/50 space-y-4 animate-in fade-in duration-150">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">
                          URL Banner Lanskap:
                        </label>
                        <input
                          type="text"
                          value={provBgImage}
                          onChange={(e) => setProvBgImage(e.target.value)}
                          placeholder="https://... atau /storage/images/..."
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">
                          Semboyan Adat (Motto Budaya):
                        </label>
                        <input
                          type="text"
                          value={provMotto}
                          onChange={(e) => setProvMotto(e.target.value)}
                          placeholder="Falsafah luhur daerah..."
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-xs font-semibold text-slate-700 block mb-1">
                          Subjudul Narasi Kurasi:
                        </label>
                        <textarea
                          rows={2}
                          value={provSubtitle}
                          onChange={(e) => setProvSubtitle(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => setIsEditingProvProfile(false)}
                        className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-100"
                      >
                        Batal
                      </button>
                      <button
                        onClick={handleSaveProvinceProfile}
                        className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-xs flex items-center space-x-1"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Simpan Profil</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Category Filter Pills & Summary Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                {[
                  { id: 'semua', label: 'Semua Kategori' },
                  { id: 'kuliner', label: '🍲 Kuliner' },
                  { id: 'arsitektur', label: '🏛️ Arsitektur' },
                  { id: 'senjata', label: '🗡️ Pusaka' },
                  { id: 'seni_pertunjukan', label: '🎭 Seni Tari' },
                  { id: 'alat_musik', label: '🎺 Musik' },
                  { id: 'wastra', label: '🧵 Wastra' },
                  { id: 'hewan', label: '🐾 Satwa' },
                  { id: 'tempat', label: '📍 Wisata' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setRepCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      repCategoryFilter === cat.id
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 font-mono flex items-center space-x-1 shrink-0">
                <span>Menampilkan:</span>
                <strong className="text-slate-900 font-bold">{filteredRepresentations.length}</strong>
                <span>artefak</span>
              </div>
            </div>

            {/* Representations Grid */}
            {filteredRepresentations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                  <Filter className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-slate-800">Tidak ada artefak yang sesuai</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Coba ubah kata kunci pencarian atau ganti filter kategori budaya di atas.
                </p>
                <button
                  onClick={() => { setRepSearchQuery(''); setRepCategoryFilter('semua'); }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredRepresentations.map((rep: any) => {
                  const ItemIcon = getCategoryIcon(rep.category);
                  const hasPhoto = Boolean(rep.image_url && rep.image_url.trim() !== '');
                  const fullPhotoUrl = rep.image_url?.startsWith('/storage')
                    ? `${API_ORIGIN}${rep.image_url}`
                    : rep.image_url;
                  const has3D = Boolean(rep.model_3d_url && rep.model_3d_url.trim() !== '');

                  return (
                    <div
                      key={rep.id}
                      className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                    >
                      {/* Visual Header: Photo or Clean Cultural Placeholder */}
                      <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                        {hasPhoto ? (
                          <img
                            src={fullPhotoUrl}
                            alt={rep.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-slate-50 to-slate-100/80 select-none">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 flex items-center justify-center mb-1">
                              <ItemIcon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-mono text-slate-400 font-medium">
                              📷 Cultural Placeholder
                            </span>
                          </div>
                        )}

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-xs text-[10px] font-mono font-bold uppercase tracking-wider text-slate-800 border border-slate-200/80 shadow-xs">
                            {rep.category}
                          </span>
                          {rep.is_popular && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-bold shadow-xs">
                              ⭐ Unggulan
                            </span>
                          )}
                        </div>

                        {has3D && (
                          <div className="absolute top-2.5 right-2.5">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-mono font-bold flex items-center space-x-1 shadow-xs">
                              <Box className="w-3 h-3" />
                              <span>3D GLB</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1">
                          <div className="flex items-start space-x-2">
                            <span className="text-xl shrink-0 leading-tight">{rep.emoji || '🏛️'}</span>
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold text-slate-900 truncate" title={rep.title}>
                                {rep.title}
                              </h3>
                              {rep.secondary_title && (
                                <p className="text-[11px] text-slate-500 italic truncate">
                                  {rep.secondary_title}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1 pt-1 text-[10px]">
                            {rep.city_regency && (
                              <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                                📍 {rep.city_regency}
                              </span>
                            )}
                            {rep.unesco_status && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                                ✨ {rep.unesco_status}
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-1">
                            {rep.description || 'Belum ada catatan deskripsi.'}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleOpenEditRepModal(rep)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                            <span>Sunting</span>
                          </button>
                          <button
                            onClick={() => handleDeleteRepresentation(rep.id, rep.title)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-slate-400 hover:text-red-600 hover:border-red-200 transition-colors cursor-pointer"
                            title="Hapus artefak ini"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: HISTORICAL ARCHIVE OF PROKLAMASI 1945                         */}
        {/* ==================================================================== */}
        {activeTab === 'proklamasi' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Arsip Suara & Naskah Proklamasi 1945</h2>
                <p className="text-xs text-slate-500">
                  Kelola audio rekaman pidato asli Bung Karno dan naskah bersejarah kemerdekaan.
                </p>
              </div>
              <button
                onClick={handleSaveProklamasi}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-xs cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Perubahan</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Audio Card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">Rekaman Pidato Bung Karno</h3>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Player Audio Proklamasi:</span>
                    {prokAudioUrl && (
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Siap Diputar
                      </span>
                    )}
                  </div>

                  <audio
                    ref={prokAudioRef}
                    controls
                    src={prokAudioUrl.startsWith('/storage') ? `http://localhost:8077${prokAudioUrl}` : (prokAudioUrl || '/audio/proklamasi_sukarno_asli.ogg')}
                    className="w-full h-10"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Path / URL File Audio:
                  </label>
                  <input
                    type="text"
                    value={prokAudioUrl}
                    onChange={(e) => setProkAudioUrl(e.target.value)}
                    placeholder="/audio/proklamasi_sukarno_asli.ogg atau /storage/audio/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 font-mono"
                  />
                  <div className="pt-1">
                    <label className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      <span>Unggah File Audio Baru</span>
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={handleUploadProklamasiAudio}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Text Card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">Transkrip Naskah Asli</h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Tokoh Orator:
                    </label>
                    <input
                      type="text"
                      value={prokOrator}
                      onChange={(e) => setProkOrator(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">
                      Tahun Bersejarah:
                    </label>
                    <input
                      type="text"
                      value={prokYear}
                      onChange={(e) => setProkYear(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Naskah Proklamasi (Ejaan Van Ophuijsen / Suwirjo):
                  </label>
                  <textarea
                    rows={6}
                    value={prokTranscript}
                    onChange={(e) => setProkTranscript(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 leading-relaxed font-serif"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 3: DIORAMAS MULTI-PHOTO GALLERY                                  */}
        {/* ==================================================================== */}
        {activeTab === 'dioramas' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Diorama Sejarah Monas (Multi-Foto)</h2>
                <p className="text-xs text-slate-500">
                  Kelola foto arsip diorama yang dapat digeser dan diselami langsung di ruang pameran 3D Monas.
                </p>
              </div>
            </div>

            {/* Diorama Selection Bar */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              {dioramas.map((dio) => (
                <button
                  key={dio.id}
                  onClick={() => handleSelectDiorama(dio.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                    selectedDioId === dio.id
                      ? 'bg-slate-900 text-white shadow-xs font-bold'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{dio.title}</span>
                  <span className={`ml-2 px-1.5 py-0.2 rounded-full text-[10px] ${
                    selectedDioId === dio.id ? 'bg-slate-800 text-amber-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {dio.photos?.length || 0}
                  </span>
                </button>
              ))}
            </div>

            {/* Diorama Photos Grid */}
            {dioEditing && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols: Existing Photos */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    Koleksi Foto: {dioEditing.title} ({dioEditing.photos?.length || 0} Foto)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dioEditing.photos?.map((photo: any, idx: number) => (
                      <div
                        key={photo.id || idx}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col justify-between"
                      >
                        <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                          <img
                            src={photo.url}
                            alt={photo.title || `Foto ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3.5 space-y-1">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {photo.title || `Foto Koleksi ${idx + 1}`}
                            </h4>
                            <button
                              onClick={() => handleDeletePhotoFromDiorama(photo.id)}
                              className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                              title="Hapus foto dari diorama"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-2">
                            {photo.caption || 'Tanpa keterangan arsip.'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 1 Col: Add Photo Form */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs h-fit space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Tambah Foto ke Diorama Ini</h3>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        URL Gambar:
                      </label>
                      <input
                        type="text"
                        value={newPhotoUrl}
                        onChange={(e) => setNewPhotoUrl(e.target.value)}
                        placeholder="https://... atau /images/dioramas/..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Judul Foto:
                      </label>
                      <input
                        type="text"
                        value={newPhotoTitle}
                        onChange={(e) => setNewPhotoTitle(e.target.value)}
                        placeholder="Contoh: Formasi Pasukan Diponegoro"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Keterangan Sejarah:
                      </label>
                      <textarea
                        rows={3}
                        value={newPhotoCaption}
                        onChange={(e) => setNewPhotoCaption(e.target.value)}
                        placeholder="Konteks arsip peristiwa sejarah diorama..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 leading-relaxed"
                      />
                    </div>

                    <button
                      onClick={handleAddPhotoToDiorama}
                      disabled={!newPhotoUrl.trim()}
                      className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold text-xs shadow-xs transition-all cursor-pointer"
                    >
                      Tambahkan Foto
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: LOCAL FILE STORAGE MANAGER                                    */}
        {/* ==================================================================== */}
        {activeTab === 'storage' && (
          <div className="space-y-6">
            {/* Storage Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total Berkas Lokal</span>
                  <div className="text-2xl font-bold text-slate-900 mt-1">{storageStats.total_count} File</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                  <Database className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Kapasitas Terpakai</span>
                  <div className="text-2xl font-bold text-slate-900 mt-1">{storageStats.total_size_mb} MB</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
                  <FolderOpen className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Unggah Langsung</span>
                  <div className="mt-1 flex items-center space-x-2">
                    <select
                      value={uploadCategory}
                      onChange={(e) => setUploadCategory(e.target.value)}
                      className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1"
                    >
                      <option value="images">Gambar</option>
                      <option value="models_3d">Model 3D (.glb)</option>
                      <option value="audio">Audio</option>
                    </select>
                    <button
                      onClick={() => fileUploadInputRef.current?.click()}
                      className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      Pilih File
                    </button>
                    <input
                      ref={fileUploadInputRef}
                      type="file"
                      onChange={handleGenericFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Storage Files Table */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setStorageCategoryFilter('all')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      storageCategoryFilter === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Semua ({storageFiles.length})
                  </button>
                  <button
                    onClick={() => setStorageCategoryFilter('images')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      storageCategoryFilter === 'images' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Gambar
                  </button>
                  <button
                    onClick={() => setStorageCategoryFilter('models_3d')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      storageCategoryFilter === 'models_3d' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Model 3D
                  </button>
                  <button
                    onClick={() => setStorageCategoryFilter('audio')}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      storageCategoryFilter === 'audio' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Audio
                  </button>
                </div>

                <button
                  onClick={fetchStorageFiles}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                  title="Segarkan daftar berkas"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/75 border-b border-slate-100 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Nama Berkas</th>
                      <th className="py-3 px-4">Kategori</th>
                      <th className="py-3 px-4">Ukuran</th>
                      <th className="py-3 px-4">URL Akses</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStorageFiles.map((f: any) => (
                      <tr key={f.url} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-900">{f.filename}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px]">
                            {f.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-500">{f.size_kb} KB</td>
                        <td className="py-3 px-4 font-mono text-slate-500 truncate max-w-xs">{f.url}</td>
                        <td className="py-3 px-4 text-right space-x-1">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(f.url);
                              showToast('URL disalin ke papan klip!', 'info');
                            }}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="Salin URL"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteStorageFile(f.category, f.filename)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-red-50 text-red-500"
                            title="Hapus berkas"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ====================================================================== */}
      {/* MODAL: SUNTING / TAMBAH REPRESENTASI BUDAYA (ELEGANT LIGHT DIALOG)     */}
      {/* ====================================================================== */}
      {isRepModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full my-8 overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900">
                  {editingRepId ? 'Sunting Representasi Budaya' : 'Tambah Representasi Baru'}
                </h3>
                <p className="text-xs text-slate-500">
                  Provinsi: <strong className="text-slate-700">{selectedProvinceName}</strong>
                </p>
              </div>
              <button
                onClick={() => setIsRepModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
              {/* Row 1: Nama & Subjudul */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Nama Objek Budaya *
                  </label>
                  <input
                    type="text"
                    value={repFormTitle}
                    onChange={(e) => setRepFormTitle(e.target.value)}
                    placeholder="Contoh: Rencong Meucugek"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Gelar Adat / Subjudul:
                  </label>
                  <input
                    type="text"
                    value={repFormSecondary}
                    onChange={(e) => setRepFormSecondary(e.target.value)}
                    placeholder="Contoh: Senjata Pusaka Simbol Marwah"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Row 2: Kategori & Emoji & Kota */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Kategori Budaya:
                  </label>
                  <select
                    value={repFormCategory}
                    onChange={(e) => setRepFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                  >
                    <option value="kuliner">🍲 Kuliner Tradisional</option>
                    <option value="arsitektur">🏛️ Arsitektur Adat</option>
                    <option value="senjata">🗡️ Senjata Pusaka</option>
                    <option value="seni_pertunjukan">🎭 Seni Pertunjukan</option>
                    <option value="alat_musik">🎺 Alat Musik</option>
                    <option value="wastra">🧵 Wastra & Tenun</option>
                    <option value="hewan">🐾 Satwa Khas</option>
                    <option value="tempat">📍 Wisata & Cagar</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Emoji Ikon:
                  </label>
                  <input
                    type="text"
                    value={repFormEmoji}
                    onChange={(e) => setRepFormEmoji(e.target.value)}
                    placeholder="🗡️"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Kab / Kota Asal:
                  </label>
                  <input
                    type="text"
                    value={repFormCity}
                    onChange={(e) => setRepFormCity(e.target.value)}
                    placeholder="Contoh: Banda Aceh"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Row 3: Status WBTb / UNESCO */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Status Warisan Budaya (UNESCO / WBTb):
                </label>
                <input
                  type="text"
                  value={repFormUnescoStatus}
                  onChange={(e) => setRepFormUnescoStatus(e.target.value)}
                  placeholder="Contoh: WBTb Nasional 2018, Warisan Dunia UNESCO"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>

              {/* Row 4: Deskripsi & Nilai Luhur */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Deskripsi Sejarah & Nilai Filosofis:
                </label>
                <textarea
                  rows={3}
                  value={repFormDesc}
                  onChange={(e) => setRepFormDesc(e.target.value)}
                  placeholder="Jelaskan sejarah, filosofi, bahan, atau ritual sakral dari objek budaya ini..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 leading-relaxed"
                />
              </div>

              {/* Row 5: Foto Representasi (Preview + Upload + Hapus) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Foto / Banner Dokumentasi</span>
                  {repFormImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setRepFormImageUrl('');
                        showToast('Foto dikosongkan. UI akan menampilkan Cultural Placeholder.', 'info');
                      }}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center space-x-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Foto</span>
                    </button>
                  )}
                </div>

                {repFormImageUrl ? (
                  <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-white border border-slate-200">
                    <img
                      src={repFormImageUrl.startsWith('/storage') ? `http://localhost:8077${repFormImageUrl}` : repFormImageUrl}
                      alt="Preview"
                      className="h-16 w-24 object-cover rounded-lg border border-slate-200 shrink-0"
                      onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-700 font-mono truncate">{repFormImageUrl}</div>
                      <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">● Foto aktif terpasang</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-white border border-dashed border-slate-300 text-center text-xs text-slate-500">
                    📷 Belum ada foto khusus • UI aplikasi akan menampilkan Cultural Placeholder resmi
                  </div>
                )}

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={repFormImageUrl}
                    onChange={(e) => setRepFormImageUrl(e.target.value)}
                    placeholder="URL gambar atau /storage/images/..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                  <input
                    ref={repImageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleUploadRepImage}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => repImageInputRef.current?.click()}
                    className="px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-slate-500" />
                    <span>Unggah File</span>
                  </button>
                </div>
              </div>

              {/* Row 6: Model 3D (.GLB) (Status + Upload + Hapus) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Model 3D Interaktif (.GLB) (Opsional)</span>
                  {repFormModel3dUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setRepFormModel3dUrl('');
                        showToast('Model 3D telah dihapus dari representasi.', 'info');
                      }}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center space-x-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Model 3D</span>
                    </button>
                  )}
                </div>

                {repFormModel3dUrl ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="flex items-center space-x-2 min-w-0">
                      <Box className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div className="text-xs text-emerald-900 font-mono truncate">{repFormModel3dUrl}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                      3D Siap
                    </span>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-white border border-dashed border-slate-300 text-center text-xs text-slate-500">
                    🧊 Tidak ada model 3D • UI aplikasi tidak akan memaksakan viewer 3D
                  </div>
                )}

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={repFormModel3dUrl}
                    onChange={(e) => setRepFormModel3dUrl(e.target.value)}
                    placeholder="/storage/models_3d/... atau URL model 3D .glb"
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                  <input
                    ref={repModelInputRef}
                    type="file"
                    accept=".glb,.gltf"
                    onChange={handleUploadRep3DModel}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => repModelInputRef.current?.click()}
                    className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Unggah 3D</span>
                  </button>
                </div>
              </div>

              {/* Row 7: Tag & Unggulan Checkbox */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Tag Pencarian:
                  </label>
                  <input
                    type="text"
                    value={repFormTags}
                    onChange={(e) => setRepFormTags(e.target.value)}
                    placeholder="Senjata, Pusaka, Adat"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <div className="pt-4 flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="repFormIsPopular"
                    checked={repFormIsPopular}
                    onChange={(e) => setRepFormIsPopular(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600 accent-amber-600 cursor-pointer"
                  />
                  <label htmlFor="repFormIsPopular" className="text-xs font-bold text-slate-800 cursor-pointer">
                    ⭐ Jadikan Ikon Unggulan Utama Provinsi
                  </label>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end space-x-2.5">
              <button
                type="button"
                onClick={() => setIsRepModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveRepresentation}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs cursor-pointer active:scale-[0.98]"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
