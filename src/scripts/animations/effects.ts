import { drift } from './drift';
import { grow } from './grow';
import { gsap } from './helpers';
import { markers } from './markers';
import { reveal } from './reveal';
import { rise } from './rise';
import { slide } from './slide';
import { stack } from './stack';
import { stages } from './stages';
import { ticks } from './ticks';
import { wipe } from './wipe';
import { words } from './words';

/** Below the lg breakpoint things move 60% as far. */
const SMALL_SCREEN = 0.6;

export function initEffects() {
  gsap.matchMedia().add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 64rem)',
    },
    ({ conditions }) => {
      if (!conditions?.motion) return;
      const factor = conditions.desktop ? 1 : SMALL_SCREEN;
      reveal();
      rise(factor);
      grow();
      drift(factor);
      slide(factor);
      stack();
      markers();
      ticks();
      wipe();
      words();
      // Hands back its clean-up, so keep it last
      return stages(Boolean(conditions.desktop));
    },
  );
}
