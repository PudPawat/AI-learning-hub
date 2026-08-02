import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { fitGradientBoosting, type Stump } from "@/lib/ml/gradientBoosting";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface GbRegHyperparams {
  maxRounds: number;
  learningRate: number;
}

export const DEFAULT_GB_REG: GbRegHyperparams = {
  maxRounds: 20,
  learningRate: 0.3,
};

export function createGradientBoostingRegTrainer(hp: GbRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let baseline = 0;
  let stumps: Stump[] = [];
  let rounds = 0;
  let epoch = 0;

  const predict = (x: number) => {
    let y = baseline;
    for (const s of stumps) {
      y += hp.learningRate * (x <= s.threshold ? s.leftValue : s.rightValue);
    }
    return y;
  };

  return {
    reset(next) {
      points = next;
      baseline = next.length ? next.reduce((s, p) => s + p.y, 0) / next.length : 0;
      stumps = [];
      rounds = 0;
      epoch = 0;
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      epoch++;
      if (rounds < hp.maxRounds) {
        rounds++;
        const xs = points.map((p) => p.x);
        const ys = points.map((p) => p.y);
        const fit = fitGradientBoosting(xs, ys, rounds, hp.learningRate);
        baseline = fit.baseline;
        stumps = fit.stumps;
      }
      return {
        epoch,
        loss: mseLoss(points, predict),
        r2: r2Score(points, predict),
        done: rounds >= hp.maxRounds,
      };
    },
    predict,
  };
}
