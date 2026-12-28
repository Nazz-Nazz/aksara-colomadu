const periodLabel = 'Periode IV · Desember 2026 – Februari 2027';

export const site = {
  name: 'Aksara Colomadu',
  tagline: 'Berkarya Beraksara, Aksara Colomadu',
  greeting: 'Sugeng Rawuh, Sobat Aksara!',
  description:
    'Arsip hidup Aksara Colomadu — cerita, potensi, program kerja, dan dokumentasi KKN-PPM UGM di Desa Ngasem dan Desa Bolon. Jurnal dan arsip digital KKN-PPM UGM Periode IV di Desa Ngasem dan Desa Bolon, Colomadu, Karanganyar.',
  period: `KKN-PPM UGM · ${periodLabel}`,
  periodLabel,
  email: 'kknaksaracolomadu@gmail.com',
  instagram: 'https://www.instagram.com/aksara.colomadu/',
  instagramHandle: '@aksara.colomadu',
  tiktokHandle: '@aksara.colomadu',
};

export const nav = [
  { label: 'Beranda', href: '/' },
  { label: 'Profil Desa', href: '/kenali-desa/' },
  { label: 'Potensi', href: '/kenali-desa/#potensi' },
  { label: 'Artikel', href: '/tulisan/' },
  { label: 'Kegiatan', href: '/arsip/' },
  { label: 'Program Kerja', href: '/program-kerja/' },
  { label: 'Tentang', href: '/tentang/' },
];

export const logoPhilosophy = [
  {
    name: 'Cerobong Asap De Tjolomadoe',
    image: '/images/logo/elemen-cerobong.png',
    meaning: 'Berdiri tegak sebagai ikon sejarah kebanggaan Colomadu, cerobong asap De Tjolomadoe melambangkan pijakan identitas lokal serta semangat inovasi yang tetap menghormati akar budaya dan memori kolektif masyarakat Desa Ngasem.',
  },
  {
    name: 'Pancaran Matahari',
    image: '/images/logo/elemen-matahari.png',
    meaning: 'Melambangkan kehangatan, optimisme, dan energi penggerak kemandirian ekonomi desa. Elemen ini merepresentasikan harapan terbukanya ruang produktif melalui penguatan BUMDesa demi kesejahteraan merata bagi seluruh warga.',
  },
  {
    name: 'Cakrawala Sirkular',
    image: '/images/logo/elemen-cakrawala.png',
    meaning: 'Langit biru membentuk roda sirkular sebagai simbol pengelolaan sampah berkelanjutan. Garis melingkarnya mencerminkan siklus pemilahan hingga pemanfaatan kembali demi menciptakan ruang hidup dan lingkungan yang bersih dan lestari.',
  },
  {
    name: 'Kuncup Bunga Asam Jawa',
    image: '/images/logo/elemen-kuncup.png',
    meaning: 'Lengkungan merah muda terinspirasi dari kelopak bunga asam jawa yang mulai mekar. Melambangkan potensi lokal Desa Ngasem yang baru ditemukan dan dirawat agar tumbuh memberi manfaat luas.',
  },
  {
    name: 'Kontur Hijau',
    image: '/images/logo/elemen-kontur.png',
    meaning: 'Menyerupai siluet gunung sebagai lambang fondasi alam serta ketangguhan sosial masyarakat. Bentuknya yang kokoh menopang seluruh elemen mencerminkan pertumbuhan bertahap menuju kemandirian desa melalui partisipasi aktif seluruh warganya.',
  },
];

export const pillars = [
  'Penggalian Potensi Desa',
  'Pengembangan BUMDesa',
  'Pengelolaan Sampah',
] as const;

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export const potensi = [
  { no: '01', label: 'Sawah & Air', judul: 'Sawah & Air', teks: 'Bentang dataran rendah Colomadu bertumpu pada hamparan sawah produktif dan tata kelola saluran irigasi yang menjaga siklus tanam warga sepanjang tahun.', tautan: 'Telusuri ruang agraris', href: '/kenali-desa/#potensi' },
  { no: '02', label: 'Pertanian & UMKM', judul: 'Pertanian & UMKM', teks: 'Selain pangan pokok, ekonomi warga digerakkan oleh peternakan ayam petelur skala desa serta usaha pengolahan pangan dan kerajinan rumah tangga.', tautan: 'Lihat aktivitas ekonomi', href: '/kenali-desa/#potensi' },
  { no: '03', label: 'Warisan & Budaya', judul: 'Warisan & Budaya', teks: 'Tradisi selamatan dan Besik desa terus dirawat bersama warga, beriringan dengan konteks sejarah kawasan di sekitar bekas pabrik gula De Tjolomadoe.', tautan: 'Pelajari jejak budaya', href: '/kenali-desa/#potensi' },
];

export const perjalananMinggu = [
  { minggu: 1, judul: 'Adaptasi dan Pengenalan Lingkungan', teks: 'Tahap awal mengenal batas wilayah dusun, bertemu perangkat desa, dan memahami kebiasaan sehari-hari warga di Desa Ngasem dan Desa Bolon.' },
  { minggu: 2, judul: 'Mengenal Masyarakat dan Potensi Desa', teks: 'Mendatangi pelaku usaha kecil, peternak, dan petani setempat untuk mencatat cerita kerja dan potensi ekonomi lokal.' },
  { minggu: 3, judul: 'Memulai Program Kolaborasi', teks: 'Menjalankan kegiatan pendampingan belajar bersama anak-anak serta kerja lapangan di kawasan pertanian.' },
  { minggu: 4, judul: 'Pelaksanaan Program Kerja', teks: 'Menyelenggarakan sesi edukasi dan penyusunan dokumentasi digital bersama perwakilan warga kedua desa.' },
  { minggu: 5, judul: 'Evaluasi dan Keberlanjutan', teks: 'Meninjau kembali seluruh rangkaian catatan kegiatan serta menyerahkan pengelolaan arsip situs kepada pihak desa.' },
];
