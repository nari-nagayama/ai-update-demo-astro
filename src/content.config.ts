import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** お知らせ。src/content/news/*.md を1件1ファイルで置く（ファイル名がURLになる） */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['お知らせ', 'プレスリリース', 'イベント']),
      thumbnail: image().optional(),
    }),
});

export const collections = { news };
