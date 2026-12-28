// The motion of the river crossing's farmer (scenes/river.js), as the turns of his skeleton (figures.js, characters.js): he
// stoops to lift something or set it down, and holds something. An arm that must hold something (an oar's grip, a cabbage) and the
// neck of an animal that must bring its mouth to its food are bent by two-bone inverse kinematics. (How he walks and turns, and how
// his legs reach the ground: biped.js; how the animals walk and leap: quadruped.js.)

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// --- 3 x 3 matrices, row by row --------------------------------------------------------------------------------------

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const unit = a => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));

// The rotation by `angle` about the unit axis a.
function axisAngle([x, y, z], angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;

  return [c + x * x * t, x * y * t - z * s, x * z * t + y * s, y * x * t + z * s, c + y * y * t, y * z * t - x * s,
    z * x * t - y * s, z * y * t + x * s, c + z * z * t];
}

function multiply(a, b) {
  const m = new Array(9);

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      m[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
    }
  }

  return m;
}

// The rotation that takes the frame (x, y, x cross y) to the frame (X, Y, X cross Y) (unit vectors, x _|_ y, X _|_ Y).
function frames(x, y, X, Y) {
  const z = cross(x, y);
  const Z = cross(X, Y);
  const m = new Array(9);

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      m[r * 3 + c] = X[r] * x[c] + Y[r] * y[c] + Z[r] * z[c];
    }
  }

  return m;
}

// A point of the figure's space into the rest space of a bone (the inverse of its matrix, 3 x 4 row by row); and a
// direction.
const restPoint = (b, p) => {
  const d = [p[0] - b[3], p[1] - b[7], p[2] - b[11]];

  return [b[0] * d[0] + b[4] * d[1] + b[8] * d[2], b[1] * d[0] + b[5] * d[1] + b[9] * d[2], b[2] * d[0] + b[6] * d[1] + b[10] * d[2]];
};
const point = (b, p) => [0, 4, 8].map(r => b[r] * p[0] + b[r + 1] * p[1] + b[r + 2] * p[2] + b[r + 3]);
const restDirection = (b, d) => [b[0] * d[0] + b[4] * d[1] + b[8] * d[2], b[1] * d[0] + b[5] * d[1] + b[9] * d[2],
  b[2] * d[0] + b[6] * d[1] + b[10] * d[2]];

// How much of its length an arm keeps back (metres).
const SOFT = 0.03;

// A turn (a matrix, by less than half a circle), `share` (0 to 1) of it.
const partOf = ([a, b, c, d, e, f, g, h, i], share) => {
  const axis = [h - f, c - g, d - b];
  const twice = Math.hypot(...axis);

  return twice < 1e-6 ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : axisAngle(scale(axis, 1 / twice), Math.atan2(twice, a + e + i - 1) * share);
};

// Two bones, L1 and L2 long, from S, whose end comes to q, bending towards p (a direction): the way the first runs, the
// way the second runs, the axis about which it is turned against the first, and how far. Within the last centimetres they
// reach less and less far for what is further away, so that the joint never snaps straight (`soft`: how much so, 0 to 1);
// out of reach, they point at it.
function jointed(S, L1, L2, q, p, soft) {
  const D = minus(q, S);
  const kept = Math.max(1e-4, SOFT * soft);
  const near = L1 + L2 - kept;
  const far = Math.max(Math.hypot(...D), Math.abs(L1 - L2) + 1e-3);
  const d = far < near ? far : near + kept * (1 - Math.exp((near - far) / kept));
  const toward = unit(D);
  let bend = minus(p, scale(toward, dot(p, toward)));

  if (Math.hypot(...bend) < 1e-6) {
    bend = minus([0, -1, 0], scale(toward, -toward[1]));
  }

  bend = unit(bend);

  const alpha = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const first = plus(scale(toward, Math.cos(alpha)), scale(bend, Math.sin(alpha)));
  const second = unit(minus(plus(S, scale(toward, d)), plus(S, scale(first, L1))));

  return { first, second, axis: unit(cross(bend, toward)), angle: Math.acos(clamp(dot(first, second), -1, 1)) };
}

// An arm of `figure`, from the bone `parent` that it hangs from: its shoulder S and its wrist W at rest, how long its two
// bones are, the way it runs, the axis of its elbow, the way the back of its hand faces (`arm`: characters.js; `side` -1
// mirrors it); and as it is posed, `posed` (a point of one of its bones), its elbow, its wrist, and which way it is bent.
function armOf(figure, { parent, upper, lower }, arm, side) {
  const [S, E, W, runs, back] = [arm.shoulder, arm.elbow, arm.wrist, arm.along, arm.back].map(p => [p[0] * side, p[1], p[2]]);
  const frame = Float64Array.from(figure.bone(parent));
  const posed = (bone, p) => restPoint(frame, point(figure.bone(bone), p));
  const [elbow, wrist] = [posed(upper, E), posed(lower, W)];
  const line = unit(minus(wrist, S));
  const off = minus(elbow, S);

  return {
    S, W, runs, back, frame, posed, elbow, wrist,
    lengths: [Math.hypot(...minus(E, S)), Math.hypot(...minus(W, E))],
    hinge: unit(cross(runs, [0, 0, 1])),
    bent: unit(minus(off, scale(line, dot(off, line)))),
  };
}

// How the forearm and the hand of such an arm turn (its two bones as in jointed), for the fingers to run along `fingers`
// and the back of the hand to face `out`: the forearm about itself (an angle), as a man turns his hand over, and the
// wrist for the rest (a matrix).
function turnsOf({ runs, hinge, back }, limb, fingers, out) {
  const straight = multiply(frames(runs, hinge, limb.first, limb.axis), axisAngle(hinge, limb.angle));
  const faces = [0, 3, 6].map(r => straight[r] * back[0] + straight[r + 1] * back[1] + straight[r + 2] * back[2]);
  const roll = Math.atan2(dot(cross(faces, out), limb.second), dot(faces, out));
  const [a, b, c, d, e, f, g, h, i] = multiply(straight, axisAngle(runs, roll));

  return { roll, wrist: multiply([a, d, g, b, e, h, c, f, i], frames(runs, back, fingers, out)) };
}

const turnArm = (figure, { upper, lower, hand }, { runs, hinge }, limb, roll, wrist) => {
  figure.orient(upper, frames(runs, hinge, limb.first, limb.axis));
  figure.orient(lower, multiply(axisAngle(hinge, limb.angle), axisAngle(runs, roll)));
  figure.orient(hand, wrist);
};

// How far a wrist bends sideways (radians): towards the little finger, and towards the thumb.
const WRIST = { little: 0.55, thumb: 0.3 };

// A hand on a bar (the grip of an oar): the arm of `figure` (its bones: `parent`, `upper`, `lower`, `hand`) brought from
// where it is posed, `much` (0 to 1) of the way, to where the hand lies round the bar, the elbow towards `pole` (a
// direction): `at`, a point of the bar, in the middle of the hand, and `along`, the way it runs, to the side of the thumb
// (all in the figure's space). `arm.held`: where the bar lies in the closed hand, `beyond` the wrist, `out` from it, and
// `askew`, the angle at which it crosses it. The hand is square to the bar but for that, if the wrist can bend so far
// from the way the forearm comes; if it cannot, the bar lies more askew.
export function hold(figure, bones, arm, side, { at, along }, pole, much) {
  const limb = armOf(figure, bones, arm, side);
  const { S, W, frame, posed, elbow, wrist, lengths, bent } = limb;
  const thumb = minus(posed(bones.lower, plus(W, [0, 0, 1])), wrist);
  const bar = restPoint(frame, at);
  const run = unit(plus(scale(thumb, 1 - much), scale(restDirection(frame, along), much)));
  const bend = plus(scale(bent, 1 - much), scale(restDirection(frame, pole), much));
  let way = { second: unit(minus(wrist, elbow)) };
  let fingers;
  let out;

  // (Where the wrist is depends on how the hand lies, and that on where the forearm comes from: found in a few steps,
  // each of them halfway from the last, or they would swing to and fro where the forearm runs along the bar.)
  let from = way.second;

  for (let i = 0; i < 12; i++) {
    from = unit(plus(from, way.second));

    const lean = dot(from, run);
    const square = unit(minus(from, scale(run, lean)));
    const angle = clamp(arm.held.askew * much, Math.asin(clamp(lean, -1, 1)) - WRIST.little, Math.asin(clamp(lean, -1, 1)) + WRIST.thumb);

    fingers = plus(scale(square, Math.cos(angle)), scale(run, Math.sin(angle)));
    out = scale(cross(run, square), side);

    const there = minus(bar, plus(scale(fingers, arm.held.beyond), scale(out, arm.held.out)));

    way = jointed(S, ...lengths, plus(wrist, scale(minus(there, wrist), much)), bend, much);
  }

  const { roll, wrist: turned } = turnsOf(limb, way, fingers, out);

  turnArm(figure, bones, limb, way, roll, turned);
}

// A hand laid on something: the arm of `figure` (as in hold) brought from where it is posed, `much` (0 to 1) of the way,
// to where its palm lies on the point `at`, its fingers run along `fingers` and its back faces `out`, the elbow towards
// `pole` (all in the figure's space); on its way there it goes round by `by` (metres). `arm.palm`: where the inside of
// the hand is, `beyond` the wrist and `out` from it.
export function lay(figure, bones, arm, side, { at, fingers, out }, pole, much, by = [0, 0, 0]) {
  const limb = armOf(figure, bones, arm, side);
  const { S, frame, wrist, lengths, bent } = limb;
  const ahead = unit(restDirection(frame, fingers));
  const facing = restDirection(frame, out);
  const back = unit(minus(facing, scale(ahead, dot(facing, ahead))));
  const towards = restDirection(frame, pole);
  const there = minus(restPoint(frame, at), plus(scale(ahead, arm.palm.beyond), scale(back, arm.palm.out)));
  const { roll, wrist: turned } = turnsOf(limb, jointed(S, ...lengths, there, towards, 1), ahead, back);
  // (On the way the forearm and the wrist have turned as far as the hand has come.)
  const place = plus(plus(wrist, scale(minus(there, wrist), much)), restDirection(frame, by));

  turnArm(figure, bones, limb, jointed(S, ...lengths, place, plus(scale(bent, 1 - much), scale(towards, much)), much), roll * much, partOf(turned, much));
}

// A neck and a head bent so that the mouth comes to (y, z) from the root of the neck (the body's frame; z forward), the
// poll, where they meet, above the line between the two: the turns of the neck and of the head (about x). `poll` is where
// it is from the root and `mouth` where that is from the poll, both [y, z] at rest.
export function bow(y, z, poll, mouth) {
  const [neck, head] = [Math.hypot(...poll), Math.hypot(...mouth)];
  const d = clamp(Math.hypot(y, z), Math.abs(neck - head) + 1e-3, neck + head - 1e-4);
  const toward = Math.atan2(z, y);
  const first = toward - Math.acos(clamp((neck * neck + d * d - head * head) / (2 * neck * d), -1, 1));
  const second = Math.atan2(d * Math.sin(toward) - neck * Math.sin(first), d * Math.cos(toward) - neck * Math.cos(first));
  const turn = first - Math.atan2(poll[1], poll[0]);

  return [turn, second - Math.atan2(mouth[1], mouth[0]) - turn];
}

// Where an ankle is from its hip, for the turns of the thigh and the knee: [y, z].
function ankleOf(hip, knee, thigh, shin) {
  return [-thigh * Math.cos(hip) - shin * Math.cos(hip + knee), -thigh * Math.sin(hip) - shin * Math.sin(hip + knee)];
}

// How far a man bends for something on the ground (radians): his thighs, his knees, his pelvis and, on it, his chest.
const STOOP = { thigh: -1.36, knee: 1.83, pelvis: 0.7, chest: 0.8 };

// A man's stoop, at `b` (0 standing, 1 at the bottom of it), his feet staying where they are: his hips go back and down over
// his heels as his trunk comes forward to the level. How high his hips and his ankles are above his soles as he stands, and how long
// his thighs and his shins are; `trunk`: the pivots of his pelvis and his chest and his shoulder, at rest ([x, y, z]). Returns the
// turns of his pelvis and his chest, how far his hips have come down and gone back over his feet (metres), and where his
// shoulders are then, [y, z] from the ground between his feet; `more`: how much further his chest leans.
export function stoop(b, [hip, ankle, thigh, shin], trunk, more = 0) {
  const [bends, leans] = [STOOP.pelvis * b, STOOP.chest * b];
  const [pelvis, chest, shoulder] = trunk.map(([, y, z]) => [y, z]);
  const turned = ([y, z], angle) => [y * Math.cos(angle) - z * Math.sin(angle), y * Math.sin(angle) + z * Math.cos(angle)];
  const [low, ahead] = ankleOf(STOOP.thigh * b, STOOP.knee * b, thigh, shin);
  const joint = turned([hip - pelvis[0], -pelvis[1]], bends);
  const up = turned([chest[0] - pelvis[0], chest[1] - pelvis[1]], bends);
  const on = turned([shoulder[0] - chest[0], shoulder[1] - chest[1]], bends + leans + more);
  const back = ahead + joint[1];

  return { pelvis: bends, chest: leans, down: thigh + shin + low, back, shoulder: [ankle - low - joint[0] + up[0] + on[0], -back + up[1] + on[1]] };
}
