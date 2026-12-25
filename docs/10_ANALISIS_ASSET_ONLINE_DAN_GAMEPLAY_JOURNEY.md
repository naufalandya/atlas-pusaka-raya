# 🎮 ANALISIS ASSET ONLINE (KAYKIT & KENNEY) & BLUEPRINT GAMEPLAY USER JOURNEY: GTA & ROBLOX JAKARTA 3D

> **Dokumen Analisis Aset & Desain Pengalaman Pemain (User Experience & Game Loop)**  
> **Referensi Aset**: KayKit Forest, KayKit City Builder Bits, KayKit Platformer (CC0 / Open Domain)  
> **Target Pengalaman**: 60 FPS, Loading 0.05 Detik, Menyenangkan, Berbobot Budaya, Kaya Interaksi

---

## 1. Analisis Komparatif Aset Online (Kay Lousberg / KayKit & Kenney.nl)

Berdasarkan referensi asset pack yang diberikan oleh pengguna:
1. [`KayKit Forest Nature Pack`](https://kaylousberg.itch.io/kaykit-forest)
2. [`KayKit City Builder Bits`](https://kaylousberg.itch.io/city-builder-bits)
3. [`KayKit Platformer Pack`](https://kaylousberg.itch.io/kaykit-platformer)

### A. Karakteristik Visual & DNA Estetika KayKit
* **Low-Poly Berisi (Chunky Stylized Geometry)**: Objek tidak memiliki poligon berlebih, namun proporsinya dibuat tebal, bulat, dan ramah (mirip mainan kayu / LEGO / Roblox).
* **Color Palette Terkurasi (Shared Palette Atlas)**: Menggunakan warna-warna primer dan pastel yang cerah dan kontras tinggi: oranye hangat, hijau zamrud, biru langit, merah koral, dan kuning emas.
* **Modular Grid Alignment**: Seluruh aset diatur pada grid modular ($1 \times 1$, $2 \times 2$, $4 \times 4$), mempermudah penataan jalan, trotoar, dan rintangan tanpa celah (*seams*).
* **Keterbacaan Visual Tinggi (High Affordance)**: Pemain dapat langsung mengenali fungsi objek dari bentuk dan warnanya:
  * Koin emas tebal berputar = Dapat diambil (*collectible*).
  * Bantalan pegas kuning bergaris hitam = Pelompat (*jump trampoline*).
  * Panah chevron neon di aspal = Penambah kecepatan (*nitro turbo boost*).
  * Tenda bergaris merah-putih = Warung interaktif (*market stall*).

---

## 2. Sintesis Prosedural Three.js: Kualitas KayKit dengan Loading Instan (0 KB Download)

Untuk menjaga persyaratan **"supercepat dan ringan"** pada browser web (tanpa harus membebani kuota pengguna untuk mengunduh puluhan file `.glb` berukuran besar), kami merekayasa ulang seluruh elemen KayKit ke dalam **Procedural 3D Geometry Generators** di Three.js:

```mermaid
flowchart LR
    subgraph Forest["1. KayKit Forest Pack"]
        F1["Pohon Pinus Bertingkat (Tiered Cones)"]
        F2["Batu Bouldering Lumut (Faceted Rocks)"]
        F3["Tunggul Kayu & Api Unggun Taman"]
        F4["Kumpulan Bunga Tropis Berwarna"]
    end

    subgraph City["2. KayKit City Builder Bits"]
        C1["Warung Tenda Kaki Lima (Striped Awnings)"]
        C2["Lampu Taman Klasik Berpendar"]
        C3["Bangku Kayu & Pot Bunga Trotoar"]
        C4["Zebra Cross & Pembatas Trotoar"]
    end

    subgraph Plat["3. KayKit Platformer Pack"]
        P1["25 Koin Garuda Emas Berputar & Partikel"]
        P2["3 Zamrud Khatulistiwa (Secret Gems)"]
        P3["Bantalan Pegas Pelompat (Jump Pads)"]
        P4["Pita Akselerasi Turbo (Nitro Strips)"]
        P5["Tanjakan Akrobatik (Stunt Ramps)"]
    end

    Forest & City & Plat --> Engine["Three.js Procedural Low-Poly Engine (0.05s Load Time)"]
```

---

## 3. Blueprint User Journey & Narrative Quest Line (Alur Pengalaman Pemain)

Pengalaman bermain dirancang memiliki alur naratif bertingkat (*progressive quest journey*) agar pemain tidak bingung dan memiliki tujuan eksplorasi yang jelas:

```mermaid
sequenceDiagram
    autonumber
    actor Player as Pemain (Roblox Chibi)
    participant Udin as NPC Bang Udin (Warung)
    participant Ring as Medan Merdeka Ring
    participant Monas as Puncak Cawan Monas
    participant HI as Bundaran HI Fountain

    Note over Player: Chapter 1: Sang Pendatang Baru
    Player->>Udin: Menemukan Warung Kerak Telor [E]
    Udin-->>Player: Dialog Sambutan, Kunci Bajaj & Misi Pertama
    
    Note over Player: Chapter 2: Balap Kilat Merdeka
    Player->>Ring: Mengendarai Bajaj melintasi 4 Checkpoint Waypoint
    Ring-->>Player: Reward Rp 20.000 & Akses Turbo Nitro Boost

    Note over Player: Chapter 3: Perburuan Pusaka Nusantara
    Player->>Monas: Parkour Trampolin & Platformer Mengambil 3 Pusaka
    Monas-->>Player: Cap Paspor 'Penyelamat Pusaka' & Hadiah Rp 25.000

    Note over Player: Chapter 4: Konvoi Malam Bundaran HI
    Player->>HI: Berkendara Malam Hari ke Patung Selamat Datang
    HI-->>Player: Atraksi Air Mancur Menari, Kembang Api, & Skin Batik Emas
```

### Rincian 4 Chapter Misi Utama:

#### Chapter 1: Sang Pendatang Baru di Batavia
* **Tujuan**: Memandu pemain baru memahami kontrol gerak, lompat, dan interaksi.
* **Aksi**: Mengumpulkan 3 koin pertama di sekitar Monas, lalu mendatangi Warung Kerak Telor Bang Udin di Lenggang Jakarta `(x: -45, z: 35)`.
* **Interaksi `[E]`**: Bang Udin menyapa dengan logat khas Betawi, menyerahkan sepiring Kerak Telor gurih (memulihkan stamina), dan memberikan kunci Bajaj Oranye.
* **Hadiah**: Kunci Bajaj, Rp 10.000, 1 Bintang Kharisma Budaya.

#### Chapter 2: Uji Nyali Time Trial — Balap Keliling Merdeka
* **Tujuan**: Memperkenalkan kontrol kendaraan Bajaj, akselerasi, drift, dan rute jalan raya.
* **Aksi**: Menaiki Bajaj `[F]` dan melintasi 4 ring cincin holografis melayang di sekeliling Medan Merdeka dalam waktu 75 detik.
* **Mekanik Khusus**: Menabrak pita akselerasi nitro (*Speed Boost Pad*) di jalan untuk melesat cepat dengan efek semburan api knalpot.
* **Hadiah**: Rp 20.000, aktivasi klakson musik spesial.

#### Chapter 3: Perburuan 3 Pusaka Nusantara yang Hilang (KayKit Platformer Parkour)
* **Tujuan**: Memanfaatkan mekanik platforming vertikal dan trampolin pelompat (*Jump Pads*).
* **Aksi**: Menemukan 3 artefak keramat yang tersembunyi:
  1. *Keris Kyai Merdeka* (Di atas atap tenda warung Betawi via trampolin).
  2. *Topeng Ondel-Ondel Sakti* (Di formasi bebatuan lumut hutan Monas).
  3. *Naskah Prasasti Sunda Kelapa* (Di pelataran tengah obelisk Monas).
* **Hadiah**: Cap Paspor Budaya *Penyelamat Pusaka*, Rp 25.000.

#### Chapter 4: Konvoi Malam & Atraksi Air Mancur Bundaran HI
* **Tujuan**: Eksplorasi jalan raya Sudirman dan keindahan landmark Bundaran HI di malam hari.
* **Aksi**: Mengaktifkan mode malam `[T]`, menyalakan lampu tembak volumetrik Bajaj, dan meluncur ke selatan menuju Patung Selamat Datang `(x: 0, z: 95)`.
* **Puncak Misi**: Menyentuh tugu selamat datang memicu atraksi air mancur menari spektakuler dengan partikel kembang api emas menyala ke angkasa.
* **Hadiah**: Gelar Legenda Jakarta, Cap Paspor Budaya *Mahakarya Selamat Datang*, dan membuka Cat Bajaj Eksklusif *Batik Emas Garuda*!

---

## 4. Sistem Ekonomi & Toko Kustomisasi (In-Game Mod Shop)

Pemain dapat mengumpulkan total 25 Koin Garuda (masing-masing bernilai Rp 1.000) dan 3 Zamrud Khatulistiwa (masing-masing bernilai Rp 5.000) yang tersebar di dunia 3D. Saldo Rupiah dapat dibelanjakan di menu **Modifikasi & Bengkel Budaya**:

### A. Pilihan Cat Kendaraan Bajaj Oranye:
1. **Oranye Klasik Batavia** (Default / Gratis) — Tampilan legendaris angkutan kota Jakarta.
2. **Batik Emas Keraton** (Rp 15.000) — Corak emas keemasan elegan bermotif parang kencana.
3. **Cyberpunk Neon Cyan** (Rp 25.000) — Cat biru neon futuristik dengan pendaran malam hari.
4. **Merah-Putih Kemerdekaan** (Rp 30.000) — Semangat dwi-warna nasional Indonesia.

### B. Kostum Karakter Roblox:
1. **Batik Pangeran & Peci Hitam** (Default)
2. **Jawara Silat Betawi** — Setelan pangsi hitam dengan sabuk hijau khas si Pitung.
3. **Kostum Festival Ondel-Ondel** — Mahkota bunga kelapa kembang goyang ceria.

---

## 5. Matriks Efek Suara Tambahan (Enhanced Sound Design)

| Event / Aksi | Karakteristik Audio Sintetis Web Audio API |
| :--- | :--- |
| **Ambil Koin Garuda** | Dua nada arpeggio tinggi nada pentatonik ceria ($987\text{ Hz} \to 1318\text{ Hz}$) |
| **Trampolin Pelompat** | Glissando nada rendah ke tinggi bergaya kartun *"BOING!"* ($140\text{ Hz} \to 520\text{ Hz}$) |
| **Nitro Speed Boost** | Desis hembusan udara frekuensi tinggi (*white noise filter sweep*) |
| **Dialog NPC [E]** | Suara ketukan blip ramah beruntun ($440\text{ Hz} \times 3$) |
| **Selesai Checkpoint** | Nada kord mayor kemenangaan ($523\text{ Hz} + 659\text{ Hz}$) |
| **Tabrakan Pertama (Crash)** | Dentuman benturan logam kotak suara persegi ($95\text{ Hz} \to 30\text{ Hz}$), hanya berbunyi 1 kali |
| **Gesekan Ban / Selip Roda (Tire Slip)** | Suara decitan karet ban berputar cepat terhadap aspal/batang pohon ($680\text{ Hz} \to 520\text{ Hz}$) menggantikan suara tabrakan saat menekan gas terus menerus (Anti-Glitch) |

---

## 6. Integrasi Model 3D Online Asli KayKit & Bajaj Realistis

### A. 32 File Aset 3D Online KayKit (Unduh Lokal Supercepat < 1 MB)
Aset 3D resmi dari repositori CC0 KayKit diintegrasikan langsung melalui Three.js `GLTFLoader` dari folder lokal `frontend/public/assets/models/kaykit/`:
1. **8 Bangunan Kota Modular**: `building_A.gltf` s/d `building_H.gltf` yang dipasang pada 24 lokasi pencakar langit lingkar kota.
2. **Properti Jalanan & Rooftop**:
   - `watertower.gltf` dipasang di atap gedung tinggi.
   - `trafficlight_A.gltf` dipasang pada 4 persimpangan jalan Medan Merdeka.
   - `firehydrant.gltf` & `dumpster.gltf` dipasang di sepanjang trotoar dan area warung makan.
3. **Kendaraan Kota Realistis Ber-Collider Solid**:
   - `car_taxi.gltf` (Taksi Biru Batavia di Warung Lenggang & Bundaran HI).
   - `car_police.gltf` (Mobil Patroli Polda Metro Jaya di gerbang Monas berlampu suar darurat).
   - `car_sedan.gltf` & `car_hatchback.gltf` (Mobil sedan eksekutif & hatchback di sepanjang jalan).
4. **Pohon & Alam KayKit Nature**:
   - `tree_single_A.gltf`, `tree_single_B.gltf`, `trees_A_large.gltf`, `trees_B_large.gltf`, dan `rock_single_A.gltf` yang menghiasi taman Monas.

### B. Desain 3D Kendaraan Bajaj BBG Jakarta yang Ultra-Realistis
Model Bajaj dirombak total menjadi model 3D representatif berdetail tinggi:
- **Hidung Aerodinamis**: Moncong depan melengkung khas Bajaj dengan kisi-kisi udara bergaris krom dan lencana logo Bajaj.
- **Kokpit Pengemudi**: Stang motor krom dengan grip karet hitam, kolom setir berpegas, dan cluster spidometer bercahaya.
- **Kaca & Spion**: Kaca depan transparan dengan frame vinil hitam dan bilah wiper, serta sepasang spion krom ganda.
- **Kabin Penumpang**: Pintu samping berpotongan terbuka khas Bajaj, tirai kanvas pelindung hujan yang tergulung rapi, dan bangku penumpang empuk berbalut motif batik Betawi.
- **Roda & Ban Berpola**: Tiga roda dengan ban karet tebal beralur tapak, velg krom dengan baut 4 titik dan dop tengah.
- **Bemper & Perlengkapan**: Bemper tabung krom depan dan bemper belakang, pelat nomor polisi resmi Jakarta "B 1945 JKT", serta ban serep terpasang di buritan.
- **Lampu & Knalpot**: Lampu depan bulat krom bertekstur kaca, lampu sein kuning amber, lampu rem merah berpendar, dan knalpot krom dengan pelindung panas.
- **Kustomisasi Real-Time**: Seluruh panel bodi Bajaj otomatis bersinkronisasi dengan opsi warna cat di Bengkel Modifikasi `[B]`.

### C. Logika Fisika & Audio Anti-Glitch Tabrakan
- **Penyelesaian Masalah**: Sebelumnya, menekan gas [W] terus menerus saat membentur pohon memicu perulangan suara benturan `crash` setiap frame (mirip error glitch).
- **Logika Baru**:
  1. Benturan pertama berkecepatan tinggi memicu suara benturan logam `crash`, getaran kamera, dan pantulan lembut tepat 1 kali.
  2. Saat kendaraan tetap menyentuh rintangan dan pemain menahan tombol gas [W], kecepatan ditahan pada 0.0, getaran kamera dimatikan, dan suara benturan **otomatis dibungkam**.
  3. Sebagai gantinya, game memutar suara decitan ban selip (`tire_slip`) secara realistis, memutar roda belakang secara visual, dan memunculkan partikel asap debu gesekan ban.
  4. Ketika pemain menekan tombol mundur [S] atau melepas gas, status tabrakan langsung di-reset sehingga pemain dapat mundur dan bermanuver kembali dengan mulus tanpa hambatan.

---

## 7. Ringkasan Kesimpulan

Dengan mengadopsi prinsip desain KayKit (Forest, City Builder Bits, Platformer) yang direplikasi secara cerdas menggunakan Three.js prosedural, aplikasi ini menghadirkan pengalaman bermain yang sangat kaya, mulus tanpa loading, serta mendidik dengan nilai-nilai sejarah dan kebudayaan Jakarta yang autentik.
