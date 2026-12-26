// Vectors and 4x4 matrices for the 3D figures, in Float32Arrays (column-major, as WebGL takes them). Every function
// writes into an `out` it is given and returns it, so that a frame allocates nothing.

export function mat4() {
  return identity(new Float32Array(16));
}

function identity(out) {
  out.fill(0);
  out[0] = 1;
  out[5] = 1;
  out[10] = 1;
  out[15] = 1;

  return out;
}

export function normalize(out, a) {
  const length = Math.hypot(a[0], a[1], a[2]) || 1;

  out[0] = a[0] / length;
  out[1] = a[1] / length;
  out[2] = a[2] / length;

  return out;
}

export function cross(out, a, b) {
  const x = a[1] * b[2] - a[2] * b[1];
  const y = a[2] * b[0] - a[0] * b[2];
  const z = a[0] * b[1] - a[1] * b[0];

  out[0] = x;
  out[1] = y;
  out[2] = z;

  return out;
}

export function multiply(out, a, b) {
  for (let col = 0; col < 4; col++) {
    const b0 = b[col * 4];
    const b1 = b[col * 4 + 1];
    const b2 = b[col * 4 + 2];
    const b3 = b[col * 4 + 3];

    scratch[col * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    scratch[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    scratch[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    scratch[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }

  out.set(scratch);

  return out;
}

const scratch = new Float32Array(16);

export function perspective(out, fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);

  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[14] = (2 * far * near) / (near - far);

  return out;
}

export function ortho(out, left, right, bottom, top, near, far) {
  out.fill(0);
  out[0] = 2 / (right - left);
  out[5] = 2 / (top - bottom);
  out[10] = -2 / (far - near);
  out[12] = -(right + left) / (right - left);
  out[13] = -(top + bottom) / (top - bottom);
  out[14] = -(far + near) / (far - near);
  out[15] = 1;

  return out;
}

const axisX = new Float32Array(3);
const axisY = new Float32Array(3);
const axisZ = new Float32Array(3);

// The view matrix of a camera at `eye` looking at `target`.
export function lookAt(out, eye, target, up) {
  axisZ[0] = eye[0] - target[0];
  axisZ[1] = eye[1] - target[1];
  axisZ[2] = eye[2] - target[2];
  normalize(axisZ, axisZ);
  normalize(axisX, cross(axisX, up, axisZ));
  cross(axisY, axisZ, axisX);

  out[0] = axisX[0]; out[1] = axisY[0]; out[2] = axisZ[0]; out[3] = 0;
  out[4] = axisX[1]; out[5] = axisY[1]; out[6] = axisZ[1]; out[7] = 0;
  out[8] = axisX[2]; out[9] = axisY[2]; out[10] = axisZ[2]; out[11] = 0;
  out[12] = -(axisX[0] * eye[0] + axisX[1] * eye[1] + axisX[2] * eye[2]);
  out[13] = -(axisY[0] * eye[0] + axisY[1] * eye[1] + axisY[2] * eye[2]);
  out[14] = -(axisZ[0] * eye[0] + axisZ[1] * eye[1] + axisZ[2] * eye[2]);
  out[15] = 1;

  return out;
}

export function invert(out, m) {
  const a00 = m[0]; const a01 = m[1]; const a02 = m[2]; const a03 = m[3];
  const a10 = m[4]; const a11 = m[5]; const a12 = m[6]; const a13 = m[7];
  const a20 = m[8]; const a21 = m[9]; const a22 = m[10]; const a23 = m[11];
  const a30 = m[12]; const a31 = m[13]; const a32 = m[14]; const a33 = m[15];
  const b00 = a00 * a11 - a01 * a10;
  const b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11;
  const b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30;
  const b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31;
  const b11 = a22 * a33 - a23 * a32;
  const det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  const inv = det ? 1 / det : 0;

  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * inv;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * inv;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * inv;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * inv;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * inv;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * inv;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * inv;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * inv;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * inv;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * inv;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * inv;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * inv;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * inv;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * inv;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * inv;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * inv;

  return out;
}

// A point through a matrix with the perspective divide: out = (x, y, z) in normalized device coordinates,
// out[3] = w (negative behind the camera).
export function project(out, m, x, y, z) {
  const w = m[3] * x + m[7] * y + m[11] * z + m[15];

  out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
  out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
  out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
  out[3] = w;

  return out;
}

// sRGB "#rrggbb" -> linear [r, g, b] into `out` at `offset`.
export function linearRgb(hex, out, offset = 0) {
  const value = parseInt(hex.slice(1), 16);

  out[offset] = srgbToLinear(((value >> 16) & 255) / 255);
  out[offset + 1] = srgbToLinear(((value >> 8) & 255) / 255);
  out[offset + 2] = srgbToLinear((value & 255) / 255);

  return out;
}

// sRGB "#rrggbb" -> [r, g, b] in 0..1, still in sRGB, into `out` at `offset`.
export function srgbRgb(hex, out, offset = 0) {
  const value = parseInt(hex.slice(1), 16);

  out[offset] = ((value >> 16) & 255) / 255;
  out[offset + 1] = ((value >> 8) & 255) / 255;
  out[offset + 2] = (value & 255) / 255;

  return out;
}

export function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

// The relative luminance of an sRGB colour (0..1).
export function luminance(r, g, b) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

// Linear RGB of an sRGB colour (0..1) scaled, into `out`.
export function scaled(out, srgb, power) {
  out[0] = srgbToLinear(srgb[0]) * power;
  out[1] = srgbToLinear(srgb[1]) * power;
  out[2] = srgbToLinear(srgb[2]) * power;

  return out;
}

// The approach of a value to its goal with a time constant of 1 / rate seconds, whatever the frame rate.
export function damp(value, goal, rate, dt) {
  return goal + (value - goal) * Math.exp(-rate * dt);
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
