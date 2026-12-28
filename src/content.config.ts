import { defineCollection, reference } from 'astro:content';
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
      /** Changes to the panel for the home page, where each service fills the screen. */
      home: z
        .object({
          image: image().optional(),
          /** One sentence in larger type, above the text. */
          lead: z.string().optional(),
        })
        .optional(),
      /** The photo other service pages use for this one. Leave out to use the panel photo. */
      thumb: image().optional(),

      // The rest is for the service's own page. The MDX body is its overview text.
      hero: z.object({
        text: z.string(),
        button: z.string(),
        /** Gives the text a narrower space when the photo reaches far to the left. */
        narrow: z.boolean().default(false),
        image: image(),
      }),
      overview: z.string(),
      parts: z.object({
        title: z.string(),
        /** Shows the title on top of the photo. Otherwise only screen readers get it. */
        showTitle: z.boolean().default(false),
        image: image(),
        /** The part of the photo that phones show. */
        focus: z.enum(['all', 'center', 'right']).default('all'),
        items: z
          .array(
            z.object({
              title: z.string(),
              text: z.string(),
              /** Where the number sits on the photo, in % from the left and top of a 16:9 frame. */
              spot: z
                .tuple([z.number().min(0).max(100), z.number().min(0).max(100)])
                .optional(),
            }),
          )
          .length(4),
      }),
      details: z
        .array(
          z.object({ title: z.string(), text: z.string(), image: image() }),
        )
        .length(2),
      stages: z.object({
        title: z.string(),
        items: z
          .array(z.object({ name: z.string(), text: z.string() }))
          .length(4),
      }),
      related: z
        .array(z.object({ service: reference('services'), text: z.string() }))
        .length(3),
      draft: z.boolean().default(false),
    }),
});

export const collections = { services };
