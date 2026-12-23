// Springs for the scenes of the 3D figures: a value that follows its target like a critically damped spring, as
// createSpring of viz/lib.js does on the page (which a worker cannot import). It comes to rest without overshooting,
// in about 5 / rate seconds, and keeps its speed when the target moves on while it is still on its way, so a surface
// that is pushed again during training glides instead of jerking. Each step is the exact solution over dt, so a long
// frame cannot make it overshoot or blow up. The values and their velocities live in typed arrays, many springs to an
// array, so that a frame allocates nothing; under reduced motion a scene sets the values to their targets instead.

// Moves spring i of (values, velocities) towards `target` by dt seconds; false once it is at rest on its target.
export function stepSpring(values, velocities, i, target, rate, dt, precision = 1e-4) {
  const offset = values[i] - target;
  const velocity = velocities[i];

  if (Math.abs(offset) < precision && Math.abs(velocity) < precision * rate) {
    values[i] = target;
    velocities[i] = 0;
    return false;
  }

  const decay = Math.exp(-rate * dt);
  const c = velocity + rate * offset;
  const linear = offset + c * dt;

  values[i] = target + linear * decay;
  velocities[i] = (c - rate * linear) * decay;

  return true;
}

// Spring i at its target at once (reduced motion, new data, a reset).
export function jumpSpring(values, velocities, i, target) {
  values[i] = target;
  velocities[i] = 0;
}
