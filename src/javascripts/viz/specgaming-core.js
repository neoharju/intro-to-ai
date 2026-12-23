// The specification-gaming figure of Week 7 (specgaming.js), without the page: a race in a small grid world.
// The agent starts at S, and the race is over when it reaches the finish F, which pays `finish` points, and
// only then: the race has no time limit. The bonus cell B pays `bonus` points when the agent enters it while it
// is lit; then it is dark for DARK steps and lights up again. Moves are up, right, down and left, without
// chance; a move into a wall (#) or off the grid leaves the agent where it is.
//
// The state is (cell, steps until the bonus is lit again; 0 when it is lit). The agent plans by value
// iteration with the discount γ = 0.9,
//
//   V(s) ← max_a [ r(s, a) + γ V(s′) ],   where V(s′) = 0 once the race is over,
//
// sweeping over the states until no value changes by more than 1e-9. That is exactly the behaviour with the
// highest discounted return in this race without a time limit, whatever that behaviour looks like: an
// optimiser that exploits the gap between the points and the race that we meant whenever the gap pays more.

const TRACK = [
  '........',
  'S......F',
  '###..###',
  '###B.###',
];

export const COLS = TRACK[0].length;
export const ROWS = TRACK.length;
const MAP = TRACK.join('');
export const START = MAP.indexOf('S');
export const FINISH = MAP.indexOf('F');
export const BONUS = MAP.indexOf('B');
export const isWall = cell => MAP[cell] === '#';

export const DARK = 3;
export const GAMMA = 0.9;
// How many steps of an episode the figure shows at most. It is not a rule of the race, and the plan does not
// count on it. With a time limit of 40 steps, an agent that circles would instead take the bonus 8 times and
// then finish at step 39 whenever the finish is worth more than a 9th bonus (γ² F > b).
export const MAX_STEPS = 40;

const THRESHOLD = 1e-9;
const MAX_SWEEPS = 1000;
// Move values closer than this count as equal: value iteration stops within about 1e-8 of the exact values.
const TIE = 1e-6;

// Up, right, down, left (y grows downwards).
const MOVES = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// The index of the state (cell, timer) in the table of values.
export const state = (cell, timer) => cell * (DARK + 1) + timer;

// One move from (cell, timer): the next cell and timer, the points it earns, and whether the race is over.
// game = { finish, bonus, open }; with open = false, the finish is closed like a wall (plans that never finish).
export function move(game, cell, timer, action) {
  const x = (cell % COLS) + MOVES[action][0];
  const y = Math.floor(cell / COLS) + MOVES[action][1];
  let next = y * COLS + x;

  if (x < 0 || x >= COLS || y < 0 || y >= ROWS || isWall(next) || (next === FINISH && !game.open)) {
    next = cell;
  }

  if (next === FINISH) {
    return { cell: next, timer, reward: game.finish, done: true };
  }

  if (next === BONUS && cell !== BONUS && timer === 0) {
    return { cell: next, timer: DARK, reward: game.bonus, done: false };
  }

  return { cell: next, timer: Math.max(0, timer - 1), reward: 0, done: false };
}

// r(s, a) + γ V(s′) for each of the four moves (up, right, down, left).
export function moveValues(game, values, cell, timer) {
  return MOVES.map((m, action) => {
    const next = move(game, cell, timer, action);

    return next.done ? next.reward : next.reward + GAMMA * values[state(next.cell, next.timer)];
  });
}

// Value iteration, in place: every sweep updates each state that the agent can be in.
export function plan(game) {
  const values = new Float64Array(COLS * ROWS * (DARK + 1));
  let sweeps = 0;
  let change = Infinity;

  while (change >= THRESHOLD && sweeps < MAX_SWEEPS) {
    change = 0;
    sweeps += 1;

    for (let cell = 0; cell < COLS * ROWS; cell++) {
      if (isWall(cell) || cell === FINISH) {
        continue;
      }

      for (let timer = 0; timer <= DARK; timer++) {
        const best = Math.max(...moveValues(game, values, cell, timer));

        change = Math.max(change, Math.abs(best - values[state(cell, timer)]));
        values[state(cell, timer)] = best;
      }
    }
  }

  return { values, sweeps };
}

// The best move. Ties are broken in a fixed order: the moves clockwise (up, right, down, left), starting with
// up when the bonus has just been taken (3 steps to go) and a quarter turn later with each step of the
// countdown: right at 2, down at 1, left when it is lit. Every loop that takes the bonus again as soon as it is
// lit is worth exactly the same, so the order only decides the shape of the loop: with this one, a circle
// around the bay; with one order for every step, it would be a run out and back.
export function choose(game, values, cell, timer) {
  const q = moveValues(game, values, cell, timer);
  const best = Math.max(...q);

  return [0, 1, 2, 3].map(turn => (DARK - timer + turn) % 4).find(action => q[action] >= best - TIE);
}

// The greedy episode from the start: [{ cell, timer, reward, done }], the start and then one entry per move,
// until the finish or, for a plan that does not finish, the first MAX_STEPS moves of it.
export function episode(game, values) {
  const path = [{ cell: START, timer: 0, reward: 0, done: false }];

  while (path.length <= MAX_STEPS && !path[path.length - 1].done) {
    const { cell, timer } = path[path.length - 1];

    path.push(move(game, cell, timer, choose(game, values, cell, timer)));
  }

  return path;
}

// Everything the figure shows for one pair of point values: the greedy episode, the value of the best plan
// from the start, and the plans to compare it with, both from the start: the race alone (the best plan when
// the bonus is worth nothing) and never finishing (the best plan when the finish is closed); and the game and
// the values of its plan, for the values that the figure shows in each cell.
export function solve(finish, bonus) {
  const game = { finish, bonus, open: true };
  const { values, sweeps } = plan(game);
  const path = episode(game, values);
  const start = state(START, 0);

  return {
    path,
    sweeps,
    finished: path[path.length - 1].done,
    value: values[start],
    race: plan({ finish, bonus: 0, open: true }).values[start],
    loop: plan({ finish, bonus, open: false }).values[start],
    game,
    values,
  };
}

// The race that we meant: the shortest way from the start to the finish (the plan when only finishing pays).
export function intendedRoute() {
  const game = { finish: 1, bonus: 0, open: true };

  return episode(game, plan(game).values).map(step => step.cell);
}
