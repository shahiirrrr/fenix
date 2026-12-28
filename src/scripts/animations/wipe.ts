import { belowFold, gsap, START } from './helpers';

/**
 * [data-animate="wipe"] uncovers a picture from left to right. The window and
 * the picture move in opposite directions, so the picture itself stays still.
 */
export function wipe() {
  for (const frame of belowFold('wipe')) {
    const pane = frame.firstElementChild;
    if (!pane) continue;
    gsap
      .timeline({
        delay: 0.45,
        defaults: {
          duration: 1.1,
          ease: 'power2.inOut',
          clearProps: 'transform',
        },
        scrollTrigger: { trigger: frame, start: `top ${START}`, once: true },
      })
      .from(pane, { xPercent: -100 })
      .from(pane.firstElementChild, { xPercent: 100 }, 0);
  }
}
