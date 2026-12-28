import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Reveals [data-animate="reveal"] on scroll. Skips anything already on screen. */
export function initReveal() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const targets = gsap.utils
      .toArray<HTMLElement>('[data-animate="reveal"]')
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    for (const target of targets) {
      gsap.from(target, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: target, start: 'top 88%', once: true },
      });
    }
  });
}
