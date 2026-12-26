// Boids in 3D (Week 6): a flock of thousands in a box of space, twenty times as many as the 2D figure can afford,
// steering by the three rules of the figure's sliders (boids-core.js, simulated here in the worker, one step every
// 1/60 s). Each boid is a small bird drawn in one instanced call: its wings flap (in bursts, gliding between them),
// it rolls into its turns, and the flock's shadow moves over the floor below, which is what makes its depth read.
// In the dark theme the birds have a little of a starling's sheen (a thin-film shift of hue with the angle).
//
// Messages from the figure: params { weights, radius }, run { running }, scatter.
// To the figure: order { value } (the polarization, a few times a second), running { running }.
import { createFlock } from '../../boids-core';
import { bird } from '../geometry';
import { createBuffer, createMesh, drawMesh } from '../gpu';
import { createLines } from '../lines';
import { linearRgb } from '../math';

// The flock's units are those of the 2D figure (a speed of 2.2 a step); the scene's are a hundred of them.
const UNIT = 0.01;
const STEP = 1 / 60;
// The length of a bird, a little larger on a narrow canvas so that a phone still shows its wings.
const BIRD = 15;
const BIRD_NARROW = 20;
const ORDER_EVERY = 0.15;

// The box for a number of boids: as dense as about a dozen neighbours within the view radius of 50 at an even
// spread, twice as wide as it is high and 1.4 times as deep.
function boxFor(count) {
  const y = Math.cbrt((count * 43600) / 22.4);

  return [2 * y, y, 1.4 * y];
}

// The canvas's width chooses the size of the flock (a phone's CPU is slower and its screen smaller).
function countFor(width) {
  return width >= 600 ? 3000 : 1400;
}

// The camera depends on the size of the flock, which depends on the canvas: the engine asks with the canvas's width.
export function camera(width) {
  const [x, y, z] = boxFor(countFor(width)).map(v => v * UNIT);

  return {
    target: [0, -0.15 * y, 0],
    points: [[-x, -y, -z], [x, -y, -z], [-x, y, -z], [x, y, -z], [-x, -y, z], [x, -y, z], [-x, y, z], [x, y, z]],
    margin: 0.92,
    azimuth: 0.55,
    elevation: 0.3,
    minElevation: -0.2,
    sway: 0.3,
    period: 34,
  };
}

const VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aWing;
layout(location = 3) in vec4 aBody;
layout(location = 4) in vec4 aMotion;
uniform float uScale;
uniform float uTime;
out vec3 vWorld;
out vec3 vNormal;
out float vTip;
flat out float vShade;

void main() {
  vec3 forward = normalize(aMotion.xyz);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)) + vec3(1e-4, 0.0, 0.0));
  vec3 up = cross(right, forward);
  // The roll into the turn (towards the boid's right when the bank is positive).
  float cb = cos(aMotion.w);
  float sb = sin(aMotion.w);
  vec3 r = right * cb - up * sb;
  vec3 u = up * cb + right * sb;
  // Bursts of flapping between glides, each bird at its own rhythm.
  float seed = aBody.w;
  float burst = smoothstep(-0.2, 0.7, sin(uTime * (0.55 + 0.3 * fract(seed * 13.7)) + seed * 40.0));
  float angle = sin(uTime * (11.0 + 5.0 * fract(seed * 7.3)) + seed * 6.2831853) * mix(0.12, 0.85, burst) + 0.08;
  float c = cos(angle);
  float s = sin(angle);
  vec3 p = aPosition;
  vec3 n = aNormal;

  if (aWing.x > 0.0) {
    // A wing turns about the body's axis, up and down: x stays on its side, the tip rises.
    float x = abs(p.x);
    p = vec3(sign(p.x) * x * c, p.y + x * s, p.z);
    n = vec3(n.x * c - sign(aWing.y) * n.y * s, n.y * c + sign(aWing.y) * n.x * s, n.z);
  }

  vec3 world = aBody.xyz + (r * p.x + u * p.y + forward * p.z) * uScale;

  vWorld = world;
  vNormal = r * n.x + u * n.y + forward * n.z;
  vTip = aWing.x;
  vShade = fract(seed * 91.7);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in float vTip;
flat in float vShade;
uniform vec3 uColor;
uniform vec3 uTipColor;
uniform float uSheen;
uniform float uRoughness;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  // Both sides of a wing are seen.
  if (!gl_FrontFacing) {
    n = -n;
  }

  float facing = max(dot(n, v), 0.0);
  Material m;

  // Each bird a shade lighter or darker, the wing tips darker.
  m.albedo = mix(uColor * (0.82 + 0.36 * vShade), uTipColor, smoothstep(0.55, 1.0, vTip) * 0.7);
  m.roughness = uRoughness;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.75, 1.0, vTip);

  // A thin film's colours shifting with the angle, like the gloss of a starling.
  vec3 film = 0.5 + 0.5 * cos(6.2831853 * (facing * 1.3 + vec3(0.0, 0.33, 0.67)));
  m.albedo = mix(m.albedo, m.albedo * film * 1.6, uSheen);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

export default function createBoidsScene(engine, init) {
  const { gl } = engine;
  const count = countFor(engine.width);
  const size = boxFor(count);
  const flock = createFlock(count, size);
  const instances = new Float32Array(count * 8);
  const seeds = new Float32Array(count);
  const color = new Float32Array(3);
  const tip = new Float32Array(3);
  const frame = createLines(engine, 24);
  let running = Boolean(init && init.running);
  let owed = 0;
  let time = 0;
  let sincePost = ORDER_EVERY;
  let gpu = null;
  let changed = true;
  let uploaded = false;

  for (let i = 0; i < count; i++) {
    seeds[i] = (i * 0.618034) % 1;
  }

  Object.assign(flock.weights, init && init.weights);
  flock.radius = (init && init.radius) || flock.radius;

  const [bx, by, bz] = size.map(v => v * UNIT);

  engine.floor.height = -by - 0.9;
  engine.floor.footprint = [0, 0, bx, bz];
  engine.floor.contact = 0;
  engine.floor.reach = 1;
  engine.floor.pool = bx * 1.2;
  engine.floor.shadowReach = 3;
  engine.bounds.center = [0, -0.5, 0];
  engine.bounds.radius = Math.hypot(bx, by + 0.9, bz) * 1.05;

  // The box's corners as brackets: three short strokes at each, along its edges.
  function writeFrame() {
    const muted = engine.colors.muted;
    const rgb = linearRgb(muted, [0, 0, 0]);
    const length = 0.18;
    let k = 0;

    for (let corner = 0; corner < 8; corner++) {
      const x = corner & 1 ? bx : -bx;
      const y = corner & 2 ? by : -by;
      const z = corner & 4 ? bz : -bz;

      frame.set(k++, x, y, z, x - Math.sign(x) * bx * length, y, z, 1.25, rgb[0], rgb[1], rgb[2], 0.55);
      frame.set(k++, x, y, z, x, y - Math.sign(y) * by * length * 2, z, 1.25, rgb[0], rgb[1], rgb[2], 0.55);
      frame.set(k++, x, y, z, x, y, z - Math.sign(z) * bz * length * 1.4, 1.25, rgb[0], rgb[1], rgb[2], 0.55);
    }

    frame.count = k;
  }

  // The positions between the last two steps (a screen faster than 60 Hz draws in between), into the instances.
  function writeInstances(alpha) {
    const { px, py, pz, qx, qy, qz, vx, vy, vz, bank } = flock;

    for (let i = 0; i < count; i++) {
      const o = i * 8;

      instances[o] = (qx[i] + (px[i] - qx[i]) * alpha) * UNIT;
      instances[o + 1] = (qy[i] + (py[i] - qy[i]) * alpha) * UNIT;
      instances[o + 2] = (qz[i] + (pz[i] - qz[i]) * alpha) * UNIT;
      instances[o + 3] = seeds[i];
      instances[o + 4] = vx[i];
      instances[o + 5] = vy[i];
      instances[o + 6] = vz[i];
      instances[o + 7] = bank[i];
    }

    uploaded = false;
  }

  function theme() {
    const dark = engine.dark;

    linearRgb(engine.colors.blue, color);
    linearRgb(dark ? engine.colors.violet : engine.colors.ink, tip);

    // On the white studio the birds are a deeper blue, so that the light does not wash them out.
    if (!dark) {
      for (let i = 0; i < 3; i++) {
        color[i] *= 0.7;
        tip[i] = color[i] * 0.4 + tip[i] * 0.4;
      }
    }

    // Distance haze towards the navy of the dark studio. Not on the white one: its backdrop is so much brighter in
    // the scene's light than a lit bird that a little haze would turn the birds white.
    engine.fog = dark ? 0.03 : 0;
    writeFrame();
    changed = true;
  }

  function post() {
    engine.send({ type: 'order', value: flock.polarization });
    sincePost = 0;
  }

  theme();
  writeInstances(1);
  // The polarization of the scattered flock, at once (as the 2D figure shows it).
  post();

  return {
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        buffer,
        mesh: createMesh(gl, bird(), {
          buffer,
          stride: 32,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }],
        }),
        program: engine.program({ vertex: VERTEX, fragment: FRAGMENT, shadow: true }),
      };
      frame.gpu();
      changed = true;
      uploaded = false;
    },
    theme,
    message(message) {
      switch (message.type) {
        case 'params':
          Object.assign(flock.weights, message.weights);

          if (message.radius) {
            flock.radius = message.radius;
          }

          break;
        case 'run':
          running = message.running;
          owed = 0;
          break;
        case 'scatter':
          flock.scatter();
          writeInstances(1);
          post();
          changed = true;
          break;
        default:
      }
    },
    update(dt) {
      if (running) {
        // As many steps as are due (a quarter of a second at most), so that the flock flies as fast on a slow screen; but only as
        // long as they leave time for the frame: where they take too long, the flock slows down rather than the picture.
        const from = performance.now();

        owed = Math.min(15, owed + dt / STEP);
        time += dt;

        do {
          if (owed >= 1) {
            owed -= 1;
            flock.step();
          }
        } while (owed >= 1 && performance.now() - from < 8);

        owed -= Math.floor(owed);
        writeInstances(owed);
        sincePost += dt;

        if (sincePost >= ORDER_EVERY) {
          post();
        }

        changed = true;
      }

      if (changed) {
        engine.shadowsMoved();
      }

      const moving = changed;

      changed = false;

      return running || moving;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const entry = pass === 'shadow' ? gpu.program.shadow : gpu.program.color;

      if (!uploaded) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
        uploaded = true;
      }

      gl.useProgram(entry.program);
      gl.uniform1f(entry.uniforms.uScale, (engine.width >= 600 ? BIRD : BIRD_NARROW) * UNIT);
      gl.uniform1f(entry.uniforms.uTime, time);

      if (pass !== 'shadow') {
        gl.uniform3fv(entry.uniforms.uColor, color);
        gl.uniform3fv(entry.uniforms.uTipColor, tip);
        gl.uniform1f(entry.uniforms.uSheen, engine.dark ? 0.35 : 0);
        // Feathers are matte: on the white studio, glossy wings seen edge on would mirror it and turn white.
        gl.uniform1f(entry.uniforms.uRoughness, engine.dark ? 0.5 : 0.88);
      }

      // Wings are seen from both sides.
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.mesh, count);
      gl.enable(gl.CULL_FACE);

      if (pass !== 'shadow') {
        frame.draw();
      }
    },
    resize() {
      changed = true;
    },
  };
}
