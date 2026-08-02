import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface LinearRegHyperparams {
  learningRate: number;
  stepsPerTick: number;
}

export const DEFAULT_LINEAR: LinearRegHyperparams = {
  learningRate: 0.05,
  stepsPerTick: 8,
};

export function createLinearTrainer(hp: LinearRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let slope = 0;
  let intercept = 0;
  let epoch = 0;

  const predict = (x: number) => slope * x + intercept;

  return {
    reset(next) {
      points = next;
      slope = 0;
      intercept = 0;
      epoch = 0;
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      const n = points.length;
      for (let s = 0; s < hp.stepsPerTick; s++) {
        let dSlope = 0;
        let dIntercept = 0;
        for (const p of points) {
          const err = predict(p.x) - p.y;
          dSlope += err * p.x;
          dIntercept += err;
        }
        slope -= hp.learningRate * (dSlope / n);
        intercept -= hp.learningRate * (dIntercept / n);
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
