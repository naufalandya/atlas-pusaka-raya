# 🏛️ NUSANTARA-PULSE // Arsitektur Platform Ekosistem Inovasi Budaya
> **Nama Solusi:** NUSANTARA-PULSE (Pusat Analisis & Preservasi Digital Warisan Budaya Indonesia)  
> **Kategori:** Inovasi Digital — BUDAYA GO! 2026 Kementerian Kebudayaan RI  

---

## 🏗️ 1. Diagram Arsitektur Tingkat Tinggi

```
                  ┌─────────────────────────────────────────────────────────┐
                  │                 PENGGUNA & STAKEHOLDER                  │
                  │   (Generasi Muda, Wisatawan, Budayawan, Sanggar, Juri)  │
                  └───────────────────────────┬─────────────────────────────┘
                                              │ HTTP / JSON
                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND: REACT + VITE + TAILWIND CSS                             │
│  ┌───────────────────────┐  ┌───────────────────────┐  ┌─────────────────────────────────┐  │
│  │  Dapobud Explorer     │  │  Peta Interaktif 38   │  │  PusakaAI Context Engine        │  │
│  │  (WBTb, UNESCO, OPK)  │  │  Provinsi Nusantara   │  │  (Semantic Motif & Storyteller) │  │
│  └───────────────────────┘  └───────────────────────┘  └─────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  ┌─────────────────────────────────┐  │
│  │  Crowdsource Hub (Pendaftaran Budaya Daerah)     │  │  Kemenbud Budaya Go! Banner     │  │
│  └──────────────────────────────────────────────────┘  └─────────────────────────────────┘  │
└─────────────────────────────────────────────┬───────────────────────────────────────────────┘
                                              │ REST API (/api/v1/...)
                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                               BACKEND SERVICE: FASTAPI (PYTHON)                             │
│  ┌───────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  /api/v1/dapobud                                                                      │  │
│  │  - /items (Filter provinsi, domain UNESCO, keterancaman, pencarian kata kunci)         │  │
│  │  - /stats (Agregasi metrik nasional 38 provinsi, 5 domain, penetapan SK)             │  │
│  │  - /opk (Taksonomi 10 Objek Pemajuan Kebudayaan UU 5/2017)                            │  │
│  └───────────────────────────────────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  /api/v1/ai (Pusaka Intelligence Layer)                                               │  │
│  │  - /semantic-search (Temukan budaya berdasarkan mood, tema filosofis, motif visual)    │  │
│  │  - /generate-story (Generasi narasi edukatif & adaptasi konten sosmed)                │  │
│  └───────────────────────────────────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────────────────────────────┐  │
│  │  /api/v1/preservation                                                                 │  │
│  │  - /submit (Pengajuan objek budaya daerah dari masyarakat)                            │  │
│  │  - /proposals (Feed usulan komunitas + voting pelestarian)                            │  │
│  └───────────────────────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────┬───────────────────────────────────────────────┘
                                              │ Ingestion & Data Feed
                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                             DATA SOURCES & REPOSITORI RESMI                                 │
│  • DAPOBUD Kemenbud (WBTb SK Menteri 2013-2026)                                             │
│  • Daftar Warisan Budaya Takbenda Dunia UNESCO (Batik, Wayang, Keris, Saman, Phinisi, dll)  │
│  • PPKD & 10 Objek Pemajuan Kebudayaan (UU No. 5 Tahun 2017)                                │
└─────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 💡 2. Fitur Unggulan (Core Innovations)

### 1. **DAPOBUD Deep-Telemetry & Filtering Engine**
- Menyajikan katalog karya budaya Indonesia terverifikasi dari 38 provinsi.
- Filter cerdas:
  - 5 Domain UNESCO (Tradisi Lisan, Seni Pertunjukan, Adat Istiadat/Ritus, Pengetahuan Alam, Kriya Tradisional).
  - Indikator **Terancam Punah (*Endangered Alert*)** untuk mendeteksi budaya lokal yang hampir kehilangan generasi penerus.
  - Tagging warisan budaya berstatus **UNESCO Inscribed**.

### 2. **PusakaAI Cultural Semantic Discovery**
- Seringkali generasi muda atau kreator tidak tahu nama resmi suatu tarian atau kain tradisional, tetapi memiliki konsep seperti *"kain tenun dengan motif perlindungan spiritual"* atau *"upacara adat rasa syukur atas hasil laut"*.
- PusakaAI menggunakan pencarian semantik kontekstual untuk menghubungkan konsep abstrak dengan data riil WBTb nusantara.

### 3. **Crowdsource Participatory Preservation (Gerakan Jaga Budaya)**
- Mengatasi keterbatasan jangkauan pendataan pemerintah pusat dengan memberikan ruang bagi pemuda daerah untuk mencatatkan kesenian, bahasa, atau kuliner khas daerahnya sebelum punah.
- Dilengkapi sistem upvoting komunitas untuk menentukan urgensi verifikasi oleh Dinas Kebudayaan setempat.

---

## 🛡️ 3. Tumpukan Teknologi (Tech Stack)

| Lapisan | Komponen Teknologi | Keunggulan |
|---|---|---|
| **Frontend** | React 18, Vite, TypeScript | Rendering instan, type safety, modular |
| **Styling** | Tailwind CSS + Lucide Icons | Desain responsif bertema ornamen Nusantara modern |
| **Backend** | Python 3.13, FastAPI, Uvicorn | Asynchronous tinggi, dokumentasi otomatis Swagger UI |
| **Data Engine** | JSON Telemetry Store + Pydantic v2 | Validasi skema ketat, siap migrasi ke PostgreSQL/MongoDB |
| **API Compliance** | RESTful / OpenAPI 3.1 | Kompatibel dengan standar Satu Data Indonesia |
