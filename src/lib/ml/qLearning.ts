/** Tabular Q-learning for a discrete 2D gridworld robot. */

export type Action = 0 | 1 | 2 | 3; // up, right, down, left
export const ACTIONS: Action[] = [0, 1, 2, 3];
export const ACTION_DELTA: Record<Action, { dx: number; dy: number }> = {
  0: { dx: 0, dy: -1 },
  1: { dx: 1, dy: 0 },
  2: { dx: 0, dy: 1 },
  3: { dx: -1, dy: 0 },
};

export interface GridWorld {
  width: number;
  height: number;
  start: { x: number; y: number };
  goal: { x: number; y: number };
  /** Wall / obstacle cells */
  walls: Set<string>;
  stepPenalty: number;
  goalReward: number;
  wallBumpPenalty: number;
  maxSteps: number;
}

export interface QHyperparams {
  alpha: number; // learning rate
  gamma: number; // discount
  epsilon: number; // explore rate
}

export function cellKey(x: number, y: number) {
  return `${x},${y}`;
}

export function createDefaultWorld(): GridWorld {
  // Compact maze: short path, easy for a demo to converge in seconds
  const walls = new Set<string>(["2,0", "2,1", "2,2", "4,2", "4,3", "4,4"]);
  return {
    width: 6,
    height: 5,
    start: { x: 0, y: 0 },
    goal: { x: 5, y: 4 },
    walls,
    stepPenalty: -0.04,
    goalReward: 10,
    wallBumpPenalty: -0.35,
    maxSteps: 40,
  };
}

/** Optimistic init nudges the robot to try unseen actions early. */
export function createQTable(world: GridWorld, init = 0.15): number[][][] {
  return Array.from({ length: world.height }, () =>
    Array.from({ length: world.width }, () => [init, init, init, init]),
  );
}

export function cloneQ(Q: number[][][]): number[][][] {
  return Q.map((row) => row.map((cell) => [...cell]));
}

function inBounds(world: GridWorld, x: number, y: number) {
  return x >= 0 && y >= 0 && x < world.width && y < world.height;
}

export function isWall(world: GridWorld, x: number, y: number) {
  return world.walls.has(cellKey(x, y));
}

export function isGoal(world: GridWorld, x: number, y: number) {
  return x === world.goal.x && y === world.goal.y;
}

export function argmaxQ(values: number[]): Action {
  let best: Action = 0;
  let bestV = -Infinity;
  for (const a of ACTIONS) {
    if (values[a] > bestV) {
      bestV = values[a];
      best = a;
    }
  }
  return best;
}

export function maxQ(values: number[]) {
  return Math.max(...values);
}

export function selectAction(
  Q: number[][][],
  x: number,
  y: number,
  epsilon: number,
  rng: () => number,
): Action {
  if (rng() < epsilon) {
    return ACTIONS[Math.floor(rng() * 4)] as Action;
  }
  return argmaxQ(Q[y][x]);
}

export interface StepResult {
  x: number;
  y: number;
  reward: number;
  done: boolean;
  bumped: boolean;
}

export function envStep(
  world: GridWorld,
  x: number,
  y: number,
  action: Action,
): StepResult {
  const { dx, dy } = ACTION_DELTA[action];
  const nx = x + dx;
  const ny = y + dy;

  if (!inBounds(world, nx, ny) || isWall(world, nx, ny)) {
    return { x, y, reward: world.wallBumpPenalty, done: false, bumped: true };
  }
  if (isGoal(world, nx, ny)) {
    return { x: nx, y: ny, reward: world.goalReward, done: true, bumped: false };
  }
  return { x: nx, y: ny, reward: world.stepPenalty, done: false, bumped: false };
}

/** One Q-learning update; returns next state. */
export function qLearnStep(
  world: GridWorld,
  Q: number[][][],
  x: number,
  y: number,
  action: Action,
  hp: QHyperparams,
): StepResult {
  const next = envStep(world, x, y, action);
  const old = Q[y][x][action];
  const target = next.done
    ? next.reward
    : next.reward + hp.gamma * maxQ(Q[next.y][next.x]);
  Q[y][x][action] = old + hp.alpha * (target - old);
  return next;
}

export interface EpisodeStats {
  steps: number;
  reward: number;
  reachedGoal: boolean;
}

/** Run one full episode; mutates Q. */
export function runEpisode(
  world: GridWorld,
  Q: number[][][],
  hp: QHyperparams,
  rng: () => number,
): EpisodeStats {
  let x = world.start.x;
  let y = world.start.y;
  let reward = 0;
  let steps = 0;
  let reachedGoal = false;

  while (steps < world.maxSteps) {
    const action = selectAction(Q, x, y, hp.epsilon, rng);
    const next = qLearnStep(world, Q, x, y, action, hp);
    reward += next.reward;
    steps++;
    x = next.x;
    y = next.y;
    if (next.done) {
      reachedGoal = true;
      break;
    }
  }
  return { steps, reward, reachedGoal };
}

/** Greedy rollout path from start (no learning). */
export function greedyPath(
  world: GridWorld,
  Q: number[][][],
  maxSteps = 60,
): { x: number; y: number }[] {
  const path = [{ x: world.start.x, y: world.start.y }];
  let x = world.start.x;
  let y = world.start.y;
  for (let i = 0; i < maxSteps; i++) {
    if (isGoal(world, x, y)) break;
    const a = argmaxQ(Q[y][x]);
    const next = envStep(world, x, y, a);
    if (next.bumped && next.x === x && next.y === y) break;
    x = next.x;
    y = next.y;
    path.push({ x, y });
    if (next.done) break;
  }
  return path;
}

export function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
