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
    name: 'Cerobong De Tjolomadoe',
    meaning: 'Identitas sejarah Colomadu.',
  },
  {
    name: 'Pancaran Matahari',
    meaning: 'Optimisme ekonomi warga.',
  },
  {
    name: 'Cakrawala Sirkular',
    meaning: 'Pengelolaan sampah yang berkelanjutan.',
  },
  {
    name: 'Kuncup Bunga Asam Jawa',
    meaning: 'Potensi lokal yang sedang tumbuh.',
  },
  {
    name: 'Kontur Hijau',
    meaning: 'Alam sebagai fondasi ketahanan warga.',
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
