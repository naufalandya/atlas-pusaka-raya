# 🎨 PANDUAN TIPOGRAFI & UI/UX MODERN GAME: BUDAYAGO.ID
## Desain Ergonomis, Estetika Neoklasik Nusantara & Anti-Clutter

> **Dokumen**: Standar Desain Antarmuka Pengguna & Tipografi  
> **Tujuan**: Memastikan antarmuka game web terasa mewah, tidak kaku, sangat mudah dipahami oleh juri maupun masyarakat umum, serta setara dengan game komersial kelas dunia.

---

## 1. Analisis & Standar Sistem Tipografi (Typography System)

### A. Masalah Fundamental Font 8-Bit Konvensional
Pada iterasi awal, penggunaan font arcade/8-bit klasik seperti `Press Start 2P` untuk teks dialog dan label kecil terbukti **gagal memenuhi standar UX modern** karena:
1. **Keterbacaan Buruk pada Ukuran Kecil**: Font 8-bit memerlukan minimal 16px - 20px agar glif tidak saling bertabrakan. Pada ukuran 8px-11px, huruf seperti `B`, `E`, `S`, `M` menjadi gumpalan kotak hitam yang tidak terbaca.
2. **Proporsi Spasi Terlalu Lebar (Monospace Rigidity)**: Jarak antar huruf yang terlalu lebar memakan ruang kanvas secara berlebihan, menyebabkan papan nama karakter saling bertabrakan (*overlapping*).
3. **Kelelahan Visual (Eye Fatigue)**: Membaca narasi sejarah 3-4 kalimat panjang dengan font pixel kasar membuat mata lelah dan menurunkan minat pemain untuk membaca konten edukasi budaya.

### B. Solusi: Sistem Tipografi Bertingkat (Tiered Font System)

Kami menetapkan 3 keluarga font dengan peran yang dipisahkan secara ketat:

```mermaid
classDiagram
    class TypographySystem {
        +Tier 1: Plus Jakarta Sans (Primary Narrative & Dialog)
        +Tier 2: Playfair Display / Cinzel (Royal Cultural Headers)
        +Tier 3: Silkscreen (Micro Pixel Badges & Retro Accent)
    }
```

| Tingkat / Peran | Nama Font | Bobot (*Weight*) | Ukuran (*Size*) | Penerapan Khusus | Alasan Pemilihan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Narasi Utama & Dialog** | `Plus Jakarta Sans` | Regular (400) & Bold (700) | **15px – 18px** (Line height: 1.6) | Percakapan NPC, deskripsi artefak, petunjuk quest, teks naskah proklamasi. | Font karya desainer Indonesia (Gumpita Rahayu) yang sangat ergonomis, berkarakter geometris modern, dan memiliki keterbacaan sempurna di layar digital. |
| **Tier 2: Judul Monumen & Budaya** | `Playfair Display` / `Cinzel` | Black (900) & Bold (700) | **20px – 32px** (Letter spacing: +0.05em) | Judul "Monumen Nasional", piagam gelar penjelajah, cap paspor emas, nama era kerajaan. | Memberikan wibawa aristokrat, keagungan seremonial kenegaraan, dan kesan sakral warisan budaya bangsa. |
| **Tier 3: Retro HUD & Micro-Badge** | `Silkscreen` | Bold (700) | **10px – 12px** (Uppercase) | Jam permainan (`09:30 WIB`), indikator stamina (`100%`), nomor registrasi tiket, lantai lift (`▲ 115M`). | Tetap mempertahankan *soul* retro RPG namun memiliki proporsi huruf yang jauh lebih bersih, ramping, dan terbaca daripada font 8-bit kuno. |

---

## 2. Blueprint Desain Kotak Dialog RPG (Modern Dialogue Box)

Kotak dialog adalah jendela utama interaksi pemain dengan kebudayaan. Desainnya harus memikat dan memberi kenyamanan maksimal:

```
+-------------------------------------------------------------------------------------------------------+
|  [AVATAR PORTRAIT]   BANG JAMPANG  [PENDEKAR BETAWI]                                                  |
|  +---------------+                                                                                    |
|  |   72 x 72 px   |  "Assalamu'alaikum tong! Selamat datang di kawasan akbar Monumen Nasional!         |
|  |  (Animasi Mata |   Kalo mau masuk ke cawan dan museum bawah tanah, lu mesti lewat lorong           |
|  |   & Ekspresi)  |   penyeberangan di depan sana..."                                                 |
|  +---------------+                                                                                    |
|                                                                                [ LANJUT (Spasi) ➜ ]   |
+-------------------------------------------------------------------------------------------------------+
```

### Detail Spesifikasi Dialog Box:
1. **Material & Bingkai**:
   - Background: Dark Indigo Glassmorphism (`#0A1324` dengan opasitas 95% dan *backdrop blur* 16px).
   - Border: Garis ganda *Royal Gold* (`#F59E0B`) setebal 2px dengan ornamen sudut klasik ukir (*filigree corner brackets*).
   - Efek Bayangan: *Ambient elevation shadow* `0 20px 50px rgba(0, 0, 0, 0.85)` agar dialog mengapung kontras di atas dunia game.
2. **Avatar Karakter**:
   - Ukuran portrait diperbesar menjadi **72×72 piksel** (sebelumnya 56px) dengan bingkai emas dan latar belakang bergradasi sesuai faksi karakter.
   - Dilengkapi ekspresi dinamis (berkedip atau sedikit tersenyum saat kalimat pembuka).
3. **Efek Typewriter & Audio Tick**:
   - Teks muncul per karakter dengan kecepatan 25 milidetik per huruf.
   - Diiringi bunyi *blip* kayu lembut frekuensi 800Hz yang menenangkan (tidak bising).
   - Pemain dapat menekan `[SPASI]` untuk langsung menampilkan seluruh kalimat tanpa jeda (*instant skip*).

---

## 3. Desain Antarmuka Bebas Sampah Visual (Anti-Clutter HUD)

### A. Eliminasi Tag Nama Mengambang Permanen
- **Kesalahan Sebelumnya**: Setiap NPC memiliki papan nama hitam-kuning permanen di atas kepala. Saat beberapa NPC berdiri berdekatan di pintu masuk, papan nama mereka bertumpukan dan merusak visual.
- **Standar Baru (Contextual Proximity Prompt)**:
  - NPC di dunia game **tidak memiliki tag nama permanen**. Dunia tampak bersih, asri, dan imersif.
  - Hanya ketika pemain berada dalam jarak < 55 piksel dari NPC atau objek, muncullah sebuah **balon interaksi elegan** melayang lembut:
    ```
    ┌──────────────────────────────────────────────┐
    │  💬 [E / SPASI] Bicara dengan Bang Jampang   │
    └──────────────────────────────────────────────┘
    ```
  - Balon interaksi menggunakan font `Plus Jakarta Sans` Bold 12px dengan background gelap transparan 95% dan border kuning emas, berukuran dinamis mengikuti panjang teks (`ctx.measureText`).

### B. Kantong Pusaka: Dari Scrollbar Bawah Menjadi Drawer Kanan Atas
- **Kesalahan Sebelumnya**: Item inventaris dijajarkan secara horizontal di bar bawah. Jika item melebihi lebar layar, muncul scrollbar browser putih/abu-abu yang sangat merusak estetika game.
- **Standar Baru**:
  - Di pojok kanan atas HUD, terdapat tombol ikon ransel:
    `🎒 Kantong Pusaka [4]`
  - Tombol ini memiliki *badge notification counter* bercahaya emas.
  - Ketika diklik (atau ditekan tombol `[I]`), sebuah **Modal Drawer Inventaris 2 Kolom** muncul secara halus di tengah layar.
  - Setiap item ditampilkan dengan kartu besar:
    - Ikon resolusi tinggi (📷 Kamera Saku, 🗺️ Peta Kuno, 🥞 Kerak Telor, 🎫 Tiket Cawan, 🍧 Es Selendang Mayang).
    - Nama barang dengan font tebal emas.
    - Cerita asal-usul budaya dan fungsi penjelajahan.
  - **Hasil**: Bar bawah game menjadi 100% bebas scrollbar, rapi, dan hanya memuat indikator misi dan panduan tombol.

---

## 4. Standar Aksesibilitas & Kontrol Pengguna

| Perangkat | Skema Kontrol | Feedback Interaksi |
| :--- | :--- | :--- |
| **Keyboard Desktop** | - `W A S D` atau `Tombol Panah`: Bergerak bebas 8 arah.<br/>- `Shift`: Berlari cepat (*dash speed* +50%).<br/>- `Spasi` / `E`: Berbicara dengan NPC, buka pintu, buka peti harta karun, teropong panorama.<br/>- `I`: Buka/tutup Kantong Pusaka.<br/>- `M`: Toggle peta radar minimap.<br/>- `ESC`: Tutup modal dialog / keluar game. | Suara tapak langkah dinamis (berbeda antara rumput, paving batu, dan marmer indoor museum). |
| **Layar Sentuh (Mobile)** | - Virtual D-Pad transparan di sisi kiri bawah.<br/>- Tombol Aksi besar `[AKSI / E]` di sisi kanan bawah.<br/>- Tap langsung pada ikon ransel / tombol HUD. | Haptic feedback lembut (pada perangkat yang mendukung vibration API). |

---

## 5. Checklist Validasi Kualitas UX Sebelum Rilis

- [x] Tidak ada teks yang terpotong di tepi kanvas atau pintu bangunan.
- [x] Tidak ada scrollbar horizontal browser di bagian bawah game.
- [x] Font dialog terbaca dengan sangat jelas tanpa harus menyipitkan mata.
- [x] Tag nama karakter tidak saling bertumpuk di layar.
- [x] Layar game mengisi 100% jendela browser (*fullscreen*) tanpa frame margin sempit.
- [x] Audio chiptune dapat di-mute kapan saja dengan satu klik pada tombol speaker HUD.
