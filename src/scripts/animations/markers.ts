import { belowFold, gsap, START } from './helpers';

/**
 * [data-animate="markers"] zooms its photo out to full size, then pops in each
 * [data-marker] on top of it, one by one.
 */
export function markers() {
  for (const frame of belowFold('markers')) {
    const timeline = gsap
      .timeline({
        scrollTrigger: { trigger: frame, start: `top ${START}`, once: true },
      })
      .from(frame.querySelector('img'), {
        scale: 1.12,
        duration: 2.4,
        ease: 'expo.out',
        clearProps: 'transform',
      });

    const spots = frame.querySelectorAll('[data-marker]');
    if (spots.length === 0) continue;
    timeline.from(
      spots,
      {
        scale: 0,
        svgOrigin: '0 0',
        duration: 0.5,
        stagger: 0.25,
        ease: 'back.out(1.7)',
        clearProps: 'transform',
      },
      1.1,
    );
  }
}
