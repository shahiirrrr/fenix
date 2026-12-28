import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      navLabel: z.string(),
      metaTitle: z.string().max(60),
      metaDescription: z.string().min(110).max(160),
      summary: z.string(),
      scope: z.array(z.string()).min(3),
      order: z.number().int(),
      /** The tile on the home page. */
      card: z.object({
        title: z.string(),
        text: z.string(),
        image: image(),
        /** `light` puts dark text on the left of a pale photo. */
        tone: z.enum(['light', 'dark']).default('dark'),
      }),
      /** The panel on the services page. It shows `scope` as its list. */
      panel: z.object({
        title: z.string(),
        text: z.string(),
        /** Leave out to use the card photo. */
        image: image().optional(),
      }),
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { services };
