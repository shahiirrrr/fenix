import { belowFold, gsap } from './helpers';

/**
 * [data-animate="stages"] inks in its steps one after another while the page
 * scrolls. Each step gets a --progress from 0 to 1, and data-pending until its
 * turn comes. Side by side they share one scroll distance. Below that layout
 * each step follows its own position.
 */
export function stages(sideBySide: boolean) {
  for (const list of belowFold('stages')) {
    const steps = gsap.utils.toArray<HTMLElement>(list.children);

    const show = (step: HTMLElement, progress: number) => {
      step.style.setProperty('--progress', progress.toFixed(3));
      step.toggleAttribute('data-pending', progress <= 0);
    };
    /** Scrolls through some steps in a row, a little behind the scrollbar. */
    const follow = (items: HTMLElement[], start: string, end: string) => {
      const state = { done: 0 };
      const update = () =>
        items.forEach((item, index) =>
          show(item, gsap.utils.clamp(0, 1, state.done - index)),
        );
      update();
      gsap.to(state, {
        done: items.length,
        ease: 'none',
        onUpdate: update,
        scrollTrigger: { trigger: items[0], start, end, scrub: 0.5 },
      });
    };

    if (sideBySide) follow(steps, 'top 80%', 'top 40%');
    else steps.forEach((step) => follow([step], 'top 66%', 'top 20%'));
  }

  // matchMedia calls this when the layout or the motion setting changes
  return () => {
    for (const step of document.querySelectorAll<HTMLElement>(
      '[data-animate="stages"] > *',
    )) {
      step.style.removeProperty('--progress');
      step.removeAttribute('data-pending');
    }
  };
}
