import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
});

// English (default) and French pages share slugs: src/content/docs/<slug>.mdx and src/content/docs-fr/<slug>.mdx.
const docs = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/docs' }), schema });
const docsFr = defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/docs-fr' }), schema });

export const collections = { docs, docsFr };
