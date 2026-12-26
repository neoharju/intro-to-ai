// The multilayer perceptron in 3D (Week 4): the network's output p over the input plane as a surface that bends
// into shape while the network trains. Its height is p, its colour that of the 2D figure's shading (blue for class
// 0, orange for class 1), with contour lines every 0.1 and the decision boundary, where the surface crosses one
// half, as a bright line on it; a frame around the plane marks that height. The data points stand on the plane at
// the height of their class: class 0 (spheres) on the plane, class 1 (cubes) on stems at height 1, so the surface
// passes through every point that the network classifies with confidence, and a point it gets wrong sits far from
// it (behind the surface it shows faintly through). The lines where each hidden unit changes sign can be drawn on
// the surface, as in the 2D figure.
//
// The network is evaluated on the GPU, from its parameters (at most 8 hidden units, a few dozen uniforms): in the
// vertex shader for the surface's height and in the fragment shader, with its exact gradient, for the normal, the
// colour and the lines, so the surface is smooth at any zoom. The training itself runs here, in the worker
// (mlp-core.js, the same code as the 2D figure, 240 epochs a second).
//
// The scene starts with the page's controls (init: config, units, running) and, in the place of a scene that failed,
// with the network that one had trained (state).
//
// Messages from the figure: config { kind, hidden, activation, seed }, units { on }, run { running }.
// To the figure: progress { epoch, loss, accuracy, xs, ys, cleared }, running { running }.
import { accuracy, createTrainer, MAX_EPOCHS } from '../../mlp-core';
import { grid, roundedBox, sphere } from '../geometry';
import { createMesh, drawMesh } from '../gpu';
import { createLines } from '../lines';
import { linearRgb, srgbRgb } from '../math';
import { createProps } from '../props';

// The half-width of the input plane, the height of p = 1, and the gap under p = 0.
const D = 1.35;
const H = 1.15;
const LIFT = 0.02;
const ACTIVATION = { relu: 0, tanh: 1, sigmoid: 2 };
const POST_EVERY = 0.05;

export const camera = {
  target: [0, 0.4, 0],
  points: [[-D, -0.06, -D], [D, -0.06, -D], [-D, -0.06, D], [D, -0.06, D], [-D, H + 0.1, -D], [D, H + 0.1, -D], [-D, H + 0.1, D], [D, H + 0.1, D]],
  margin: 0.92,
  azimuth: -0.62,
  elevation: 0.52,
  minElevation: -0.1,
  sway: 0.16,
  period: 30,
};

const NETWORK = `
uniform vec4 uUnits[8];
uniform float uBias;
uniform int uCount;
uniform int uActivation;

float act(float z) {
  return uActivation == 0 ? max(z, 0.0) : uActivation == 1 ? tanh(z) : 1.0 / (1.0 + exp(-z));
}

float slope(float z) {
  if (uActivation == 0) {
    return z > 0.0 ? 1.0 : 0.0;
  }

  if (uActivation == 1) {
    float t = tanh(z);
    return 1.0 - t * t;
  }

  float s = 1.0 / (1.0 + exp(-z));
  return s * (1.0 - s);
}

// The network's output at a point of the input plane, and its gradient there.
float network(vec2 x, out vec2 gradient) {
  float z = uBias;
  vec2 g = vec2(0.0);

  for (int j = 0; j < 8; j++) {
    if (j >= uCount) {
      break;
    }

    vec4 unit = uUnits[j];
    float pre = dot(unit.xy, x) + unit.z;

    z += unit.w * act(pre);
    g += unit.w * slope(pre) * unit.xy;
  }

  float p = 1.0 / (1.0 + exp(-z));

  gradient = p * (1.0 - p) * g;
  return p;
}
`;

const SHEET_VERTEX = `${NETWORK}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;

void main() {
  vec2 x = vec2(aPosition.x, -aPosition.z) * ${D};
  vec2 gradient;
  float p = network(x, gradient);
  vec3 world = vec3(x.x, ${LIFT} + p * ${H}, -x.y);

  vInput = x;
  vWorld = world;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const SHEET_FRAGMENT = `${NETWORK}
in vec2 vInput;
in vec3 vWorld;
uniform vec3 uNeutral;
uniform vec3 uZero;
uniform vec3 uOne;
uniform vec3 uUnder;
uniform vec3 uLine;
uniform vec3 uBoundary;
uniform float uGlow;
uniform int uShowUnits;

// How the input changes from one pixel to the next, across and down the screen (the input is interpolated
// linearly, so this is smooth).
vec2 alongX;
vec2 alongY;

// The rate of change of a function on the screen, per pixel, from its exact gradient in the input plane.
float onScreen(vec2 gradient) {
  return max(length(vec2(dot(gradient, alongX), dot(gradient, alongY))), 1e-6);
}

// A line about width pixels wide where f crosses 0: |f| over its rate of change on the screen is the distance to
// the line in pixels, the same all along it (fwidth(f) varies from one block of pixels to the next), and right on
// steep, foreshortened slopes too.
float line(float f, vec2 gradient, float width) {
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / onScreen(gradient));
}

// The same for a function interpolated across each triangle (its rate of change on the screen is exact there).
float flatLine(float f, float width) {
  float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}

void main() {
  vec2 gradient;
  float p = network(vInput, gradient);
  // The normal of the surface y = LIFT + H p(x, -z), from the exact gradient.
  vec3 n = normalize(vec3(-${H} * gradient.x, 1.0, ${H} * gradient.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  bool under = !gl_FrontFacing;

  if (under) {
    n = -n;
  }

  float t = abs(2.0 * p - 1.0);
  vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));

  alongX = dFdx(vInput);
  alongY = dFdy(vInput);

  // The height of the surface as it is drawn, as a value of p: the contours and the boundary are where this crosses
  // their heights, so they lie on the drawn surface even where its triangles cut corners of the true one.
  float drawn = (vWorld.y - ${LIFT}) / ${H};

  // Contour lines every 0.1 of p, faint, and fading out where they would crowd (closer than 7 pixels).
  float tenth = drawn * 10.0;
  float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
  float contour = flatLine((fract(tenth + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing);
  Material m;

  m.albedo = under ? uUnder : tint * (1.0 - contour);
  // Specular antialiasing: where the normal turns a lot within a pixel (the creases of a saturated unit), the
  // highlight is widened, so that it does not sparkle.
  vec3 dx = dFdx(n);
  vec3 dy = dFdy(n);
  float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
  m.roughness = sqrt((under ? 0.49 : 0.18) + spread);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  // The line of each hidden unit, where it changes sign.
  if (uShowUnits == 1 && !under) {
    float unitLine = 0.0;

    for (int j = 0; j < 8; j++) {
      if (j >= uCount) {
        break;
      }

      unitLine = max(unitLine, line(dot(uUnits[j].xy, vInput) + uUnits[j].z, uUnits[j].xy, 1.3));
    }

    m.albedo = mix(m.albedo, uLine, unitLine * 0.75);
  }

  // The decision boundary: where the surface crosses one half.
  float boundary = flatLine(drawn - 0.5, 2.6);

  m.albedo = mix(m.albedo, uBoundary, boundary);
  m.emissive = uBoundary * boundary * uGlow;

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

export default function createMlpScene(engine, init) {
  const { gl } = engine;
  const trainer = createTrainer();
  const units = new Float32Array(32);
  const c = {
    neutral: new Float32Array(3), zero: new Float32Array(3), one: new Float32Array(3), under: new Float32Array(3),
    line: new Float32Array(3), boundary: new Float32Array(3), classes: [new Float32Array(3), new Float32Array(3)],
    stem: new Float32Array(3), plate: new Float32Array(3), muted: new Float32Array(3), label: new Float32Array(3),
  };
  const spheres = createProps(engine, sphere(1, 20, 12), 100);
  const cubes = createProps(engine, roundedBox(1, 1, 1, 0.22, 2), 100);
  const stems = createLines(engine, 100);
  const plate = createProps(engine, roundedBox(1, 1, 1, 0.02, 3), 1);
  const guides = createLines(engine, 16);
  const labels = engine.text.batch(32);
  const labelDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.16 };
  let running = false;
  let showUnits = init.units;
  let changed = true;
  let sincePost = POST_EVERY;
  let cleared = true;
  // The last epoch of the history that the page has.
  let sent = -1;
  let gpu = null;

  engine.floor.height = -0.06;
  engine.floor.footprint = [0, 0, D + 0.08, D + 0.08];
  engine.floor.contact = 0.45;
  engine.floor.reach = 0.3;
  engine.floor.pool = 3.4;
  engine.floor.shadowReach = 1.6;
  engine.bounds.center = [0, 0.5, 0];
  engine.bounds.radius = 2.4;

  configure(init.config);
  trainer.resume(init.state);
  run(init.running);

  // A new network: the chart starts again, and the points are placed for the data set.
  function configure({ kind, hidden, activation, seed }) {
    trainer.hidden = hidden;
    trainer.activation = activation;
    trainer.seed = seed;
    trainer.setData(kind);
    running = false;
    cleared = true;
    sent = -1;
    sincePost = POST_EVERY;
    writePoints();
    changed = true;
  }

  // Trains on, or stops. Once the training is over, the button goes back.
  function run(on) {
    running = on && trainer.epoch < MAX_EPOCHS;
    trainer.owed = 0;

    if (on && !running) {
      engine.send({ type: 'running', running: false });
    }
  }

  function writeNetwork() {
    const { hidden, params } = trainer.net;

    units.fill(0);

    for (let j = 0; j < hidden; j++) {
      units[4 * j] = params[2 * j];
      units[4 * j + 1] = params[2 * j + 1];
      units[4 * j + 2] = params[2 * hidden + j];
      units[4 * j + 3] = params[3 * hidden + j];
    }
  }

  function writePoints() {
    const [zero, one] = c.classes;
    let s = 0;
    let k = 0;

    trainer.points.forEach(point => {
      if (point.label) {
        cubes.set(k, point.x, LIFT + H, -point.y, 0.5, 0.042, 0.042, 0.042, 0, one[0], one[1], one[2], 0.35);
        stems.set(k, point.x, 0, -point.y, point.x, LIFT + H - 0.04, -point.y, 1, c.stem[0], c.stem[1], c.stem[2], 0.55);
        k += 1;
      } else {
        spheres.set(s, point.x, 0.045, -point.y, 0, 0.045, 0.045, 0.045, 0, zero[0], zero[1], zero[2], 0.3);
        s += 1;
      }
    });

    spheres.count = s;
    cubes.count = k;
    stems.count = k;
    plate.set(0, 0, -0.03, 0, 0, D + 0.08, 0.03, D + 0.08, 0, c.plate[0], c.plate[1], c.plate[2], 0.62);
    plate.count = 1;
  }

  // The frame at p = 0.5 and the axis of p at the back left corner, with its ticks.
  function writeGuides() {
    const [r, g, b] = c.muted;
    const half = LIFT + H / 2;
    const e = D + 0.02;
    const ax = -D - 0.1;
    const az = -D - 0.1;
    let k = 0;

    guides.set(k++, -e, half, -e, e, half, -e, 1.2, r, g, b, 0.5);
    guides.set(k++, e, half, -e, e, half, e, 1.2, r, g, b, 0.5);
    guides.set(k++, e, half, e, -e, half, e, 1.2, r, g, b, 0.5);
    guides.set(k++, -e, half, e, -e, half, -e, 1.2, r, g, b, 0.5);
    guides.set(k++, ax, 0, az, ax, LIFT + H, az, 1.5, r, g, b, 0.8);

    for (let i = 0; i <= 2; i++) {
      const y = LIFT + (H * i) / 2;

      guides.set(k++, ax - 0.05, y, az, ax + 0.05, y, az, 1.5, r, g, b, 0.8);
    }

    guides.count = k;
  }

  function theme() {
    const colors = engine.colors;
    const dark = engine.dark;

    srgbRgb(colors.neutral, c.neutral);
    srgbRgb(colors.blue, c.zero);
    srgbRgb(colors.orange, c.one);
    linearRgb(colors.surface3, c.under);
    linearRgb(colors.ink, c.line);
    linearRgb(dark ? '#f8fafc' : colors.ink, c.boundary);
    linearRgb(colors.blue, c.classes[0]);
    linearRgb(colors.orange, c.classes[1]);
    linearRgb(colors.muted, c.stem);
    linearRgb(colors.surface3, c.plate);
    linearRgb(colors.muted, c.muted);
    // The axis's labels are drawn after tone mapping, in the page's own colours, with a halo of the stage's.
    srgbRgb(colors.muted, c.label);
    srgbRgb(colors.surface2, labelDraw.halo);
    labelDraw.halo[3] = 0.9;
    spheres.rim.fill(0);
    cubes.rim.fill(0);
    writePoints();
    writeGuides();
    changed = true;
  }

  function post() {
    const { history } = trainer;
    let first = history.xs.length;

    while (first > 0 && history.xs[first - 1] > sent) {
      first -= 1;
    }

    engine.send({
      type: 'progress',
      epoch: trainer.epoch,
      loss: history.ys[history.ys.length - 1],
      accuracy: accuracy(trainer.net, trainer.points),
      xs: history.xs.slice(first),
      ys: history.ys.slice(first),
      cleared,
    });

    sent = history.xs[history.xs.length - 1];
    cleared = false;
    sincePost = 0;
  }

  // The labels of the axis, flat on the screen beside its ticks.
  function writeLabels(width) {
    const size = 11 * engine.ratio;
    const ax = -D - 0.1;
    const color = c.label;

    labels.clear();
    labels.text('p', ax, LIFT + H + 0.26, -D - 0.1, size * 1.1, color, 0.5, -0.36, 1);
    labels.text('1', ax, LIFT + H, -D - 0.1, size, color, 1, -0.36, 1);
    labels.text('0.5', ax, LIFT + H / 2, -D - 0.1, size, color, 1, -0.36, 1);
    labels.text('0', ax, LIFT, -D - 0.1, size, color, 1, -0.36, 1);
    labelDraw.screenWidth = width;
  }

  writeNetwork();
  theme();

  return {
    drawsFloor: true,
    state: trainer.snapshot,
    gpu() {
      gpu = {
        // Its height needs fewer vertices than its shading (which is exact in every pixel): 96 x 96 quads.
        sheet: createMesh(gl, grid(96)),
        program: engine.program({ vertex: SHEET_VERTEX, fragment: SHEET_FRAGMENT, shadow: true }),
      };
      [spheres, cubes, plate].forEach(props => props.gpu());
      guides.gpu();
      stems.gpu();
      changed = true;
    },
    theme,
    message(message) {
      switch (message.type) {
        case 'config':
          configure(message);
          break;
        case 'units':
          showUnits = message.on;
          break;
        case 'run':
          run(message.running);
          break;
        default:
      }

      changed = true;
    },
    update(dt) {
      if (running) {
        running = trainer.advance(dt * 1000);
        changed = true;

        if (!running) {
          engine.send({ type: 'running', running: false });
          post();
        }
      }

      sincePost += dt;

      if (changed) {
        writeNetwork();
        engine.shadowsMoved();

        if (sincePost >= POST_EVERY || cleared) {
          post();
        }
      }

      const moving = changed;

      changed = false;

      return running || moving;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const entry = shadow ? gpu.program.shadow : gpu.program.color;
      const u = entry.uniforms;

      gl.useProgram(entry.program);
      gl.uniform4fv(u.uUnits, units);
      gl.uniform1f(u.uBias, trainer.net.params[4 * trainer.net.hidden]);
      gl.uniform1i(u.uCount, trainer.net.hidden);
      gl.uniform1i(u.uActivation, ACTIVATION[trainer.activation]);

      if (!shadow) {
        gl.uniform3fv(u.uNeutral, c.neutral);
        gl.uniform3fv(u.uZero, c.zero);
        gl.uniform3fv(u.uOne, c.one);
        gl.uniform3fv(u.uUnder, c.under);
        gl.uniform3fv(u.uLine, c.line);
        gl.uniform3fv(u.uBoundary, c.boundary);
        gl.uniform1f(u.uGlow, engine.dark ? 2.2 : 0);
        gl.uniform1i(u.uShowUnits, showUnits ? 1 : 0);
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
      stems.draw();

      // What the surface hides: faintly, through it.
      gl.depthFunc(gl.GREATER);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      spheres.draw(pass, 0.28);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      gl.depthFunc(gl.LEQUAL);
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
