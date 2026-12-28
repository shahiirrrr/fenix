---
paths:
  - 'src/**/*.astro'
  - 'src/styles/**/*.css'
---

# Styling: strictly Tailwind

- Use utilities in markup. No `<style>` blocks, `style` attributes, CSS modules or Sass.
- `src/styles/global.css` is the only CSS file. Tokens go in `@theme`. There is no `tailwind.config.js`.
- `@apply` is allowed only in the base layer of `global.css`.
- No raw hex values in markup. Add a token instead.
- Never join strings to build class names. Use complete names in a typed variant map, as in `Button.astro`.
- `accent-400` is too light for text on white. Use it for decoration only.
- Design mobile-first and check at 360, 768, 1024 and 1440 px.
