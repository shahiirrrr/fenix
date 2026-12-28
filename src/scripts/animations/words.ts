import { belowFold, gsap } from './helpers';

/**
 * [data-animate="words"] starts faint and becomes solid word by word while the
 * page scrolls. For an element with plain text only.
 */
export function words() {
  for (const target of belowFold('words')) {
    const spans = (target.textContent ?? '')
      .trim()
      .split(/\s+/)
      .map((word) => {
        const span = document.createElement('span');
        span.textContent = word;
        return span;
      });
    target.replaceChildren(...spans.flatMap((span) => [span, ' ']));

    gsap.fromTo(
      spans,
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.5,
        scrollTrigger: {
          trigger: target,
          start: 'top 82%',
          end: 'bottom 48%',
          scrub: 0.4,
        },
      },
    );
  }
}
