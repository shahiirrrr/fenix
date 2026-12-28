---
paths:
  - 'src/scripts/animations/**/*.ts'
---

# Animation: GSAP

- Keep all GSAP code in `src/scripts/animations/`. Markup opts in with `data-animate`.
- `index.ts` loads GSAP only when a page needs it. Add each new effect as its own file and call it in `effects.ts`.
- Wrap effects in `gsap.matchMedia()` and respect `prefers-reduced-motion`.
- Never hide content in CSS while waiting for GSAP. Never fade in the H1 or main hero image.
- Animate only transform, opacity and SVG strokes. Use Tailwind transitions for hover and focus.
- No scroll hijacking or long pinned sections.
