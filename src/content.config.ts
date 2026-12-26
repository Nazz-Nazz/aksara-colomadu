import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const desa = z.enum(['Ngasem', 'Bolon', 'Colomadu', 'Belum ditentukan']);

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    judul: z.string(),
    ringkasan: z.string().max(200),
    penulis: z.string(),
    jurusan: z.string(),
    subunit: z.string(),
    kategori: z.enum([
      'Cerita Desa',
      'Potensi & BUMDesa',
      'Lingkungan & Sampah',
      'Edukasi Warga',
      'Refleksi KKN',
    ]),
    desa,
    tanggal: z.coerce.date().optional(),
    fotoSampul: z.string().optional(),
    keteranganFoto: z.string().optional(),
    kreditFoto: z.string().optional(),
    prokerTerkait: z.string().optional(),
    status: z.enum(['draf', 'siap-terbit']).default('draf'),
  }),
});

const proker = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proker' }),
  schema: z.object({
    judul: z.string(),
    ringkasan: z.string().max(200),
    penanggungJawab: z.string(),
    klaster: z.string(),
    jenis: z.enum(['Pokok Tema', 'Pokok Non-Tema', 'Bantu', 'Belum ditentukan']),
    pilar: z
      .enum([
        'Penggalian Potensi Desa',
        'Pengembangan BUMDesa',
        'Pengelolaan Sampah',
        '-',
      ])
      .default('-'),
    desa,
    status: z.enum(['Direncanakan', 'Berjalan', 'Selesai', 'Belum ditentukan']).default('Direncanakan'),
    fotoSampul: z.string().optional(),
    keteranganFoto: z.string().optional(),
    kreditFoto: z.string().optional(),
  }),
});

const arsip = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/arsip' }),
  schema: z.object({
    judul: z.string(),
    tanggal: z.coerce.date(),
    mingguKe: z.number().int().min(1).max(7),
    desa,
    kategori: z.enum([
      'Survei',
      'Sosialisasi',
      'Pelatihan',
      'Gotong Royong',
      'Lainnya',
    ]),
    foto: z.string().optional(),
    keteranganFoto: z.string().optional(),
    kreditFoto: z.string().optional(),
    prokerTerkait: z.string().optional(),
    artikelTerkait: z.string().optional(),
  }),
});

const profilDesa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/desa' }),
  schema: z.object({
    nama: z.string(),
    ringkasan: z.string().max(240),
    fotoSampul: z.string().optional(),
    keteranganFoto: z.string().optional(),
    kreditFoto: z.string().optional(),
    fakta: z
      .array(
        z.object({
          label: z.string(),
          nilai: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = {
  artikel,
  proker,
  arsip,
  desa: profilDesa,
};
