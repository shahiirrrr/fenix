import { belowFold, gsap, START } from './helpers';

/** [data-animate="ticks"] pops in the tick of each list item, one by one. */
export function ticks() {
  for (const list of belowFold('ticks')) {
    gsap.from(list.querySelectorAll('img'), {
      scale: 0,
      duration: 0.4,
      delay: 0.5,
      stagger: 0.2,
      ease: 'back.out(1.7)',
      clearProps: 'transform',
      scrollTrigger: { trigger: list, start: `top ${START}`, once: true },
    });
  }
}
