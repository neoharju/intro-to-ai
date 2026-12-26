// The header's network in WebGL 2 (hero-render.js): a deep field of nodes, of which the formation of the page
// (formations.js) stands in front, in focus, and the rest drifts behind it, out of focus, with dust in front and
// behind. Its pieces:
//
//   - the camera looks at the band of the header from 1000 px away: a node 150 px in front of the plane of the
//     formation is drawn 18 % larger than one on it, and the formation sways slowly so that its depth shows; the
//     eye drifts a little by itself and follows the pointer (parallax): what is in front of the plane and what is
//     behind it shift against each other while the plane stays still;
//   - a change of page (message `page`) morphs the formation into the next as a wave from left to right, like a
//     forward pass. The nodes are those of the network already there, each place of the new formation taking the
//     nearest node (so they flow instead of crossing); the rest drift back into the field. A node starts when the
//     front of the wave reaches it, carrying on with the motion it had (a Hermite curve from its position and
//     velocity); the edges of the old formation dissolve as the front passes them and those of the new one appear
//     as their nodes arrive, under a band of light. A change during a change starts again from wherever everything
//     is, without a jump. Between two pages with the same formation, only the light runs through;
//   - the first page of a visit opens with the intro: the network bursts out of a point of light in spirals, the
//     nearest nodes first, streaking as they fly, with a shockwave that pushes the dust aside;
//   - the formation thinks: signals run along its edges (behaviors.js);
//   - its state (where the nodes are, which formation) goes to hero.js twice a second, so that the next page,
//     loaded in full, carries on from it.
//
// The network fades out towards the text on the left (the composite, shaders.js), as the 2D network did.
import { backingRatio, createPipeline } from './pipeline';
import { createContext, release } from './gl';
import { KINDS, buildFormation, kindOf } from './formations';
import { createBehavior } from './behaviors';
import { createFlock } from './flock';
import { HUE, PALETTES } from './palette';
import { createFrame, createSignals, edgeRows, linkNear, misalignment, packNodes, placeInGroup, setGroup, turnAway } from './scene';
import { camera, clamp01, createRandom, easeOut, smooth } from './math';
import { rendererName } from '../renderer-name';

const POOL = 176;
const SLOT = 240;
const SLOTS = 3;
const CAPACITY = { nodes: POOL, edges: SLOT * SLOTS, links: 360, signals: 72 };
const DUST = 1100;
const DISTANCE = 1000;
// A change of page: the front of the wave crosses the header in WAVE ms; a node reaches its new place MOVE ms after
// the front has passed it; the motion a node had fades over COAST ms meanwhile.
const WAVE = 760;
const MOVE = 950;
const COAST = 260;
const INTRO = 1500;
const STATE_EVERY = 500;
// Signals run at this speed (CSS px per ms); links join nodes of the field nearer than LINK px.
const SPEED = 0.24;
const LINK = 150;

const put3 = (out, a, b, c) => {
  out[0] = a;
  out[1] = b;
  out[2] = c;
};

// The state that the previous page left (hero.js), if this renderer can carry on from it.
function usable(previous) {
  return previous && previous.kind === 'gl' && Array.isArray(previous.nodes) && previous.nodes.length === POOL * 3
    && KINDS.includes(previous.page) && previous.width > 0 && previous.height > 0 ? previous : null;
}

export function createHeroView(post, options) {
  const { canvas, debug } = options;
  const gl = createContext(canvas, options.software);

  if (!gl) {
    return null;
  }

  const make = () => createPipeline(gl, CAPACITY, { timing: debug === 'gpu', failed: fail });
  let pipeline;

  try {
    pipeline = make();
  } catch (error) {
    release(gl);
    return null;
  }

  const frame = createFrame(CAPACITY);
  const signals = createSignals(CAPACITY.signals);
  const random = createRandom(7);
  let palette = options.dark ? PALETTES.dark : PALETTES.light;
  // Whether the reader prefers reduced motion (the setting may change while the page is open).
  let { still } = options;
  let visible = true;
  let lost = false;
  let ready = false;
  let scale = 1;
  // The field (CSS px), the part of it that the header shows, the pixel ratio of the page and of the canvas.
  let width = 0;
  let height = 0;
  let shown = 0;
  let ratio = 1;
  let backing = 1;
  // The box of the formation: its centre in the field (x to the right, y up, from the field's centre), half-sizes.
  const box = { x: 0, y: 0, ax: 1, ay: 1, az: 1, narrow: false };
  // The time of the scene in ms (it goes on across pages), and the length of the last frame.
  let clock = 0;
  let lastStep = 1000 / 60;
  let stated = 0;

  // The nodes. pos/prev: where they are drawn (this frame, the last). baseRadius/baseBright: their size and
  // brightness before the effects (glow, intro).
  const pos = new Float32Array(POOL * 3);
  const prev = new Float32Array(POOL * 3);
  const radius = new Float32Array(POOL);
  const bright = new Float32Array(POOL);
  const baseRadius = new Float32Array(POOL);
  const baseBright = new Float32Array(POOL);
  const color = new Float32Array(POOL * 3);
  const glow = new Float32Array(POOL);
  const home = new Float32Array(POOL * 3);
  const seeds = new Float32Array(POOL * 6);
  const role = new Int16Array(POOL).fill(-1);
  const toRadius = new Float32Array(POOL);
  const toBright = new Float32Array(POOL);
  const toHue = new Uint8Array(POOL);
  const fromRadius = new Float32Array(POOL);
  const fromBright = new Float32Array(POOL);
  const fromColor = new Float32Array(POOL * 3);
  const progress = new Float32Array(POOL).fill(1);
  // A morph: from where each node starts and with what velocity, where it is when its turn comes, and its tangent.
  const from = new Float32Array(POOL * 3);
  const velocity = new Float32Array(POOL * 3);
  const start = new Float32Array(POOL * 3);
  const tangent = new Float32Array(POOL * 3);
  const delay = new Float32Array(POOL);
  const target = new Float32Array(3);
  const eye = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  // { at, move, rewire }: rewire when the formation itself changes (its edges then wait for their nodes).
  let morph = null;
  let wave = null;
  // The intro: the time since its first frame (sped up when the reader skips it).
  let intro = options.intro && !still ? { time: 0, speed: 1, started: false } : null;

  for (let i = 0; i < POOL * 6; i++) {
    seeds[i] = random();
  }

  // The formations shown, each in a slot of the edge texture: the current one, and those still fading out.
  const formations = {};
  const slots = Array.from({ length: SLOTS }, (unused, k) => ({ base: k * SLOT, count: 0, shown: null, presence: new Float32Array(SLOT) }));
  let current = null;
  let kind = kindOf(options.page);
  let previous = usable(options.previous);
  // The flock of Week 6, and its ripple of light.
  let flock = null;
  let rippleAt = -1e9;
  let rippleFrom = 0;

  if (previous) {
    clock = previous.clock + Math.min(60000, Math.max(0, Date.now() - previous.time));
  }

  // The field: where the nodes that are not in the formation stay (seeded, so that they keep their places from
  // page to page), behind the plane of the formation mostly, a few in front of it, spread so that after the
  // perspective they cover the whole band.
  function placeHomes() {
    for (let i = 0; i < POOL; i++) {
      const s = i * 6;
      const z = seeds[s + 2] < 0.12 ? 90 + 220 * seeds[s + 3] : -(130 + 640 * seeds[s + 3]);
      const grow = (DISTANCE - z) / DISTANCE;

      home[i * 3] = (seeds[s] * 1.12 - 0.56) * width * grow;
      home[i * 3 + 1] = (0.5 - seeds[s + 1]) * height * grow;
      home[i * 3 + 2] = z;
    }
  }

  // The box of the formation: right of the title on a wide header; on a narrow one (a phone, where the text
  // fills the width) lower, smaller and dimmer, in the corner that the button and the bar leave free.
  function layout() {
    const narrow = width < 640;

    box.narrow = narrow;
    box.ax = narrow ? width * 0.3 : Math.min(400, Math.max(190, width * 0.205));
    box.ay = shown * (narrow ? 0.18 : 0.33);
    box.az = Math.min(box.ax * 0.72, 210);
    box.x = (narrow ? 0.66 : 0.755) * width - width / 2;
    box.y = height / 2 - shown * (narrow ? 0.74 : 0.47);
    placeHomes();
  }

  // --- Formations ------------------------------------------------------------------------------------------

  function upload(slot) {
    slot.count = slot.shown.formation.edges.length;

    if (pipeline && !lost) {
      pipeline.setEdges(slot.base, slot.count, edgeRows(slot.shown.formation, slot.shown.map, slots.indexOf(slot), palette));
    }
  }

  // Where the formation of `instance` puts its nodes this frame (instance.world), as group `group`: turned slowly,
  // or flying (Week 6), or drawn into alignment (Week 7).
  function place(instance, group) {
    const { formation } = instance;
    const s = formation.iso ? Math.min(box.ax, box.ay) * 1.08 : 0;
    const t = clock / 1000;
    const points = formation.points;
    const count = formation.radius.length;

    setGroup(frame, group, still ? -0.16 : 0.24 * Math.sin(t * 2 * Math.PI / 31) - 0.06,
      still ? 0.06 : 0.08 * Math.sin(t * 2 * Math.PI / 23 + 1), s || box.ax, s || box.ay, s || box.az);

    if (instance.flock) {
      for (let k = 0; k < count; k++) {
        instance.flock.point(k, target, 0);
        placeInGroup(frame, group, target[0], target[1], target[2], box.x, box.y, 0, instance.world, k * 3);
      }

      return;
    }

    // Week 7: the learned structure (the second half) turns away from the intended one and comes back.
    const away = instance.kind === 'align' ? misalignment(still ? 0 : t) : 0;

    for (let k = 0; k < count; k++) {
      if (away && k >= formation.meta.learned) {
        turnAway(points[k * 3], points[k * 3 + 1], points[k * 3 + 2], away, target);
      } else {
        target[0] = points[k * 3];
        target[1] = points[k * 3 + 1];
        target[2] = points[k * 3 + 2];
      }

      placeInGroup(frame, group, target[0], target[1], target[2], box.x, box.y, 0, instance.world, k * 3);
    }
  }

  // Shows formation `next` in a free slot of the edge texture (or the one that has faded most), its nodes taken from
  // the pool: each of its places, in turn, gets the nearest node not yet taken; the nodes left over go back to the
  // field.
  function show(next) {
    const formation = formations[next] || (formations[next] = buildFormation(next, 1));
    const count = formation.radius.length;
    const total = slot => slot.presence.reduce((sum, value) => sum + value, 0);
    const slot = slots.find(s => !s.shown) || slots.filter(s => s.shown !== current).sort((a, b) => total(a) - total(b))[0];
    const instance = {
      kind: next,
      formation,
      map: new Int16Array(count),
      world: new Float32Array(count * 3),
      behavior: null,
      flock: next === 'flock' ? createFlock(formation.points, box.ax / box.ay) : null,
    };
    const taken = new Uint8Array(POOL);

    if (slot.shown) {
      signals.clear(slot.shown.behavior);
    }

    slot.shown = instance;
    slot.presence.fill(0);
    current = instance;
    flock = instance.flock;
    place(instance, slots.indexOf(slot));
    role.fill(-1);

    for (let k = 0; k < count; k++) {
      let best = 0;
      let nearest = Infinity;

      for (let i = 0; i < POOL; i++) {
        if (!taken[i]) {
          const dx = pos[i * 3] - instance.world[k * 3];
          const dy = pos[i * 3 + 1] - instance.world[k * 3 + 1];
          const dz = pos[i * 3 + 2] - instance.world[k * 3 + 2];
          const d = dx * dx + dy * dy + dz * dz * 0.5;

          if (d < nearest) {
            nearest = d;
            best = i;
          }
        }
      }

      taken[best] = 1;
      instance.map[k] = best;
      role[best] = k;
    }

    for (let i = 0; i < POOL; i++) {
      const s = i * 6;

      if (role[i] >= 0) {
        toRadius[i] = formation.radius[role[i]];
        toBright[i] = formation.bright[role[i]];
        toHue[i] = formation.hue[role[i]];
      } else {
        toRadius[i] = 0.9 + 1.1 * seeds[s + 4];
        toBright[i] = 0.45 + 0.5 * seeds[s + 5];
        toHue[i] = seeds[s + 4] < 0.15 ? HUE.VIOLET : seeds[s + 5] < 0.2 ? HUE.SKY : HUE.AMBIENT;
      }
    }

    instance.behavior = createBehavior(formation, {
      signal(edge, reverse, power) {
        const global = slot.base + edge;

        if (instance === current && frame.edgeAlpha[global] > 0.3 * palette.edge) {
          const a = instance.map[formation.edges[edge].a] * 3;
          const b = instance.map[formation.edges[edge].b] * 3;
          const length = Math.sqrt((pos[a] - pos[b]) ** 2 + (pos[a + 1] - pos[b + 1]) ** 2 + (pos[a + 2] - pos[b + 2]) ** 2);

          signals.send(instance.behavior, global, edge, reverse, power, clock, Math.min(1700, Math.max(280, length / SPEED)));
        }
      },
      glow(node, amount) {
        const i = instance.map[node];

        glow[i] = Math.max(glow[i], amount);
      },
      random,
    }, 1);
    upload(slot);
  }

  // The drift of node i along axis c: a few px for the nodes of the formation, more for those of the field.
  function drift(i, c) {
    if (still) {
      return 0;
    }

    return (role[i] >= 0 ? 2.6 : 9) * Math.sin(clock / (7000 + 6000 * seeds[i * 6 + c]) * 2 * Math.PI + 6.283 * seeds[i * 6 + ((c + 3) % 6)]);
  }

  // Starts a morph from wherever the nodes are now into formation `next`: with the wave of a change of page, or
  // (`sweep` false) all at once, as after a resize.
  function morphTo(next, sweep) {
    const rewire = !current || next !== current.kind;
    const step = Math.max(lastStep, 1);

    // The same formation on the next page: only the light runs through it.
    if (sweep && !rewire) {
      wave = { at: clock };
      return;
    }

    for (let i = 0; i < POOL; i++) {
      const p = i * 3;
      const keep = sweep ? Math.exp(-clamp01((pos[p] + width / 2) / width) * WAVE / COAST) : 1;

      delay[i] = sweep ? clamp01((pos[p] + width / 2) / width) * WAVE : 0;
      fromRadius[i] = baseRadius[i];
      fromBright[i] = baseBright[i];

      for (let c = 0; c < 3; c++) {
        from[p + c] = pos[p + c] - drift(i, c);
        velocity[p + c] = (pos[p + c] - prev[p + c]) / step;
        fromColor[p + c] = color[p + c];
        start[p + c] = from[p + c] + velocity[p + c] * COAST * (1 - keep);
        tangent[p + c] = velocity[p + c] * keep * MOVE;
      }

      progress[i] = 0;
    }

    intro = null;
    morph = { at: clock, move: sweep ? MOVE : 600, rewire };

    if (rewire) {
      show(next);
    }

    if (sweep) {
      wave = { at: clock };
    }
  }

  // --- A frame ---------------------------------------------------------------------------------------------

  // Moves the nodes; returns where the front of the wave is (CSS px from the left).
  function update(dt) {
    const t = clock - (morph ? morph.at : 0);
    const front = wave ? (clock - wave.at) / WAVE * width * 1.08 - width * 0.04 : 0;
    const decay = Math.exp(-dt / 280);
    const reach = Math.hypot(width, height);
    let moving = false;

    if (flock) {
      flock.advance(still ? 0 : dt / 1000);
    }

    for (let g = 0; g < SLOTS; g++) {
      if (slots[g].shown) {
        place(slots[g].shown, g);
      }
    }

    for (let i = 0; i < POOL; i++) {
      const p = i * 3;
      const k = role[i];
      const source = k >= 0 ? current.world : home;
      const at = k >= 0 ? k * 3 : p;
      let a = 1;

      prev[p] = pos[p];
      prev[p + 1] = pos[p + 1];
      prev[p + 2] = pos[p + 2];

      if (morph && progress[i] < 1) {
        const d = t - delay[i];

        if (d < 0) {
          const coast = COAST * (1 - Math.exp(-t / COAST));

          pos[p] = from[p] + velocity[p] * coast;
          pos[p + 1] = from[p + 1] + velocity[p + 1] * coast;
          pos[p + 2] = from[p + 2] + velocity[p + 2] * coast;
          a = 0;
          moving = true;
        } else {
          const s = Math.min(1, d / morph.move);
          const s2 = s * s;
          const s3 = s2 * s;
          const h00 = 2 * s3 - 3 * s2 + 1;
          const h10 = (s3 - 2 * s2 + s) * morph.move / MOVE;
          const h01 = 3 * s2 - 2 * s3;

          pos[p] = h00 * start[p] + h10 * tangent[p] + h01 * source[at];
          pos[p + 1] = h00 * start[p + 1] + h10 * tangent[p + 1] + h01 * source[at + 1];
          pos[p + 2] = h00 * start[p + 2] + h10 * tangent[p + 2] + h01 * source[at + 2];
          progress[i] = s;
          a = h01;
          moving = moving || s < 1;
        }
      } else {
        pos[p] = source[at];
        pos[p + 1] = source[at + 1];
        pos[p + 2] = source[at + 2];
      }

      const hue = palette.hues[toHue[i]];

      baseRadius[i] = fromRadius[i] + (toRadius[i] - fromRadius[i]) * a;
      baseBright[i] = fromBright[i] + (toBright[i] - fromBright[i]) * a;
      color[p] = fromColor[p] + (hue[0] - fromColor[p]) * a;
      color[p + 1] = fromColor[p + 1] + (hue[1] - fromColor[p + 1]) * a;
      color[p + 2] = fromColor[p + 2] + (hue[2] - fromColor[p + 2]) * a;
      pos[p] += drift(i, 0);
      pos[p + 1] += drift(i, 1);
      pos[p + 2] += drift(i, 2);

      // The front of the wave lights the nodes it passes.
      if (wave) {
        glow[i] = Math.max(glow[i], 0.85 * Math.exp(-(((pos[p] + width / 2 - front) / 70) ** 2)));
      }

      glow[i] *= decay;
      radius[i] = baseRadius[i] * 1.15;
      bright[i] = baseBright[i] * palette.node * (1 + 1.6 * glow[i]);

      // The intro: out of the point of light, along spirals.
      if (intro) {
        const dx = pos[p] - box.x;
        const dy = pos[p + 1] - box.y;
        const dz = pos[p + 2] - 60;
        const e = easeOut(clamp01((intro.time - 140 - 420 * Math.sqrt(dx * dx + dy * dy + dz * dz) / reach) / 900));
        const turn = (1 - e) * 1.4;
        const tilt = (1 - e) * 0.7;
        const c = Math.cos(turn) * e;
        const s = Math.sin(turn) * e;

        pos[p] = box.x + dx * c - dy * s;
        pos[p + 1] = box.y + dx * s + dy * c;
        pos[p + 2] = 60 + dz * e * Math.cos(tilt) + dx * e * Math.sin(tilt) * 0.4;
        radius[i] *= 1 + 1.1 * (1 - e);
        bright[i] *= (1 + 1.6 * (1 - e)) * smooth(0, 0.06, e);
        progress[i] = e;
      }
    }

    if (morph && !moving) {
      morph = null;
    }

    if (wave && front > width * 1.25) {
      wave = null;
    }

    // The flock's ripple: from one bird outwards through the others, every few seconds.
    if (flock && !still) {
      if (clock > rippleAt + 3200) {
        rippleAt = clock;
        rippleFrom = current.map[Math.floor(random() * current.map.length)];
      }

      const r = (clock - rippleAt) * 0.17;
      const o = rippleFrom * 3;

      for (let k = 0; k < current.map.length; k++) {
        const i = current.map[k] * 3;
        const d = Math.sqrt((pos[i] - pos[o]) ** 2 + (pos[i + 1] - pos[o + 1]) ** 2 + (pos[i + 2] - pos[o + 2]) ** 2);

        glow[current.map[k]] = Math.max(glow[current.map[k]], r < 420 ? 0.7 * Math.exp(-(((r - d) / 24) ** 2)) : 0);
      }
    }

    return front;
  }

  // The alphas of the edges: those of the current formation appear as their nodes arrive, the others dissolve as
  // the front of the wave passes them.
  function edgeAlphas(dt, front) {
    const ease = still ? 1 : 1 - Math.exp(-dt / 90);
    const gate = morph && morph.rewire;

    for (let g = 0; g < SLOTS; g++) {
      const slot = slots[g];
      const instance = slot.shown;
      let left = 0;

      for (let e = 0; e < SLOT; e++) {
        if (instance && e < slot.count) {
          const edge = instance.formation.edges[e];
          const a = instance.map[edge.a];
          const b = instance.map[edge.b];
          let goal = 0;

          if (instance === current) {
            goal = gate || intro ? Math.min(progress[a], progress[b]) ** 1.5 : 1;
          } else if (wave) {
            goal = 1 - smooth(-30, 90, front - (pos[a * 3] + pos[b * 3]) / 2 - width / 2);
          }

          slot.presence[e] += (goal - slot.presence[e]) * ease;
          left += slot.presence[e];
          frame.edgeAlpha[slot.base + e] = slot.presence[e] * palette.edge;
        } else {
          frame.edgeAlpha[slot.base + e] = 0;
        }
      }

      if (instance && instance !== current && left < 0.01) {
        signals.clear(instance.behavior);
        slot.shown = null;
        slot.count = 0;
      }
    }
  }

  // The links that come and go with distance: the faint web of the field, and the flock's.
  function links() {
    const out = frame.links;
    const most = CAPACITY.links;
    const gate = (morph && morph.rewire) || intro;
    let count = 0;

    for (let i = 0; i < POOL && count < most; i++) {
      if (role[i] < 0) {
        for (let j = i + 1; j < POOL && count < most; j++) {
          const dx = pos[i * 3] - pos[j * 3];

          if (role[j] < 0 && dx < LINK && dx > -LINK) {
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            const d2 = dx * dx + dy * dy + dz * dz;

            if (d2 < LINK * LINK) {
              const fall = 1 - Math.sqrt(d2) / LINK;

              out[count * 4] = i;
              out[count * 4 + 1] = j;
              out[count * 4 + 2] = 0.4 * fall * fall * (gate ? Math.min(progress[i], progress[j]) : 1);
              out[count * 4 + 3] = 0.45;
              count += 1;
            }
          }
        }
      }
    }

    frame.linkCount = flock ? linkNear(frame, count, most, current.map, pos, box.ay * 0.4, 0.95, 0.5, gate ? progress : null) : count;
  }

  // A still picture (reduced motion): a few signals halfway along edges of the formation, as if stopped.
  function stillSignals() {
    const slot = slots.find(s => s.shown === current);
    let count = 0;

    if (slot) {
      const step = Math.max(1, Math.floor(slot.count / 7));

      for (let e = 0; e < slot.count && count < 7; e += step) {
        frame.signals[count * 4] = slot.base + e;
        frame.signals[count * 4 + 1] = 0.55;
        frame.signals[count * 4 + 2] = palette.signal * 0.8;
        frame.signals[count * 4 + 3] = 14;
        count += 1;
      }
    }

    frame.signalCount = count;
  }

  function compose(front) {
    const c = frame.composite;
    const flash = intro ? Math.sin(Math.PI * clamp01(intro.time / 700)) * 0.85 : 0;
    const ring = intro ? easeOut(clamp01((intro.time - 120) / 1100)) : 0;
    const shock = ring > 0 && ring < 1;
    const reach = Math.hypot(width, height);
    const flare = palette.light ? 0.08 : 1;

    frame.time = clock / 1000;
    frame.width = width;
    frame.height = height;
    frame.focal = DISTANCE;
    frame.focus = DISTANCE;
    frame.aperture = 10;
    frame.linkTint.fill(palette.link);
    frame.dust.count = DUST;
    put3(frame.dust.min, -width * 0.8, -height * 0.8, -950);
    put3(frame.dust.size, width * 1.6, height * 1.6, 1310);
    camera(frame.viewProj, width, height, eye.x, eye.y, DISTANCE);

    for (let k = 0; k < 3; k++) {
      frame.dust.color[k] = palette.hues[HUE.AMBIENT][k] * palette.dust;
      frame.flare.color[k] = palette.flare[k] * flare;
      frame.ring.color[k] = palette.hues[HUE.VIOLET][k] * (palette.light ? 0.5 : 1);
      c.poolColor[k] = palette.pool[k];
      c.paper[k] = palette.paper[k];
    }

    c.bloom = palette.bloom;
    c.exposure = palette.exposure * (box.narrow ? 0.62 : 1);
    c.light = palette.light;
    c.fade[0] = box.narrow ? 0.2 : 0.42;
    c.fade[1] = 0.8;
    c.fade[2] = box.narrow ? 0.3 : 0.16;
    c.fade[3] = 1;
    c.pool[0] = (box.x + width / 2) / width;
    c.pool[1] = (box.y + height / 2) / height;
    c.pool[2] = 0.55;
    c.pool[3] = palette.poolStrength * (1 + 3 * flash);
    c.wave[0] = front / width;
    c.wave[1] = wave ? palette.wave * (1 - smooth(0.75, 1.2, front / width)) : 0;
    c.wave[2] = 0.08;
    c.grain = palette.grain;
    c.seed = still ? 0 : (clock * 0.0613) % 97;
    c.vignette = palette.vignette;

    // The light of the intro: the point of light, the ring of its shockwave, and the dust that it pushes.
    put3(frame.flare.center, box.x, box.y, 60);
    put3(frame.ring.center, box.x, box.y, 60);
    frame.flare.size = 3 + 7 * flash;
    frame.flare.spread = 30 + 190 * flash;
    frame.flare.intensity = 14 * flash;
    frame.ring.size = ring * reach * 0.55;
    frame.ring.spread = 2 + 3.5 * (1 - ring);
    frame.ring.intensity = shock ? 2.2 * (1 - ring) ** 1.6 : 0;
    frame.shock[0] = box.x;
    frame.shock[1] = box.y;
    frame.shock[2] = ring * reach * 0.55;
    frame.shock[3] = shock ? 1 - ring : 0;
    packNodes(frame, POOL, pos, prev, radius, color, bright, pipeline.hdr);
  }

  function render(dt) {
    if (!width || lost) {
      return;
    }

    const front = update(dt);

    edgeAlphas(dt, front);
    links();

    if (still) {
      stillSignals();
    } else {
      if (current && !intro && (!wave || front > box.x + width / 2)) {
        current.behavior.update(clock);
      }

      signals.advance(clock, frame, frame.edgeAlpha, palette.signal * (intro ? smooth(1100, 1400, intro.time) : 1), 16);
    }

    compose(front);

    if (!pipeline.render(frame, backing)) {
      return;
    }

    if (!ready) {
      ready = true;
      post({ type: 'ready' });
    }

    if (intro && intro.time > INTRO) {
      intro = null;
    }
  }

  // A still picture whose programs are still compiling is drawn as soon as they are done.
  let retry = 0;

  function drawStill() {
    if (still && width && !lost) {
      render(0);

      if (!ready && !retry) {
        retry = setTimeout(() => {
          retry = 0;
          drawStill();
        }, 40);
      }
    }
  }

  // For the next page (hero.js): where the nodes are, without their drift, and which formation they make.
  function state() {
    const nodes = new Float32Array(POOL * 3);

    for (let i = 0; i < POOL; i++) {
      for (let c = 0; c < 3; c++) {
        nodes[i * 3 + c] = pos[i * 3 + c] - drift(i, c);
      }
    }

    post({ type: 'state', kind: 'gl', time: Date.now(), clock, width, height, page: kind, nodes });
  }

  // Sets every node at the end of its morph (a first page, or a still picture).
  function settle() {
    progress.fill(1);
    fromRadius.set(toRadius);
    fromBright.set(toBright);

    for (let i = 0; i < POOL; i++) {
      fromColor.set(palette.hues[toHue[i]], i * 3);
    }

    morph = null;
    update(0);
    prev.set(pos);
  }

  // The formation of the page at once, its nodes taken from the field.
  function appear() {
    pos.set(home);
    prev.set(pos);
    show(kind);
    settle();
  }

  // Carries on from the state that a page left (hero.js): its nodes where they were, in its formation, then the
  // morph into this page's formation (with the wave if that is another one).
  function resume(left) {
    for (let i = 0; i < POOL * 3; i += 3) {
      pos[i] = left.nodes[i] * width / left.width;
      pos[i + 1] = left.nodes[i + 1] * height / left.height;
      pos[i + 2] = left.nodes[i + 2];
    }

    show(left.page);
    from.set(pos);
    settle();

    for (let i = 0; i < POOL; i++) {
      for (let c = 0; c < 3; c++) {
        pos[i * 3 + c] = from[i * 3 + c] + drift(i, c);
      }
    }

    prev.set(pos);
    morphTo(kind, left.page !== kind);
  }

  function resize(next) {
    const first = !width;
    const changed = Math.abs(next.width - width) > 1 || Math.abs(next.height - height) > 1;

    width = next.width;
    height = next.height;
    shown = Math.min(height, next.shown || height);
    ratio = next.ratio;
    backing = backingRatio(width, height, ratio);
    canvas.width = Math.round(width * backing);
    canvas.height = Math.round(height * backing);

    if (pipeline && !lost) {
      pipeline.resize(canvas.width, canvas.height, scale);
    }

    layout();

    if (first && previous) {
      resume(previous);
      previous = null;
    } else if (first) {
      // (Bursting out of the intro, on the first page of a visit.)
      appear();
    } else if (changed && !still) {
      morphTo(kind, false);
    } else if (changed) {
      settle();
    }
  }

  function draw(time, dt) {
    // Nothing moves until the programs have compiled (the intro starts with the first frame that can be drawn).
    if (!pipeline || !pipeline.ready()) {
      return;
    }

    if (intro && !intro.started) {
      intro.started = true;
      post({ type: 'intro', at: performance.timeOrigin + time });
    }

    if (intro) {
      intro.time += dt * intro.speed;
    }

    clock += dt;
    lastStep = dt;

    // The eye: a slow drift of its own, and the pointer, through a critically damped spring.
    const omega = 3.2;
    const step = dt / 1000;
    const goalX = eye.tx * 22 + 9 * Math.sin(clock / 23000 * 2 * Math.PI);
    const goalY = -eye.ty * 12 + 5 * Math.sin(clock / 17000 * 2 * Math.PI + 0.7);

    eye.vx += ((goalX - eye.x) * omega * omega - 2 * omega * eye.vx) * step;
    eye.vy += ((goalY - eye.y) * omega * omega - 2 * omega * eye.vy) * step;
    eye.x += eye.vx * step;
    eye.y += eye.vy * step;
    render(dt);

    if (clock - stated > STATE_EVERY) {
      stated = clock;
      state();
    }
  }

  // The scene cannot be drawn here after all: a program that the driver does not compile is only noticed now, as they
  // compile in the background. The page gives another canvas, for the network in 2D. (Not when the context is lost
  // again: it comes back.)
  function fail(error) {
    pipeline = null;

    if (!gl.isContextLost()) {
      lost = true;
      release(gl);
      console.error(error);
      post({ type: 'canvas' });
    }
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    // (A still picture waits again for its programs to compile: drawStill.)
    ready = false;
    pipeline = null;
  });

  canvas.addEventListener('webglcontextrestored', () => {
    try {
      pipeline = make();
      lost = false;
      pipeline.resize(canvas.width, canvas.height, scale);
      slots.forEach(slot => slot.shown && upload(slot));
      options.wake();
      drawStill();
    } catch (error) {
      fail(error);
    }
  });

  return {
    running: () => !still && visible && Boolean(width) && !lost,
    draw,
    quality(next) {
      scale = next;

      if (pipeline && !lost && width) {
        pipeline.resize(canvas.width, canvas.height, scale);
      }
    },
    receive(message) {
      switch (message.type) {
        case 'resize':
          if (message.width >= 1 && message.height >= 1) {
            resize(message);
          }

          break;
        case 'visible':
          visible = message.visible;
          break;
        case 'theme':
          palette = message.dark ? PALETTES.dark : PALETTES.light;
          slots.forEach(slot => slot.shown && upload(slot));
          break;
        case 'motion':
          // Reduced motion, turned on: the still picture at once. Turned off: the scene sets off from it.
          still = message.still;

          if (still) {
            intro = null;
            wave = null;
            glow.fill(0);
            Object.assign(eye, { x: 0, y: 0, vx: 0, vy: 0 });
          }

          if (width && still) {
            appear();
          } else if (width) {
            morphTo(kind, false);
          }

          break;
        case 'page':
          kind = kindOf(message.address);

          if (width && still) {
            show(kind);
            settle();
          } else if (width) {
            morphTo(kind, true);
          }

          break;
        case 'skip':
          if (intro) {
            intro.speed = 8;
          }

          break;
        case 'carry': {
          // Back to this page from the browser's memory: it carries on from the page that was left, if it can.
          const left = usable(message.previous);

          if (left && width && !still) {
            resume(left);
          }

          break;
        }
        case 'pointer':
          eye.tx = Math.max(-1, Math.min(1, message.x));
          eye.ty = Math.max(-1, Math.min(1, message.y));
          return;
        case 'text':
          // The lines of the header's text (hero.js), behind which the network recedes.
          frame.composite.texts = Math.min(6, message.boxes.length / 4);
          frame.composite.text.fill(0);
          frame.composite.text.set(message.boxes.slice(0, 24));
          break;
        case 'lose': {
          // With the debug flag only: loses the context and restores it a moment later, to test both.
          const extension = debug && gl.getExtension('WEBGL_lose_context');

          if (extension) {
            extension.loseContext();
            setTimeout(() => extension.restoreContext(), 400);
          }

          break;
        }
        default:
      }

      // A still picture is drawn again whenever something changes.
      drawStill();
    },
    gpuTimes(out) {
      if (pipeline && pipeline.readTimes) {
        pipeline.readTimes(out);
      }
    },
    renderer: debug ? rendererName(gl) : null,
  };
}
