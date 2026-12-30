/** How long each slide stays, in ms. */
const STAY = 4000;

/**
 * Runs the arrows and the counter of a [data-slider]. The track itself is a
 * normal scroll area, so swiping and the keyboard work without this script.
 *
 * The slides also move by themselves, and start again after the last one. They
 * wait while the slider is off screen, and while the cards or the arrows are
 * hovered, touched or focused with the keyboard. With reduced motion they never
 * move by themselves.
 */
export function initSliders() {
  for (const slider of document.querySelectorAll<HTMLElement>(
    '[data-slider]',
  )) {
    const track = slider.querySelector<HTMLElement>('[data-slider-track]');
    const controls = slider.querySelector<HTMLElement>(
      '[data-slider-controls]',
    );
    const count = slider.querySelector<HTMLElement>('[data-slider-count]');
    const previous = slider.querySelector('[data-slider-previous]');
    const next = slider.querySelector('[data-slider-next]');
    if (!track || !controls || !count || !previous || !next) continue;

    const slides = [...track.querySelectorAll<HTMLElement>('[data-slide]')];
    const notes = slider.querySelectorAll<HTMLElement>('[data-slider-note]');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');

    /** The distance from one slide to the next. */
    const step = () =>
      (slides[1]?.offsetLeft ?? 0) - (slides[0]?.offsetLeft ?? 0) || 1;
    const position = () => Math.round(track.scrollLeft / step());

    const update = () => {
      const index = Math.min(position(), slides.length - 1);
      const end = track.scrollWidth - track.clientWidth;
      count.textContent = String(index + 1).padStart(2, '0');
      for (const note of notes) {
        note.toggleAttribute(
          'data-active',
          note.dataset.sliderNote === slides[index]?.dataset.slide,
        );
      }
      // aria-disabled keeps the keyboard focus on the button, unlike disabled
      previous.setAttribute('aria-disabled', String(track.scrollLeft < 4));
      next.setAttribute('aria-disabled', String(track.scrollLeft > end - 4));
    };

    // Counts from the last target, so quick clicks are not lost mid-scroll
    let target = 0;
    const last = () =>
      Math.round((track.scrollWidth - track.clientWidth) / step());
    const goTo = (index: number) => {
      target = Math.max(0, Math.min(last(), index));
      track.scrollTo({
        left: target * step(),
        behavior: calm.matches ? 'auto' : 'smooth',
      });
    };

    let timer: number | undefined;
    const waiting = { offScreen: true, hovered: false, touched: false };

    /** Starts the time of the current slide again, or stops it. */
    const schedule = () => {
      clearTimeout(timer);
      const isFocused = slider.querySelector(':focus-visible') !== null;
      if (
        calm.matches ||
        document.hidden ||
        isFocused ||
        Object.values(waiting).includes(true)
      ) {
        return;
      }
      timer = window.setTimeout(() => {
        goTo(target >= last() ? 0 : target + 1);
        schedule();
      }, STAY);
    };
    const wait = (reason: keyof typeof waiting, value: boolean) => {
      waiting[reason] = value;
      schedule();
    };

    const choose = (by: number) => {
      goTo(target + by);
      schedule();
    };
    previous.addEventListener('click', () => choose(-1));
    next.addEventListener('click', () => choose(1));

    for (const area of [track, controls]) {
      area.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') wait('hovered', true);
      });
      area.addEventListener('pointerleave', () => wait('hovered', false));
    }
    slider.addEventListener('focusin', schedule);
    // The focus has left only after this event
    slider.addEventListener('focusout', () => setTimeout(schedule));

    track.addEventListener('touchstart', () => wait('touched', true), {
      passive: true,
    });
    for (const end of ['touchend', 'touchcancel']) {
      track.addEventListener(end, () => wait('touched', false));
    }

    new IntersectionObserver(
      ([entry]) => wait('offScreen', !entry?.isIntersecting),
      { threshold: 0.5 },
    ).observe(track);
    document.addEventListener('visibilitychange', schedule);
    calm.addEventListener('change', schedule);

    track.addEventListener('scroll', update, { passive: true });
    // Not the scrollend event, because older Safari versions do not have it
    let settling: number | undefined;
    track.addEventListener(
      'scroll',
      () => {
        clearTimeout(settling);
        settling = window.setTimeout(() => {
          target = position();
        }, 150);
      },
      { passive: true },
    );
    window.addEventListener('resize', update);
    update();
    controls.classList.remove('invisible');
  }
}
