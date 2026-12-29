# Fenix Health Technologies website

Static marketing site for a hospital infrastructure company in Kochi, Kerala. Built with Astro 7, Tailwind CSS 4, GSAP, Lenis and strict TypeScript.

## Commands

- `npm run dev`: local server
- `npm run verify`: format check, type check, build and site tests. Run before every commit.
- `npm run format`: fix formatting

## Routes

| URL                         | File                                      |
| --------------------------- | ----------------------------------------- |
| `/`                         | `src/pages/index.astro`                   |
| `/about/`                   | `src/pages/about.astro`                   |
| `/services/`                | `src/pages/services/index.astro`          |
| `/services/[slug]/`         | `src/pages/services/[slug].astro`         |
| `/products/`                | `src/pages/products.astro`                |
| `/products/hphv-autoclave/` | `src/pages/products/hphv-autoclave.astro` |
| `/contact/`                 | `src/pages/contact.astro`                 |
| `/thank-you/`               | `src/pages/thank-you.astro`               |
| `/privacy-policy/`          | `src/pages/privacy-policy.astro`          |
| `/sitemap/`                 | `src/pages/sitemap.astro`                 |
| 404                         | `src/pages/404.astro`                     |

This page list is agreed. Do not add page types without asking.

## Architecture

- Imports go one way: `pages → layouts → sections → ui`. `ui` components never import sections or read collections.
- Pages load data and pass typed props down.
- Add a service by adding one MDX file to `src/content/services/`. The route, service lists and sitemap update themselves.
- Company details live only in `src/config/site.ts`. Paths live only in `src/config/navigation.ts`, except links inside MDX.
- Use the `@/` alias, a typed `Props` interface, and no `any`.

## Status: design in progress

Done from Figma: tokens, fonts, `ui/`, `layout/`, `PageHeader`, the enquiry form, and every page in the route list.

1. Use the tokens in `src/styles/global.css`. Names match the Figma variables.
2. Layouts fill the screen. Use `Container` or `px-gutter`, never a fixed page width.
3. Add a new section only when the design needs one.
4. Keep the SEO, schema, content and route files unchanged unless the design requires it.
5. Photos are WebP only, saved at 3x their design size in `src/assets/photos/`. Show them with `Photo`.

## Company claims

`docs/brochure.pdf` is the source of truth. Put unknowns in `docs/client-questions.md`. Never invent facts.

- Say "our team members have delivered 100+ projects", never that the company did.
- Say "designed to HTM 02-01 and NFPA 99", never "certified".
- No client names, testimonials, prices, response times or "manufacturer" claims without client proof.
- Every medical gas pressure, colour or flow value needs a named source and an engineer's review.

## SEO

- One H1, a unique title (max 60) and description (110 to 160) per page. Tests enforce this.
- The site targets hospitals across India, not only Kerala. Kochi, Kerala is the office address.
- Page keywords are in `docs/keyword-map.md`. One primary keyword per page.
- Never create near-identical city pages.

## Dependencies

- Keep TypeScript on 6 until `@astrojs/check` supports 7.
- Do not run `npm audit fix --force`. It downgrades Astro.
- Ask before adding a UI framework, CMS, another smooth-scroll library or `<ClientRouter />`. Lenis is approved and set up in `src/scripts/smooth-scroll.ts`.
- Astro 7 strips line breaks between text and inline tags. Use `{' '}` where a space matters.
