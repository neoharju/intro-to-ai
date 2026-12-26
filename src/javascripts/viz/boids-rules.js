// The numbers of Reynolds' boids (Week 6), the same for the flock in 2D (boids.js) and in 3D (boids-core.js): the limits
// of a boid's speed and of the force of one rule, in the figure's units a step (1/60 s), and how close another boid
// has to be to be moved away from. How the space ends is not shared: the 2D flock wraps round to the other side, and
// the 3D one turns back at the walls of its box.
export const MAX_SPEED = 2.2;
export const MIN_SPEED = 0.9;
export const MAX_FORCE = 0.06;
export const SEPARATION_RADIUS = 18;
