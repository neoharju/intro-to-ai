// Logistic regression in 3D (Week 3): the model's predicted probability p = σ(w₁x₁ + w₂x₂ + w₀) as a surface over
// the plane of the two features, a ramp that turns with the direction of w and sharpens as w grows while the model
// trains. Its height is p, its colour that of the 2D figure's shading (blue towards class 0, orange towards class 1),
// with contour lines every 0.1. The threshold t is a plane of glass at height t: where it cuts the surface is the
// decision line (p = t), and moving it changes nothing of the surface, only what lies above it. The points sit on the
// surface at their predicted p, in the colour and shape of their class (class 0 spheres, class 1 cubes), so the glass
// sorts them: those above it are predicted class 1 and those below it class 0, and a point on the wrong side is ringed,
// as in the 2D figure. A click (or a tap) on the surface adds a point of the chosen class there; under the pointer, a
// faint copy shows where it would go.
//
// The model is evaluated on the GPU from its three weights: the surface's height in the vertex shader, and its normal,
// colour and lines, with the exact gradient, in every pixel. The training runs here, in the worker (logreg-core.js, the
// same code as the 2D figure, 120 iterations a second); the surface and the glass follow the weights and the threshold
// on springs, so that a step, a reset or new data glide to their new shape.
//
// The scene starts with the page's controls (init: seed, rate, threshold, label, running) and, in the place of a scene
// that failed, with the model that one had trained and the points that the reader had added (state).
//
// Messages from the figure: run { running }, step, reset, data { seed }, rate { rate }, threshold { value },
// label { value }.
// To the figure: state { iterations, loss, w, correct, positives, count, xs, ys, cleared }, running { running }.
import { MAX_ITERATIONS, MAX_POINTS, X_RANGE, Y_RANGE, createModel, evaluate, sigmoid } from '../../logreg-core';
import { sceneColor } from '../environment';
import { quad, roundedBox, sphere } from '../geometry';
import { createBuffer, createMesh, createVertexArray, drawMesh, upload } from '../gpu';
import { createLines } from '../lines';
import { damp, linearRgb, srgbRgb } from '../math';
import { createProps } from '../props';
import { jumpSpring, stepSpring } from '../spring';

// World units per unit of a feature, the half-extents of the plane, the height of p = 1 and the gap under p = 0.
const S = 1.3;
const PX = X_RANGE[1] * S;
const PZ = Y_RANGE[1] * S;
const H = 0.95;
const LIFT = 0.02;
// The radius of a point, and the plate's margin round the plane.
const R = 0.032;
const RIM = 0.08;
// The axis of p, at the back left corner.
const AX = -PX - 0.12;
const AZ = -PZ - 0.12;
const POST_EVERY = 0.05;
const WEIGHT_RATE = 18;
const THRESHOLD_RATE = 16;
const GROW_RATE = 20;
// Points of new data appear one after another, this many seconds apart.
const SPRINKLE = 0.008;

// A number for GLSL, which wants a point in every float literal.
const f = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));

// The camera for a canvas of a given width: what must stay in view is the plane and its surface, the axis of p and
// the label of the glass at its right, which is about 55 CSS pixels wide however small the canvas (so it takes more of
// the scene on a phone).
export function camera(width) {
  const label = Math.min(0.7, (55 * 3) / (0.92 * Math.max(width, 1)));

  return {
    target: [0, 0.4, 0],
    points: [
      [-PX - RIM, -0.06, -PZ - RIM], [PX + RIM, -0.06, -PZ - RIM], [-PX - RIM, -0.06, PZ + RIM], [PX + RIM, -0.06, PZ + RIM],
      [-PX, LIFT + H, -PZ], [PX, LIFT + H, -PZ], [-PX, LIFT + H, PZ], [PX, LIFT + H, PZ], [AX, LIFT + H + 0.2, AZ],
      [PX + 0.1 + label, LIFT + H / 2, PZ + 0.1],
    ],
    margin: 0.92,
    azimuth: -0.55,
    elevation: 0.56,
    minElevation: 0.04,
    sway: 0.16,
    period: 30,
  };
}

const MODEL = `
uniform vec3 uW;

// The model's probability of class 1 at a point of the plane of the features, and its gradient there.
float model(vec2 x, out vec2 gradient) {
  float p = 1.0 / (1.0 + exp(-(dot(uW.xy, x) + uW.z)));

  gradient = p * (1.0 - p) * uW.xy;
  return p;
}
`;

const SHEET_VERTEX = `${MODEL}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;

void main() {
  vec2 x = vec2(aPosition.x * ${f(X_RANGE[1])}, -aPosition.z * ${f(Y_RANGE[1])});
  vec2 gradient;
  float p = model(x, gradient);
  vec3 world = vec3(x.x * ${f(S)}, ${f(LIFT)} + p * ${f(H)}, -x.y * ${f(S)});

  vInput = x;
  vWorld = world;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const SHEET_FRAGMENT = `${MODEL}
in vec2 vInput;
in vec3 vWorld;
uniform vec3 uNeutral;
uniform vec3 uZero;
uniform vec3 uOne;
uniform vec3 uUnder;
uniform vec3 uLine;
uniform float uThreshold;
uniform float uGlow;
uniform float uLines;

// A line about width pixels wide where f crosses 0, for a function interpolated across each triangle (its rate of
// change on the screen is exact there).
float flatLine(float f, float width) {
  float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}

void main() {
  vec2 gradient;
  float p = model(vInput, gradient);
  // The normal of the surface y = LIFT + H p(x / S, -z / S), from the exact gradient.
  vec3 n = normalize(vec3(-${f(H / S)} * gradient.x, 1.0, ${f(H / S)} * gradient.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  bool under = !gl_FrontFacing;

  if (under) {
    n = -n;
  }

  float t = abs(2.0 * p - 1.0);
  vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));

  // The height of the surface as it is drawn, as a value of p: the contours and the decision line are where this
  // crosses their heights, so they lie on the drawn surface even where its triangles cut corners of the true one.
  float drawn = (vWorld.y - ${f(LIFT)}) / ${f(H)};

  // Contour lines every 0.1 of p, faint, and fading out where they would crowd (closer than 7 pixels). On a flat
  // surface (all weights zero) there are no lines: every point would be on one.
  float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
  float contour = flatLine((fract(drawn * 10.0 + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing) * uLines;
  Material m;

  m.albedo = under ? uUnder : tint * (1.0 - contour);
  // Specular antialiasing: where the normal turns a lot within a pixel (the knee of a steep ramp), the highlight is
  // widened, so that it does not sparkle.
  vec3 dx = dFdx(n);
  vec3 dy = dFdy(n);
  float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
  m.roughness = sqrt((under ? 0.49 : 0.16) + spread);
  m.metalness = 0.0;
  m.ao = 1.0;

  // The decision line: where the surface crosses the glass at height t.
  float boundary = flatLine(drawn - uThreshold, 2.6) * uLines;

  m.albedo = mix(m.albedo, uLine, boundary);
  m.emissive = uLine * boundary * uGlow;

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

const GLASS_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform float uHeight;
out vec3 vWorld;

void main() {
  vWorld = vec3(aPosition.x * ${f(PX)}, uHeight, aPosition.z * ${f(PZ)});
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`;

// The threshold: a pane of clear glass that reflects the studio (more at a grazing angle, as glass does) and carries
// a faint grid every 0.2 of the features, so that it reads as a plane at a height.
const GLASS_FRAGMENT = `
in vec3 vWorld;
uniform vec4 uTint;
uniform vec3 uGrid;

void main() {
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = vec3(0.0, v.y < 0.0 ? -1.0 : 1.0, 0.0);
  float fresnel = pow(1.0 - abs(v.y), 5.0);
  Material m;

  m.albedo = uTint.rgb;
  m.roughness = 0.18;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, 1.0);
  vec2 cell = vWorld.xz / ${f(0.2 * S)};
  vec2 g = abs(fract(cell + 0.5) - 0.5) / max(fwidth(cell), vec2(1e-4));
  float grid = 1.0 - min(min(g.x, g.y), 1.0);

  writeColor(mix(color, uGrid, grid * 0.6), clamp(uTint.a + 0.35 * fresnel + grid * 0.12, 0.0, 0.9));
}
`;

// The ring round a point on the wrong side of the glass: a circle on the screen, like the 2D figure's, a little wider
// than the point, drawn in front of it so that the point does not hide its own ring.
const RING_VERTEX = `
layout(location = 3) in vec4 aRing;
uniform float uPixel;
out vec2 vLocal;
out float vAlpha;
flat out float vRadius;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec4 centre = uViewProj * vec4(aRing.xyz, 1.0);
  vec4 clip = uViewProj * vec4(aRing.xyz + normalize(uCamera.xyz - aRing.xyz) * ${f(R * 1.8)}, 1.0);
  float point = ${f(R)} * uProj[1][1] / centre.w * uViewport.y * 0.5;
  float radius = point * 1.45 + 2.5 * uPixel;
  float extent = radius + 2.0 * uPixel;

  vLocal = corner * extent;
  vRadius = radius;
  vAlpha = aRing.w;
  clip.xy = centre.xy / centre.w * clip.w + corner * extent * 2.0 * uViewport.zw * clip.w;
  gl_Position = clip;
}
`;

const RING_FRAGMENT = `
in vec2 vLocal;
in float vAlpha;
flat in float vRadius;
uniform vec3 uColor;
uniform float uWidth;

void main() {
  float d = abs(length(vLocal) - vRadius);
  float a = (1.0 - smoothstep(uWidth * 0.5 - 0.5, uWidth * 0.5 + 0.5, d)) * vAlpha;

  if (a < 0.004) {
    discard;
  }

  writeColor(uColor, a);
}
`;

// A sheet of nx x nz quads over [-1, 1] in x and z, facing up: the surface, whose height the vertex shader gives.
function sheet(nx, nz) {
  const positions = new Float32Array((nx + 1) * (nz + 1) * 3);
  const normals = new Float32Array(positions.length);
  const indices = new Uint16Array(nx * nz * 6);
  let o = 0;

  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      positions[o] = (2 * i) / nx - 1;
      positions[o + 2] = (2 * j) / nz - 1;
      normals[o + 1] = 1;
      o += 3;
    }
  }

  o = 0;

  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const k = j * (nx + 1) + i;

      indices[o] = k;
      indices[o + 1] = k + nx + 1;
      indices[o + 2] = k + 1;
      indices[o + 3] = k + 1;
      indices[o + 4] = k + nx + 1;
      indices[o + 5] = k + nx + 2;
      o += 6;
    }
  }

  return { positions, normals, indices, extra: null };
}

export default function createLogisticScene(engine, init) {
  const { gl } = engine;
  const model = createModel(init.seed);
  // The weights and the threshold as drawn (w₁, w₂, w₀, t), on springs towards the model's.
  const shown = new Float64Array(4);
  const velocity = new Float64Array(4);
  // How far each point has grown since it appeared (0 to 1), and how long until it starts to.
  const grown = new Float32Array(MAX_POINTS);
  const growth = new Float32Array(MAX_POINTS);
  const delay = new Float32Array(MAX_POINTS);
  const rings = new Float32Array(MAX_POINTS);
  const ringData = new Float32Array(MAX_POINTS * 4);
  const picked = { x: 0, y: 0 };
  const ghost = { on: false, x: 0, y: 0 };
  const scores = { correct: 0, positives: 0 };
  const c = {
    neutral: new Float32Array(3), zero: new Float32Array(3), one: new Float32Array(3), under: new Float32Array(3),
    line: new Float32Array(3), classes: [new Float32Array(3), new Float32Array(3)], plate: new Float32Array(3),
    muted: new Float32Array(3), label: new Float32Array(3), ink: new Float32Array(3), glass: new Float32Array(4),
    grid: new Float32Array(3), ring: new Float32Array(3),
  };
  const spheres = createProps(engine, sphere(1, 24, 14), MAX_POINTS);
  const cubes = createProps(engine, roundedBox(1, 1, 1, 0.22, 2), MAX_POINTS);
  const plate = createProps(engine, roundedBox(1, 1, 1, 0.02, 3), 1);
  const ghosts = [createProps(engine, sphere(1, 24, 14), 1), createProps(engine, roundedBox(1, 1, 1, 0.22, 2), 1)];
  const guides = createLines(engine, 12);
  const labels = engine.text.batch(64);
  const labelDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.16 };
  let threshold = init.threshold;
  let label = init.label;
  let running = false;
  let ringCount = 0;
  let changed = true;
  let dirty = true;
  let cleared = true;
  let sent = 0;
  let sincePost = POST_EVERY;
  let gpu = null;

  model.rate = init.rate;
  model.resume(init.state);
  run(init.running);
  grown.fill(1);
  shown.set(model.w);
  shown[3] = threshold;

  engine.floor.height = -0.06;
  engine.floor.footprint = [0, 0, PX + RIM, PZ + RIM];
  engine.floor.contact = 0.45;
  engine.floor.reach = 0.3;
  engine.floor.pool = 3;
  engine.floor.shadowReach = 1.6;
  engine.bounds.center = [0, 0.45, 0];
  engine.bounds.radius = 1.95;

  // The surface's height over a point of the scene (x, z), with the weights as drawn.
  function heightAt(x, z) {
    return LIFT + H * sigmoid((shown[0] * x - shown[1] * z) / S + shown[2]);
  }

  // The point of the surface under a ray (the first crossing, inside the plane), as features into `out`; false if
  // the ray misses it. The ray's stretch over the plane is found by a slab test, the crossing by a march along it,
  // refined by bisection.
  function pick(origin, direction, out) {
    let near = 0;
    let far = 100;

    for (let axis = 0; axis <= 2; axis += 2) {
      const half = axis === 0 ? PX : PZ;

      if (Math.abs(direction[axis]) < 1e-9) {
        if (Math.abs(origin[axis]) > half) {
          return false;
        }
      } else {
        const a = (-half - origin[axis]) / direction[axis];
        const b = (half - origin[axis]) / direction[axis];

        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
      }
    }

    if (near > far) {
      return false;
    }

    const gap = s => origin[1] + s * direction[1] - heightAt(origin[0] + s * direction[0], origin[2] + s * direction[2]);
    let s0 = near;
    let f0 = gap(s0);

    for (let i = 1; i <= 64; i++) {
      const s1 = near + ((far - near) * i) / 64;
      const f1 = gap(s1);

      if ((f0 > 0) !== (f1 > 0)) {
        let a = s0;
        let b = s1;

        for (let k = 0; k < 24; k++) {
          const m = (a + b) / 2;

          if ((gap(m) > 0) === (f0 > 0)) {
            a = m;
          } else {
            b = m;
          }
        }

        const s = (a + b) / 2;

        out.x = Math.max(X_RANGE[0], Math.min(X_RANGE[1], (origin[0] + s * direction[0]) / S));
        out.y = Math.max(Y_RANGE[0], Math.min(Y_RANGE[1], -(origin[2] + s * direction[2]) / S));
        return true;
      }

      s0 = s1;
      f0 = f1;
    }

    return false;
  }

  // The points on the surface at their predicted p (with the weights as drawn), the rings of those on the wrong side of
  // the glass, and the growth of new ones. Returns whether anything still moves.
  function writePoints(dt) {
    const still = engine.still;
    const { points } = model;
    const [zero, one] = c.classes;
    let s = 0;
    let k = 0;
    let r = 0;
    let moving = false;

    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      const p = sigmoid(shown[0] * point.x + shown[1] * point.y + shown[2]);
      const x = point.x * S;
      const y = LIFT + H * p;
      const z = -point.y * S;

      if (still) {
        delay[i] = 0;
        jumpSpring(grown, growth, i, 1);
      } else if (delay[i] > 0) {
        delay[i] = Math.max(0, delay[i] - dt);
        moving = true;
      } else if (stepSpring(grown, growth, i, 1, GROW_RATE, dt)) {
        moving = true;
      }

      const size = R * Math.max(0, grown[i]);

      if (point.label) {
        cubes.set(k, x, y, z, 0.5, size * 0.9, size * 0.9, size * 0.9, 0, one[0], one[1], one[2], 0.32);
        k += 1;
      } else {
        spheres.set(s, x, y, z, 0, size, size, size, 0, zero[0], zero[1], zero[2], 0.28);
        s += 1;
      }

      const wrong = (p >= shown[3] ? 1 : 0) !== point.label ? 1 : 0;

      rings[i] = still ? wrong : damp(rings[i], wrong, 14, dt);
      moving = moving || Math.abs(rings[i] - wrong) > 1e-3;

      if (rings[i] > 0.01 && grown[i] > 0.6) {
        ringData[4 * r] = x;
        ringData[4 * r + 1] = y;
        ringData[4 * r + 2] = z;
        ringData[4 * r + 3] = rings[i];
        r += 1;
      }
    }

    spheres.count = s;
    cubes.count = k;
    ringCount = r;

    return moving;
  }

  // The copy of a new point under the pointer.
  function writeGhost() {
    const props = ghosts[label];
    const color = c.classes[label];

    ghosts[1 - label].count = 0;
    props.count = ghost.on ? 1 : 0;

    if (ghost.on) {
      const size = label ? R * 0.9 : R;

      props.set(0, ghost.x * S, heightAt(ghost.x * S, -ghost.y * S), -ghost.y * S, label ? 0.5 : 0, size, size, size, 0,
        color[0], color[1], color[2], 0.3);
    }
  }

  // The frame of the glass at height t, and the axis of p at the back left corner with its ticks.
  function writeGuides() {
    const [r, g, b] = c.muted;
    const y = LIFT + H * shown[3];
    const e = PX + 0.004;
    const d = PZ + 0.004;
    let k = 0;

    guides.set(k++, -e, y, -d, e, y, -d, 1.2, r, g, b, 0.55);
    guides.set(k++, e, y, -d, e, y, d, 1.2, r, g, b, 0.55);
    guides.set(k++, e, y, d, -e, y, d, 1.2, r, g, b, 0.55);
    guides.set(k++, -e, y, d, -e, y, -d, 1.2, r, g, b, 0.55);
    guides.set(k++, AX, 0, AZ, AX, LIFT + H, AZ, 1.5, r, g, b, 0.8);

    for (let i = 0; i <= 2; i++) {
      const tick = LIFT + (H * i) / 2;

      guides.set(k++, AX - 0.05, tick, AZ, AX + 0.05, tick, AZ, 1.5, r, g, b, 0.8);
    }

    // A tick of the glass's height on the axis.
    guides.set(k++, AX, y, AZ, -PX - 0.004, y, -PZ - 0.004, 1.2, c.ink[0], c.ink[1], c.ink[2], 0.55);
    guides.count = k;
  }

  function theme() {
    const colors = engine.colors;
    const dark = engine.dark;

    srgbRgb(colors.neutral, c.neutral);
    srgbRgb(colors.blue, c.zero);
    srgbRgb(colors.orange, c.one);
    linearRgb(colors.surface3, c.under);
    linearRgb(dark ? '#f8fafc' : colors.ink, c.line);
    linearRgb(colors.blue, c.classes[0]);
    linearRgb(colors.orange, c.classes[1]);
    linearRgb(colors.surface3, c.plate);
    linearRgb(colors.muted, c.muted);
    linearRgb(colors.ink, c.ink);
    linearRgb(colors.faint, c.grid);
    // Clear glass: white in the light studio, where it frosts what is under it; a cool tint in the dark one, where it
    // is seen by what it reflects.
    linearRgb(dark ? '#9fb7d9' : '#ffffff', c.glass);
    c.glass[3] = dark ? 0.1 : 0.18;
    // The rings in the page's own ink (through the tone curve backwards), as in the 2D figure.
    sceneColor(dark ? '#e2e8f0' : colors.ink, engine.studio.exposure).forEach((v, i) => { c.ring[i] = v; });
    // The labels are drawn after tone mapping, in the page's own colours, with a halo of the stage's.
    srgbRgb(colors.muted, c.label);
    srgbRgb(colors.surface2, labelDraw.halo);
    labelDraw.halo[3] = 0.9;
    plate.set(0, 0, -0.03, 0, 0, PX + RIM, 0.03, PZ + RIM, 0, c.plate[0], c.plate[1], c.plate[2], 0.62);
    plate.count = 1;
    changed = true;
  }

  function post() {
    const { history } = model;

    evaluate(model.points, model.w, threshold, scores);
    engine.send({
      type: 'state',
      iterations: model.iterations,
      loss: model.loss(),
      w: [model.w[0], model.w[1], model.w[2]],
      correct: scores.correct,
      positives: scores.positives,
      count: model.points.length,
      xs: history.xs.slice(sent),
      ys: history.ys.slice(sent),
      cleared,
    });

    sent = history.xs.length;
    cleared = false;
    dirty = false;
    sincePost = 0;
  }

  // The labels of the axis and of the glass, flat on the screen beside them. "t = " ends where its number starts, at
  // the glass's corner; a feature's index is set lower and smaller, as a subscript.
  function writeLabels(width) {
    const size = 11 * engine.ratio;
    const color = c.label;
    const y = LIFT + H * shown[3];

    labels.clear();
    labels.text('p', AX, LIFT + H + 0.2, AZ, size * 1.1, color, 0.5, -0.36, 1);
    labels.text('1', AX - 0.09, LIFT + H, AZ, size, color, 1, -0.36, 1);
    labels.text('0.5', AX - 0.09, LIFT + H / 2, AZ, size, color, 1, -0.36, 1);
    labels.text('0', AX - 0.09, LIFT, AZ, size, color, 1, -0.36, 1);
    labels.text('t = ', PX + 0.1, y, PZ + 0.1, size, color, 1, -0.36, 1);
    labels.number(shown[3], 2, PX + 0.1, y, PZ + 0.1, size, color, 0, -0.36, 1);
    labels.text('x', 0, -0.06, PZ + RIM + 0.16, size * 1.1, color, 1, -0.36, 1);
    labels.text('1', 0, -0.06, PZ + RIM + 0.16, size * 0.8, color, 0, -0.75, 1);
    labels.text('x', -PX - RIM - 0.2, -0.06, 0, size * 1.1, color, 1, -0.36, 1);
    labels.text('2', -PX - RIM - 0.2, -0.06, 0, size * 0.8, color, 0, -0.75, 1);
    labelDraw.screenWidth = width;
  }

  // New data: the points appear one after another.
  function sprinkle() {
    for (let i = 0; i < model.points.length; i++) {
      grown[i] = engine.still ? 1 : 0;
      growth[i] = 0;
      delay[i] = engine.still ? 0 : i * SPRINKLE;
      rings[i] = 0;
    }
  }

  function restart() {
    running = false;
    cleared = true;
    sent = 0;
  }

  // Trains on, or stops. Once the training is over, the button goes back.
  function run(on) {
    running = on && model.iterations < MAX_ITERATIONS;
    model.owed = 0;

    if (on && !running) {
      engine.send({ type: 'running', running: false });
    }
  }

  theme();

  return {
    drawsFloor: true,
    state: model.snapshot,
    gpu() {
      const ringBuffer = createBuffer(gl, gl.ARRAY_BUFFER, ringData.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        // The ramp turns with w, so it is meshed alike in x and z: quads of 0.013 units, fine enough for the steepest
        // ramp the training reaches (its shading is exact in every pixel anyway).
        sheet: createMesh(gl, sheet(200, 120)),
        sheetProgram: engine.program({ vertex: SHEET_VERTEX, fragment: SHEET_FRAGMENT, shadow: true }),
        glass: createMesh(gl, quad()),
        glassProgram: engine.program({ vertex: GLASS_VERTEX, fragment: GLASS_FRAGMENT }),
        ringBuffer,
        rings: createVertexArray(gl, [{ buffer: ringBuffer, location: 3, size: 4, stride: 16, divisor: 1 }]),
        ringProgram: engine.program({ vertex: RING_VERTEX, fragment: RING_FRAGMENT }),
      };
      [spheres, cubes, plate, ...ghosts].forEach(props => props.gpu());
      guides.gpu();
      changed = true;
    },
    theme,
    motion() {
      changed = true;
    },
    message(message) {
      switch (message.type) {
        case 'run':
          run(message.running);
          break;
        case 'step':
          running = false;
          model.step();
          break;
        case 'reset':
          model.resetWeights();
          restart();
          break;
        case 'data':
          model.newData(message.seed);
          restart();
          sprinkle();
          break;
        case 'rate':
          model.rate = message.rate;
          break;
        case 'threshold':
          threshold = message.value;
          break;
        case 'label':
          label = message.value;
          break;
        default:
      }

      dirty = true;
      changed = true;
    },
    hover(origin, direction) {
      const on = Boolean(origin) && model.points.length < MAX_POINTS && pick(origin, direction, picked);

      if (on !== ghost.on || (on && (picked.x !== ghost.x || picked.y !== ghost.y))) {
        ghost.on = on;
        ghost.x = picked.x;
        ghost.y = picked.y;
        changed = true;
      }
    },
    tap(origin, direction) {
      if (pick(origin, direction, picked) && model.add(picked.x, picked.y, label)) {
        const i = model.points.length - 1;

        grown[i] = engine.still ? 1 : 0;
        growth[i] = 0;
        delay[i] = 0;
        rings[i] = 0;
        dirty = true;
        changed = true;
      }
    },
    update(dt) {
      const wasRunning = running;

      if (running) {
        running = model.advance(dt * 1000);
        dirty = true;
      }

      let moving = false;

      for (let i = 0; i < 4; i++) {
        const target = i < 3 ? model.w[i] : threshold;

        if (engine.still) {
          jumpSpring(shown, velocity, i, target);
        } else if (stepSpring(shown, velocity, i, target, i < 3 ? WEIGHT_RATE : THRESHOLD_RATE, dt)) {
          moving = true;
        }
      }

      let animating = false;

      if (moving || changed || dirty) {
        animating = writePoints(dt);
        writeGhost();
        writeGuides();
        engine.shadowsMoved();
      }

      sincePost += dt;

      if (dirty && (!running || sincePost >= POST_EVERY)) {
        post();
      }

      // The training ended by itself: the button goes back, after the last numbers.
      if (wasRunning && !running) {
        engine.send({ type: 'running', running: false });
      }

      changed = animating;

      return running || moving || animating || dirty;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const entry = shadow ? gpu.sheetProgram.shadow : gpu.sheetProgram.color;
      const u = entry.uniforms;

      gl.useProgram(entry.program);
      gl.uniform3f(u.uW, shown[0], shown[1], shown[2]);

      if (!shadow) {
        gl.uniform3fv(u.uNeutral, c.neutral);
        gl.uniform3fv(u.uZero, c.zero);
        gl.uniform3fv(u.uOne, c.one);
        gl.uniform3fv(u.uUnder, c.under);
        gl.uniform3fv(u.uLine, c.line);
        gl.uniform1f(u.uThreshold, shown[3]);
        gl.uniform1f(u.uGlow, engine.dark ? 2.2 : 0);
        // No lines on a surface too flat to have them.
        gl.uniform1f(u.uLines, Math.min(1, Math.max(0, (Math.hypot(shown[0], shown[1]) - 0.005) / 0.025)));
      }

      // Both sides of the surface are seen.
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.sheet);
      gl.enable(gl.CULL_FACE);
      plate.draw(pass);
      spheres.draw(pass);
      cubes.draw(pass);

      if (shadow) {
        return;
      }

      engine.drawFloor();
      guides.draw();

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);

      // The glass, over the surface where it is above it, and in front of it where the two meet (a flat surface at
      // height t lies in the glass itself).
      const glass = gpu.glassProgram.color;

      gl.useProgram(glass.program);
      gl.uniform1f(glass.uniforms.uHeight, LIFT + H * shown[3]);
      gl.uniform4fv(glass.uniforms.uTint, c.glass);
      gl.uniform3fv(glass.uniforms.uGrid, c.grid);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(-1, -2);
      drawMesh(gl, gpu.glass);
      gl.disable(gl.POLYGON_OFFSET_FILL);

      // The rings after the glass: crisp, like the 2D figure's, under it too.
      if (ringCount) {
        const ring = gpu.ringProgram.color;
        const pixel = engine.renderWidth / engine.width;

        upload(gl, gpu.ringBuffer, ringData, ringCount * 4);
        gl.useProgram(ring.program);
        gl.uniform1f(ring.uniforms.uPixel, pixel);
        gl.uniform1f(ring.uniforms.uWidth, 1.6 * pixel);
        gl.uniform3fv(ring.uniforms.uColor, c.ring);
        gl.bindVertexArray(gpu.rings);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, ringCount);
      }

      ghosts[label].draw(pass, 0.5);
      gl.depthMask(true);
      gl.enable(gl.CULL_FACE);
      gl.disable(gl.BLEND);
    },
    overlay(width, height) {
      writeLabels(width);
      labelDraw.screenHeight = height;
      labels.draw(labelDraw);
    },
    resize() {
      changed = true;
    },
  };
}
