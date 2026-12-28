/**
 * A [data-stack] keeps its items on screen while later ones cover them. An item
 * can get keyboard focus while it is covered, so this scrolls back to it.
 */
export function initStacks() {
  for (const stack of document.querySelectorAll<HTMLElement>('[data-stack]')) {
    const items = [...stack.children];
    stack.addEventListener('focusin', ({ target }) => {
      if (!(target instanceof Element) || !target.matches(':focus-visible')) {
        return;
      }
      const index = items.findIndex((item) => item.contains(target));
      const item = items[index];
      if (!item || getComputedStyle(item).position !== 'sticky') return;
      const top = stack.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + index * item.clientHeight });
    });
  }
}
