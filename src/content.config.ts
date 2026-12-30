import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const optionalNonEmptyString = z
  .string()
  .nullish()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  });

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    // Campos esenciales estrictos
    title: z.string().trim().min(1),
    slug: z
      .string()
      .trim()
      .min(1)
      .transform((val) => val.replace(/^\/+|\/+$/g, '')),
    description: z.string().trim().min(1),
    excerpt: z.string().trim().min(1),
    category: z.string().trim().min(1),
    date: z.coerce.date(),
    featuredImage: z.object({
      src: z.string().trim().min(1),
      alt: z.string().trim().min(1),
      caption: optionalNonEmptyString,
    }),

    // Campos secundarios tolerantes a ediciones rápidas en Pages CMS (incluye null/vacío)
    focusKeyword: optionalNonEmptyString,
    seoTitle: optionalNonEmptyString,
    sources: z
      .union([z.string(), z.array(z.string())])
      .nullish()
      .transform((val) => {
        if (!val) return undefined;
        if (Array.isArray(val)) {
          const joined = val
            .map((item) => item.trim())
            .filter(Boolean)
            .map((item) => (item.startsWith('-') ? item : `- ${item}`))
            .join('\n');
          return joined || undefined;
        }
        const trimmed = val.trim();
        return trimmed ? trimmed : undefined;
      }),
    draft: z
      .boolean()
      .nullish()
      .transform((val) => val ?? false),
  }),
});

export const collections = { blog };
