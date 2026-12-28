/** How much of the way is covered per frame at 60fps. Lower glides longer. */
const GLIDE = 0.085;

/**
 * Smooths mouse wheel and trackpad scrolling with Lenis. Touch-only devices
 * keep native scrolling, because the browser already runs that apart from the
 * page, at the full speed of the screen. Visitors who ask for reduced motion
 * skip it.
 */
export async function initSmoothScroll() {
  const canSmooth = matchMedia(
    '(any-pointer: fine) and (prefers-reduced-motion: no-preference)',
  ).matches;
  if (!canSmooth) return;

  const isAnimated = document.querySelector('[data-animate]') !== null;
  const [{ default: Lenis }, animations] = await Promise.all([
    import('lenis'),
    isAnimated ? import('./animations/helpers') : undefined,
  ]);

  // allowNestedScroll lets the message box in the form scroll on its own.
  // anchors lets Lenis run section links. Otherwise a wheel glide cancels them.
  const lenis = new Lenis({
    lerp: GLIDE,
    autoRaf: !animations,
    allowNestedScroll: true,
    anchors: true,
  });
  if (!animations) return;

  // One clock for both: first the page moves, then everything that follows it,
  // in the same frame. With two clocks the photos trail behind and shake.
  const { gsap, ScrollTrigger } = animations;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000), false, true);
  gsap.ticker.lagSmoothing(0);
}
