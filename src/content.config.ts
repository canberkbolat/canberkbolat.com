import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Duyurular: src/content/duyurular/<ders-ya-da-kurs-klasoru>/<dosya>.md
const duyurular = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/duyurular' }),
  schema: z.object({
    baslik: z.string(),
    tarih: z.coerce.date(),
    onemli: z.boolean().default(false),
    tarih_goster: z.boolean().default(true), // false ise tarih sitede görünmez (yalnızca sıralamada kullanılır)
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
    ek_butonlar: z.array(z.object({ etiket: z.string(), link: z.string() })).default([]), // ör. hesaplama sayfası
    son_teslim: z.coerce.date().optional(),
  }),
});

// Paylaşımlar: src/content/paylasimlar/<dosya>.md — yazılar, ders notları, dokümanlar ve videolar.
const paylasimlar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paylasimlar' }),
  schema: z.object({
    baslik: z.string(),
    ozet: z.string(),
    tur: z.enum(['yazi', 'dokuman', 'video']),
    tarih: z.coerce.date(),
    yazarlar: z.array(z.string()).optional(),
    etiketler: z.array(z.string()).default([]),
    video: z.string().url().optional(),  // YouTube bağlantısı
    dosya: z.string().optional(),        // ör. /paylasimlar/dosya.pdf (public/paylasimlar/ altına konur)
    taslak: z.boolean().default(false),  // true ise sitede görünmez
  }),
});

export const collections = { duyurular, odevler, paylasimlar };
