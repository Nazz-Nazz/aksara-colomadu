# Template Konten Website Aksara Colomadu

Siap pakai sambil menunggu hasil desain Stitch. Tujuannya: begitu desain jadi, isi website tinggal dimasukkan sebagai file Markdown/data, tanpa copy-paste halaman HTML tiap artikel baru. Semua contoh di bawah adalah placeholder — jangan terbitkan angka/nama desa yang belum diverifikasi.

## Struktur folder yang disarankan (Astro)

```text
aksara-colomadu/
  src/
    content/
      artikel/          # 1 file .md = 1 artikel
      proker/           # 1 file .md = 1 proker
      arsip/            # 1 file .md = 1 kegiatan
      desa/             # ngasem.md, bolon.md
    components/         # Navbar, Footer, KartuArtikel, KartuProker, FilterChip
    layouts/            # LayoutUtama, LayoutArtikel
    pages/              # index, kenali-desa, tulisan, program-kerja, arsip, tentang
  public/
    images/
      artikel/  proker/  arsip/  desa/  tim/
```

Aturan nama file: huruf kecil, pakai tanda hubung, tanpa spasi.
Contoh: `artikel/besik-desa-gunungan.md`, `arsip/2026-12-28-survei-bumdesa.md`,
`images/arsip/2026-12-28-survei-bumdesa-01.jpg`.

## 1) Template artikel — salin, isi, simpan sebagai .md

```markdown
---
judul: "[Judul artikel]"
ringkasan: "[1-2 kalimat, maksimal 160 karakter, untuk kartu di beranda]"
penulis: "[Nama penulis]"
jurusan: "[Jurusan]"
subunit: "[Sub Unit 1/2/3]"
kategori: "Cerita Desa"   # Cerita Desa | Potensi & BUMDesa | Lingkungan & Sampah | Edukasi Warga | Refleksi KKN
desa: "Ngasem"            # Ngasem | Bolon | Colomadu
tanggal: 2026-12-28
fotoSampul: "/images/artikel/[nama-file].jpg"
keteranganFoto: "[Siapa/apa di foto, kapan, izin dari siapa]"
prokerTerkait: "[slug-proker, kosongkan kalau tidak ada]"
status: "draf"            # draf | siap-terbit
---

Paragraf pembuka: satu adegan konkret dulu (tempat, orang, momen), baru konteksnya.

## Subjudul pertama

Isi. Satu paragraf = satu gagasan. Nama orang/dusun/angka wajib dari sumber nyata,
bukan perkiraan. Kutipan warga tulis apa adanya dan sebutkan namanya hanya kalau diizinkan.

> Kutipan penting bisa ditonjolkan seperti ini.

## Penutup

Apa yang berubah / apa yang masih jadi pekerjaan rumah. Tutup dengan satu kalimat
yang menghubungkan ke proker atau desa terkait.
```

## 2) Template proker

```markdown
---
judul: "[Nama proker]"
ringkasan: "[1 kalimat untuk kartu katalog]"
penanggungJawab: "[Nama]"
klaster: "[Saintek/Soshum/Agro/Medika]"
jenis: "Pokok Tema"       # Pokok Tema | Pokok Non-Tema | Bantu
pilar: "[Penggalian Potensi Desa | Pengembangan BUMDesa | Pengelolaan Sampah | -]"
desa: "Ngasem"
status: "Berjalan"        # Direncanakan | Berjalan | Selesai
fotoSampul: "/images/proker/[nama-file].jpg"
---

## Latar belakang
Masalah/potensi apa yang dijawab proker ini (data awal dari observasi/wawancara).

## Kegiatan
Langkah-langkah yang benar-benar dilakukan, urut waktu.

## Hasil
Output terukur: jumlah peserta, produk jadi, tautan dokumen. Angka hanya yang tercatat.

## Dokumentasi
Foto-foto kegiatan + keterangan dan izin.
```

## 3) Template arsip kegiatan

```markdown
---
judul: "[Nama kegiatan]"
tanggal: 2026-12-28
mingguKe: 2               # 1-7
desa: "Bolon"
kategori: "[Survei | Sosialisasi | Pelatihan | Gotong Royong | Lainnya]"
foto: "/images/arsip/[nama-file].jpg"
keteranganFoto: "[...]"
prokerTerkait: "[slug-proker]"
artikelTerkait: "[slug-artikel]"
---

2-4 kalimat: apa yang dilakukan, siapa yang hadir, hasil/kelanjutannya.
```

## Checklist sebelum terbit (editor, 2 menit per artikel)

- [ ] Judul dan ringkasan tidak menjanjikan hal yang tidak ada di isi
- [ ] Semua angka (produksi, harga, jumlah warga/peserta) punya sumber tercatat
- [ ] Nama warga hanya muncul kalau yang bersangkutan mengizinkan
- [ ] Foto: ada izin, keterangan foto terisi, wajah anak hanya kalau ada izin orang tua/guru
- [ ] Tidak ada data pribadi: nomor HP, NIK, alamat rumah persis, data kesehatan anak
- [ ] Kategori, desa, dan proker terkait sudah diisi supaya filter katalog bekerja
- [ ] Status diubah dari `draf` ke `siap-terbit` hanya setelah checklist ini lolos

## Yang bisa diminta ke teman-teman mulai sekarang

Supaya website tidak kosong saat launching, tiap penanggung jawab proker cukup
mengirim: 1 foto sampul landscape, ringkasan 1 kalimat, dan status prokernya.
Penulis artikel mengirim file mengikuti template nomor 1 di atas. Sisanya
(arsip mingguan) bisa diisi berjalan dari dokumentasi yang sudah ada.
