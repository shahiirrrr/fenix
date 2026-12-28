// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.fenixhealthtech.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes('/thank-you/') }),
  ],
  // Downloaded at build time and served from our own domain
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Sofia Sans Semi Condensed',
      cssVariable: '--font-sofia-sans',
      weights: [500],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      PUBLIC_WEB3FORMS_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
});
