# 📦 PIPELINE ASSET GAME, SUMBER ONLINE & BLUEPRINT VISUAL
## Pemanfaatan Asset Open-Source (itch.io, Kenney.nl, Bevy, CC0) & Generator Pixel Art

> **Tujuan**: Menghadirkan kualitas visual setara game komersial 2D (*Harvest Moon*, *Stardew Valley*, *Sea of Stars*) dengan lisensi terbuka (CC0 / MIT / Public Domain) yang 100% aman untuk kompetisi hackathon nasional.

---

## 1. Sumber Repositori Asset Terbuka (Open Source Game Assets)

Untuk mempercepat pengembangan tanpa mengorbankan kualitas, kami mengombinasikan asset terbuka berlisensi resmi dengan custom generator kanvas lokal:

```mermaid
flowchart LR
    A["Sumber Asset Terbuka"] --> B["1. itch.io (CC0 Free Assets)<br/>Peti harta karun, tile perkamen kuno"]
    A --> C["2. Kenney.nl (Public Domain CC0)<br/>RPG props, tileset interior, perabotan museum"]
    A --> D["3. Bevy Engine RPG Assets<br/>Karakter pejalan kaki, vendor, bebatuan, danau"]
    A --> E["4. Canvas Pixel Generator<br/>Rumput 16-bit, paving andesit, permadani songket batik"]
```

| Sumber / Penyedia | Tipe Lisensi | Komponen yang Dimanfaatkan | Tautan / Repositori |
| :--- | :--- | :--- | :--- |
| **itch.io (Free Game Assets)** | CC0 / Bebas Royalti | Sprite Peti Harta Karun (*Treasure Chest*), Tekstur Perkamen Kertas Kuno Proklamasi 1945, Efek Percikan Kilau Emas. | [itch.io/game-assets/free](https://itch.io/game-assets/free) |
| **Kenney.nl (Asset CC0)** | Public Domain (CC0) | Perabotan interior museum, teropong kuningan, pilar marmer, tali pembatas beludru, ornamen vitrin. | [kenney.nl/assets](https://kenney.nl/assets) |
| **Bevy Open Source RPG** | MIT / Apache 2.0 | Animasi walk cycle petualang (*Gabe sheet* 168x24), sprite pedagang kuliner (*Vendor*), pemandu sejarah (*Sensei*), batu, danau rusa. | [github.com/bevyengine/bevy](https://github.com/bevyengine/bevy/tree/main/assets/textures/rpg) |
| **Custom Canvas Engine** | In-House Open Source | Generator rumput 16-bit micro-tuft, generator paving andesit, generator permadani songket batik emas, sistem panorama 360° Jakarta. | `frontend/src/components/MonasAdventureGame.tsx` |

---

## 2. Blueprint 5 Asset Kunci yang Direalisasikan

### A. Asset Peti Harta Karun Pusaka (*Antique Teakwood Chest*)
- **Lokasi File**: `frontend/public/game/assets/chest_closed.png` dan `chest_open.png`
- **Spesifikasi Visual**:
  - Peti berukuran 32×32 piksel, digambar dengan gaya 16-bit kayu jati gelap (`#451A03`) dengan plat sabuk kuningan (`#F59E0B`).
  - **Kondisi Tertutup (*Closed*)**: Gembok emas terkunci di bagian depan dengan ornamen relief bunga melati.
  - **Kondisi Terbuka (*Open*)**: Tutup peti terangkat ke atas, menampakkan isi bagian dalam yang berkilauan emas dan permata safir biru, memancarkan efek partikel bintang ke atas kanvas.
- **Implementasi Interaksi**:
  ```typescript
  // Logika pembukaan peti di canvas
  if (isChestOpened) {
    ctx.drawImage(sprites.chestOpen, chestX, chestY, 48, 48);
    // Render efek sinar vertikal & partikel bintang berputar
    drawGoldenRayBurst(ctx, chestX + 24, chestY + 24);
  } else {
    // Peti tertutup dengan pendaran denyut lembut
    const pulse = Math.sin(waterTick * 3) * 2;
    ctx.drawImage(sprites.chestClosed, chestX, chestY - pulse, 48, 48);
  }
  ```

---

### B. Asset Tekstur Kertas Perkamen Proklamasi (*Aged Historic Parchment*)
- **Lokasi File**: `frontend/public/game/assets/parchment_proklamasi.png`
- **Spesifikasi Visual**:
  - Ukuran: 800×600 piksel dengan tekstur kertas berserat kasar alami (*organic raw fiber texture*).
  - Warna: Kuning gading sepia lapuk (`#FDF6E2` dengan noda air usia `#D4B982` di sekeliling pinggiran kertas).
  - Detail Sejarah:
    1. Tulisan tangan orisinal Bung Karno (17 Agustus 1945 jam 03.00 WIB) dengan tinta hitam pudar.
    2. Naskah ketikan Sayuti Melik dengan jenis huruf mesin tik vintage (*typewriter typeface*) yang sangat tajam dan terbaca.
    3. Tanda tangan otentik Soekarno dan Mohammad Hatta.
    4. Cap stempel merah resmi Republik Indonesia di sudut bawah.
- **UX Fitur**:
  - Terdapat tombol toggle: **`[✍️ Naskah Tulisan Tangan]`** vs **`[⌨️ Naskah Ketikan Sayuti Melik]`**.
  - Tombol **`[🔊 Dengarkan Suara Proklamasi Bung Karno]`** yang memutar rekaman otentik pidato kemerdekaan 17 Agustus 1945.

---

### C. Generator Permadani Songket & Batik Kencana (*Royal Carpet Runner*)
- **Metode**: Dibuat langsung melalui kanvas raster resolusi tinggi agar tajam tanpa blur pada resolusi layar apa pun.
- **Pola Desain**:
  - **Lajur Utama**: Warna merah marun kencana (*Imperial Crimson* `#881337`).
  - **Pola Tenun Tengah**: Motif geometris berlian songket Melayu & Batik Parang Rusak dengan tinta emas transparan.
  - **Tepian & Rumbai Emas (*Fringes*)**: Pola gigi balang dan rumbai benang emas berulang di sisi kiri dan kanan selebar 4 piksel (`#FBBF24`).
  - **Bayangan Halus**: Drop shadow `rgba(0,0,0,0.4)` di sisi kiri dan kanan karpet yang jatuh lembut di atas ubin marmer pualam museum.

---

### D. Asset & Sistem Panorama 360° Kota Jakarta (*Observation Telescope View*)
- **Lokasi File**: `frontend/public/game/assets/jakarta_skyline_panorama.png`
- **Spesifikasi Visual**:
  - Kanvas panorama memanjang (skala rasio lebar) yang menampilkan 4 kuadran kompas:
    1. **Sektor Utara (Teluk Jakarta & Tanjung Priok)**: Perairan biru laut Jawa, kepulauan seribu di cakrawala, dan perahu layar Pinisi tradisional berlayar anggun.
    2. **Sektor Timur (Simbol Kerukunan Bangsa)**: Menara Masjid Istiqlal berkubah perak besar berdiri berdampingan secara megah dengan menara jarum runcing Gereja Katedral neo-gotik, diiringi atap lengkung Stasiun Gambir tua.
    3. **Sektor Barat (Museum Nasional & Balai Kota)**: Gedung Museum Gajah berarsitektur neoklasik dengan patung gajah perunggu di pelataran, Jalan Medan Merdeka Barat yang hijau rimbun.
    4. **Sektor Selatan (Pusat Megapolitan Jakarta)**: Monumen Selamat Datang Bundaran HI dengan air mancur melingkar, dikelilingi gedung pencakar langit modern Thamrin-Sudirman dengan kaca berkilauan.
- **Implementasi Teropong**:
  - Saat pemain mengklik teropong di puncak Monas, layar bertransformasi menjadi **Lensa Teropong Lingkar Hitam (*Brass Binocular Vignette*)**.
  - Pemain dapat menggeser kursor / drag mouse ke kiri dan ke kanan untuk menjelajahi 360 derajat kota Jakarta!
  - Setiap landmark memiliki titik interaktif (*Hotspot Pin*) yang jika diklik akan memunculkan informasi sejarah kota Jakarta.

---

### E. Palette Warna Terpadu (Unified Cultural Color Palette)

```
[Primary Gold]       #F59E0B  -  Aksara monumen, pendar api emas, lis kotak dialog
[Royal Crimson]      #881337  -  Permadani seremonial, jaket petualang nusantara
[Lush Emerald]       #276831  -  Rumput 16-bit Medan Merdeka, vegetasi trembesi
[Deep Navy Slate]    #0A1324  -  Latar belakang antarmuka, langit malam cawan
[Batavia Stone]      #6B7280  -  Paving andesit jalanan, marmer cawan Monas
[Aged Parchment]     #FDF6E2  -  Kertas naskah proklamasi kuno 1945
```

---

## 3. Struktur Folder Asset di Frontend

```
frontend/public/game/assets/
├── chars/
│   ├── player.png            (Gabe walk & idle animation sheet 168x24)
│   ├── vendor.png            (Bang Udin & penjual kuliner 56x51)
│   ├── sensei.png            (Pak Edi sejarawan museum 16x23)
│   ├── hat_guy.png           (Petugas gerbang monas 16x22)
│   └── mani.png              (Mbak Tari pengunjung 168x24)
├── props/
│   ├── chest_closed.png      (Peti harta karun tertutup 32x32)
│   ├── chest_open.png        (Peti harta karun terbuka 32x32)
│   ├── barrel.png            (Tong kayu kuliner 12x17)
│   ├── crate.png             (Peti pasokan 18x19)
│   ├── lake.png              (Kolam rusa totol 55x39)
│   ├── fence.png             (Pagar peternakan rusa 67x62)
│   └── flowers.png           (Rumpun bunga chamomile 56x28)
├── documents/
│   ├── parchment_proklamasi.png  (Tekstur kertas naskah kuno 1945)
│   └── audio_proklamasi_1945.mp3 (Rekaman audio Bung Karno)
└── panorama/
    └── jakarta_skyline.png   (Siluet panorama kota Jakarta 360°)
```
