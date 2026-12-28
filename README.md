# Fenix Health Technologies website

Astro 7, Tailwind CSS 4, GSAP, Lenis and TypeScript. Static output.

## Start

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:4321.

## Contact form

1. Create a key at https://web3forms.com with the email that should receive enquiries.
2. Copy `.env.example` to `.env` and add the key.
3. Add the same variable to your hosting provider.

Without a key, the contact page shows phone and email instead of the form. After sending, visitors go to `/thank-you/` on the live domain.

## Add or edit a service

Edit or add an MDX file in `src/content/services/`. The file name becomes the URL. Set `draft: true` to hide it.

## Before going live

- Run `npm run verify`.
- Answer the questions in `docs/client-questions.md`.
- Get the privacy policy approved.
- Redirect `fenixhealthtech.com` to `www.fenixhealthtech.com`.
- Set `allowIndexing` to `true` in `src/config/site.ts`. Until then search engines are told not to list any page.
- Submit `sitemap-index.xml` in Google Search Console.

Project rules are in `CLAUDE.md`.

## Licence

Proprietary, all rights reserved. See `LICENSE`.
