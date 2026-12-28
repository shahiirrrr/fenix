import { gsap, numberFrom, ownLayer, START } from './helpers';

/**
 * [data-animate="drift"] moves a photo slowly inside its frame while the page
 * scrolls. The photo must be taller than the frame by twice `data-distance`.
 * With `data-settle` it also zooms out to its final size once.
 */
export function drift(factor: number) {
  for (const target of gsap.utils.toArray<HTMLElement>(
    '[data-animate="drift"]',
  )) {
    const frame = target.parentElement;
    if (!frame) continue;
    const distance = numberFrom(target.dataset.distance, 22) * factor;

    gsap.fromTo(
      target,
      { y: -distance },
      {
        y: distance,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          ...ownLayer(target),
        },
      },
    );

    const below = frame.getBoundingClientRect().top > window.innerHeight;
    if (target.dataset.settle !== undefined && below) {
      gsap.from(target, {
        scale: 1.12,
        duration: 1.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: frame, start: `top ${START}`, once: true },
      });
    }
  }
}
