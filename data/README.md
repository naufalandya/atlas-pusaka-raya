# 🏛️ BudayaGo Data Patching & Cultural Verification Repository

Repository ini berisi seluruh infrastruktur riset, kurasi, verifikasi, dan patching data kebudayaan Nusantara 38 Provinsi serta Diorama Sejarah untuk platform BudayaGo (Nusantara Pulse).

---

## 🎯 Status Penyelesaian & Verifikasi (100% Complete)
- **38 Profil Provinsi (`province_profiles`)**: 38/38 Landmark otentik terverifikasi & ter-patch di DB.
- **14 Foto Diorama Kepulauan (`diorama_photos`)**: 14/14 Foto diorama fixed & 100% match dengan subjek diorama.
- **431 Representasi Budaya (`province_representations`)**: 431/431 Entitas budaya terverifikasi foto otentik (**Foto = Judul**).
- **Frontend Sync (`frontend/src/data/provinceRepresentations.ts`)**: Sinkron 100% dan lolos kompilasi TypeScript & Vite build.
- **Database Backup**: Snapshot aman tersimpan di `data/backup/nusantara_pulse_before_patch.db`.

---

## 🔍 Temuan Riset & Masalah Data Sebelumnya
Sebelum patching dilakukan:
1. **Representasi Budaya Kosong / Placeholder Dummy**:
   - 431 baris di tabel `province_representations` di database memiliki `image_url` string kosong (`""`), sedangkan di frontend semuanya memakai foto stok Unsplash yang berulang-ulang untuk seluruh item satu provinsi.
2. **Koreksi Fatal Diorama Pulau & Sejarah**:
   - 14 foto diorama kepulauan Nusantara sebelumnya salah tautan/tertukar secara fatal:
     - *Kapal Pinisi Bugis* mengarah ke foto lukisan Pangeran Diponegoro oleh Raden Saleh.
     - *Rumah Adat Honai Papua* mengarah ke foto pembacaan teks Proklamasi Bung Karno.
     - *Rumah Betang Dayak* mengarah ke foto fosil purba Sangiran.
     - *Rumah Gadang Minangkabau* mengarah ke foto Gapura Bajang Ratu Majapahit.
3. **Penyebab URL Wikimedia Rusak di Masa Lalu**:
   - Membangun URL thumbnail Wikimedia secara manual (`thumb.wikimedia.org/.../<MD5>/<size>px-...`) menghasilkan HTTP 404/400 karena MediaWiki menghitung hash MD5 spesifik dari file aslinya serta membatasi ukuran thumbnail.
   - Solusi: Menggunakan Wikipedia & Wikimedia Commons API (`prop=pageimages&piprop=original|thumbnail&pithumbsize=1000`) dengan User-Agent berformat bot resmi dan pacing permintaan. MediaWiki secara otomatis menyediakan URL CDN otentik yang 100% live.

---

## 📁 Struktur Direktori `budayaHackathon/data/`
```
budayaHackathon/data/
├── README.md                          # Dokumentasi lengkap riset dan panduan patching
├── audit_and_resolve_all.py           # Pipeline audit resolusi tinggi, verifikasi, dan penyusunan dataset
├── patch_database.py                  # Script patching database SQLite & sinkronisasi frontend
├── test_dataset_live.py               # Unit test audit live CDN status HTTP 200 dan MIME
├── exact_cultural_map.py              # Kamus kanonikal entitas budaya terkurasi presisi tinggi
├── dioramas_and_profiles.py           # Master metadata landmark 38 provinsi & 14 diorama pulau
├── verified_cultural_dataset.json     # Dataset akhir 100% terverifikasi (Foto = Judul)
├── verification_report.json           # Laporan audit integritas data & health-check
├── wiki_verified_cache.json           # Persistent cache resolusi MediaWiki (1,635 entri)
└── backup/
    └── nusantara_pulse_before_patch.db # Snapshot cadangan database sebelum patching
```

---

## 🚀 Cara Menjalankan Audit & Patching Ulang (Jika Diperlukan)

1. **Jalankan Audit & Resolusi Dataset**:
   ```bash
   python data/audit_and_resolve_all.py
   ```
2. **Eksekusi Patch ke Database & Frontend**:
   ```bash
   python data/patch_database.py
   ```
3. **Uji Validasi Live Image URL**:
   ```bash
   python data/test_dataset_live.py
   ```
4. **Verifikasi Frontend Build**:
   ```bash
   cd frontend
   npm run build
   ```
