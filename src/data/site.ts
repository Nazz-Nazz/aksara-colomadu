export const site = {
  name: 'Aksara Colomadu',
  tagline: 'Berkarya Beraksara, Aksara Colomadu',
  greeting: 'Sugeng Rawuh, Sobat Aksara!',
  description:
    'Arsip hidup Aksara Colomadu — cerita, potensi, program kerja, dan dokumentasi KKN-PPM UGM di Desa Ngasem dan Desa Bolon. Jurnal dan arsip digital KKN-PPM UGM Periode IV di Desa Ngasem dan Desa Bolon, Colomadu, Karanganyar.',
  period: 'KKN-PPM UGM · Periode IV · Desember 2026 – Februari 2027',
  email: 'KKNAksaraColomadu@gmail.com',
  instagram: 'https://www.instagram.com/aksara.colomadu/',
  instagramHandle: '@aksara.colomadu',
  tiktokHandle: '@aksara.colomadu',
};

export const nav = [
  { label: 'Beranda', href: '/' },
  { label: 'Kenali Desa', href: '/kenali-desa/' },
  { label: 'Tulisan', href: '/tulisan/' },
  { label: 'Program Kerja', href: '/program-kerja/' },
  { label: 'Arsip Kegiatan', href: '/arsip/' },
  { label: 'Tentang Aksara', href: '/tentang/' },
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
