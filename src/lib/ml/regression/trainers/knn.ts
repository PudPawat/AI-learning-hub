import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface KnnRegHyperparams {
  k: number;
  paintSpeed: number;
}

export const DEFAULT_KNN_REG: KnnRegHyperparams = {
  k: 5,
  paintSpeed: 2,
};

export function createKnnRegTrainer(hp: KnnRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let epoch = 0;
  let reveal = 0;
  const STEPS = 40;

  function predictAt(x: number) {
    if (points.length === 0) return 0;
    const k = Math.min(hp.k, points.length);
    const ranked = [...points].sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, k);
    return ranked.reduce((s, p) => s + p.y, 0) / ranked.length;
  }

  return {
    reset(next) {
      points = next;
      epoch = 0;
      reveal = 0;
    },
    step(): RegStepResult {
      reveal = Math.min(STEPS, reveal + hp.paintSpeed);
      epoch++;
      return {
        epoch,
        loss: mseLoss(points, predictAt),
        r2: r2Score(points, predictAt),
        done: reveal >= STEPS,
      };
    },
    predict(x) {
      if (reveal < STEPS && x / 10 > reveal / STEPS) {
        return points.length ? points.reduce((s, p) => s + p.y, 0) / points.length : 0;
      }
      return predictAt(x);
    },
  };
}
