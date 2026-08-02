import { accuracyOf, type Point, type StepResult, type Trainer } from "../types";

export interface NbHyperparams {
  epsilon: number;
  sharedVariance: boolean;
  batchSize: number;
}

export const DEFAULT_NB: NbHyperparams = {
  epsilon: 0.2,
  sharedVariance: false,
  batchSize: 8,
};

interface Gauss {
  meanX: number;
  meanY: number;
  varX: number;
  varY: number;
  count: number;
}

function empty(): Gauss {
  return { meanX: 0, meanY: 0, varX: 1, varY: 1, count: 0 };
}

function pdf(v: number, mean: number, variance: number) {
  const varSafe = Math.max(variance, 1e-4);
  const z = (v - mean) ** 2 / (2 * varSafe);
  return Math.exp(-z) / Math.sqrt(2 * Math.PI * varSafe);
}

export function createNaiveBayesTrainer(hp: NbHyperparams): Trainer {
  let points: Point[] = [];
  let seen = 0;
  let epoch = 0;
  let g0 = empty();
  let g1 = empty();
  let prior0 = 0.5;
  let prior1 = 0.5;

  function refit(upto: number) {
    g0 = empty();
    g1 = empty();
    const slice = points.slice(0, upto);
    for (const p of slice) {
      const g = p.label === 0 ? g0 : g1;
      g.meanX += p.x;
      g.meanY += p.y;
      g.count++;
    }
    if (g0.count) {
      g0.meanX /= g0.count;
      g0.meanY /= g0.count;
    }
    if (g1.count) {
      g1.meanX /= g1.count;
      g1.meanY /= g1.count;
    }
    for (const p of slice) {
      const g = p.label === 0 ? g0 : g1;
      g.varX += (p.x - g.meanX) ** 2;
      g.varY += (p.y - g.meanY) ** 2;
    }
    if (g0.count > 1) {
      g0.varX = g0.varX / (g0.count - 1) + hp.epsilon;
      g0.varY = g0.varY / (g0.count - 1) + hp.epsilon;
    } else {
      g0.varX = 1 + hp.epsilon;
      g0.varY = 1 + hp.epsilon;
    }
    if (g1.count > 1) {
      g1.varX = g1.varX / (g1.count - 1) + hp.epsilon;
      g1.varY = g1.varY / (g1.count - 1) + hp.epsilon;
    } else {
      g1.varX = 1 + hp.epsilon;
      g1.varY = 1 + hp.epsilon;
    }
    if (hp.sharedVariance) {
      const vx = (g0.varX + g1.varX) / 2;
      const vy = (g0.varY + g1.varY) / 2;
      g0.varX = g1.varX = vx;
      g0.varY = g1.varY = vy;
    }
    const n = slice.length || 1;
    prior0 = g0.count / n;
    prior1 = g1.count / n;
  }

  const predictProba = (x: number, y: number) => {
    if (seen === 0) return 0.5;
    const l0 = prior0 * pdf(x, g0.meanX, g0.varX) * pdf(y, g0.meanY, g0.varY);
    const l1 = prior1 * pdf(x, g1.meanX, g1.varX) * pdf(y, g1.meanY, g1.varY);
    const sum = l0 + l1;
    if (sum < 1e-300) return 0.5;
    return l1 / sum;
  };

  return {
    reset(next) {
      points = next;
      seen = 0;
      epoch = 0;
      g0 = empty();
      g1 = empty();
    },
    step(): StepResult {
      if (points.length === 0) return { epoch, accuracy: 0, done: true };
      seen = Math.min(points.length, seen + hp.batchSize);
      epoch++;
      refit(seen);
      const accuracy = accuracyOf(points.slice(0, seen), predictProba, 0.5);
      return {
        epoch,
        loss: 1 - accuracy,
        accuracy,
        done: seen >= points.length,
      };
    },
    predictProba,
  };
}
