const SWIPE = 45;

/**
 * Fades between the pictures of a [data-hero-slider]. The bar of the current
 * picture fills up in CSS, and the next picture comes when it is full. Choosing
 * a picture or swiping stops that. With reduced motion the bar never fills, so
 * nothing changes by itself.
 */
export function initHeroSlider() {
  const slider = document.querySelector<HTMLElement>('[data-hero-slider]');
  if (!slider) return;
  const slides = [...slider.querySelectorAll<HTMLElement>('[data-hero-slide]')];
  const dots = [...slider.querySelectorAll<HTMLElement>('[data-hero-dot]')];
  const controls = slider.querySelector<HTMLElement>('[data-hero-controls]');
  if (!controls || slides.length < 2) return;

  let current = 0;
  const show = (index: number) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) =>
      slide.toggleAttribute('data-active', i === current),
    );
    dots.forEach((dot, i) =>
      dot.setAttribute('aria-current', String(i === current)),
    );
  };
  const choose = (index: number) => {
    slider.setAttribute('data-chosen', '');
    show(index);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => choose(index));
    dot.addEventListener('animationend', () => show(current + 1));
  });

  let start: Touch | undefined;
  slider.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );
  slider.addEventListener(
    'touchend',
    (event) => {
      const end = event.changedTouches[0];
      if (!start || !end) return;
      const x = end.clientX - start.clientX;
      const y = end.clientY - start.clientY;
      // Mostly sideways, so scrolling the page does not change the picture
      if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 1.5) {
        choose(current + (x < 0 ? 1 : -1));
      }
    },
    { passive: true },
  );

  show(0);
  controls.classList.remove('invisible');
}
