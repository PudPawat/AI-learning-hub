import { accuracyOf, type Point, type StepResult, type Trainer } from "../types";

export interface SvmHyperparams {
  learningRate: number;
  C: number;
  stepsPerTick: number;
}

export const DEFAULT_SVM: SvmHyperparams = {
  learningRate: 0.05,
  C: 1,
  stepsPerTick: 8,
};

/** Linear soft-margin SVM via SGD on hinge loss. Labels mapped to ±1. */
export function createSvmTrainer(hp: SvmHyperparams): Trainer {
  let points: Point[] = [];
  let w1 = 0;
  let w2 = 0;
  let b = 0;
  let epoch = 0;

  const score = (x: number, y: number) => w1 * x + w2 * y + b;
  const predictProba = (x: number, y: number) => 1 / (1 + Math.exp(-score(x, y)));

  return {
    reset(next) {
      points = next;
      w1 = 0.1;
      w2 = -0.1;
      b = 0;
      epoch = 0;
    },
    step(): StepResult {
      if (points.length === 0) return { epoch, accuracy: 0, done: true };
      let hingeSum = 0;
      for (let s = 0; s < hp.stepsPerTick; s++) {
        const p = points[epoch % points.length];
        const y = p.label === 1 ? 1 : -1;
        const margin = y * score(p.x, p.y);
        // regularize always; hinge gradient when margin < 1
        w1 -= hp.learningRate * w1;
        w2 -= hp.learningRate * w2;
        if (margin < 1) {
          w1 += hp.learningRate * hp.C * y * p.x;
          w2 += hp.learningRate * hp.C * y * p.y;
          b += hp.learningRate * hp.C * y;
        }
        epoch++;
      }
      for (const p of points) {
        const y = p.label === 1 ? 1 : -1;
        hingeSum += Math.max(0, 1 - y * score(p.x, p.y));
      }
      const loss = hingeSum / points.length + 0.5 * (w1 * w1 + w2 * w2);
      return {
        epoch,
        loss,
        accuracy: accuracyOf(points, predictProba, 0.5),
        done: false,
      };
    },
    predictProba,
  };
}
