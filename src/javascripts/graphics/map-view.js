// The course map of the front page in WebGL 2 (hero-render.js, for course-map.js): the seven weeks as seven small
// formations, the same as their headers' (formations.js) with fewer nodes, each in the place that the page keeps
// for it beside its link, on a path of light that runs from Week 1 to Week 7. The links are the page's own (real
// links, for the keyboard and screen readers); this only draws, and reacts to them:
//
//   - layout: the page sends the boxes of the seven places (in CSS px of the canvas) whenever they move, so the
//     drawing follows the page's layout (a row on a wide screen, a column on a phone) instead of imposing one;
//   - focus: the week that the pointer or the keyboard is on (message `focus`) brightens and grows a little, the
//     others dim, and the path up to it lights; every change is eased, or immediate in a still picture;
//   - each formation sways slowly so that its depth shows, and thinks (behaviors.js), more slowly than the header;
//     a signal travels the path from week to week every few seconds.
//
// The camera keeps the plane of the formations in register with the page (math.js): the parallax of the pointer
// moves only what is in front of it and behind it (the dust, the depth of the formations).
import { backingRatio, createPipeline } from './pipeline';
import { createContext, release } from './gl';
import { KINDS, buildFormation } from './formations';
import { createBehavior } from './behaviors';
import { createFlock } from './flock';
import { HUE, PALETTES } from './palette';
import { createFrame, createSignals, edgeRows, linkNear, misalignment, packNodes, placeInGroup, setGroup, turnAway } from './scene';
import { camera, createRandom } from './math';
import { rendererName } from '../renderer-name';

const WEEKS = 7;
const PER = 26;
const SLOT = 80;
const ANCHORS = WEEKS * PER;
const PATH = WEEKS * SLOT;
const CAPACITY = { nodes: ANCHORS + WEEKS, edges: PATH + WEEKS, links: 160, signals: 56 };
const DUST = 420;
const DISTANCE = 900;
const SPEED = 0.11;

export function createMapView(post, options) {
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
  const random = createRandom(11);
  const count = CAPACITY.nodes;
  const pos = new Float32Array(count * 3);
  const prev = new Float32Array(count * 3);
  const radius = new Float32Array(count);
  const bright = new Float32Array(count);
  const color = new Float32Array(count * 3);
  const glow = new Float32Array(count);
  const point = new Float32Array(3);
  const emphasis = new Float32Array(WEEKS).fill(1);
  const eye = { x: 0, y: 0, tx: 0, ty: 0 };
  let palette = options.dark ? PALETTES.dark : PALETTES.light;
  // Whether the reader prefers reduced motion (the setting may change while the page is open), and how much the
  // formations are still in the pose of the still picture: they sway out of it, without a jump.
  let { still } = options;
  let rest = still ? 1 : 0;
  let visible = true;
  let lost = false;
  let ready = false;
  let scale = 1;
  let width = 0;
  let height = 0;
  let backing = 1;
  let boxes = [];
  let row = true;
  let focus = -1;
  let clock = 0;
  let pathAt = 0;

  // The seven formations, each with its nodes in the pool from k * PER on, its edges from k * SLOT on, its
  // choreography, and its own flock for Week 6.
  const weeks = KINDS.slice(1).map((kind, k) => {
    const formation = buildFormation(kind, 0.4);
    const week = { kind, formation, k, map: new Int16Array(formation.radius.length), flock: null, behavior: null };

    week.map.forEach((unused, n) => {
      week.map[n] = k * PER + n;
    });
    week.behavior = createBehavior(formation, {
      signal(edge, reverse, power) {
        const global = k * SLOT + edge;
        const a = week.map[formation.edges[edge].a] * 3;
        const b = week.map[formation.edges[edge].b] * 3;
        const length = Math.sqrt((pos[a] - pos[b]) ** 2 + (pos[a + 1] - pos[b + 1]) ** 2 + (pos[a + 2] - pos[b + 2]) ** 2);

        signals.send(week.behavior, global, edge, reverse, power, clock, Math.min(1600, Math.max(300, length / SPEED)));
      },
      glow(node, amount) {
        glow[week.map[node]] = Math.max(glow[week.map[node]], amount);
      },
      random,
    }, 0.55);

    return week;
  });

  // The path: a signal from Week 1 to Week 7, edge after edge.
  const path = {
    arrive(edge) {
      glow[ANCHORS + edge + 1] = 1;

      if (edge + 1 < WEEKS - 1) {
        send(edge + 1);
      }
    },
  };

  function send(edge) {
    const a = (ANCHORS + edge) * 3;
    const b = a + 3;
    const length = Math.sqrt((pos[a] - pos[b]) ** 2 + (pos[a + 1] - pos[b + 1]) ** 2);

    signals.send(path, PATH + edge, edge, false, 1, clock, Math.max(400, length / 0.09));
  }

  function upload() {
    if (!pipeline || lost || !boxes.length) {
      return;
    }

    weeks.forEach(week => pipeline.setEdges(week.k * SLOT, week.formation.edges.length, edgeRows(week.formation, week.map, week.k, palette)));

    // The path's edges, between the centres of the formations (invisible anchors), bending in turn to one side and
    // the other; their group (7) is not turned, and its bends are in CSS px.
    const rows = new Float32Array((WEEKS - 1) * 12);
    const n = WEEKS - 1;

    for (let e = 0; e < n; e++) {
      const side = e % 2 ? 1 : -1;

      rows.set([ANCHORS + e, ANCHORS + e + 1, 0.75, 0.55], e * 4);
      rows.set([row ? 0 : side * 22, row ? side * 18 : 0, 0, 7], (n + e) * 4);
      rows.set([0, 0, 0, 0], (n * 2 + e) * 4);
    }

    pipeline.setEdges(PATH, n, rows);
  }

  function place(week) {
    const box = boxes[week.k];
    const { formation } = week;
    const t = clock / 1000;
    const grow = 1 + 0.07 * (emphasis[week.k] - 1);
    const ax = box.ax * grow;
    const ay = box.ay * grow;
    const s = formation.iso ? Math.min(ax, ay) : 0;
    const n = formation.radius.length;
    const posed = (sway, pose) => sway + (pose - sway) * rest;

    setGroup(frame, week.k, posed(0.42 * Math.sin(t * 2 * Math.PI / (19 + 2 * week.k) + week.k) - 0.1, -0.35),
      posed(0.12 * Math.sin(t * 2 * Math.PI / (15 + week.k) + 2 * week.k), 0.12), s || ax, s || ay, s || Math.min(ax, ay) * 0.75);

    const away = week.kind === 'align' ? posed(misalignment(t), misalignment(0)) : 0;

    for (let m = 0; m < n; m++) {
      if (week.flock) {
        week.flock.point(m, point, 0);
      } else if (away && m >= formation.meta.learned) {
        // Week 7: the learned structure turns away and back, as in the header.
        turnAway(formation.points[m * 3], formation.points[m * 3 + 1], formation.points[m * 3 + 2], away, point);
      } else {
        point[0] = formation.points[m * 3];
        point[1] = formation.points[m * 3 + 1];
        point[2] = formation.points[m * 3 + 2];
      }

      placeInGroup(frame, week.k, point[0], point[1], point[2], box.x, box.y, 0, pos, week.map[m] * 3);
    }
  }

  function render(dt) {
    if (!boxes.length || lost) {
      return;
    }

    const ease = still ? 1 : 1 - Math.exp(-dt / 140);
    const decay = Math.exp(-dt / 300);

    prev.set(pos);
    setGroup(frame, 7, 0, 0, 1, 1, 1);

    for (let k = 0; k < WEEKS; k++) {
      const week = weeks[k];
      const goal = focus < 0 ? 1 : focus === k ? 1.75 : 0.62;
      const n = week.formation.radius.length;

      emphasis[k] += (goal - emphasis[k]) * ease;

      if (week.flock) {
        week.flock.advance(still ? 0 : dt / 1000);
      }

      place(week);

      for (let m = 0; m < n; m++) {
        const i = week.map[m];
        const hue = palette.hues[week.formation.hue[m]];

        glow[i] *= decay;
        radius[i] = week.formation.radius[m] * 0.72 * (1 + 0.1 * (emphasis[k] - 1));
        bright[i] = week.formation.bright[m] * palette.node * emphasis[k] * (1 + 1.5 * glow[i]);
        color[i * 3] = hue[0];
        color[i * 3 + 1] = hue[1];
        color[i * 3 + 2] = hue[2];
      }

      for (let e = 0; e < SLOT; e++) {
        frame.edgeAlpha[k * SLOT + e] = e < week.formation.edges.length ? palette.edge * Math.min(1.5, emphasis[k]) : 0;
      }

      // The anchor of the path at the formation's centre: not drawn, but its colour is the path's.
      const anchor = (ANCHORS + k) * 3;
      const hue = palette.hues[focus >= 0 && k <= focus ? HUE.AMBER : HUE.AMBIENT];

      pos[anchor] = boxes[k].x;
      pos[anchor + 1] = boxes[k].y;
      pos[anchor + 2] = 0;
      radius[ANCHORS + k] = 2.2;
      bright[ANCHORS + k] = palette.node * 1.6 * glow[ANCHORS + k];
      glow[ANCHORS + k] *= decay;
      color.set(hue, anchor);
    }

    for (let e = 0; e < WEEKS - 1; e++) {
      frame.edgeAlpha[PATH + e] = palette.edge * (focus >= 0 && e < focus ? 1.5 : 0.85);
    }

    // The flock's links (Week 6).
    frame.linkCount = linkNear(frame, 0, CAPACITY.links, weeks[5].map, pos, boxes[5].ay * 0.75, 1.1 * Math.min(1.5, emphasis[5]), 0.45, null);

    if (still) {
      // A still picture: no streaks behind the nodes, also when they have just changed their places, and a signal
      // stopped on an edge of each formation that has edges.
      let shown = 0;

      prev.set(pos);

      for (let k = 0; k < WEEKS; k++) {
        const edges = weeks[k].formation.edges.length;

        if (edges) {
          frame.signals[shown * 4] = k * SLOT + Math.floor(edges / 2);
          frame.signals[shown * 4 + 1] = 0.5;
          frame.signals[shown * 4 + 2] = palette.signal * 0.7 * emphasis[k];
          frame.signals[shown * 4 + 3] = 8;
          shown += 1;
        }
      }

      frame.signalCount = shown;
    } else {
      for (let k = 0; k < WEEKS; k++) {
        weeks[k].behavior.update(clock);
      }

      if (clock > pathAt) {
        pathAt = clock + 5600;
        send(0);
      }

      signals.advance(clock, frame, frame.edgeAlpha, palette.signal, 9);
    }

    compose();
    packNodes(frame, count, pos, prev, radius, color, bright, pipeline.hdr);

    if (!pipeline.render(frame, backing)) {
      return;
    }

    if (!ready) {
      ready = true;
      post({ view: 'map', type: 'ready' });
    }
  }

  function compose() {
    const c = frame.composite;
    const centre = focus >= 0 ? boxes[focus] : null;

    frame.time = clock / 1000;
    frame.width = width;
    frame.height = height;
    frame.focal = DISTANCE;
    frame.focus = DISTANCE;
    frame.aperture = 5;
    frame.linkTint.fill(palette.link);
    frame.dust.count = DUST;
    frame.dust.min[0] = -width * 0.75;
    frame.dust.min[1] = -height * 0.75;
    frame.dust.min[2] = -520;
    frame.dust.size[0] = width * 1.5;
    frame.dust.size[1] = height * 1.5;
    frame.dust.size[2] = 780;
    camera(frame.viewProj, width, height, eye.x, eye.y, DISTANCE);

    for (let k = 0; k < 3; k++) {
      frame.dust.color[k] = palette.hues[HUE.AMBIENT][k] * palette.dust * 0.8;
      c.poolColor[k] = palette.pool[k];
      c.paper[k] = palette.paper[k];
    }

    c.bloom = palette.bloom;
    c.exposure = palette.exposure;
    c.light = palette.light;
    c.fade[3] = 0;
    c.pool[0] = centre ? (centre.x + width / 2) / width : 0.5;
    c.pool[1] = centre ? (centre.y + height / 2) / height : 0.5;
    c.pool[2] = centre ? 0.45 : 0.9;
    c.pool[3] = palette.poolStrength * (centre ? 1.2 : 0.7);
    c.wave[1] = 0;
    c.grain = palette.grain * 0.8;
    c.seed = still ? 0 : (clock * 0.0613) % 97;
    c.vignette = palette.vignette * 0.6;
    frame.flare.intensity = 0;
    frame.ring.intensity = 0;
    frame.shock[3] = 0;
  }

  // The birds of Week 6, at the start of their flight.
  function gather() {
    weeks.forEach(week => {
      if (week.kind === 'flock') {
        week.flock = createFlock(week.formation.points, boxes[week.k].ax / boxes[week.k].ay);
      }
    });
  }

  // The boxes of the seven places, from the page: [x, y, width, height] in CSS px of the canvas.
  function arrange(places) {
    boxes = places.map(([x, y, w, h]) => ({
      x: x + w / 2 - width / 2,
      y: height / 2 - (y + h / 2),
      ax: w / 2 * 0.86,
      ay: h / 2 * 0.86,
    }));
    row = places.length > 1 && Math.abs(places[1][1] - places[0][1]) < places[0][3] / 2;
    gather();
    upload();
  }

  // A still picture whose programs are still compiling is drawn as soon as they are done.
  let retry = 0;

  function drawStill() {
    if (still && boxes.length && !lost) {
      render(0);

      if (!ready && !retry) {
        retry = setTimeout(() => {
          retry = 0;
          drawStill();
        }, 40);
      }
    }
  }

  // The map cannot be drawn here after all (hero-view.js): the page shows its plain list.
  function fail(error) {
    pipeline = null;

    if (!gl.isContextLost()) {
      lost = true;
      release(gl);
      console.error(error);
      post({ view: 'map', type: 'fail' });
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
      upload();
      options.wake();
      drawStill();
    } catch (error) {
      fail(error);
    }
  });

  return {
    running: () => !still && visible && boxes.length > 0 && !lost,
    draw(time, dt) {
      if (!pipeline || !pipeline.ready()) {
        return;
      }

      clock += dt;
      rest *= Math.exp(-dt / 400);

      const step = Math.min(1, dt / 220);

      eye.x += (eye.tx * 12 - eye.x) * step;
      eye.y += (-eye.ty * 7 - eye.y) * step;
      render(dt);
    },
    quality(next) {
      scale = next;

      if (pipeline && !lost && width) {
        pipeline.resize(canvas.width, canvas.height, scale);
      }
    },
    receive(message) {
      switch (message.type) {
        case 'resize':
          if (message.width >= 1 && message.height >= 1 && message.slots && message.slots.length === WEEKS) {
            width = message.width;
            height = message.height;
            backing = backingRatio(width, height, message.ratio);
            canvas.width = Math.round(width * backing);
            canvas.height = Math.round(height * backing);

            if (pipeline && !lost) {
              pipeline.resize(canvas.width, canvas.height, scale);
            }

            arrange(message.slots);
          }

          break;
        case 'visible':
          visible = message.visible;
          break;
        case 'theme':
          palette = message.dark ? PALETTES.dark : PALETTES.light;
          upload();
          break;
        case 'motion':
          // Reduced motion, turned on: the still picture at once. Turned off: the scene sets off from it. (The page
          // also says which it is whenever the map is shown again.)
          if (message.still !== still) {
            still = message.still;

            if (still) {
              rest = 1;
              glow.fill(0);
              signals.clear();
              Object.assign(eye, { x: 0, y: 0 });

              if (boxes.length) {
                gather();
              }
            }
          }

          break;
        case 'focus':
          focus = message.index >= 0 && message.index < WEEKS ? message.index : -1;
          break;
        case 'pointer':
          eye.tx = Math.max(-1, Math.min(1, message.x));
          eye.ty = Math.max(-1, Math.min(1, message.y));
          return;
        case 'park':
          // The page view of the front page has ended (course-map.js): no drawing, and no frames in GPU memory, until
          // the map is shown again (the next resize makes them again).
          visible = false;
          ready = false;
          signals.clear();

          if (pipeline && !lost) {
            pipeline.release();
          }

          return;
        case 'lose': {
          // With the debug flag only: loses the context and restores it a moment later, to test both.
          const extension = debug && gl.getExtension('WEBGL_lose_context');

          if (extension) {
            extension.loseContext();
            setTimeout(() => extension.restoreContext(), 400);
          }

          return;
        }
        default:
      }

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
