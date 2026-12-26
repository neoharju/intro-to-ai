// Tabular Q-learning on a small grid world, with the update of Week 6:
//   Q(s, a) <- Q(s, a) + alpha * (target - Q(s, a)),  target = r + gamma * max_a' Q(s', a')
// and target = r when s' ends the episode.
//
// The figure runs it on the page (its 2D drawing) or in the worker of the 3D figures (viz/gl/scenes/qlearning.js),
// up to 1000 moves a second, so a move allocates nothing: the functions below write into objects they are given.

export const COLS = 6;
export const ROWS = 4;
export const START = 3 * COLS + 0;
export const GOAL = 0 * COLS + 5;
export const PIT = 1 * COLS + 3;
export const WALLS = new Set([1 * COLS + 1, 2 * COLS + 1]);
export const GOAL_REWARD = 10;
export const PIT_REWARD = -10;
const MAX_MOVES = 100;
export const MOVES_PER_SECOND = [2, 5, 15, 60, 250, 1000];

// The chart of the figure keeps the lengths of the last HISTORY episodes.
const HISTORY = 400;

// Up, right, down, left.
export const ACTIONS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const ACTION_NAMES = ['↑', '→', '↓', '←'];

export function isTerminal(state) {
  return state === GOAL || state === PIT;
}

// Deterministic moves; moving into a wall or off the grid leaves the agent where it is.
export function transition(state, action, out = {}) {
  const x = state % COLS;
  const y = Math.floor(state / COLS);
  const nx = x + ACTIONS[action][0];
  const ny = y + ACTIONS[action][1];
  let next = state;

  if (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS && !WALLS.has(ny * COLS + nx)) {
    next = ny * COLS + nx;
  }

  out.next = next;
  out.reward = next === GOAL ? GOAL_REWARD : next === PIT ? PIT_REWARD : 0;
  out.done = isTerminal(next);

  return out;
}

export function createQ() {
  return Array.from({ length: COLS * ROWS }, () => [0, 0, 0, 0]);
}

export function maxValue(values) {
  return Math.max(values[0], values[1], values[2], values[3]);
}

// The best action; ties are broken at random so that an untrained agent explores evenly.
export function greedy(q, state, random = Math.random) {
  const values = q[state];
  const best = maxValue(values);
  let ties = 0;

  for (let a = 0; a < 4; a++) {
    if (values[a] === best) {
      ties += 1;
    }
  }

  let pick = Math.floor(random() * ties);

  for (let a = 0; a < 4; a++) {
    if (values[a] === best) {
      if (pick === 0) {
        return a;
      }

      pick -= 1;
    }
  }

  return 0;
}

export function epsilonGreedy(q, state, epsilon, random = Math.random) {
  return random() < epsilon ? Math.floor(random() * ACTIONS.length) : greedy(q, state, random);
}

// One Q-learning update. Returns the numbers of the update for display.
export function update(q, state, action, reward, next, done, alpha, gamma, out = {}) {
  const old = q[state][action];
  const future = done ? 0 : maxValue(q[next]);
  const target = reward + gamma * future;
  const error = target - old;

  q[state][action] = old + alpha * error;
  out.old = old;
  out.future = future;
  out.target = target;
  out.error = error;
  out.value = q[state][action];

  return out;
}

// The best action of a state for the arrows of the figure: -1 when no action is best on its own or when the best
// value is still 0 (nothing learnt yet).
export function policyArrow(values) {
  const best = maxValue(values);
  let index = -1;

  for (let a = 0; a < 4; a++) {
    if (values[a] === best) {
      if (index >= 0) {
        return -1;
      }

      index = a;
    }
  }

  return best === 0 ? -1 : index;
}

// A run of the figure: the Q-table, the agent, the episodes and their lengths, and the parameters of the controls.
// `last` holds the numbers of the last update (null before the first move); `from` is where the agent was
// before it, and `ended` whether that move ended an episode (the agent is back at the start).
export function createSession(random = Math.random) {
  const step = { next: 0, reward: 0, done: false };
  const session = {
    q: createQ(),
    state: START,
    from: START,
    ended: false,
    episode: 1,
    moves: 0,
    trail: [START],
    last: null,
    outcomes: { goal: 0, pit: 0, timeout: 0 },
    history: { xs: [], ys: [] },
    params: { alpha: 0.5, gamma: 0.9, epsilon: 0.2, speed: 2 },
    budget: 0,
    move,
    reset,
    advance,
    snapshot,
    resume,
  };

  // What the agent has learnt and where it is, as plain data, for another session to go on with (the figure's 3D scene
  // can fail: viz/gl/host.js). The parameters stay with the controls.
  function snapshot() {
    const { q, state, from, ended, episode, moves, trail, last, outcomes, history } = session;

    return { q, state, from, ended, episode, moves, trail, last, outcomes, history };
  }

  // Goes on from another session's snapshot, if there is one.
  function resume(from) {
    if (from) {
      Object.assign(session, from, { budget: 0 });
    }
  }

  function move() {
    const { q, params } = session;
    const state = session.state;
    const action = epsilonGreedy(q, state, params.epsilon, random);
    const { next, reward, done } = transition(state, action, step);
    const last = session.last || (session.last = {});

    update(q, state, action, reward, next, done, params.alpha, params.gamma, last);
    last.state = state;
    last.action = action;
    last.reward = reward;
    last.next = next;
    last.done = done;
    last.alpha = params.alpha;
    last.gamma = params.gamma;
    session.from = state;
    session.moves += 1;
    session.trail.push(next);
    session.state = next;
    session.ended = false;

    if (done || session.moves >= MAX_MOVES) {
      const { history } = session;

      session.outcomes[next === GOAL ? 'goal' : next === PIT ? 'pit' : 'timeout'] += 1;
      history.xs.push(session.episode);
      history.ys.push(session.moves);

      if (history.xs.length > HISTORY) {
        history.xs.shift();
        history.ys.shift();
      }

      session.episode += 1;
      session.moves = 0;
      session.state = START;
      session.trail.length = 0;
      session.trail.push(START);
      session.ended = true;
    }
  }

  function reset() {
    session.q.forEach(values => values.fill(0));
    session.state = START;
    session.from = START;
    session.ended = false;
    session.episode = 1;
    session.moves = 0;
    session.trail.length = 0;
    session.trail.push(START);
    session.last = null;
    session.outcomes.goal = 0;
    session.outcomes.pit = 0;
    session.outcomes.timeout = 0;
    session.history.xs.length = 0;
    session.history.ys.length = 0;
    session.budget = 0;
  }

  // Moves at the speed of the controls for `dt` milliseconds (at most 1000 moves at once: a second at the highest speed);
  // returns how many.
  function advance(dt) {
    let steps = 0;

    session.budget += (dt / 1000) * MOVES_PER_SECOND[session.params.speed - 1];

    while (session.budget >= 1 && steps < 1000) {
      session.budget -= 1;
      steps += 1;
      move();
    }

    return steps;
  }

  return session;
}
