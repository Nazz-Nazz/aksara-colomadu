# Aksara Colomadu

Website KKN-PPM UGM Periode IV — Desa Ngasem dan Desa Bolon, Kecamatan Colomadu, Kabupaten Karanganyar. Desember 2026 – Februari 2027.

Isi website: perkenalan desa, artikel karya mahasiswa KKN, katalog program kerja, dan arsip kegiatan. Arah desainnya clean editorial — jurnal lapangan yang tenang, bukan landing page startup.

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
