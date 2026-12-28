/** Runs the mobile menu. */
export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
  if (!header || !menu) return;

  header
    .querySelector('[data-menu-open]')
    ?.addEventListener('click', () => menu.showModal());

  // Links can point to a section of the current page, so they close it too.
  menu.addEventListener('click', ({ target }) => {
    if (target instanceof Element && target.closest('a, [data-menu-close]')) {
      menu.close();
    }
  });

  // The menu is for small screens. This matches the lg breakpoint.
  matchMedia('(min-width: 64rem)').addEventListener('change', () => {
    menu.close();
  });
}
