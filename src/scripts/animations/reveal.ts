import { belowFold, gsap, START } from './helpers';

/** [data-animate="reveal"] slides up a little and fades in. */
export function reveal() {
  for (const target of belowFold('reveal')) {
    gsap.from(target, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: target, start: `top ${START}`, once: true },
    });
  }
}
