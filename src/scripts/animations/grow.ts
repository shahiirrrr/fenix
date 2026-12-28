import { belowFold, gsap, numberFrom, START } from './helpers';

/**
 * [data-animate="grow"] scales up to full size. `data-from` sets the first
 * scale. Its parent decides when it starts.
 */
export function grow() {
  for (const target of belowFold('grow')) {
    const from = numberFrom(target.dataset.from, 0.86);
    gsap.from(target, {
      scale: from,
      duration: from > 0.9 ? 1.2 : 1.5,
      ease: from > 0.9 ? 'power2.inOut' : 'expo.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: target.parentElement,
        start: `top ${START}`,
        once: true,
      },
    });
  }
}
