import { accuracyOf, type Point, type StepResult, type Trainer } from "../types";

export interface LogisticHyperparams {
  learningRate: number;
  l2: number;
  threshold: number;
  stepsPerTick: number;
}

export const DEFAULT_LOGISTIC: LogisticHyperparams = {
  learningRate: 0.3,
  l2: 0.01,
  threshold: 0.5,
  stepsPerTick: 4,
};

const sigmoid = (z: number) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

export function createLogisticTrainer(hp: LogisticHyperparams): Trainer {
  let points: Point[] = [];
  let w1 = 0;
  let w2 = 0;
  let b = 0;
  let epoch = 0;

  const predictProba = (x: number, y: number) => sigmoid(w1 * x + w2 * y + b);

  return {
    reset(next) {
      points = next;
      w1 = 0;
      w2 = 0;
      b = 0;
      epoch = 0;
    },
    step(): StepResult {
      if (points.length === 0) {
        return { epoch, accuracy: 0, done: true };
      }
      const n = points.length;
      let loss = 0;
      for (let s = 0; s < hp.stepsPerTick; s++) {
        let dw1 = 0;
        let dw2 = 0;
        let db = 0;
        loss = 0;
        const eps = 1e-9;
        for (const p of points) {
          const pred = predictProba(p.x, p.y);
          const err = pred - p.label;
          dw1 += err * p.x;
          dw2 += err * p.y;
          db += err;
          loss += -(
            p.label * Math.log(pred + eps) +
            (1 - p.label) * Math.log(1 - pred + eps)
          );
        }
        loss = loss / n + 0.5 * hp.l2 * (w1 * w1 + w2 * w2);
        w1 -= hp.learningRate * (dw1 / n + hp.l2 * w1);
        w2 -= hp.learningRate * (dw2 / n + hp.l2 * w2);
        b -= hp.learningRate * (db / n);
        epoch++;
      }
      const accuracy = accuracyOf(points, predictProba, hp.threshold);
      return { epoch, loss, accuracy, done: false };
    },
    predictProba,
  };
}
