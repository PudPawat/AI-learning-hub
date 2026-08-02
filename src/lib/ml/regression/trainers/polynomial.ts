import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface PolyHyperparams {
  degree: number;
  learningRate: number;
  stepsPerTick: number;
}

export const DEFAULT_POLY: PolyHyperparams = {
  degree: 3,
  learningRate: 0.01,
  stepsPerTick: 10,
};

/** Polynomial regression via GD on y ≈ w0 + w1 x + … + wd x^d (x centered). */
export function createPolynomialTrainer(hp: PolyHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let weights: number[] = [];
  let xMean = 0;
  let epoch = 0;

  function features(x: number): number[] {
    const xc = x - xMean;
    const f = [1];
    let p = 1;
    for (let d = 1; d <= hp.degree; d++) {
      p *= xc;
      f.push(p);
    }
    return f;
  }

  const predict = (x: number) => {
    if (weights.length === 0) return 0;
    const f = features(x);
    let y = 0;
    for (let i = 0; i < weights.length; i++) y += (weights[i] ?? 0) * f[i];
    return Number.isFinite(y) ? y : 0;
  };

  weights = Array.from({ length: hp.degree + 1 }, () => 0);

  return {
    reset(next) {
      points = next;
      xMean = next.length ? next.reduce((s, p) => s + p.x, 0) / next.length : 0;
      weights = Array.from({ length: hp.degree + 1 }, () => 0);
      epoch = 0;
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      const n = points.length;
      const d = weights.length;
      for (let s = 0; s < hp.stepsPerTick; s++) {
        const grad = new Array(d).fill(0);
        for (const p of points) {
          const f = features(p.x);
          const err = predict(p.x) - p.y;
          for (let i = 0; i < d; i++) grad[i] += err * f[i];
        }
        for (let i = 0; i < d; i++) weights[i] -= hp.learningRate * (grad[i] / n);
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
