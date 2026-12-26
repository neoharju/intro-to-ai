// Shared helpers for the interactive figures (javascripts/weekN.js): DOM building, form controls,
// a high-DPI canvas that follows the width of its container, the colours, a seeded random number
// generator, an animation loop that only runs while its figure is on screen, motion (springs that carry a
// drawing to its new state, read-outs whose numbers count to their new values) and a small line chart
// with a hover/keyboard read-out.
//
// Everything that a figure sets up outside itself (observers, listeners on window or document, animation
// loops, entries in the theme registries below) ends with its page view (page.js): the site changes page
// without leaving the document, so a figure of a page that the reader has left must not stay alive.
import { onPageEnd, pageSignal, restoringScroll } from '../page';

// Categorical slots (validated for colour-vision deficiencies, up to three classes in one plot), the
// neutrals, the colours of roles (walls, mud, highlights), and the ends of a sequential blue ramp. The
// values are the light theme's; readColors() replaces them with the CSS tokens of the current theme
// (see _tokens.scss and _themes.scss) when the page loads and whenever the theme changes.
export const COLORS = {
  blue: '#2a78d6',
  orange: '#eb6834',
  aqua: '#1baf7a',
  yellow: '#eda100',
  violet: '#6250d6',
  red: '#e34948',
  ink: '#0f172a',
  text: '#1e293b',
  muted: '#64748b',
  faint: '#94a3b8',
  grid: '#e2e8f0',
  axis: '#cbd5e1',
  surface: '#ffffff',
  surface2: '#f8fafc',
  surface3: '#f1f5f9',
  neutral: '#f0efec',
  amber: '#b45309',
  amberSoft: '#fffbeb',
  amberLine: '#fde68a',
  primarySoft: '#eff4ff',
  wall: '#334155',
  mud: '#eadfcf',
  mudHatch: '#cdb999',
  quiet: '#dfe5ee',
  rampStart: '#f1f6fe',
  rampEnd: '#0d366b',
};

const TOKENS = {
  blue: '--viz-blue',
  orange: '--viz-orange',
  aqua: '--viz-aqua',
  yellow: '--viz-yellow',
  violet: '--viz-violet',
  red: '--viz-red',
  ink: '--ink',
  text: '--text',
  muted: '--muted',
  faint: '--faint',
  grid: '--line',
  axis: '--line-strong',
  surface: '--surface',
  surface2: '--surface-2',
  surface3: '--surface-3',
  neutral: '--viz-neutral',
  amber: '--viz-amber',
  amberSoft: '--amber-soft',
  amberLine: '--amber-line',
  primarySoft: '--primary-soft',
  wall: '--viz-wall',
  mud: '--viz-mud',
  mudHatch: '--viz-mud-hatch',
  quiet: '--viz-quiet',
  rampStart: '--viz-ramp-start',
  rampEnd: '--viz-ramp-end',
};

const LIGHT = { ...COLORS };

export const CLASS_COLORS = [COLORS.blue, COLORS.orange, COLORS.aqua];

// The light theme's ramp, tuned by eye; the dark themes go straight from a dark start to a bright blue.
// Labels on ramp colours choose their own colour with textOn().
const BLUE_RAMP = ['#cde2fb', '#b7d3f6', '#9ec5f4', '#86b6ef', '#6da7ec', '#5598e7', '#3987e5',
  '#2a78d6', '#256abf', '#1c5cab', '#184f95', '#104281', '#0d366b'];

let dark = false;

function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);

  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

// Relative luminance (WCAG) of "#rrggbb" or "rgb(r, g, b)".
function luminance(color) {
  const channels = color.startsWith('#') ? hexToRgb(color) : (color.match(/\d+(\.\d+)?/g) || [0, 0, 0]).slice(0, 3).map(Number);
  const [r, g, b] = channels.map(v => {
    const c = v / 255;

    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Reads the colours of the current theme from the CSS tokens (each a six-digit hex colour).
function readColors() {
  const style = window.getComputedStyle(document.documentElement);

  Object.entries(TOKENS).forEach(([key, token]) => {
    const value = style.getPropertyValue(token).trim().toLowerCase();

    COLORS[key] = /^#[0-9a-f]{6}$/.test(value) ? value : LIGHT[key];
  });
  CLASS_COLORS.splice(0, CLASS_COLORS.length, COLORS.blue, COLORS.orange, COLORS.aqua);
  dark = luminance(COLORS.surface) < 0.2;
}

readColors();

// Whether the current theme is a dark one (the drawings use stronger shadows and glows there, and
// lighter ones on a white page, where additive glow would wash out).
export function isDark() {
  return dark;
}

function mix(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));

  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

// "#rrggbb" between two "#rrggbb" colours (t = 0: a, t = 1: b): a shade derived from the theme's colours,
// for a drawing that is coloured again when the theme changes (not for SVG attributes, which recolor()
// swaps by the exact values of COLORS).
export function mixHex(a, b, t) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const channel = i => Math.round(ca[i] + (cb[i] - ca[i]) * t).toString(16).padStart(2, '0');

  return `#${channel(0)}${channel(1)}${channel(2)}`;
}

// t in [0, 1] -> a colour on the blue ramp (0 is the near-surface step).
export function sequential(t, from = COLORS.rampStart) {
  const x = Math.min(1, Math.max(0, t));

  if (dark) {
    return mix(from, COLORS.rampEnd, x);
  }

  if (x < 1 / BLUE_RAMP.length) {
    return mix(from, BLUE_RAMP[0], x * BLUE_RAMP.length);
  }

  const position = x * (BLUE_RAMP.length - 1);
  const index = Math.min(BLUE_RAMP.length - 2, Math.floor(position));

  return mix(BLUE_RAMP[index], BLUE_RAMP[index + 1], position - index);
}

// t in [-1, 1] -> blue (negative), neutral grey (0), red or the given warm pole (positive).
export function diverging(t, negative = COLORS.blue, positive = COLORS.red) {
  const x = Math.min(1, Math.max(-1, t));

  return x < 0 ? mix(COLORS.neutral, negative, -x) : mix(COLORS.neutral, positive, x);
}

// "#rrggbb" -> [r, g, b], for pixel-level drawing (ImageData).
export function rgbOf(hex) {
  return hexToRgb(hex);
}

// White or near-black text, whichever reads better on the given background colour.
export function textOn(color) {
  return luminance(color) > 0.25 ? '#0f172a' : '#ffffff';
}

export function withAlpha(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Seeded pseudo-random numbers, so that "random" data is the same on every visit.
export { createRandom } from './random';

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function fmt(value, digits = 2) {
  if (value === Infinity) {
    return '+∞';
  }

  if (value === -Infinity) {
    return '−∞';
  }

  if (Number.isNaN(value)) {
    return 'NaN';
  }

  // A real minus sign; and no "-0".
  const text = (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toFixed(digits);

  return text.replace('-', '−');
}

const SUPERSCRIPT = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻' };

// 3.2e-215 -> "3.20 × 10⁻²¹⁵"
export function scientific(x, digits = 2) {
  if (x === 0) {
    return '0';
  }

  if (!Number.isFinite(x)) {
    return Number.isNaN(x) ? 'NaN' : x > 0 ? 'Infinity' : '−Infinity';
  }

  const [mantissa, exponent] = x.toExponential(digits).split('e');
  const power = Number(exponent);

  if (power === 0) {
    return mantissa.replace('-', '−');
  }

  return `${mantissa.replace('-', '−')} × 10${String(power).split('').map(c => SUPERSCRIPT[c]).join('')}`;
}

// One query, read whenever needed: it follows the setting while the page is open.
const reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

export function prefersReducedMotion() {
  return reducedMotion.matches;
}

// Calls `listener` with the new value when the setting changes while the page is shown.
export function onReducedMotion(listener) {
  reducedMotion.addEventListener('change', () => listener(reducedMotion.matches), { signal: pageSignal() });
}

let idCounter = 0;

export function uid(prefix = 'vz') {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

// el('button', { class: 'x', onClick: fn, 'aria-label': 'y' }, 'text', childNode, ...)
// Text is always inserted as text, never parsed as HTML.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);

  setProps(node, props);
  append(node, children);

  return node;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

export function svg(tag, props = {}, ...children) {
  const node = document.createElementNS(SVG_NS, tag);

  setProps(node, props);
  append(node, children);

  return node;
}

function setProps(node, props) {
  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) {
      return;
    }

    if (key === 'class') {
      node.setAttribute('class', value);
    } else if (key === 'text') {
      node.textContent = value;
    } else if (/^on[A-Z]/.test(key)) {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      node.setAttribute(key, value === true ? '' : String(value));
    }
  });
}

function append(node, children) {
  children.flat(Infinity).forEach(child => {
    if (child === undefined || child === null || child === false) {
      return;
    }

    // Catches a control object passed instead of its .node.
    if (typeof child === 'object' && !(child instanceof Node)) {
      throw new TypeError('el(): a child is an object, not a DOM node');
    }

    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
}

// --- Motion -----------------------------------------------------------------------------------

// A number that follows its target like a critically damped spring: it comes to rest without overshooting,
// in about 5 / rate seconds, and keeps its speed when the target moves on while it is still on its way, so
// a decision line that turns again during training glides instead of jerking. Each step is the exact
// solution over dt, so a long frame cannot make it overshoot or blow up. With reduced motion, set() jumps.
export function createSpring(value = 0, { rate = 14, precision = 1e-3 } = {}) {
  const spring = {
    value,
    velocity: 0,
    target: value,
    set(target) {
      spring.target = target;

      if (reducedMotion.matches) {
        spring.jump(target);
      }

      return spring;
    },
    // To a value at once (a new data set, a resize: nothing to animate from).
    jump(next) {
      spring.value = next;
      spring.target = next;
      spring.velocity = 0;
      return spring;
    },
    // Advances by dt seconds; false once it is at rest on its target.
    step(dt) {
      const offset = spring.value - spring.target;

      if (Math.abs(offset) < precision && Math.abs(spring.velocity) < precision * rate) {
        spring.value = spring.target;
        spring.velocity = 0;
        return false;
      }

      const decay = Math.exp(-rate * dt);
      const c = spring.velocity + rate * offset;
      const linear = offset + c * dt;

      spring.value = spring.target + linear * decay;
      spring.velocity = (c - rate * linear) * decay;
      return true;
    },
  };

  return spring;
}

// Easing for transitions of a fixed length, t in [0, 1]: a quick start that settles softly, like a mass
// coming to rest, and the symmetric curve for a value that leaves and arrives at rest.
export const ease = {
  out: t => 1 - (1 - t) ** 3,
  inOut: t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
};

// One frame loop per figure for everything in it that moves without being played: the springs of its
// drawing, the numbers that count, the charts that morph. It is a createLoop, so it runs only while
// something moves, the figure is on screen and the tab is visible, and it ends with the page view.
const motions = new WeakMap();

function motionOf(figure) {
  let motion = motions.get(figure);

  if (!motion) {
    const tasks = [];
    const loop = createLoop(figure, dt => {
      const seconds = dt / 1000;

      // Backwards, so that a finished task can be swapped with the last one (no new array a frame).
      for (let i = tasks.length - 1; i >= 0; i--) {
        if (!tasks[i].step(seconds)) {
          tasks[i].queued = false;
          tasks[i] = tasks[tasks.length - 1];
          tasks.pop();
        }
      }

      return tasks.length > 0;
    });

    motion = { tasks, loop };
    motions.set(figure, motion);
  }

  return motion;
}

// Calls task.step(seconds) once a frame, in the motion loop of `figure`, until it returns false. A task is
// a plain object (it gets a `queued` flag); adding it again while it runs does nothing.
export function animate(figure, task) {
  const motion = motionOf(figure);

  if (!task.queued) {
    task.queued = true;
    motion.tasks.push(task);
  }

  motion.loop.start();
}

// The drawing of a figure that moves to each new state instead of jumping there: after run(), draw(seconds)
// is called once a frame for as long as one of its springs moves (once, if none does), or as long as draw
// returns true (for easing of its own, by the seconds since the previous frame). A figure calls run() where
// it used to call draw(), and draws from the springs' values; a draw called directly gets no seconds.
export function createAnimator(figure, draw) {
  const springs = [];
  const task = {
    queued: false,
    step(seconds) {
      let moving = false;

      for (let i = 0; i < springs.length; i++) {
        if (springs[i].step(seconds)) {
          moving = true;
        }
      }

      return draw(seconds) === true || moving;
    },
  };

  return {
    spring(value, options) {
      const spring = createSpring(value, options);

      springs.push(spring);

      return spring;
    },
    run: () => animate(figure, task),
    // Every spring to its target at once (a new data set, a resize, a change of theme).
    settle() {
      springs.forEach(spring => spring.jump(spring.target));
    },
  };
}

// --- Controls ---------------------------------------------------------------------------------

export function button(label, onClick, { primary = false, title, ariaLabel } = {}) {
  return el('button', {
    type: 'button',
    class: primary ? 'vz-btn vz-btn--primary' : 'vz-btn',
    title,
    'aria-label': ariaLabel,
    onClick,
  }, label);
}

// A play/pause toggle button bound to a loop (with a play or pause glyph drawn by CSS).
export function playButton(loop, { play = 'Play', pause = 'Pause' } = {}) {
  const node = button(play, () => loop.toggle(), { primary: true });

  node.classList.add('vz-btn--play');
  loop.onChange(running => {
    node.textContent = running ? pause : play;
    node.setAttribute('aria-pressed', String(running));
  });
  node.setAttribute('aria-pressed', 'false');

  return node;
}

// Segmented control: options = [{ value, label }]. A thumb slides behind the pressed button: it takes the
// button's box at once and is animated from where it was by a transform (FLIP), which the compositor runs.
// Until it has been measured (the control is not laid out yet), the pressed button has a background of its own.
export function segmented(options, value, onChange, ariaLabel) {
  let current = value;
  let placed = null;
  const thumb = el('span', { class: 'vz-seg__thumb', 'aria-hidden': 'true' });
  const node = el('div', { class: 'vz-seg', role: 'group', 'aria-label': ariaLabel }, thumb);
  const buttons = options.map(option => el('button', {
    type: 'button',
    'aria-pressed': String(option.value === value),
    onClick: () => set(option.value, true),
  }, option.label));

  function place(slide) {
    const target = buttons[options.findIndex(option => option.value === current)];

    if (!target || !target.offsetWidth) {
      return;
    }

    const box = { x: target.offsetLeft, y: target.offsetTop, w: target.offsetWidth, h: target.offsetHeight };
    const from = placed;

    placed = box;
    thumb.style.width = `${box.w}px`;
    thumb.style.height = `${box.h}px`;
    thumb.style.transform = `translate(${box.x}px, ${box.y}px)`;
    node.classList.add('has-thumb');

    if (slide && from && thumb.animate && !reducedMotion.matches && (from.x !== box.x || from.y !== box.y || from.w !== box.w)) {
      thumb.animate([
        { transform: `translate(${from.x}px, ${from.y}px) scale(${from.w / box.w}, ${from.h / box.h})` },
        { transform: `translate(${box.x}px, ${box.y}px)` },
      ], { duration: 340, easing: 'cubic-bezier(.3, 1.22, .45, 1)' });
    }
  }

  function set(next, notify = false) {
    current = next;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i].value === next)));
    place(true);

    if (notify) {
      onChange(next);
    }
  }

  node.append(...buttons);
  observeResize(node, () => place(false));

  return { node, set, get: () => current };
}

// A range input with a filled track (--vz-fill) and, when it has few positions, a tick for each of them.
export function slider({ label, min, max, step = 1, value, format = v => String(v), onInput, width }) {
  const id = uid('range');
  const input = el('input', { type: 'range', id, min, max, step, value });
  const output = el('output', { for: id }, format(value));
  const positions = Math.round((max - min) / step);
  const track = el('span', { class: 'vz-range__track' }, input);
  const node = el('div', { class: 'vz-range' }, el('label', { for: id }, label), track, output);

  if (positions > 0 && positions <= 12) {
    track.classList.add('has-ticks');
    track.append(el('span', { class: 'vz-range__ticks', 'aria-hidden': 'true' },
      Array.from({ length: positions + 1 }, (x, i) => el('i', { style: `left:${(100 * i) / positions}%` }))));
  }

  if (width) {
    node.style.setProperty('--vz-range-width', width);
  }

  const fill = () => {
    const share = (Number(input.value) - min) / (max - min || 1);

    input.style.setProperty('--vz-fill', `${(100 * share).toFixed(2)}%`);
  };

  input.addEventListener('input', () => {
    const v = Number(input.value);

    output.textContent = format(v);
    fill();
    onInput(v);
  });

  fill();

  return {
    node,
    input,
    get: () => Number(input.value),
    set(v) {
      input.value = v;
      output.textContent = format(Number(input.value));
      fill();
    },
  };
}

export function select(options, value, onChange, ariaLabel) {
  const node = el('select', { class: 'vz-select', 'aria-label': ariaLabel },
    options.map(option => el('option', { value: option.value, selected: option.value === value }, option.label)));

  node.addEventListener('change', () => onChange(node.value));

  return node;
}

// A real checkbox (keyboard, screen readers), drawn as a box with a tick that CSS draws over it.
export function checkbox(label, checked, onChange) {
  const input = el('input', { type: 'checkbox', checked });
  const box = el('span', { class: 'vz-check__box', 'aria-hidden': 'true' },
    svg('svg', { viewBox: '0 0 16 16', focusable: 'false' }, svg('path', { d: 'M3.75 8.4l2.75 2.75 5.75-6' })));
  const node = el('label', { class: 'vz-check' }, input, box, label);

  input.addEventListener('change', () => onChange(input.checked));

  return { node, input, get: () => input.checked };
}

// The numbers in a read-out such as "3 / 5 = 0.60", "(−0.41, 0.59)" or "1,024", so that it can count from
// one value to the next: the text between the numbers, and each number with its decimals and style.
const NUMBER = /[−-]?\d+(?:,\d{3})*(?:\.\d+)?/g;

function readNumbers(text) {
  const tokens = text.match(NUMBER);

  if (!tokens) {
    return null;
  }

  return {
    literals: text.split(NUMBER),
    values: tokens.map(token => Number(token.replace('−', '-').replace(/,/g, ''))),
    decimals: tokens.map(token => (token.split('.')[1] || '').length),
    grouped: tokens.map(token => token.includes(',')),
    minus: tokens.map(token => token[0] === '−'),
  };
}

function sameShape(a, b) {
  return a.literals.length === b.literals.length && a.literals.every((part, i) => part === b.literals[i]);
}

function numberLike(value, decimals, grouped, unicodeMinus) {
  const rounded = Number(value.toFixed(decimals));
  const size = Math.abs(rounded);
  const body = grouped
    ? size.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : size.toFixed(decimals);

  return rounded < 0 ? `${unicodeMinus ? '−' : '-'}${body}` : body;
}

function numbersBetween(from, to, t) {
  let text = to.literals[0];

  for (let i = 0; i < to.values.length; i++) {
    text += numberLike(from.values[i] + (to.values[i] - from.values[i]) * t, to.decimals[i], to.grouped[i],
      to.minus[i] || from.minus[i]) + to.literals[i + 1];
  }

  return text;
}

// Updates closer together than this (a played run, a dragged slider) show their exact values at once; a
// single change (a click, a step) counts to its new value.
const CONTINUOUS_MS = 250;
const COUNT_SECONDS = 0.5;

export function stat(label, initial = '–') {
  const name = el('span', {}, label);
  const value = el('b', {}, initial);
  const node = el('div', { class: 'vz-stat' }, name, value);
  let changed = 0;

  // Counts from the shown numbers to the new ones, then shows the exact new text.
  const count = {
    queued: false,
    t: 1,
    text: String(initial),
    from: null,
    to: null,
    step(seconds) {
      count.t = Math.min(1, count.t + seconds / COUNT_SECONDS);
      value.textContent = count.t < 1 ? numbersBetween(count.from, count.to, ease.out(count.t)) : count.text;

      return count.t < 1;
    },
  };

  return {
    node,
    set: text => {
      const next = String(text);

      if (next === count.text) {
        return;
      }

      const now = performance.now();
      const single = now - changed > CONTINUOUS_MS;
      const figure = single && !reducedMotion.matches && node.isConnected ? node.closest('figure.viz') : null;
      const from = figure ? readNumbers(value.textContent) : null;
      const to = from ? readNumbers(next) : null;

      changed = now;
      count.text = next;

      if (to && sameShape(from, to)) {
        count.from = from;
        count.to = to;
        count.t = 0;
        animate(figure, count);
      } else {
        count.t = 1;
        value.textContent = next;
      }
    },
    setLabel: text => { name.textContent = text; },
  };
}

// items: [{ color, label }] or [{ style, label }], optionally with the shape of the figure's markers
// (shape: 'circle', 'square' or 'triangle'). A style that depends on derived colours (a ramp, a gradient)
// can be a function: it is evaluated again when the theme changes.
export function legend(items) {
  return el('ul', { class: 'vz-legend' }, items.map(item => {
    const swatch = el('i', {
      'aria-hidden': 'true',
      class: item.shape ? `is-${item.shape}` : undefined,
      style: swatchStyle(item),
    });

    if (typeof item.style === 'function') {
      const entry = { swatch, item };

      themed.swatches.add(entry);
      onPageEnd(() => themed.swatches.delete(entry));
    }

    return el('li', {}, swatch, item.label);
  }));
}

function swatchStyle(item) {
  if (typeof item.style === 'function') {
    return item.style();
  }

  return item.style || `background:${item.color}`;
}

// --- Figure frame -----------------------------------------------------------------------------

// Builds the header and body of a figure placeholder:
//   <figure class="viz" data-viz="..."><figcaption class="viz__caption">...</figcaption></figure>
export function frame(figure, title) {
  const head = el('div', { class: 'viz__head' }, el('p', { class: 'viz__title' }, title));
  const body = el('div', { class: 'viz__body' });
  const caption = figure.querySelector('figcaption');

  figure.insertBefore(head, caption);
  figure.insertBefore(body, caption);

  return { head, body };
}

// Mounts every figure on the page that has a builder in `builders`. A figure whose builder throws
// stays hidden (see _viz.scss), so the page never shows a broken frame.
//
// Building every figure at load holds the page up (0.1 s for Week 3 on a slow phone), so only the figures
// above or near the screen are built at once. Each of the others is built when it comes within AHEAD px of
// the screen, when the browser is idle after the load, before a jump to a section below it (the event
// 'introai:jump', from utils.js) and before printing. A figure is empty until it is built and then grows by
// 600-1400 px; a figure built above the reading area scrolls the page by as much, so that what the reader
// sees stays in place. After a reload or a step back in the history, the browser restores the old scroll
// position for the old layout, so then every figure is built at once, as before.
const AHEAD = 600;

export function mountAll(builders) {
  const pending = new Set([...document.querySelectorAll('figure.viz[data-viz]')].filter(figure => builders[figure.dataset.viz]));
  const restored = restoringScroll();
  const signal = pageSignal();
  let observer = null;

  // The reader has moved on to another page: the figures that were not built yet never will be.
  onPageEnd(() => {
    pending.clear();

    if (observer) {
      observer.disconnect();
    }
  });

  const header = () => {
    const bar = document.querySelector('.header-wrapper');

    return bar ? bar.getBoundingClientRect().height : 0;
  };

  function build(figure) {
    if (!pending.delete(figure)) {
      return;
    }

    if (observer) {
      observer.unobserve(figure);
    }

    const above = figure.offsetParent !== null && figure.getBoundingClientRect().top < header();
    const height = figure.offsetHeight;
    const root = document.documentElement;

    // Browsers with scroll anchoring would move the page too: only one of the two may.
    root.style.overflowAnchor = 'none';

    try {
      builders[figure.dataset.viz](figure);
      figure.classList.add('is-ready');
    } catch (error) {
      console.error(`Interactive figure "${figure.dataset.viz}" failed:`, error);
    }

    if (above && figure.offsetHeight !== height) {
      window.scrollTo(window.scrollX, window.scrollY + figure.offsetHeight - height);
    }

    root.style.overflowAnchor = '';
  }

  if (restored || !('IntersectionObserver' in window)) {
    pending.forEach(build);
    return;
  }

  // Above or near the screen: now. With an address like #section, the page is already scrolled there.
  [...pending]
    .filter(figure => figure.offsetParent !== null && figure.getBoundingClientRect().top < window.innerHeight + AHEAD)
    .forEach(build);

  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        build(entry.target);
      }
    });
  }, { rootMargin: `${AHEAD}px 0px` });
  pending.forEach(figure => observer.observe(figure));

  document.addEventListener('introai:jump', event => {
    const { target } = event.detail;

    [...pending]
      .filter(figure => figure.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)
      .forEach(build);
  }, { signal });

  window.addEventListener('beforeprint', () => pending.forEach(build), { signal });

  // The rest one at a time, whenever the browser has nothing else to do.
  const idle = window.requestIdleCallback
    ? callback => window.requestIdleCallback(callback, { timeout: 3000 })
    : callback => window.setTimeout(callback, 200);

  const next = () => {
    const [figure] = pending;

    if (figure) {
      build(figure);
      idle(next);
    }
  };

  if (document.readyState === 'complete') {
    idle(next);
  } else {
    window.addEventListener('load', () => idle(next), { once: true, signal });
  }
}

// --- Theme changes ----------------------------------------------------------------------------

// When the reader changes the colour theme (theme.js), the figures follow without losing their state:
// the canvases are redrawn, the palette colours written into the figures' markup (SVG fills, legend
// swatches) are swapped for the new ones, and figures that use derived colours re-render.
const themed = { canvases: new Set(), swatches: new Set(), listeners: new Set() };

export function onThemeChange(listener) {
  themed.listeners.add(listener);
  onPageEnd(() => themed.listeners.delete(listener));
}

// A ResizeObserver on `target` for as long as its page is shown.
export function observeResize(target, callback) {
  if (!('ResizeObserver' in window)) {
    window.addEventListener('resize', () => callback([]), { signal: pageSignal() });
    return;
  }

  const observer = new ResizeObserver(callback);

  observer.observe(target);
  onPageEnd(() => observer.disconnect());
}

function recolor(root, swaps) {
  const swap = value => value.replace(/#([0-9a-f]{6})([0-9a-f]{2})?(?![0-9a-f])/gi, (match, hex, alpha) => {
    const next = swaps.get(`#${hex.toLowerCase()}`);

    return next ? next + (alpha || '') : match;
  });

  [root, ...root.querySelectorAll('[style], [fill], [stroke]')].forEach(node => {
    ['style', 'fill', 'stroke'].forEach(name => {
      const value = node.getAttribute(name);

      if (value && value.includes('#')) {
        const next = swap(value);

        if (next !== value) {
          node.setAttribute(name, next);
        }
      }
    });
  });
}

document.addEventListener('introai:themechange', () => {
  const previous = { ...COLORS };

  readColors();

  const swaps = new Map(Object.keys(COLORS).filter(key => previous[key] !== COLORS[key]).map(key => [previous[key], COLORS[key]]));

  if (!swaps.size) {
    return;
  }

  // The markers of the old theme (their shadows differ too) are not drawn again.
  sprites.clear();
  document.querySelectorAll('figure.viz').forEach(figure => recolor(figure, swaps));
  themed.swatches.forEach(({ swatch, item }) => swatch.setAttribute('style', item.style()));
  themed.canvases.forEach(({ view, onResize }) => {
    if (view.width) {
      onResize(view);
    }
  });
  themed.listeners.forEach(listener => listener());
});

// --- Canvas -----------------------------------------------------------------------------------

// The pixel ratio of each canvas made by createCanvas, for the markers drawn from pictures (below).
const ratios = new WeakMap();

// A canvas that fills the width of `parent` and keeps a height of width * aspect (clamped). Drawing
// uses CSS pixels; the backing store is scaled for sharp lines on high-DPI screens (at most 2 device
// pixels per CSS pixel: beyond that the lines are no sharper to the eye, and the canvas four times larger).
export function createCanvas(parent, { aspect = 0.5, minHeight = 180, maxHeight = 560, onResize, label } = {}) {
  const canvas = el('canvas', { role: 'img', 'aria-label': label });
  const ctx = canvas.getContext('2d');
  const view = { canvas, ctx, width: 0, height: 0, ratio: 1 };

  parent.append(canvas);

  if (onResize) {
    const entry = { view, onResize };

    themed.canvases.add(entry);
    onPageEnd(() => themed.canvases.delete(entry));
  }

  // The first sizing does not call onResize: the caller has not received `view` yet.
  const resize = (notify = true) => {
    const width = Math.floor(parent.clientWidth);
    const ratio = Math.min(2, window.devicePixelRatio || 1);

    if (!width || (width === view.width && ratio === view.ratio)) {
      return;
    }

    const height = Math.round(clamp(width * aspect, minHeight, maxHeight));

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ratios.set(ctx, ratio);
    view.width = width;
    view.height = height;
    view.ratio = ratio;

    if (onResize && notify) {
      onResize(view);
    }
  };

  view.resize = resize;
  observeResize(parent, () => resize());

  // The browser can take away what a canvas shows (the graphics card was reset) and give the canvas back empty: it is drawn
  // again, as for a new size. The pictures of the markers may have gone with it.
  canvas.addEventListener('contextrestored', () => {
    ctx.setTransform(view.ratio, 0, 0, view.ratio, 0, 0);
    sprites.clear();

    if (onResize && view.width) {
      onResize(view);
    }
  });

  resize(false);

  return view;
}

export function pointerPosition(canvas, event) {
  const rect = canvas.getBoundingClientRect();

  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

// --- Animation --------------------------------------------------------------------------------

// requestAnimationFrame loop that runs only while `figure` is on screen and the tab is visible.
// tick(dt) gets the elapsed milliseconds since the previous frame (capped) and may return false to
// stop the loop.
export function createLoop(figure, tick) {
  let running = false;
  // Not on screen until the observer says so: a figure built further down does not draw a frame.
  let visible = !('IntersectionObserver' in window);
  let frameId = 0;
  let last = 0;
  const listeners = [];

  const notify = () => listeners.forEach(listener => listener(running));

  const frameFn = time => {
    frameId = 0;

    if (!running || !visible || document.hidden) {
      last = 0;
      return;
    }

    const dt = last ? Math.min(64, time - last) : 16;
    last = time;

    if (tick(dt) === false) {
      stop();
      return;
    }

    frameId = window.requestAnimationFrame(frameFn);
  };

  const schedule = () => {
    if (running && visible && !document.hidden && !frameId) {
      frameId = window.requestAnimationFrame(frameFn);
    }
  };

  function start() {
    if (!running) {
      running = true;
      last = 0;
      schedule();
      notify();
    }
  }

  function stop() {
    if (running) {
      running = false;
      notify();
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      schedule();
    }, { rootMargin: '100px' });

    observer.observe(figure);
    onPageEnd(() => observer.disconnect());
  }

  document.addEventListener('visibilitychange', schedule, { signal: pageSignal() });

  // The page is left: no more frames.
  onPageEnd(() => {
    running = false;

    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  });

  return {
    start,
    stop,
    toggle: () => (running ? stop() : start()),
    isRunning: () => running,
    onChange: listener => listeners.push(listener),
  };
}

// --- Line chart -------------------------------------------------------------------------------

// A line chart on a canvas with solid hairline gridlines, an optional horizontal reference line,
// optional shaded horizontal bands and a crosshair read-out that follows the pointer or the arrow keys. For a screen
// reader it is a slider over the points, whose value is what the crosshair shows.
// series: [{ name, color }]; setData(xs, ys[]) where ys[k][i] belongs to series k at xs[i]. A chart of one
// series lays a soft gradient under its line. setData(xs, ys, { animate: true }) morphs the lines from the
// old values to the new ones (same number of points) instead of jumping.
// bands: [{ from, to, label, color }], ranges of y to shade.
export function lineChart(parent, {
  series, height = 180, xLabel = '', yMin, yMax, yFormat = v => fmt(v, 2), xFormat = v => String(v),
  reference, bands = [], label, integer = false,
}) {
  const stage = el('div', { class: 'vz-stage vz-chart', style: 'position:relative' });
  const tip = el('div', { class: 'vz-tip', 'aria-hidden': 'true' });

  if (parent) {
    parent.append(stage);
  }

  let xs = [];
  let ys = series.map(() => []);
  let hover = -1;
  const pad = { left: 46, right: 14, top: 12, bottom: 30 };
  const ticks = [];
  const gradients = new Map();
  // The morph: the values shown when setData was called, and how far the lines are from them to the new ones.
  const from = series.map(() => new Float64Array(0));
  const progress = createSpring(1, { rate: 16, precision: 1e-3 });
  const morph = { queued: false, step: seconds => { const moving = progress.step(seconds); draw(); return moving; } };

  const view = createCanvas(stage, {
    aspect: height / 600,
    minHeight: height,
    maxHeight: height,
    label,
    onResize: () => { gradients.clear(); draw(); },
  });

  const { canvas } = view;

  stage.append(tip);
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'slider');

  // The value of series k at point i as drawn (between the old and the new value during a morph).
  function shown(k, i) {
    const target = ys[k][i];
    const p = progress.value;

    if (p >= 1 || i >= from[k].length || !Number.isFinite(from[k][i]) || !Number.isFinite(target)) {
      return target;
    }

    return from[k][i] + (target - from[k][i]) * p;
  }

  function bounds() {
    let lo = yMin;
    let hi = yMax;

    if (lo === undefined || hi === undefined) {
      let dataLo = Infinity;
      let dataHi = -Infinity;

      for (let k = 0; k < ys.length; k++) {
        for (let i = 0; i < ys[k].length; i++) {
          const v = ys[k][i];

          if (Number.isFinite(v)) {
            dataLo = Math.min(dataLo, v);
            dataHi = Math.max(dataHi, v);
          }
        }
      }

      if (dataLo > dataHi) {
        dataLo = 0;
        dataHi = 1;
      }

      lo = lo === undefined ? dataLo : lo;
      hi = hi === undefined ? dataHi : hi;
    }

    if (hi - lo < 1e-9) {
      hi = lo + (integer ? 4 : 1);
    }

    return [lo, hi];
  }

  // Into the reused array `ticks`.
  function niceTicks(lo, hi, count = 4) {
    const span = hi - lo;
    const rough = span / count;
    const magnitude = 10 ** Math.floor(Math.log10(rough));
    const steps = [1, 2, 2.5, 5, 10];
    let nice = 10 * magnitude;

    for (let i = 0; i < steps.length; i++) {
      if (span / (steps[i] * magnitude) <= count + 0.5) {
        nice = steps[i] * magnitude;
        break;
      }
    }

    const step = integer ? Math.max(1, Math.round(nice)) : nice;

    ticks.length = 0;

    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) {
      ticks.push(Math.abs(v) < 1e-12 ? 0 : v);
    }
  }

  function scales() {
    const [lo, hi] = bounds();
    const x0 = xs.length ? xs[0] : 0;
    const x1 = xs.length > 1 ? xs[xs.length - 1] : x0 + 1;
    const w = view.width - pad.left - pad.right;
    const h = view.height - pad.top - pad.bottom;

    return {
      lo,
      hi,
      sx: x => pad.left + ((x - x0) / (x1 - x0 || 1)) * w,
      sy: y => pad.top + (1 - (y - lo) / (hi - lo)) * h,
    };
  }

  // The soft fill under the line of a one-series chart, made again only when the size or theme changes.
  function areaGradient(ctx, color) {
    let gradient = gradients.get(color);

    if (!gradient) {
      gradient = ctx.createLinearGradient(0, pad.top, 0, view.height - pad.bottom);
      gradient.addColorStop(0, withAlpha(color, dark ? 0.3 : 0.2));
      gradient.addColorStop(1, withAlpha(color, 0));
      gradients.set(color, gradient);
    }

    return gradient;
  }

  // The path of series k, as one or more runs between missing values.
  function trace(ctx, k, sx, sy, lo, hi) {
    let pen = false;

    ctx.beginPath();

    for (let i = 0; i < xs.length; i++) {
      const v = shown(k, i);

      if (!Number.isFinite(v)) {
        pen = false;
        continue;
      }

      const x = sx(xs[i]);
      const y = sy(clamp(v, lo, hi));

      if (pen) {
        ctx.lineTo(x, y);
      } else {
        ctx.moveTo(x, y);
        pen = true;
      }
    }
  }

  function fillArea(ctx, k, sx, sy, lo, hi, color) {
    const base = view.height - pad.bottom;
    let start = -1;

    ctx.fillStyle = areaGradient(ctx, color);

    for (let i = 0; i <= xs.length; i++) {
      const v = i < xs.length ? shown(k, i) : NaN;

      if (Number.isFinite(v)) {
        if (start < 0) {
          start = i;
          ctx.beginPath();
          ctx.moveTo(sx(xs[i]), base);
        }

        ctx.lineTo(sx(xs[i]), sy(clamp(v, lo, hi)));
      } else if (start >= 0) {
        ctx.lineTo(sx(xs[i - 1]), base);
        ctx.closePath();
        ctx.fill();
        start = -1;
      }
    }
  }

  function draw() {
    const { ctx, width, height: H } = view;

    if (!width) {
      return;
    }

    const { lo, hi, sx, sy } = scales();

    ctx.clearRect(0, 0, width, H);
    ctx.font = '11px "Inter Variable", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 1;

    niceTicks(lo, hi);

    for (let i = 0; i < ticks.length; i++) {
      const y = Math.round(sy(ticks[i])) + 0.5;

      ctx.strokeStyle = COLORS.grid;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = COLORS.muted;
      ctx.textAlign = 'right';
      ctx.fillText(yFormat(ticks[i]), pad.left - 8, y);
    }

    ctx.strokeStyle = COLORS.axis;
    ctx.beginPath();
    ctx.moveTo(pad.left, H - pad.bottom + 0.5);
    ctx.lineTo(width - pad.right, H - pad.bottom + 0.5);
    ctx.stroke();

    if (xs.length) {
      ctx.fillStyle = COLORS.muted;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillText(xFormat(xs[0]), pad.left, H - pad.bottom + 7);
      ctx.textAlign = 'right';
      ctx.fillText(xFormat(xs[xs.length - 1]), width - pad.right, H - pad.bottom + 7);
      ctx.textAlign = 'center';
      ctx.fillText(xLabel, (pad.left + width - pad.right) / 2, H - pad.bottom + 7);
    }

    bands.forEach(band => {
      const top = sy(clamp(Math.max(band.from, band.to), lo, hi));
      const bottom = sy(clamp(Math.min(band.from, band.to), lo, hi));

      if (bottom - top < 1) {
        return;
      }

      ctx.fillStyle = band.color || COLORS.yellow;
      ctx.globalAlpha = dark ? 0.2 : 0.16;
      ctx.fillRect(pad.left, top, width - pad.left - pad.right, bottom - top);
      ctx.globalAlpha = 0.6;
      ctx.fillRect(pad.left, Math.round(top), width - pad.left - pad.right, 1);
      ctx.globalAlpha = 1;

      if (band.label) {
        ctx.fillStyle = COLORS.muted;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(band.label, width - pad.right - 4, (top + bottom) / 2);
      }
    });

    if (reference && Number.isFinite(reference.value) && reference.value >= lo && reference.value <= hi) {
      const y = Math.round(sy(reference.value)) + 0.5;

      ctx.strokeStyle = COLORS.ink;
      ctx.globalAlpha = 0.55;
      ctx.setLineDash(DASH);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.setLineDash(SOLID);
      ctx.globalAlpha = 1;
      ctx.fillStyle = COLORS.ink;
      ctx.textBaseline = 'bottom';
      ctx.font = '600 11px "Inter Variable", system-ui, sans-serif';

      if (reference.align === 'right') {
        ctx.textAlign = 'right';
        ctx.fillText(reference.label, width - pad.right, y - 4);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText(reference.label, pad.left + 4, y - 4);
      }

      ctx.font = '11px "Inter Variable", system-ui, sans-serif';
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    series.forEach((s, k) => {
      const values = ys[k];
      const color = s.color;

      if (series.length === 1 && xs.length > 1) {
        fillArea(ctx, k, sx, sy, lo, hi, color);
      }

      // A wide, faint stroke under the line lifts it off the grid (a glow on the dark page).
      trace(ctx, k, sx, sy, lo, hi);
      ctx.strokeStyle = color;
      ctx.globalAlpha = dark ? 0.22 : 0.12;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.stroke();

      // End dot with a surface ring and a halo.
      const lastIndex = values.length - 1;

      if (lastIndex >= 0 && Number.isFinite(shown(k, lastIndex))) {
        const x = sx(xs[lastIndex]);
        const y = sy(clamp(shown(k, lastIndex), lo, hi));

        ctx.globalAlpha = dark ? 0.28 : 0.18;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        dot(ctx, x, y, 3.5, color);
      }
    });

    if (hover >= 0 && hover < xs.length) {
      const x = Math.round(sx(xs[hover])) + 0.5;

      ctx.strokeStyle = COLORS.faint;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, H - pad.bottom);
      ctx.stroke();

      series.forEach((s, k) => {
        const v = ys[k][hover];

        if (Number.isFinite(v)) {
          dot(ctx, sx(xs[hover]), sy(clamp(v, lo, hi)), 4, s.color);
        }
      });

      showTip(sx(xs[hover]));
    } else {
      tip.style.display = 'none';
    }
  }

  const xText = i => `${xLabel ? `${xLabel} ` : ''}${xFormat(xs[i])}`;
  const yText = (k, i) => (Number.isFinite(ys[k][i]) ? yFormat(ys[k][i]) : '–');

  function showTip(x) {
    tip.replaceChildren(
      el('div', { class: 'vz-tip__x' }, xText(hover)),
      ...series.map((s, k) => el('div', { class: 'vz-tip__row' },
        el('i', { style: `background:${s.color}` }),
        el('b', {}, yText(k, hover)),
        el('span', {}, s.name)))
    );
    tip.style.display = 'block';

    const left = x + 14 + tip.offsetWidth > view.width ? x - 14 - tip.offsetWidth : x + 14;

    tip.style.left = `${left}px`;
    tip.style.top = `${pad.top}px`;
  }

  function nearest(px) {
    if (!xs.length) {
      return -1;
    }

    const { sx } = scales();
    let best = 0;

    for (let i = 1; i < xs.length; i++) {
      if (Math.abs(sx(xs[i]) - px) < Math.abs(sx(xs[best]) - px)) {
        best = i;
      }
    }

    return best;
  }

  // The value of the slider: the point at the crosshair, or the last one.
  const current = () => (hover < 0 ? xs.length - 1 : hover);

  function describe() {
    const i = current();

    canvas.setAttribute('aria-valuemin', 0);
    canvas.setAttribute('aria-valuemax', Math.max(0, xs.length - 1));
    canvas.setAttribute('aria-valuenow', Math.max(0, i));
    canvas.setAttribute('aria-valuetext', i < 0 ? 'no values yet' : `${xText(i)}: ${series.map((s, k) => `${s.name} ${yText(k, i)}`).join(', ')}`);
  }

  // New data can come with every frame. It is described at most once a second, and not while the reader is on the chart, where
  // a screen reader would read out every change: there, the keys say when.
  let describing = 0;

  function describeSoon() {
    describing = describing || window.setTimeout(() => {
      describing = 0;

      if (document.activeElement !== canvas) {
        describe();
      }
    }, 1000);
  }

  function moveTo(i) {
    hover = i;
    draw();
  }

  describe();

  canvas.addEventListener('pointermove', event => moveTo(nearest(pointerPosition(canvas, event).x)));
  canvas.addEventListener('pointerleave', () => moveTo(-1));
  canvas.addEventListener('focus', describe);

  canvas.addEventListener('keydown', event => {
    const page = Math.ceil(xs.length / 10);
    const steps = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -page, PageUp: page, Home: -Infinity, End: Infinity };

    if (xs.length && event.key in steps && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      moveTo(clamp(current() + steps[event.key], 0, xs.length - 1));
      describe();
    }
  });

  canvas.addEventListener('blur', () => {
    moveTo(-1);
    describe();
  });

  return {
    node: stage,
    setData(nextXs, nextYs, { animate: morphing = false } = {}) {
      const figure = morphing && !reducedMotion.matches && nextXs.length === xs.length && xs.length > 1
        ? stage.closest('figure.viz') : null;

      if (figure) {
        series.forEach((s, k) => {
          if (from[k].length !== xs.length) {
            from[k] = new Float64Array(xs.length);
          }

          for (let i = 0; i < xs.length; i++) {
            from[k][i] = shown(k, i);
          }
        });
        progress.jump(0).set(1);
      } else {
        progress.jump(1);
      }

      xs = nextXs;
      ys = nextYs;

      if (hover >= xs.length) {
        hover = -1;
      }

      draw();
      describeSoon();

      if (figure) {
        animate(figure, morph);
      }
    },
    setReference(next) {
      reference = next;
      draw();
    },
    draw,
  };
}

const DASH = [4, 4];
const SOLID = [];

// --- Markers ----------------------------------------------------------------------------------

// Markers and dots are drawn from small pictures made once for each shape, size, colour and pixel ratio:
// each has a soft shadow under it, which drawn on the canvas would cost a blur for every marker in every
// frame, and the picture is placed on whole device pixels, so its edges stay crisp. The pictures are
// looked up without building a key string (nothing is allocated per marker), and made again when the
// theme changes.
const sprites = new Map();

function spriteFor(kind, shape, r, color, ring, ratio) {
  let byColor = sprites.get(color);

  if (!byColor) {
    byColor = new Map();
    sprites.set(color, byColor);
  }

  let byRing = byColor.get(ring);

  if (!byRing) {
    byRing = new Map();
    byColor.set(ring, byRing);
  }

  const key = ((kind * 4 + shape) * 4096 + Math.round(r * 16)) * 16 + Math.round(ratio * 4);
  let sprite = byRing.get(key);

  if (!sprite) {
    sprite = drawSprite(kind, shape, r, color, ring, ratio);
    byRing.set(key, sprite);
  }

  return sprite;
}

// kind 0: a marker (shape 0 circle, 1 square, 2 triangle) with a 1.75 px ring; kind 1: a dot with a 2 px ring.
function drawSprite(kind, shape, r, color, ring, ratio) {
  const ringWidth = kind ? 2 : 1.75;
  const half = Math.ceil(r * 1.2 + ringWidth + 4);
  const size = Math.ceil(2 * half * ratio);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  canvas.width = size;
  canvas.height = size;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const path = s => {
    ctx.beginPath();

    if (shape === 1) {
      ctx.rect(half - s * 0.9, half - s * 0.9, s * 1.8, s * 1.8);
    } else if (shape === 2) {
      ctx.moveTo(half, half - s * 1.15);
      ctx.lineTo(half + s * 1.05, half + s * 0.75);
      ctx.lineTo(half - s * 1.05, half + s * 0.75);
      ctx.closePath();
    } else {
      ctx.arc(half, half, s, 0, Math.PI * 2);
    }
  };

  ctx.save();
  ctx.shadowColor = dark ? 'rgba(0, 0, 0, .55)' : 'rgba(15, 23, 42, .22)';
  ctx.shadowBlur = 3 * ratio;
  ctx.shadowOffsetY = ratio;
  path(r + ringWidth);
  ctx.fillStyle = ring;
  ctx.fill();
  ctx.restore();
  path(r);
  ctx.fillStyle = color;
  ctx.fill();

  return { canvas, half, size };
}

function placeSprite(ctx, sprite, x, y) {
  const ratio = ratios.get(ctx) || 1;
  const left = Math.round((x - sprite.half) * ratio) / ratio;
  const top = Math.round((y - sprite.half) * ratio) / ratio;

  ctx.drawImage(sprite.canvas, left, top, sprite.size / ratio, sprite.size / ratio);
}

// A filled marker with a 2px surface ring.
export function dot(ctx, x, y, r, color, ring = COLORS.surface) {
  const ratio = ratios.get(ctx);

  if (!ratio) {
    ctx.beginPath();
    ctx.arc(x, y, r + 2, 0, Math.PI * 2);
    ctx.fillStyle = ring;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    return;
  }

  placeSprite(ctx, spriteFor(1, 0, r, color, ring, ratio), x, y);
}

// Class markers: circle, square, triangle (the shape repeats the colour, so the classes stay
// distinguishable without colour).
export function marker(ctx, shape, x, y, r, color, ring = COLORS.surface) {
  const ratio = ratios.get(ctx);

  if (!ratio) {
    const path = size => {
      ctx.beginPath();

      if (shape === 1) {
        ctx.rect(x - size * 0.9, y - size * 0.9, size * 1.8, size * 1.8);
      } else if (shape === 2) {
        ctx.moveTo(x, y - size * 1.15);
        ctx.lineTo(x + size * 1.05, y + size * 0.75);
        ctx.lineTo(x - size * 1.05, y + size * 0.75);
        ctx.closePath();
      } else {
        ctx.arc(x, y, size, 0, Math.PI * 2);
      }
    };

    path(r + 1.75);
    ctx.fillStyle = ring;
    ctx.fill();
    path(r);
    ctx.fillStyle = color;
    ctx.fill();
    return;
  }

  placeSprite(ctx, spriteFor(0, shape, r, color, ring, ratio), x, y);
}
