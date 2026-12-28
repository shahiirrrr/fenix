import { belowFold, gsap, numberFrom, ScrollTrigger, START } from './helpers';

const STAGGER = 0.13;
const MAX_DELAY = 0.8;

/**
 * [data-animate="rise"] slides up and fades in. `data-distance` sets how far in
 * px. Elements that arrive together follow each other.
 */
export function rise(factor: number) {
  const targets = belowFold('rise');
  if (targets.length === 0) return;

  const distance = (el: Element) =>
    numberFrom((el as HTMLElement).dataset.distance, 80) * factor;

  gsap.set(targets, { y: (_, el: Element) => distance(el), opacity: 0 });

  ScrollTrigger.batch(targets, {
    interval: 0.05,
    once: true,
    // Measured from where the element will end up. clamp() keeps the last
    // elements of the page within reach.
    start: (self) =>
      `clamp(top-=${self.trigger ? distance(self.trigger) : 0} ${START})`,
    onEnter: (batch) => {
      // After a jump to a section, everything above it is simply shown
      const passed = batch.filter(
        (el) => el.getBoundingClientRect().bottom - distance(el) < 0,
      );
      if (passed.length > 0) gsap.set(passed, { clearProps: 'all' });

      batch
        .filter((el) => !passed.includes(el))
        .forEach((el, index) => {
          const far = distance(el) / factor;
          const duration = far >= 200 ? 1.6 : far > 100 ? 1.25 : 1.15;
          const delay = Math.min(index * STAGGER, MAX_DELAY);
          gsap.to(el, {
            y: 0,
            duration,
            delay,
            ease: 'expo.out',
            clearProps: 'transform',
          });
          gsap.to(el, {
            opacity: 1,
            duration: duration * 0.7,
            delay,
            ease: 'expo.out',
            clearProps: 'opacity',
          });
        });
    },
  });
}
