# Aksara Colomadu

Website KKN-PPM UGM Periode IV — Desa Ngasem dan Desa Bolon, Kecamatan Colomadu, Kabupaten Karanganyar. Desember 2026 – Februari 2027.

Isi website: perkenalan desa, artikel karya mahasiswa KKN, katalog program kerja, dan arsip kegiatan. Arah desainnya Editorial Journal — jurnal desa editorial yang tenang: headline serif di atas foto ber-caption, kertas hangat, hairline, metadata artikel, kegiatan bertanggal, katalog program bermetadata. Bukan landing page startup, bukan portal pemerintah.

**28 Desember 2026:** desain diganti total mengikuti ekspor Stitch `stitch_aksara_colomadu_editorial_journal.zip` (16 layar desktop+mobile) atas pilihan pemilik project, setelah audit perbandingan (desain baru 9,0 vs desain sebelumnya 8,9). Logo resmi, filosofi logo, foto tim asli, konten Markdown, dan foto berlisensi dipertahankan; foto AI ekspor tidak dipakai. Desain sebelumnya dibackup di `_backup-sebelum-editorial-2026-12-28/` (tidak ikut git). Perubahan ini belum di-commit/push/deploy sampai pemilik project memerintahkan.

## Menjalankan di laptop

Butuh Node.js 22.22 atau lebih baru.

```powershell
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal, biasanya `http://localhost:4321`.

Perintah lain:

```powershell
npm run build    # membuat folder dist/ untuk diterbitkan
npm run preview  # melihat hasil build secara lokal
```

## Menambah isi

Semua isi ditulis sebagai file Markdown. Satu file = satu artikel/proker/kegiatan.

| Isi | Folder |
| --- | --- |
| Artikel | `src/content/artikel/` |
| Program kerja | `src/content/proker/` |
| Arsip kegiatan | `src/content/arsip/` |
| Profil desa | `src/content/desa/` |
| Foto | `public/images/` |

Salin file contoh yang sudah ada, ganti isinya, simpan dengan nama huruf kecil memakai tanda hubung. Contoh: `src/content/artikel/besik-desa-gunungan.md`.

Template lengkap dan checklist sebelum terbit ada di `docs/template-konten.md`.

Aturan penting:

- Jangan menerbitkan angka, nama, atau jadwal yang belum terverifikasi.
- Nama dan foto warga hanya dimuat kalau yang bersangkutan mengizinkan.
- Artikel berstatus `draf` tidak tampil di website. Ubah menjadi `siap-terbit` setelah diperiksa editor.

## Struktur proyek

```text
src/
  components/   potongan tampilan yang dipakai berulang
  content/      artikel, proker, arsip, desa (Markdown)
  data/         nama situs, menu, kontak, filosofi logo
  layouts/      kerangka halaman
  pages/        alamat halaman website
  styles/       CSS global
public/
  images/       foto dokumentasi
docs/
  template-konten.md
```

## Menerbitkan ke Cloudflare Pages

Target alamat: `aksara-colomadu.pages.dev` (ketersediaan nama dicek saat project dibuat).

Pengaturan build di Cloudflare Pages:

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Deploy command: `npx wrangler pages deploy dist --project-name=aksara-colomadu`
- Node version: 22

Setelah repo GitHub disambungkan, setiap push ke branch utama akan otomatis diterbitkan.

## Kontak

- Email: KKNAksaraColomadu@gmail.com
- Instagram/TikTok: @aksara.colomadu

## Paket adaptasi desain (28 Desember 2026)
Beranda memakai tab Potensi 4 kategori yang aksesibel (klik + tombol panah
keyboard; tanpa JavaScript semua panel tampil). Profil Desa memakai baris
belah foto-teks untuk Potensi A/B/C. Seluruh situs memakai animasi masuk
halus sekali jalan yang mati otomatis pada `prefers-reduced-motion`.
