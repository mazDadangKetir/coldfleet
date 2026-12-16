# Cover Gumroad ColdFleet — Instruksi Unggah

Disiapkan Dadang, 16 Desember 2026, dari demo versi `main` terbaru.
Perbaikan demo sudah tergabung semua: **PR #1** (realisme demo) dan
**PR #2** (rute koridor tol di peta dashboard + undulasi grafik suhu,
tergabung 16 Desember 2026 pukul 06:53 WIB). Cover dan tangkapan
dashboard di folder ini sudah disegarkan dari `main` pasca-PR #2.

## File di folder ini

- `cover-coldfleet.png` — cover utama baru pasca-PR #2, 1280×720.
  Peta dashboard menampilkan garis rute koridor tol dan grafik suhu
  berundulasi jelas; legenda grafik utuh, tidak ada teks terpotong.
- `shots/` — tangkapan layar pendukung:
  - `coldfleet-index.png` — dashboard telemetri **baru pasca-PR #2**
    (1600×1000).
  - `coldfleet-fleet-tracking.png`, `coldfleet-tracking-portal.png`,
    `coldfleet-shipment-kanban.png` — versi sebelumnya (PR #1).
- `coldfleet-template-v2.zip` — ZIP produk v2 dari `main` terbaru,
  siap unggah (19.033 byte). Isi: 4 halaman HTML, `assets/`,
  `Documentation/`, `README.md`, `LICENSE` (library dari CDN, tanpa
  build step; folder `gumroad/` tidak ikut).
- `video/` — video promo; rekamannya sudah versi PR #2, tidak perlu
  dibuat ulang.

## Langkah unggah ke Gumroad

1. Masuk ke Gumroad toko **aquascape4**, buka produk
   **ColdFleet — Cold-Chain Fleet Dashboard HTML Template**
   (https://aquascape4.gumroad.com/l/coldfleet-cold-chain-fleet-dashboard).
2. Ganti cover utama (thumbnail pertama) dengan `cover-coldfleet.png`
   yang baru. Cover sebelumnya dibuat sesaat sebelum PR #2 tergabung
   (peta belum ada garis rute) dan cover yang lebih lama lagi
   terpotong di bagian bawah; cover baru menampilkan dashboard utuh
   dengan pita judul di atas.
3. Bila carousel produk diperbarui, gunakan tangkapan layar di
   `shots/` sebagai gambar pendukung (urutan saran: dashboard →
   GPS Live Route → Tracking Portal → kanban e-PoD). Pastikan
   tangkapan dashboard yang dipakai adalah `coldfleet-index.png`
   versi pasca-PR #2.
4. Ganti ZIP produk dengan `coldfleet-template-v2.zip`. Catatan:
   repo `main` hanya berisi versi HTML statis; bila paket Gumroad
   lama menyertakan starter Node.js/SCSS di luar repo, pertahankan
   folder starter itu dan gabungkan ke ZIP v2 sebelum unggah (lihat
   `UPDATE-GUMROAD.md`).
5. Pastikan tautan live demo https://aquascapedepok.github.io/coldfleet/
   tampil menonjol di deskripsi produk.

Catatan: cover ini dibuat dari tangkapan layar demo asli (bukan
gambar AI). Branch `assets/gumroad-covers` hanya untuk aset; jangan
digabung ke `main`.

## Video promo

Folder `video/` berisi video promo portofolio ColdFleet dari rekaman
layar demo asli, narasi bahasa Indonesia, teks fitur di layar, brand
Havenara:

- `video/coldfleet-promo-vertikal.mp4` — 1080×1920, ±41 detik, untuk
  Threads, Instagram Reels, TikTok, dan portofolio Fastwork.
- `video/coldfleet-promo-lanskap.mp4` — 1920×1080, ±41 detik, untuk
  video produk Gumroad (bila didukung) dan lampiran proposal
  Fastwork.
- `video/naskah-video-promo-coldfleet.md` — naskah narasi per segmen.

Isi: dashboard telemetri → GPS Live Route koridor tol → portal
tracking → kanban e-PoD → penutup live demo. Rekaman dashboard di
video sudah menampilkan rute koridor tol dan undulasi grafik versi
PR #2, jadi video tidak perlu dibuat ulang. Tim kreator silakan
mengunggah video lanskap ke halaman produk Gumroad dan menyebarkan
versi vertikal ke media sosial Havenara.
