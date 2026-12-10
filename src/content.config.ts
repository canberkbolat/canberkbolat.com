import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Duyurular: src/content/duyurular/<ders-ya-da-kurs-klasoru>/<dosya>.md
const duyurular = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/duyurular' }),
  schema: z.object({
    baslik: z.string(),
    tarih: z.coerce.date(),
    onemli: z.boolean().default(false),
  }),
});

// Ödevler: src/content/odevler/<ders-klasoru>/<dosya>.md
const odevler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/odevler' }),
  schema: z.object({
    baslik: z.string(),
    sira: z.number(),
    indirme_linki: z.string().url().optional(),
    yukleme_linki: z.string().url().optional(),
    son_teslim: z.coerce.date().optional(),
  }),
});

// Kaynaklar: src/content/kaynaklar/<dosya>.md — yazılar, ders notları, dokümanlar ve videolar.
const kaynaklar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kaynaklar' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    tur: z.enum(['yazi', 'dokuman', 'video']),
    tarih: z.coerce.date(),
    yazarlar: z.array(z.string()).optional(),
    etiketler: z.array(z.string()).default([]),
    video: z.string().url().optional(),  // YouTube bağlantısı
    dosya: z.string().optional(),        // ör. /kaynaklar/dosya.pdf (public/kaynaklar/ altına konur)
    taslak: z.boolean().default(false),  // true ise sitede görünmez
  }),
});

export const collections = { duyurular, odevler, kaynaklar };
