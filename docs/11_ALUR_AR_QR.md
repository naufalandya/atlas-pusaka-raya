# 📱 Alur Kurasi AR via QR — Atlas Pusaka Nusantara

Dokumen ini menjelaskan bagaimana fitur **"Pindai QR → Artefak muncul di ruangan"** bekerja secara nyata (bukan mockup), bagaimana QR dibuat & disimpan di cache, dan apa yang perlu disiapkan saat deploy.

---

## 🧭 1. Gambaran Alur

```
Kartu artefak ──► tombol "Pindai AR" ──► Modal QR
                                            │  QR dibuat runtime dari domain aktif
                                            ▼
                               https://<domain>/#/ar?a=keris_pusaka&id=…&n=…&p=…
                                            │  dipindai kamera ponsel
                                            ▼
                                   Halaman AR layar penuh
                                            │
                        ┌───────────────────┼────────────────────┐
                        ▼                   ▼                    ▼
                  WebXR (Android)    Kamera + Giroskop        Mode 3D
                  hit-test lantai     (iOS/Safari dll)      (tanpa kamera)
```

Satu geometri prosedural dipakai bersama oleh Studio 3D (desktop) dan AR (ponsel):
`frontend/src/lib/artifactModels.ts`.

---

## 🔗 2. Kenapa QR Dibuat di Runtime, Bukan Dibekukan ke Satu Domain

Ide awal "generate QR sekali lalu simpan" benar untuk **cache**, tapi tidak boleh untuk **domain**: QR yang dibekukan akan memuat alamat lama begitu proyek dipindah ke domain/preview URL lain, dan hasil pindai jadi mati.

Solusi yang dipakai: **isi QR dihitung saat dibutuhkan, hasil gambarnya di-cache.**

| Lapis | Lokasi | Sifat |
|---|---|---|
| Cache memori | `Map` di `src/lib/qr.ts` | Instan selama sesi berjalan |
| Cache persisten | `localStorage` (`apn.qr.v1:*`) | Bertahan antar reload |
| Pra-bangun idle | `prewarmArQrCache()` di `App.tsx` | 40 artefak pertama dibuat saat browser idle, jadi modal langsung tampil |

Kunci cache adalah **URL final**. Begitu domain berubah (localhost → vercel → domain resmi), kuncinya ikut berubah dan QR baru dibuat otomatis — tidak ada QR basi.

**Urutan penentuan domain** (`getArBaseUrl()` di `src/lib/arLink.ts`):
1. Override manual yang disimpan di browser (untuk demo LAN/tunnel)
2. `VITE_PUBLIC_BASE_URL` (di-build saat deploy)
3. `window.location.origin` — otomatis benar di domain mana pun

---

## 🧩 3. Format Tautan AR

```
https://<domain>/#/ar?a=<artifact_type>&id=<id>&n=<nama>&p=<provinsi>
```

Memakai **hash route** (`/#/ar`) supaya berjalan di hosting statis apa pun (Vercel, Netlify, Cloudflare Pages, GitHub Pages) **tanpa aturan rewrite**. Router kecilnya ada di `src/main.tsx`; `a=` dipetakan ke model prosedural lewat `resolveArtifactType()` (menerima kunci pendek katalog seperti `keris`, `borobudur`, `gadang`, lalu jatuh ke kategori budaya bila kunci tidak dikenal).

---

## 🕶️ 4. Tiga Mode di Halaman AR (`src/components/ArExperience.tsx`)

| Mode | Kapan dipakai | Yang terjadi |
|---|---|---|
| **WebXR `immersive-ar`** | Android Chrome + ARCore | Hit-test permukaan nyata: cincin kuning mengikuti lantai/meja, ketuk untuk menanam artefak, artefak tetap diam saat ponsel digerakkan |
| **Kamera + giroskop** | iOS Safari & perangkat tanpa WebXR | Umpan kamera belakang jadi latar, artefak di-anchor 1,3 m di depan arah ponsel dan ikut sensor gerak |
| **3D penuh** | Tanpa kamera / HTTP non-localhost | Artefak tampil di latar gelap, tetap bisa diputar & di-zoom |

Kontrol: satu jari memutar, dua jari memperbesar, tombol `+ / − / Putar / Letak Ulang` di HUD.

---

## 🚀 5. Checklist Deploy (agar AR benar-benar menyala)

1. **Wajib HTTPS.** Browser hanya mengizinkan kamera & WebXR pada origin aman. Domain hasil deploy (Vercel/Netlify/Cloudflare) sudah HTTPS.
2. Build seperti biasa: `npm run build` di folder `frontend/`.
3. (Opsional) Kunci domain QR secara eksplisit:
   ```
   VITE_PUBLIC_BASE_URL=https://atlas-pusaka.vercel.app npm run build
   ```
   Tanpa variabel ini, QR tetap benar karena mengikuti origin halaman.
4. Tidak perlu konfigurasi rewrite/redirect — rutenya berbasis hash.

### Demo di laptop (sebelum deploy)
- QR yang berisi `localhost` **tidak bisa** dibuka ponsel. Modal mendeteksi ini dan menyediakan isian **"Atur Alamat Demo"** — isi IP LAN (`192.168.1.5:5177`) atau URL tunnel; QR langsung dibuat ulang ke alamat tersebut.
- Lewat IP LAN (HTTP), halaman tetap terbuka tetapi turun ke **mode 3D** karena kamera butuh HTTPS. Untuk AR penuh saat demo lokal, pakai tunnel HTTPS, mis. `cloudflared tunnel --url http://localhost:5177` atau `ngrok http 5177`.

---

## 🖨️ 6. QR Cetak / Pra-generasi Terjadwal

Untuk label museum, poster, atau booth pameran, QR bisa dibuat sebagai berkas statis (misal lewat cron harian):

```bash
cd frontend
npm run qr:build -- --base https://atlas-pusaka.vercel.app
```

- Sumber data: backend lokal (`http://localhost:8077/api/v1/provinces`); jika tidak aktif, dipakai daftar tipe artefak bawaan.
- Keluaran: `public/qr/<nama-artefak>--<id>.svg` + `public/qr/manifest.json` (berisi URL, tipe artefak, dan waktu generasi).
- Opsi: `--api <url>`, `--out <folder>`, atau env `QR_BASE_URL`.

> Catatan: berkas cetak ini **terikat** pada domain yang diberikan lewat `--base`. Jika domain berganti, jalankan ulang perintahnya. QR di dalam aplikasi tidak terpengaruh karena selalu mengikuti domain aktif.

---

## 🗂️ 7. Berkas Terkait

| Berkas | Peran |
|---|---|
| `src/lib/qr.ts` | Encoder QR + dua lapis cache |
| `src/lib/arLink.ts` | Penentuan domain, pembuatan/pembacaan URL AR, diagnosis jangkauan ponsel |
| `src/lib/artifactModels.ts` | Geometri prosedural + pemetaan kunci aset → model |
| `src/components/QrSymbol.tsx` | Render QR sebagai SVG (mata finder beraksen amber) |
| `src/components/ArScanModal.tsx` | Modal QR + panduan + diagnosis localhost/HTTPS |
| `src/components/ArExperience.tsx` | Halaman AR layar penuh (WebXR / kamera / 3D) |
| `src/main.tsx` | Router hash `#/ar` |
| `scripts/generate-qr.mjs` | Pra-generasi QR statis untuk cetak |
