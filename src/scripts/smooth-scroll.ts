/**
 * Smooths mouse wheel and trackpad scrolling with Lenis. Touch-only devices
 * keep native scrolling, and visitors who ask for reduced motion skip it.
 */
export async function initSmoothScroll() {
  const canSmooth = matchMedia(
    '(any-pointer: fine) and (prefers-reduced-motion: no-preference)',
  ).matches;
  if (!canSmooth) return;

  const { default: Lenis } = await import('lenis');
  // allowNestedScroll lets the message box in the form scroll on its own.
  // anchors lets Lenis run section links. Otherwise a wheel glide cancels them.
  new Lenis({
    autoRaf: true,
    allowNestedScroll: true,
    anchors: true,
  });
}
