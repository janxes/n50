import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    slug: z.string(),
    description: z.string(),
    excerpt: z.string(),
    category: z.string(),
    date: z.coerce.date(),
    featuredImage: z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    }),
    sources: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
