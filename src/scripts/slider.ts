/**
 * Runs the arrows and the counter of a [data-slider]. The track itself is a
 * normal scroll area, so swiping and the keyboard work without this script.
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
    const move = (by: number) => {
      const last = Math.round((track.scrollWidth - track.clientWidth) / step());
      target = Math.max(0, Math.min(last, target + by));
      track.scrollTo({
        left: target * step(),
        behavior: calm.matches ? 'auto' : 'smooth',
      });
    };

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('scrollend', () => {
      target = position();
    });
    window.addEventListener('resize', update);
    update();
    controls.classList.remove('invisible');
  }
}
