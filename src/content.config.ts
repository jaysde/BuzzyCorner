import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS, FORMATS } from './data/site';

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    // The part after "watch?v=" in the YouTube link. Leave empty until the video is live.
    youtubeId: z.string().default(''),
    publishDate: z.coerce.date(),
    // false when the exact upload date isn't known yet: the date is used for ordering but not shown
    dateExact: z.boolean().default(true),
    length: z.string().optional(),
    topic: z.enum(TOPICS.map((t) => t.name) as [string, ...string[]]),
    format: z.enum(Object.keys(FORMATS) as [string, ...string[]]).default('long'),
    series: z.string().optional(),
    chapters: z.array(z.object({ time: z.string(), label: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { videos };
