import { gsap, ownLayer } from './helpers';

/**
 * In a [data-stack] the content of each item shrinks and fades a little while
 * the next item slides over it.
 */
export function stack() {
  for (const list of gsap.utils.toArray<HTMLElement>('[data-stack]')) {
    const items = [...list.children];
    items.forEach((item, index) => {
      const next = items[index + 1];
      const content = item.querySelector('[data-stack-content]');
      if (!next || !content || getComputedStyle(item).position !== 'sticky') {
        return;
      }
      gsap.to(content, {
        scale: 0.94,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: next,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
          ...ownLayer(content),
        },
      });
    });
  }
}
