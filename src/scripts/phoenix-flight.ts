type Point = { x: number; y: number };
type Ember = Point & { vx: number; vy: number; life: number; size: number };

const DURATION = 3800;
/** The part of the flight at full speed. After it the bird slows down to land. */
const CRUISE = 0.72;
const TEAL = '78 173 183';
const AZURE = '142 214 255';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const glide = (t: number) => {
  const speed = 2 / (1 + CRUISE);
  const slowing = Math.max(0, t - CRUISE);
  const way = speed * (t - slowing ** 2 / (2 * (1 - CRUISE)));
  // Slower at first, while the bird lights up the name
  return way ** 1.25;
};

/** A smooth curve through all points. */
function curve(points: Point[]) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const at = (i: number) =>
    points[clamp(i, 0, points.length - 1)] ?? { x: 0, y: 0 };
  let d = `M${at(0).x} ${at(0).y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${b.x + (c.x - a.x) / 6} ${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6} ${c.y - (e.y - b.y) / 6} ${c.x} ${c.y}`;
  }
  path.setAttribute('d', d);
  return path;
}

/** Copies each letter to its exact place, so the real text stays untouched. */
function copyLetters(line: HTMLElement, layer: HTMLElement) {
  const text = [...line.childNodes].find(
    (node): node is Text => node instanceof Text && node.data.trim() !== '',
  );
  if (!text) return [];
  const origin = layer.getBoundingClientRect();
  const { color, font, letterSpacing, textTransform } = getComputedStyle(line);
  const range = document.createRange();
  const letters: { element: HTMLElement; x: number; color: string }[] = [];
  for (let i = 0; i < text.length; i++) {
    const character = text.data.charAt(i);
    if (character.trim() === '') continue;
    range.setStart(text, i);
    range.setEnd(text, i + 1);
    const box = range.getBoundingClientRect();
    const element = document.createElement('span');
    element.textContent = character;
    Object.assign(element.style, {
      position: 'absolute',
      left: `${box.left - origin.left}px`,
      top: `${box.top - origin.top}px`,
      color,
      font,
      letterSpacing,
      textTransform,
      lineHeight: `${box.height}px`,
      opacity: '0',
    });
    layer.append(element);
    letters.push({
      element,
      x: box.left - origin.left + box.width / 2,
      color,
    });
  }
  return letters;
}

/**
 * The bird of the logo flies through the hero once. It lights up the company
 * name and the motto letter by letter, turns, and lands in the header as part
 * of the logo. Each [data-flight-text] follows a little behind the one before.
 * Scrolling or resizing ends it early. It is skipped with reduced motion.
 */
export async function initPhoenixFlight() {
  const layer = document.querySelector<HTMLElement>('[data-flight]');
  const lines = [
    ...document.querySelectorAll<HTMLElement>('[data-flight-text]'),
  ];
  const [first] = lines;
  const logo = document.querySelector<HTMLElement>('[data-header] img');
  const canvas = layer?.querySelector('canvas');
  const context = canvas?.getContext('2d');
  const bird = layer?.querySelector('svg');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!layer || !first || !logo || !canvas || !context || !bird || calm) return;

  await document.fonts.ready;
  // CSS shows the text by itself when this script comes too late
  if (scrollY > 40 || getComputedStyle(first).opacity !== '0') {
    for (const line of lines) line.style.animation = 'none';
    return;
  }

  layer.hidden = false;
  const { width, height } = layer.getBoundingClientRect();
  const origin = layer.getBoundingClientRect();
  const copies = lines.map((line) => copyLetters(line, layer));
  for (const line of lines) {
    line.style.animation = 'none';
    line.style.opacity = '0';
  }
  // Hides only the bird of the logo, until this one lands there
  logo.style.clipPath = 'inset(0 0 0 27%)';

  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);

  // Size and place of the bird in the logo, which is 264 units wide.
  // The offsets leave out the opening animation of the header.
  const unit = logo.offsetWidth / 264;
  const nest = {
    x: logo.offsetLeft + 33.6 * unit,
    y: logo.offsetTop + 42.1 * unit,
  };
  const size = clamp(width * 0.13, 92, 230);
  const landingScale = (64.8 * unit) / size;
  const top = first.getBoundingClientRect().top;
  const bottom = Math.max(
    ...lines.map((line) => line.getBoundingClientRect().bottom),
  );
  const lastLetter = Math.max(...copies.flat().map(({ x }) => x));
  const middle = (top + bottom) / 2 - origin.top;
  const right = width - size * 0.6;
  const route = curve([
    { x: -size, y: middle + height * 0.1 },
    { x: lastLetter * 0.45, y: middle - size * 0.12 },
    { x: Math.min(lastLetter + size * 0.6, right), y: middle - size * 0.2 },
    { x: right, y: height * 0.42 },
    { x: width * 0.66, y: height * 0.2 },
    { x: nest.x + width * 0.16, y: nest.y + height * 0.12 },
    nest,
  ]);
  const length = route.getTotalLength();

  bird.style.width = `${size}px`;
  const [tail, lowerWing, upperWing] = bird.querySelectorAll('path');
  const embers: Ember[] = [];
  const trail: Point[] = [];
  // The bird turns at `right`, so letters beyond it light up just before that
  let waiting = copies.flatMap((letters, index) =>
    letters.map(({ x, ...letter }) => ({
      ...letter,
      x: Math.min(x + index * size * 0.45, right - size * 0.1),
    })),
  );
  let facing = 1;
  let previous: Point = route.getPointAtLength(0);
  let started = 0;
  let last = 0;
  let landed = false;
  let frame = 0;

  const scatter = ({ x, y }: Point, count: number, force: number) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = force * (0.3 + Math.random());
      embers.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        size: 0.8 + Math.random() * 2.6,
      });
    }
  };

  const light = (element: HTMLElement, color: string) => {
    element.animate(
      [
        {
          opacity: 0,
          color: `rgb(${AZURE})`,
          textShadow: `0 0 0.7em rgb(${AZURE})`,
          transform: 'translateY(0.55em) scale(1.35)',
        },
        {
          opacity: 1,
          color: '#fff',
          textShadow: `0 0 0.6em rgb(${AZURE})`,
          transform: 'translateY(-0.06em) scale(1.04)',
          offset: 0.45,
        },
        {
          opacity: 1,
          color,
          textShadow: `0 0 0.6em rgb(${AZURE} / 0)`,
          transform: 'none',
        },
      ],
      { duration: 1000, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    element.style.opacity = '1';
  };

  const paint = (step: number) => {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = 'lighter';
    context.lineCap = 'round';
    // A ribbon of light that gets thinner towards its end
    for (let i = 1; i < trail.length; i++) {
      const [from, to] = [trail[i - 1], trail[i]];
      if (!from || !to) continue;
      const strength = i / trail.length;
      for (const [color, thickness, alpha] of [
        [TEAL, 0.24, 0.1],
        [AZURE, 0.07, 0.38],
      ] as const) {
        context.strokeStyle = `rgb(${color} / ${alpha * strength ** 2})`;
        context.lineWidth = size * thickness * strength;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      }
    }
    for (const ember of embers) {
      ember.x += ember.vx * step;
      ember.y += ember.vy * step;
      ember.vy += 26 * step;
      ember.life -= step * 0.85;
      if (ember.life <= 0) continue;
      const radius = ember.size * ember.life;
      context.fillStyle = `rgb(${TEAL} / ${ember.life * 0.28})`;
      context.beginPath();
      context.arc(ember.x, ember.y, radius * 3.4, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = `rgb(255 255 255 / ${ember.life})`;
      context.beginPath();
      context.arc(ember.x, ember.y, radius, 0, Math.PI * 2);
      context.fill();
    }
    for (let i = embers.length - 1; i >= 0; i--) {
      if ((embers[i]?.life ?? 0) <= 0) embers.splice(i, 1);
    }
  };

  const showLogo = () => {
    landed = true;
    bird.style.display = 'none';
    logo.style.clipPath = '';
    logo.animate(
      [
        { filter: `drop-shadow(0 0 14px rgb(${AZURE}))`, scale: 1.08 },
        { filter: `drop-shadow(0 0 0 rgb(${AZURE} / 0))`, scale: 1 },
      ],
      { duration: 900, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  };

  const leave = new AbortController();
  const finish = () => {
    cancelAnimationFrame(frame);
    leave.abort();
    layer.remove();
    for (const line of lines) line.style.opacity = '';
    logo.style.clipPath = '';
  };

  const fly = (now: number) => {
    started ||= now;
    const step = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const time = clamp((now - started) / DURATION, 0, 1);

    if (!landed) {
      const progress = glide(time);
      const point = route.getPointAtLength(progress * length);
      const dx = point.x - previous.x;
      const dy = point.y - previous.y;
      const distance = Math.hypot(dx, dy);
      // From 0 to 1 over the last part, where the bird takes the logo's pose
      const landing = clamp((progress - 0.8) / 0.2, 0, 1);
      const flying = 1 - landing;
      if (distance > 0.01) {
        const heading = clamp((dx / distance) * 1.8, -1, 1);
        facing += (heading - facing) * Math.min(1, step * 9);
      }
      const turn = facing + (-1 - facing) * landing ** 3;
      const tilt =
        clamp(Math.atan2(dy, Math.abs(dx) + 0.01), -0.6, 0.6) * turn * flying;
      const shrink = clamp((progress - 0.42) / 0.58, 0, 1);
      const scale = 1 + (landingScale - 1) * shrink ** 1.4;
      bird.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%) rotate(${tilt}rad) scale(${-turn * scale}, ${scale})`;

      // The wings beat from the shoulder, and rest in the logo's pose
      const beat =
        (0.5 - 0.5 * Math.cos(((now - started) / 1000) * 13)) * flying;
      bird.style.setProperty('--landing', `${landing * 100}%`);
      upperWing?.setAttribute(
        'transform',
        `rotate(${beat * 58 - 9 * flying} 27 60)`,
      );
      lowerWing?.setAttribute(
        'transform',
        `rotate(${beat * -24 + 9 * flying} 28 63)`,
      );
      tail?.setAttribute('transform', `rotate(${beat * -12} 34 68)`);

      trail.push({ x: point.x, y: point.y });
      if (trail.length > 34) trail.shift();
      scatter(point, Math.round(distance / 9), size * 0.3);

      waiting = waiting.filter(({ element, x, color }) => {
        if (point.x < x) return true;
        light(element, color);
        return false;
      });
      previous = point;
      if (time === 1) {
        showLogo();
        scatter(point, 34, size * 0.75);
      }
    } else {
      trail.splice(0, 2);
    }

    paint(step);
    if (landed && embers.length === 0 && trail.length === 0) finish();
    else frame = requestAnimationFrame(fly);
  };

  addEventListener('scroll', () => scrollY > 40 && finish(), {
    passive: true,
    signal: leave.signal,
  });
  addEventListener('resize', () => innerWidth !== width && finish(), {
    signal: leave.signal,
  });
  frame = requestAnimationFrame(fly);
}
