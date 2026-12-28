import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Where an element starts to move: when its top is this far down the screen. */
export const START = '88%';

/**
 * Finds the elements for an effect. Skips anything already on screen, so
 * nothing the visitor is looking at disappears.
 */
export const belowFold = (name: string) =>
  gsap.utils
    .toArray<HTMLElement>(`[data-animate="${name}"]`)
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight);

/** Reads a number from a data attribute, such as `data-distance="80"`. */
export const numberFrom = (value: string | undefined, fallback: number) =>
  value === undefined ? fallback : Number(value);

export { gsap, ScrollTrigger };
