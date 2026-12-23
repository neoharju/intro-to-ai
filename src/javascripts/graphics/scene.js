// What a view of the renderer (hero-view.js, map-view.js) keeps on the CPU from frame to frame, and how it is
// handed to the GPU (pipeline.js): the nodes, the alphas of the edges, the links, and the signals. Everything is
// allocated once, for the capacity of the view; a frame only writes into it.
import { HUE } from './palette';

export const GROUPS = 8;

// The data of one frame, as pipeline.render reads it.
export function createFrame(capacity) {
  return {
    nodes: new Float32Array(capacity.nodes * 12),
    edgeAlpha: new Float32Array(capacity.edges),
    links: new Float32Array(capacity.links * 4),
    linkCount: 0,
    signals: new Float32Array(capacity.signals * 4),
    signalCount: 0,
    viewProj: new Float32Array(16),
    turn: new Float32Array(GROUPS * 9),
    span: new Float32Array(GROUPS * 3),
    width: 1,
    height: 1,
    focal: 1000,
    focus: 1000,
    aperture: 10,
    time: 0,
    linkTint: new Float32Array([1, 1, 1]),
    dust: { count: 0, min: new Float32Array(3), size: new Float32Array([1, 1, 1]), color: new Float32Array(3) },
    shock: new Float32Array(4),
    flare: { center: new Float32Array(3), size: 1, spread: 1, intensity: 0, color: new Float32Array(3) },
    ring: { center: new Float32Array(3), size: 1, spread: 1, intensity: 0, color: new Float32Array(3) },
    composite: {
      bloom: 0,
      exposure: 1,
      light: 0,
      paper: new Float32Array(3),
      fade: new Float32Array(4),
      pool: new Float32Array(4),
      poolColor: new Float32Array(3),
      wave: new Float32Array([0, 0, 0.1]),
      grain: 0,
      seed: 0,
      vignette: 0,
      // The boxes of the text in front of the canvas (x0, y0, x1, y1 in CSS px from its top left), and how many.
      text: new Float32Array(24),
      texts: 0,
    },
  };
}

// The rotation of group `group` (yaw about the vertical axis, then pitch about the horizontal one) and its scale,
// into the frame (the bends of its edges: shaders.js); `out` gets the same rotation as nine numbers for the CPU.
export function setGroup(frame, group, yaw, pitch, sx, sy, sz) {
  const cy = Math.cos(yaw);
  const sy0 = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const m = frame.turn;
  const o = group * 9;

  // Columns of R = pitch * yaw, column-major.
  m[o] = cy;
  m[o + 1] = sp * sy0;
  m[o + 2] = -cp * sy0;
  m[o + 3] = 0;
  m[o + 4] = cp;
  m[o + 5] = sp;
  m[o + 6] = sy0;
  m[o + 7] = -sp * cy;
  m[o + 8] = cp * cy;
  frame.span[group * 3] = sx;
  frame.span[group * 3 + 1] = sy;
  frame.span[group * 3 + 2] = sz;
}

// Point (u, v, w) of the box of group `group`, turned and scaled as the group is, plus (cx, cy, cz), into
// out[offset..offset + 2].
export function placeInGroup(frame, group, u, v, w, cx, cy, cz, out, offset) {
  const m = frame.turn;
  const o = group * 9;
  const x = u * frame.span[group * 3];
  const y = v * frame.span[group * 3 + 1];
  const z = w * frame.span[group * 3 + 2];

  out[offset] = cx + m[o] * x + m[o + 3] * y + m[o + 6] * z;
  out[offset + 1] = cy + m[o + 1] * x + m[o + 4] * y + m[o + 7] * z;
  out[offset + 2] = cz + m[o + 2] * x + m[o + 5] * y + m[o + 8] * z;
}

// Week 7 (formations.js): how far the learned structure has turned away from the intended one at `seconds` (it
// drifts away and is drawn back over 17 s, never all the way), and point (u, v, w) of the learned structure turned
// that far, about the axis (0.36, 0.86, 0.36) (Rodrigues' formula) and a little offset, into out[0..2].
export function misalignment(seconds) {
  return 0.62 * (0.2 + 0.8 * (0.5 + 0.5 * Math.cos(seconds * 2 * Math.PI / 17)));
}

export function turnAway(u, v, w, away, out) {
  const c = Math.cos(away);
  const s = Math.sin(away);
  const dot = 0.36 * u + 0.86 * v + 0.36 * w;

  out[0] = u * c + (0.86 * w - 0.36 * v) * s + 0.36 * dot * (1 - c) + away * 0.16;
  out[1] = v * c + (0.36 * u - 0.36 * w) * s + 0.86 * dot * (1 - c) - away * 0.1;
  out[2] = w * c + (0.36 * v - 0.86 * u) * s + 0.36 * dot * (1 - c) + away * 0.2;
}

// Links between the nodes of `list` (pool indices) nearer than `near`, from link `count` of the frame on: alpha
// `strength` times how near, times the lesser `progress` of the two when given. Returns the new count.
export function linkNear(frame, count, most, list, pos, near, strength, width, progress) {
  for (let k = 0; k < list.length && count < most; k++) {
    for (let m = k + 1; m < list.length && count < most; m++) {
      const i = list[k] * 3;
      const j = list[m] * 3;
      const d = Math.sqrt((pos[i] - pos[j]) ** 2 + (pos[i + 1] - pos[j + 1]) ** 2 + (pos[i + 2] - pos[j + 2]) ** 2);

      if (d < near) {
        frame.links[count * 4] = list[k];
        frame.links[count * 4 + 1] = list[m];
        frame.links[count * 4 + 2] = strength * (1 - d / near) * (progress ? Math.min(progress[list[k]], progress[list[m]]) : 1);
        frame.links[count * 4 + 3] = width;
        count += 1;
      }
    }
  }

  return count;
}

// The rows of the edge texture for the edges of `formation` (shaders.js), its local nodes numbered in the pool by
// `map`, in group `group`, with the colours of `palette`. Allocated: this happens only when a formation is shown.
export function edgeRows(formation, map, group, palette) {
  const count = formation.edges.length;
  const rows = new Float32Array(count * 12);

  formation.edges.forEach((edge, k) => {
    const tint = edge.tint >= 0 ? palette.hues[edge.tint] : palette.hues[HUE.BLUE];

    rows.set([map[edge.a], map[edge.b], edge.width, edge.bright], k * 4);
    rows.set([edge.bend[0], edge.bend[1], edge.bend[2], group], (count + k) * 4);
    rows.set([tint[0], tint[1], tint[2], edge.tint >= 0 ? Math.min(1, edge.amount * palette.tint) : 0], (count * 2 + k) * 4);
  });

  return rows;
}

// The signals: at most `capacity` at a time, each running along an edge of the texture for a while. A view sends
// them for its choreographies (behaviors.js), which hear when they arrive.
export function createSignals(capacity) {
  const edge = new Int32Array(capacity);
  const local = new Int32Array(capacity);
  const owner = new Array(capacity).fill(null);
  const start = new Float64Array(capacity);
  const duration = new Float32Array(capacity);
  const reverse = new Uint8Array(capacity);
  const strength = new Float32Array(capacity);

  return {
    // A signal along edge `global` of the texture (edge `localEdge` of the choreography `who`), taking `ms`.
    send(who, global, localEdge, backwards, power, now, ms) {
      for (let k = 0; k < capacity; k++) {
        if (!owner[k]) {
          owner[k] = who;
          edge[k] = global;
          local[k] = localEdge;
          start[k] = now;
          duration[k] = ms;
          reverse[k] = backwards ? 1 : 0;
          strength[k] = power;
          return true;
        }
      }

      return false;
    },

    // Moves them on, tells their choreographies of those that arrived, and writes the others into the frame:
    // (edge, position, brightness, tail), dimmed with the edge they run along (alpha) and brightened by `gain`.
    advance(now, frame, alpha, gain, tail) {
      let count = 0;

      for (let k = 0; k < capacity; k++) {
        const who = owner[k];

        if (who) {
          const t = (now - start[k]) / duration[k];

          if (t >= 1) {
            owner[k] = null;
            who.arrive(local[k], reverse[k] === 1, now);
          } else {
            const shown = alpha[edge[k]];
            const envelope = Math.min(1, t * 8, (1 - t) * 5);
            const o = count * 4;

            if (shown > 0.01) {
              frame.signals[o] = edge[k];
              frame.signals[o + 1] = reverse[k] ? 1 - t : t;
              frame.signals[o + 2] = strength[k] * gain * envelope * Math.min(1, shown * 1.6);
              frame.signals[o + 3] = reverse[k] ? -tail : tail;
              count += 1;
            }
          }
        }
      }

      frame.signalCount = count;
    },

    // Forgets the signals of `who` (its formation has gone), or all of them.
    clear(who) {
      for (let k = 0; k < capacity; k++) {
        if (!who || owner[k] === who) {
          owner[k] = null;
        }
      }
    },

  };
}

// Writes the nodes into the frame: row 0 (position, radius), row 1 (colour, already multiplied by `hdr`, and
// brightness: the edges take only the colour of their nodes), row 2 (motion since the last frame, for the streaks).
export function packNodes(frame, count, pos, prev, radius, color, bright, hdr) {
  const out = frame.nodes;
  const row = count * 4;

  for (let i = 0; i < count; i++) {
    const o = i * 4;
    const p = i * 3;

    out[o] = pos[p];
    out[o + 1] = pos[p + 1];
    out[o + 2] = pos[p + 2];
    out[o + 3] = radius[i];
    out[row + o] = color[p] * hdr;
    out[row + o + 1] = color[p + 1] * hdr;
    out[row + o + 2] = color[p + 2] * hdr;
    out[row + o + 3] = bright[i];
    out[row * 2 + o] = pos[p] - prev[p];
    out[row * 2 + o + 1] = pos[p + 1] - prev[p + 1];
    out[row * 2 + o + 2] = pos[p + 2] - prev[p + 2];
    out[row * 2 + o + 3] = 0;
  }
}
