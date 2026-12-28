import { belowFold, gsap, numberFrom, START } from './helpers';

/**
 * [data-animate="slide"] comes in from the right and fades in. `data-distance`
 * sets how far in px. Clip its section with `overflow-x-clip`.
 */
export function slide(factor: number) {
  for (const target of belowFold('slide')) {
    const scrollTrigger = {
      trigger: target,
      start: `top ${START}`,
      once: true,
    };
    gsap
      .timeline({ defaults: { ease: 'expo.out' }, scrollTrigger })
      .from(target, {
        x: numberFrom(target.dataset.distance, 220) * factor,
        duration: 1.4,
        clearProps: 'transform',
      })
      .from(target, { opacity: 0, duration: 0.8, clearProps: 'opacity' }, 0);
  }
}
