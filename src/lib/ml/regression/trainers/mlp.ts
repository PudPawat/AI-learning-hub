import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface MlpRegHyperparams {
  hidden: number;
  learningRate: number;
  stepsPerTick: number;
}

export const DEFAULT_MLP_REG: MlpRegHyperparams = {
  hidden: 8,
  learningRate: 0.05,
  stepsPerTick: 15,
};

function tanh(z: number) {
  return Math.tanh(z);
}
function dtanh(z: number) {
  const t = Math.tanh(z);
  return 1 - t * t;
}

export function createMlpRegTrainer(hp: MlpRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let epoch = 0;
  let H = hp.hidden;
  let W1: number[] = [];
  let b1: number[] = [];
  let W2: number[] = [];
  let b2 = 0;
  let xMean = 0;
  let xStd = 1;
  let yMean = 0;
  let yStd = 1;
  let seed = 99;

  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296 * 2 - 1;
  }

  function init() {
    H = hp.hidden;
    W1 = Array.from({ length: H }, () => rand() * 0.5);
    b1 = Array.from({ length: H }, () => rand() * 0.1);
    W2 = Array.from({ length: H }, () => rand() * 0.5);
    b2 = 0;
  }

  function normX(x: number) {
    return (x - xMean) / (xStd || 1);
  }

  function forward(x: number) {
    if (W1.length === 0) {
      return { xn: 0, z1: [] as number[], h: [] as number[], z2: 0, yHat: yMean };
    }
    const xn = normX(x);
    const z1 = new Array(H);
    const h = new Array(H);
    for (let i = 0; i < H; i++) {
      z1[i] = W1[i] * xn + b1[i];
      h[i] = tanh(z1[i]);
    }
    let z2 = b2;
    for (let i = 0; i < H; i++) z2 += W2[i] * h[i];
    const yHat = z2 * (yStd || 1) + yMean;
    return { xn, z1, h, z2, yHat: Number.isFinite(yHat) ? yHat : 0 };
  }

  const predict = (x: number) => forward(x).yHat;

  // Ensure first paint before reset() never hits empty weight arrays.
  init();

  return {
    reset(next) {
      points = next;
      epoch = 0;
      seed = 99;
      if (next.length) {
        xMean = next.reduce((s, p) => s + p.x, 0) / next.length;
        yMean = next.reduce((s, p) => s + p.y, 0) / next.length;
        xStd = Math.sqrt(next.reduce((s, p) => s + (p.x - xMean) ** 2, 0) / next.length) || 1;
        yStd = Math.sqrt(next.reduce((s, p) => s + (p.y - yMean) ** 2, 0) / next.length) || 1;
      } else {
        xMean = 0;
        yMean = 0;
        xStd = 1;
        yStd = 1;
      }
      init();
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      const lr = hp.learningRate;
      for (let s = 0; s < hp.stepsPerTick; s++) {
        const p = points[epoch % points.length];
        const target = (p.y - yMean) / yStd;
        const { xn, z1, h, z2 } = forward(p.x);
        const err = z2 - target; // in normalized space
        // grads
        const dW2 = h.map((hi) => err * hi);
        const db2 = err;
        const dz1 = W2.map((w, i) => err * w * dtanh(z1[i]));
        for (let i = 0; i < H; i++) {
          W2[i] -= lr * dW2[i];
          W1[i] -= lr * dz1[i] * xn;
          b1[i] -= lr * dz1[i];
        }
        b2 -= lr * db2;
        epoch++;
      }
      return {
        epoch,
        loss: mseLoss(points, predict),
        r2: r2Score(points, predict),
        done: false,
      };
    },
    predict,
  };
}
