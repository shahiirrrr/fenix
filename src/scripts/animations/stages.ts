import { belowFold, gsap, START } from './helpers';

/** [data-animate="stage"] fades in while its name slides in and its photo grows. */
export function stages(factor: number) {
  for (const stage of belowFold('stage')) {
    gsap
      .timeline({
        defaults: { ease: 'expo.out' },
        scrollTrigger: { trigger: stage, start: `top ${START}`, once: true },
      })
      .from(stage, { opacity: 0, duration: 0.7, clearProps: 'opacity' })
      .from(
        stage.querySelector('h3'),
        { x: -90 * factor, duration: 1.1, clearProps: 'transform' },
        0,
      )
      .from(
        stage.querySelector('img'),
        { scale: 0.7, duration: 1, clearProps: 'transform' },
        0.1,
      );
  }
}
