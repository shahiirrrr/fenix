/**
 * Loads GSAP only when a page has animated elements and the visitor has not
 * asked for reduced motion. Content is visible without JavaScript.
 */
export async function initAnimations() {
  const hasTargets = document.querySelector('[data-animate]') !== null;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!hasTargets || reducedMotion) return;

  const { initEffects } = await import('./effects');
  initEffects();
}
