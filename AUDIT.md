# Audit & Pergantian Desain — 28 Desember 2026

## Keputusan
Desain project ini diganti total mengikuti ekspor Stitch
`stitch_aksara_colomadu_editorial_journal.zip` (16 layar: 8 halaman ×
desktop+mobile) atas pilihan eksplisit pemilik project, setelah audit
perbandingan desain baru vs desain terbangun village-journal
(9,0 vs 8,9). Rekomendasi awal audit adalah curian terarah; pemilik
memilih ganti total dan pilihan itu dihormati.

## Yang diterapkan dari desain baru
Breadcrumb + "Jelajahi lebih jauh" di halaman dalam; hero sawah/irigasi
setinggi mata; Profil Desa dengan Ringkasan Data Terverifikasi, potensi
A/B/C, "Cerita dari desa"; Artikel dengan thumbnail baris, pencarian,
filter kategori, pagination; detail artikel dengan Informasi Catatan,
Cerita lainnya, prev/next; Kegiatan sebagai narasi perjalanan per
minggu + pita "Yang kami pelajari" + navigasi arsip; Program Kerja
dengan program unggulan berfoto, katalog bernomor bermetadata, filter
desa/status/kategori + pencarian; detail program dengan sidebar
Informasi Program, Di Balik Pelaksanaan, Catatan dan Pembelajaran,
Program Lainnya; Tentang "Merawat Cerita, Mengenal Desa" + 01/02/03 +
Apa yang Kami Rekam + Sebuah Catatan Kecil. Pola mobile satu kolom
mengikuti layar mobile desain baru.

## Yang dipertahankan (aset & konten nyata)
Logo resmi + favicon (bukan monogram AC), filosofi logo 5 elemen, foto
tim/DPL/Saintek/Soshum asli, konten Markdown artikel/proker/arsip/desa,
foto dokumentasi BUMDesa 27 Desember 2026 dan foto internet berlisensi
berkredit (`docs/kredit-foto.md`, foto di `public/images/editorial/`).
Foto AI ekspor desain baru tidak dipakai dan tidak dikreditkan sebagai
dokumentasi. Pencarian/filter berfungsi, bukan visual saja. Konten belum
terverifikasi tetap berlabel [Contoh]/placeholder; tanggal contoh
Jul–Agu 2026 dari ekspor tidak disajikan sebagai fakta KKN.

## Backup & status rilis
Desain sebelumnya dibackup di `_backup-sebelum-editorial-2026-12-28/`
(src, public, docs, config; diabaikan git). Pergantian ini belum
di-commit, belum di-push, belum di-deploy — website live
aksara-colomadu.pages.dev tidak berubah sampai pemilik project push
sendiri.

## Paket adaptasi tiga situs — 28 Desember 2026
Atas pilihan pemilik project setelah audit Arrowtown, Onomi Village, dan
Alpbachtal, diterapkan versi terkendali yang tunduk ke desain editorial:
(1) Arrowtown — gerak scroll fade+rise sekali jalan (±14px, 550ms) untuk
seksi/elemen utama, tanpa parallax/pinning/ticker/animasi berulang;
menghormati prefers-reduced-motion dan konten tetap tampil tanpa JS;
detail artikel hanya fade foto. (2) Onomi — split-row contained 55:45
bergantian sisi untuk Potensi A/B/C di Profil Desa (maksimal satu rangkaian
3 baris), caption+kredit dan metadata dipertahankan, CTA rata kiri.
(3) Alpbachtal — seksi Potensi Beranda menjadi tab aksesibel 4 kategori
(Sawah & Air, Pertanian & UMKM, Warisan & Budaya, Lingkungan) menggantikan
kolom 01/02/03; lingkaran aksen di belakang tab aktif tanpa menutupi huruf,
tanpa teks di atas foto, tanpa judul emas pucat raksasa; mobile chip geser.
Belum commit/push/deploy.
