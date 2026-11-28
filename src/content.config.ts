import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string().optional().default(''),
    date: z.coerce.date(),
    kategori: z
      .enum(['nyeleneh', 'opini', 'esai', 'politik', 'pendidikan', 'kultur', 'liputan'])
      .default('nyeleneh'),
    penulis: z.string().optional().default('Redaksi Nyeleneh'),
    sampul: z.string().optional().default('/uploads/og-default.png'),
    sampul_keterangan: z.string().optional().default(''),
    draf: z.boolean().optional().default(false),
  }),
});

const halaman = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/halaman' }),
  schema: z.object({
    title: z.string(),
    urutan: z.coerce.number().optional().default(99),
    draf: z.boolean().optional().default(false),
  }),
});

export const collections = { articles, halaman };
