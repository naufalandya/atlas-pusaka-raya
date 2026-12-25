import os

ADMIN_APP = r"d:\Andya\Lomba\budayaHackathon\admin-frontend\src\App.tsx"

with open(ADMIN_APP, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Update Lucide Imports
if "X," not in code:
    code = code.replace("Sliders\n} from 'lucide-react';", "Sliders,\n  X,\n  Box\n} from 'lucide-react';")
    code = code.replace("Sliders\r\n} from 'lucide-react';", "Sliders,\r\n  X,\r\n  Box\r\n} from 'lucide-react';")

# 2. Add State
state_snippet = """  // 5. Representation Modal State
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
"""

if "isRepModalOpen" not in code:
    target = "const fileUploadInputRef = useRef<HTMLInputElement>(null);"
    code = code.replace(target, target + "\n" + state_snippet)

# 3. Add Handlers
handlers_snippet = """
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
      showToast('⚠️ Nama representasi budaya harus diisi!');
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
          showToast(`✅ Representasi "${repFormTitle}" berhasil diperbarui!`);
          setIsRepModalOpen(false);
          loadProvinceDetail(selectedProvinceName);
        } else {
          showToast('❌ Gagal memperbarui representasi');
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
          showToast(`✅ Representasi baru "${repFormTitle}" berhasil ditambahkan!`);
          setIsRepModalOpen(false);
          loadProvinceDetail(selectedProvinceName);
        } else {
          showToast('❌ Gagal menambahkan representasi baru');
        }
      }
    } catch (e) {
      showToast('❌ Gagal menghubungi backend API');
    }
  };

  const handleDeleteRepresentation = async (repId: string, repTitle: string) => {
    if (!confirm(`Hapus representasi "${repTitle}" dari basis data?`)) return;
    try {
      const res = await fetch(`${API_BASE}/provinces/representations/${repId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showToast(`🗑️ Representasi "${repTitle}" berhasil dihapus.`);
        loadProvinceDetail(selectedProvinceName);
      } else {
        showToast('❌ Gagal menghapus representasi');
      }
    } catch (e) {
      showToast('❌ Gagal menghubungi backend API');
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
        showToast(`📷 Foto ${data.file.filename} berhasil disimpan ke storage lokal!`);
      }
    } catch (e) {
      showToast('❌ Gagal mengunggah foto');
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
        showToast(`🧊 Model 3D ${data.file.filename} berhasil disimpan ke storage lokal!`);
      }
    } catch (e) {
      showToast('❌ Gagal mengunggah model 3D');
    }
  };
"""

if "handleOpenAddRepModal" not in code:
    target_handler = "showToast('❌ Gagal memperbarui data provinsi');"
    idx = code.find(target_handler)
    if idx != -1:
        # Find closing of handleSaveProvinceProfile
        end_brace = code.find("};", idx)
        if end_brace != -1:
            insertion_point = end_brace + 2
            code = code[:insertion_point] + "\n" + handlers_snippet + code[insertion_point:]

# 4. Replace Cultural Representations List section
old_reps_section = """                  {/* Cultural Representations List */}
                  <div className="space-y-3">
                    <h4 className="font-serif font-bold text-sm text-amber-300">
                      Representasi Budaya Terdaftar ({provinceDetail.representations?.length || 0} Item)
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {provinceDetail.representations?.map((rep: any) => (
                        <div
                          key={rep.id}
                          className="p-3.5 rounded-2xl bg-[#0a0f1c] border border-white/10 space-y-2 relative"
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className="text-2xl">{rep.emoji || '🏛️'}</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-white truncate">
                                {rep.title}
                              </div>
                              <div className="text-[10px] text-amber-400 uppercase font-mono">
                                {rep.category} • {rep.city_regency || provinceDetail.name}
                              </div>
                            </div>
                          </div>
                          <p className="text-[11px] text-slate-300 line-clamp-2">
                            {rep.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>"""

new_reps_section = """                  {/* Cultural Representations List with Full CRUD */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-amber-300 flex items-center space-x-2">
                          <span>Representasi Budaya Terdaftar</span>
                          <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-mono text-xs">
                            {provinceDetail.representations?.length || 0} Item
                          </span>
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          Kelola senjata, tari, arsitektur, kuliner, dan model 3D untuk provinsi {provinceDetail.name}.
                        </p>
                      </div>
                      <button
                        onClick={handleOpenAddRepModal}
                        className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs flex items-center space-x-1.5 shadow-md active:scale-95 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah Representasi Baru</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {provinceDetail.representations?.map((rep: any) => {
                        const hasImg = !!rep.image_url;
                        const fullImg = rep.image_url?.startsWith('/storage')
                          ? `http://localhost:8077${rep.image_url}`
                          : rep.image_url;
                        return (
                          <div
                            key={rep.id}
                            className="p-3.5 rounded-2xl bg-[#0a0f1c] border border-white/10 hover:border-amber-400/40 transition-all space-y-2.5 relative group flex flex-col justify-between"
                          >
                            <div className="space-y-2">
                              {/* Thumbnail preview if available */}
                              {hasImg && (
                                <div className="w-full h-24 rounded-xl overflow-hidden bg-black/40 border border-white/10">
                                  <img
                                    src={fullImg}
                                    alt={rep.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                    onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                                  />
                                </div>
                              )}

                              <div className="flex items-start justify-between space-x-2">
                                <div className="flex items-center space-x-2 min-w-0">
                                  <span className="text-2xl shrink-0">{rep.emoji || '🏛️'}</span>
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold text-white truncate" title={rep.title}>
                                      {rep.title}
                                    </div>
                                    {rep.secondary_title && (
                                      <div className="text-[10px] text-slate-400 truncate italic">
                                        {rep.secondary_title}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                                <span className="px-2 py-0.5 rounded-md bg-amber-400/10 text-amber-300 font-mono uppercase font-bold border border-amber-400/20">
                                  {rep.category}
                                </span>
                                {rep.city_regency && (
                                  <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-slate-300">
                                    📍 {rep.city_regency}
                                  </span>
                                )}
                                {rep.unesco_status && (
                                  <span className="px-1.5 py-0.5 rounded-md bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                                    ✨ {rep.unesco_status}
                                  </span>
                                )}
                                {rep.model_3d_url && (
                                  <span className="px-1.5 py-0.5 rounded-md bg-emerald-400/10 text-emerald-300 border border-emerald-400/20 flex items-center space-x-1">
                                    <Box className="w-2.5 h-2.5" />
                                    <span>3D GLB</span>
                                  </span>
                                )}
                              </div>

                              <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                                {rep.description}
                              </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-2 border-t border-white/5 flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleOpenEditRepModal(rep)}
                                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-stone-950 text-slate-200 text-[11px] font-semibold flex items-center space-x-1 transition-colors cursor-pointer"
                                title="Sunting data artefak ini"
                              >
                                <Edit3 className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteRepresentation(rep.id, rep.title)}
                                className="p-1 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-300 hover:text-white transition-colors cursor-pointer"
                                title="Hapus representasi ini"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>"""

if old_reps_section in code:
    code = code.replace(old_reps_section, new_reps_section)
else:
    # Try with CRLF normalized
    old_norm = old_reps_section.replace("\r\n", "\n")
    code_norm = code.replace("\r\n", "\n")
    if old_norm in code_norm:
        code = code_norm.replace(old_norm, new_reps_section)

# 5. Add Representation Modal before toast
modal_code = """      {/* MODAL: TAMBAH / SUNTING REPRESENTASI BUDAYA PROVINSI */}
      {isRepModalOpen && (
        <div className="fixed inset-0 z-[5500] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#0b1329] border border-white/20 rounded-3xl p-6 shadow-2xl space-y-4 my-8 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-serif font-black text-lg text-amber-300 flex items-center space-x-2">
                  <span>{editingRepId ? '✏️ Sunting Representasi Budaya' : '➕ Tambah Representasi Budaya Baru'}</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Provinsi: <strong className="text-amber-200">{selectedProvinceName}</strong> ({provinceDetail?.island || 'Nusantara'})
                </p>
              </div>
              <button
                onClick={() => setIsRepModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs max-h-[60vh] overflow-y-auto pr-1">
              {/* Title */}
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-300">Nama Objek Budaya / Artefak *</label>
                <input
                  type="text"
                  value={repFormTitle}
                  onChange={(e) => setRepFormTitle(e.target.value)}
                  placeholder="Contoh: Rencong Meucugek, Coto Makassar, Tari Saman"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Secondary Title */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Nama Lokal / Subjudul Filosofis</label>
                <input
                  type="text"
                  value={repFormSecondary}
                  onChange={(e) => setRepFormSecondary(e.target.value)}
                  placeholder="Contoh: Bilah Tikam Berhulu Bismillah"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Kategori Budaya</label>
                <select
                  value={repFormCategory}
                  onChange={(e) => setRepFormCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="senjata">🗡️ Senjata Pusaka</option>
                  <option value="alat_musik">🎺 Alat Musik Tradisional</option>
                  <option value="arsitektur">🏛️ Arsitektur & Rumah Adat</option>
                  <option value="kuliner">🍲 Gastronomi & Kuliner</option>
                  <option value="baju">👘 Baju & Busana Adat</option>
                  <option value="seni_pertunjukan">🎭 Seni Pertunjukan / Tari</option>
                  <option value="wastra">🧵 Wastra & Tenun Pusaka</option>
                  <option value="tempat">📍 Tempat Bersejarah / Alam</option>
                  <option value="hewan">🦅 Fauna & Satwa Khas</option>
                  <option value="upacara_adat">🕯️ Ritus & Upacara Adat</option>
                </select>
              </div>

              {/* Emoji */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Emoji Ikon</label>
                <input
                  type="text"
                  value={repFormEmoji}
                  onChange={(e) => setRepFormEmoji(e.target.value)}
                  placeholder="Contoh: 🗡️, 🍲, 🏛️"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* City / Regency */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Asal Kab / Kota</label>
                <input
                  type="text"
                  value={repFormCity}
                  onChange={(e) => setRepFormCity(e.target.value)}
                  placeholder="Contoh: Banda Aceh, Pidie, Tana Toraja"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Status UNESCO / WBTb */}
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-300">Status Warisan Budaya (UNESCO / WBTb)</label>
                <input
                  type="text"
                  value={repFormUnescoStatus}
                  onChange={(e) => setRepFormUnescoStatus(e.target.value)}
                  placeholder="Contoh: WBTb Nasional, Warisan Dunia UNESCO 2011"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Description */}
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-300">Deskripsi & Nilai Filosofis *</label>
                <textarea
                  rows={3}
                  value={repFormDesc}
                  onChange={(e) => setRepFormDesc(e.target.value)}
                  placeholder="Jelaskan sejarah, filosofi, bahan, atau ritual sakral dari objek budaya ini..."
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              {/* Image URL + Upload */}
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-300">Foto / Banner Representasi</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={repFormImageUrl}
                    onChange={(e) => setRepFormImageUrl(e.target.value)}
                    placeholder="URL gambar atau /storage/images/..."
                    className="flex-1 px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400 text-xs"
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
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah File</span>
                  </button>
                </div>
              </div>

              {/* 3D Model GLB URL + Upload */}
              <div className="sm:col-span-2 space-y-1">
                <label className="font-semibold text-slate-300">Model 3D Interaktif (.GLB) (Opsional)</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={repFormModel3dUrl}
                    onChange={(e) => setRepFormModel3dUrl(e.target.value)}
                    placeholder="/storage/models_3d/... atau URL model 3D .glb"
                    className="flex-1 px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400 text-xs"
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
                    className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-medium text-xs flex items-center space-x-1 cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>Unggah 3D</span>
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Tag Pencarian (Pisahkan Koma)</label>
                <input
                  type="text"
                  value={repFormTags}
                  onChange={(e) => setRepFormTags(e.target.value)}
                  placeholder="Contoh: Senjata, Pusaka, Adat"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/20 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Is Popular Checkbox */}
              <div className="flex items-center space-x-2 pt-5">
                <input
                  type="checkbox"
                  id="repFormIsPopular"
                  checked={repFormIsPopular}
                  onChange={(e) => setRepFormIsPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-400 accent-amber-400 cursor-pointer"
                />
                <label htmlFor="repFormIsPopular" className="font-semibold text-amber-300 cursor-pointer">
                  ⭐ Tandai sebagai Artefak Populer / Unggulan
                </label>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-end space-x-2.5">
              <button
                type="button"
                onClick={() => setIsRepModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 font-semibold text-xs cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveRepresentation}
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs flex items-center space-x-1.5 shadow-lg active:scale-95 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan ke Database</span>
              </button>
            </div>
          </div>
        </div>
      )}
"""

if "MODAL: TAMBAH / SUNTING REPRESENTASI BUDAYA" not in code:
    target_toast = "{/* Toast Notification */}"
    code = code.replace(target_toast, modal_code + "\n      " + target_toast)

with open(ADMIN_APP, "w", encoding="utf-8") as f:
    f.write(code)

print("Successfully injected Representation CRUD into admin App.tsx!")
