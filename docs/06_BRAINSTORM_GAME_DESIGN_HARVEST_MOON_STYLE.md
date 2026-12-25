# 📜 BRAINSTORMING GAME DESIGN & MVP BLUEPRINT: "KELANA PUSAKA NUSANTARA"
## Standar Visual & UX: Modern 2D Pixel RPG (Harvest Moon / Stardew Valley / Sea of Stars Style)

> **Konteks Proyek**: BudayaGo.id — Hackathon Kebudayaan Digital RI (Kementerian Kebudayaan)  
> **Modul**: Interactive Web Cultural Adventure Game (Case Study: "Ekspedisi Pusaka Monas DKI Jakarta")  
> **Target Kualitas**: Menjadi game web budaya interaktif paling *polished*, imersif, dan edukatif di Indonesia yang layak meraih **Juara 1 Nasional**.

---

## 1. Analisis Kritis Masalah Visual & UX Saat Ini (Evaluasi Jujur)

Berdasarkan pengujian langsung dan *feedback* pengguna, terdapat beberapa titik lemah krusial yang membuat game masih terasa seperti "proyek AI awal" dan belum mencapai level kematangan game indie komersial:

| Elemen | Kondisi Saat Ini (Kekurangan) | Visi Target (Harvest Moon / Modern RPG) |
| :--- | :--- | :--- |
| **Tipografi** | Font terasa kaku; penggunaan font 8-bit (*Press Start 2P*) pada ukuran kecil membuat teks bergerigi, sulit dibaca, dan berantakan. | Mengadopsi sistem tipografi modern RPG (seperti *Sea of Stars* atau *Dave the Diver*): Font sans-serif modern berbobot mantap (*Plus Jakarta Sans* 15-18px) untuk narasi & dialog panjang, didukung font aksen tematik (*Silkscreen* / *Cinzel*) untuk judul & badge status. |
| **Asset Harta Karun** | Kotak kaca dan hadiah hanya berupa balok warna prosedural atau emoji statis; tidak ada peti harta karun fisik yang menarik. | Peti harta karun kayu jati antik berikat pita kuningan (*Antique Teakwood Chest*): ada status tertutup (*closed*), bergetar saat didekati, animasi membuka (*open*), serta *fanfare burst* partikel emas dan cahaya saat dibuka! |
| **Karpet Interior Museum** | Hanya berupa balok merah polos dengan garis tipis, terkesan seperti pita plastik di lantai. | Karpet permadani seremonial bermotif tradisional (Batik Parang Kencana / Songket Tenun) dengan rumbai emas (*golden tassels*) di tepiannya, menyatu anggun di atas marmer pualam reflektif. |
| **Naskah Proklamasi** | Teks digital biasa di dalam kotak biru datar; terasa seperti membaca dokumen Word biasa. | Asset naskah kuno berupa kertas perkamen/serat lapuk (*aged parchment*) dengan tekstur serat kertas riil, lipatan usia, stempel merah Kementerian, dan naskah tulisan tangan Bung Karno / ketikan Sayuti Melik yang terbaca megah dan otentik. |
| **Puncak Monas (115m - 132m)** | Masih sepi, monoton, dan hanya menampilkan tiang obelisk sederhana tanpa kesan ketinggian. | **Mode Panorama 360° Kota Jakarta**: Fitur interaktif teropong koin (*brass binocular viewing mode*) di mana pemain bisa mengamati skyline Jakarta (Bundaran HI, Istiqlal, Katedral, Gambir, Teluk Jakarta), hembusan angin ketinggian, dan Lidah Api Emas 50-kg dengan shader percikan api dinamis. |
| **Layout & Jendela Game** | Sempat terkurung dalam kotak bordered kecil dengan scrollbar di bawah. | **Full Screen Imersif Borderless** dengan sistem HUD terapung elegan di pojok layar, tanpa ada satupun scrollbar horizontal yang merusak pemandangan. |

---

## 2. Pilar Desain Game (The 4 Core Pillars)

```mermaid
flowchart TD
    A["Pilar Game BudayaGo: Kelana Pusaka"] --> B["1. Visual Nostalgia Modern<br/>(16-Bit Pixel Art + Dynamic 2D Lighting)"]
    A --> C["2. UX Ergonomis & Zero Friction<br/>(One-Touch Controls, Clean HUD, No Clutter)"]
    A --> D["3. Storytelling Budaya Otentik<br/>(Dialek Betawi Hangat, Fakta Sejarah Nyata)"]
    A --> E["4. Reward Loop Adiktif<br/>(Koleksi Pusaka, Cap Paspor, Mode Panorama)"]
```

### Pilar 1: Visual Nostalgia Modern (Neoclassical Pixel Art)
- Bukan grafis 8-bit kasar, melainkan **16-bit / 32-bit hand-crafted pixel art** dengan palet warna natural (seperti *Stardew Valley* atau *Octopath Traveler*).
- Rumput memiliki tekstur helai mikro dan bunga chamomile liar, paving jalanan memiliki tekstur batu andesit dengan nat semen gelap, dan pepohonan berupa pohon beringin & trembesi tropis berdaun rimbun hijau tua alami.
- Pencahayaan dinamis 2D: lentera gerbang memancarkan pendar amber hangat, air mancur memiliki riak caustics berkilau, dan api emas Monas memancarkan partikel bara menyala ke langit.

### Pilar 2: UX Ergonomis & Zero Friction
- **Tampilan Penuh (Borderless Fullscreen)**: Game terasa menyatu dengan layar pengguna, menciptakan imersi seketika.
- **HUD Bebas Sampah Visual**: Menghapus tag nama mengambang permanen yang bertumpukan. Nama karakter dan perintah interaksi hanya muncul jika pemain berada dalam radius interaksi (*Proximity Contextual Prompt*).
- **Kantong Pusaka Sebagai Drawer Samping**: Mengganti baris item horizontal bawah yang memunculkan scrollbar jelek dengan **Ikon Ransel Pusaka (`🎒`)** di pojok kanan atas HUD, lengkap dengan *badge counter*. Sekali klik, jendela inventaris megah bergaya RPG terbuka.

### Pilar 3: Storytelling & Kehangatan Budaya Lokal
- Dialog karakter tidak kaku seperti robot ensiklopedia, melainkan menggunakan dialek lokal yang ramah dan bersahaja (misal: logat Betawi Bang Jampang dan Mpok Siti: *"Assalamu'alaikum tong! Cicipin dulu nih kerak telor pulen gurih..."*).
- Fakta sejarah diintegrasikan secara organik sebagai bagian dari petualangan, bukan hafalan membosankan.

### Pilar 4: Game Loop & Reward Berkualitas
- **Alur Misi 5 Tahap Monas**:
  1. *Gerbang Selatan*: Masuk ke pelataran, kenali sejarah kereta Delman Batavia dari Pak Somad.
  2. *Sentra Kuliner Lenggang Jakarta*: Beli Kerak Telor & Es Selendang Mayang dari Bang Udin & Mpok Siti; dapatkan Tiket Masuk Resmi Cawan Monas.
  3. *Taman Rusa & Kolam*: Beri makan Rusa Totol dan nikmati riak kolam air mancur pesona Monas.
  4. *Lorong Bawah Tanah & Museum Cawan*: Masuki lorong bawah tanah yang sejuk, telusuri 51 Vitrin Diorama 3D Sejarah Nasional, buka Peti Pusaka Kemerdekaan, dan amati Naskah Asli Proklamasi 1945 di Ruang Kemerdekaan.
  5. *Lift Cepat Menuju Pelataran Puncak 115m*: Meluncur naik lift ke puncak, buka Mode Panorama Jakarta 360°, dan peroleh Cap Emas Paspor Monas Merdeka.

---

## 3. Detail Solusi untuk 5 Masukan Kritis Pengguna

### A. Rombak Total Aset Peti Harta Karun (Treasure Chest System)
- **Problem**: Hadiah hanya berupa teks atau emoji biasa tanpa kepuasan visual membongkar harta karun.
- **Solusi**:
  1. Letakkan sebuah **Peti Kayu Pusaka Jati Kuno** di sudut Ruang Kemerdekaan dekat Diorama Majapahit.
  2. Status tertutup: Peti kayu jati dengan ornamen pelat kuningan dan gembok emas berukir sulur Jawa.
  3. Indikator kedekatan: Saat pemain mendekat, muncul pendaran cahaya keemasan lembut (*pulsing aura*) dengan bunyi denting lonceng halus (*sparkle sound*).
  4. Animasi Membuka: Tekan `[SPASI]`, peti memantul sedikit (*bounce*), tutup peti terangkat terbuka, memancarkan seberkas sinar emas vertikal, diiringi audio fanfare kemenangan chiptune, dan item pusaka melayang keluar (*floating item preview*).

### B. Karpet Permadani Seremonial Mewah (Royal Batik/Songket Runner)
- **Problem**: Karpet merah saat ini hanya berupa balok merah polos dengan garis kuning tipis yang terkesan plastik.
- **Solusi**:
  1. Terapkan tekstur permadani tenun dengan warna dasar *Imperial Crimson* (`#881337`).
  2. Tepian karpet dihiasi lis renda emas berumbai (*golden fringe tassels*) yang dibuat dengan pola pixel art repetitive.
  3. Di sepanjang bentangan tengah karpet, gambar motif geometris **Batik Parang Kencana** atau **Pucuk Rebung** dengan tinta emas transparan (`rgba(245, 158, 11, 0.25)`).
  4. Karpet memantulkan bayangan lembut di atas marmer gelap sekitarnya, mempertegas kesan ruangan kenegaraan yang agung dan sakral.

### C. Naskah Asli Proklamasi 1945: Tampilan Perkamen Kuno Riil
- **Problem**: Saat mengamati naskah proklamasi, yang muncul hanya modal teks biasa, kehilangan rasa sakral sejarah kemerdekaan.
- **Solusi**:
  1. Buat kanvas/asset grafis **Kertas Perkamen Kuno Bertekstur Serat Lapuk**:
     - Warna dasar kertas kuning gading tua (*aged sepia parchment* `#FDF6E2` dengan noda usia `#E2CE9C` di tepian).
     - Sudut kertas sedikit melengkung dan bergerigi alami bekas lipatan bersejarah tahun 1945.
     - Stempel tinta merah kepresidenan di pojok kanan bawah.
  2. Di atas perkamen, render naskah teks otentik dengan dua tab pilihan:
     - **Tab 1: Naskah Tulisan Tangan Otentik Bung Karno** (Klad 17 Agustus 1945 jam 03.00 pagi di rumah Laksamana Maeda).
     - **Tab 2: Naskah Ketikan Otentik Sayuti Melik** (Naskah Otentik dengan ejaan Republik *"Djakarta, hari 17 boelan 8 tahoen 05"*).
  3. Pemain dapat memperbesar (*zoom*), menggeser, dan mendengarkan rekaman audio orisinal suara Bung Karno membacakan teks Proklamasi dengan gaung kemerdekaan!

### D. Puncak Monas 115m: Mode Pemandangan Panorama 360° Kota Jakarta
- **Problem**: Tampilan puncak Monas saat ini terasa statis dan monoton, hanya ada langit dan balok abu-abu sederhana.
- **Solusi**:
  1. **Interaksi Teropong Koin (*Observation Telescope*)**:
     - Di pelataran puncak, tempatkan 4 teropong kuningan di sisi Utara, Selatan, Timur, dan Barat.
     - Saat pemain berinteraksi dengan teropong (`[E] Teropong Pemandangan`), game beralih ke **"Mode Teropong Panorama Jakarta"** dengan lensa sirkular retro (*circular vignette lens effect*).
  2. **Landmark Kota Jakarta yang Dapat Dilihat**:
     - **Sisi Utara**: Laut Teluk Jakarta, Pelabuhan Tanjung Priok, dan perahu layar Pinisi tradisional berlayar di kejauhan.
     - **Sisi Timur**: Stasiun Gambir bernuansa kolonial, Masjid Istiqlal dengan kubah perak megah, dan Gereja Katedral dengan menara jarum neo-gotik berdampingan (simbol toleransi).
     - **Sisi Barat**: Museum Nasional (Gedung Gajah), gedung Mahkamah Konstitusi, dan deretan pepohonan rindang Jalan Medan Merdeka Barat.
     - **Sisi Selatan**: Bundaran Hotel Indonesia dengan Patung Selamat Datang memancarkan air mancur menari di antara deretan gedung pencakar langit Thamrin-Sudirman.
  3. **Efek Atmosfer Ketinggian**:
     - Efek desau angin sejuk (*wind soundscape*).
     - Awan berarak transparan yang melintas di bawah pelataran.
     - Burung walet/gereja terbang melintas di kejauhan.
     - Lidah Api Kemerdekaan setinggi 17 meter berlapis 50 kg emas berkobar anggun di atas kepala pemain dengan percikan bunga api berkilauan (*ambient glowing embers*).

### E. Tipografi Bersih, Proporsional & Modern
- **Problem**: Font 8-bit (*Press Start 2P*) membuat teks panjang tidak terbaca dan berantakan.
- **Solusi**:
  1. Pisahkan hierarki font secara tegas:
     - **Display/Judul Epik**: Font retro elegan dengan kerning proporsional.
     - **Isi Dialog Narasi**: **`Plus Jakarta Sans`** dengan font size 15px - 17px, line height 1.6, bobot reguler ke medium warna `#F1F5F9` (putih lembut, tidak silau).
     - **Nama Pembicara**: `Plus Jakarta Sans` Bold 16px dengan warna emas cerah `#FBBF24` dan bayangan lembut.
     - **Peran Karakter**: Badge pill rounded dengan teks kapital bersih (misal: `PEMANDU MUSEUM`, `PENDEKAR BETAWI`).
  2. **Kotak Dialog Bergaya Harvest Moon / Stardew Valley**:
     - Background kotak kayu jati gelap bertekstur atau *glassmorphic slate* `#0B1528` dengan opasitas 95%.
     - Bingkai ganda keemasan dengan ukiran sudut klasik (*ornate corner brackets*).
     - Avatar potret karakter besar (72×72px) di sisi kiri dengan animasi mata berkedip / mulut berbicara saat teks berketik.
     - Tombol `[LANJUT ➜]` dengan animasi denyut lembut (*subtle pulsing hover*) dan feedback audio klik kayu halus.

---

## 4. Rangkuman Spesifikasi Teknis Pembaruan

| Komponen File | Target Perubahan |
| :--- | :--- |
| `frontend/src/components/MonasAdventureGame.tsx` | - Tambah State `isTelescopeMode` & modal panorama Jakarta 360°.<br/>- Tambah State `showTreasureChest` dengan animasi buka peti emas.<br/>- Perbaiki render `indoor_cawan` dengan permadani songket batik berumbai emas.<br/>- Ganti modal naskah proklamasi menjadi perkamen kuno otentik.<br/>- Hapus seluruh scrollbar bawah; jadikan inventaris modal drawer elegan via tombol `🎒`. |
| `frontend/public/game/assets/` | - Tambahkan asset peti harta karun (`chest_closed.png`, `chest_open.png`, `treasure_glow.png`).<br/>- Tambahkan asset tekstur kertas naskah kuno proklamasi (`parchment_proklamasi.png`).<br/>- Tambahkan asset visual panorama landmark Jakarta (`jakarta_skyline_panorama.png`). |
| `docs/PROGRESS.md` | - Catat progres lengkap, daftar isu yang tuntas diatasi, dan roadmap berikutnya. |
