import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    product: z.enum(['IntenZone', 'Website']),
    version: z.string(),
    effective: z.string(),
    order: z.number(),
  }),
});

export const collections = { legal };
