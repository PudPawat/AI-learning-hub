import { accuracyOf, type Point, type StepResult, type Trainer } from "../types";

export interface MlpHyperparams {
  mode: "perceptron" | "mlp";
  hidden: number;
  learningRate: number;
  activation: "relu" | "tanh";
  stepsPerTick: number;
}

export const DEFAULT_MLP: MlpHyperparams = {
  mode: "mlp",
  hidden: 8,
  learningRate: 0.08,
  activation: "tanh",
  stepsPerTick: 12,
};

type Act = (z: number) => number;

function actFns(kind: "relu" | "tanh"): { f: Act; df: Act } {
  if (kind === "relu") {
    return {
      f: (z) => Math.max(0, z),
      df: (z) => (z > 0 ? 1 : 0),
    };
  }
  return {
    f: Math.tanh,
    df: (z) => {
      const t = Math.tanh(z);
      return 1 - t * t;
    },
  };
}

const sigmoid = (z: number) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

function randn(seedObj: { s: number }) {
  // xorshift-ish
  let x = (seedObj.s += 0x6d2b79f5);
  x = Math.imul(x ^ (x >>> 15), x | 1);
  x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296 * 2 - 1;
}

export function createMlpTrainer(hp: MlpHyperparams): Trainer {
  let points: Point[] = [];
  let epoch = 0;
  const seed = { s: 1234 };

  // Perceptron: 2 -> 1
  let pw1 = 0,
    pw2 = 0,
    pb = 0;

  // MLP: 2 -> H -> H -> 1
  let H = hp.hidden;
  let W1: number[][] = [];
  let b1: number[] = [];
  let W2: number[][] = [];
  let b2: number[] = [];
  let W3: number[] = [];
  let b3 = 0;

  function initMlp() {
    H = hp.hidden;
    W1 = Array.from({ length: H }, () => [randn(seed) * 0.5, randn(seed) * 0.5]);
    b1 = Array.from({ length: H }, () => randn(seed) * 0.1);
    W2 = Array.from({ length: H }, () =>
      Array.from({ length: H }, () => randn(seed) * 0.5),
    );
    b2 = Array.from({ length: H }, () => randn(seed) * 0.1);
    W3 = Array.from({ length: H }, () => randn(seed) * 0.5);
    b3 = 0;
  }

  function forwardMlp(x: number, y: number) {
    const { f } = actFns(hp.activation);
    const h1 = new Array(H);
    const z1 = new Array(H);
    for (let i = 0; i < H; i++) {
      z1[i] = W1[i][0] * x + W1[i][1] * y + b1[i];
      h1[i] = f(z1[i]);
    }
    const h2 = new Array(H);
    const z2 = new Array(H);
    for (let i = 0; i < H; i++) {
      let s = b2[i];
      for (let j = 0; j < H; j++) s += W2[i][j] * h1[j];
      z2[i] = s;
      h2[i] = f(z2[i]);
    }
    let z3 = b3;
    for (let i = 0; i < H; i++) z3 += W3[i] * h2[i];
    const out = sigmoid(z3);
    return { h1, z1, h2, z2, z3, out };
  }

  const predictProba = (x: number, y: number) => {
    if (hp.mode === "perceptron") return sigmoid(pw1 * x + pw2 * y + pb);
    if (W1.length === 0) return 0.5;
    return forwardMlp(x, y).out;
  };

  // Initialize immediately so the heatmap can render before the first reset().
  initMlp();

  return {
    reset(next) {
      points = next;
      epoch = 0;
      seed.s = 1234;
      pw1 = randn(seed) * 0.3;
      pw2 = randn(seed) * 0.3;
      pb = 0;
      initMlp();
    },
    step(): StepResult {
      if (points.length === 0) return { epoch, accuracy: 0, done: true };
      const lr = hp.learningRate;
      let loss = 0;
      const eps = 1e-9;
      const { df } = actFns(hp.activation);

      for (let s = 0; s < hp.stepsPerTick; s++) {
        const p = points[epoch % points.length];
        if (hp.mode === "perceptron") {
          const pred = sigmoid(pw1 * p.x + pw2 * p.y + pb);
          const err = pred - p.label;
          pw1 -= lr * err * p.x;
          pw2 -= lr * err * p.y;
          pb -= lr * err;
          loss += -(p.label * Math.log(pred + eps) + (1 - p.label) * Math.log(1 - pred + eps));
        } else {
          const { h1, z1, h2, z2, out } = forwardMlp(p.x, p.y);
          const err = out - p.label;
          loss += -(p.label * Math.log(out + eps) + (1 - p.label) * Math.log(1 - out + eps));

          // dL/dz3 = err (sigmoid + BCE)
          const dz3 = err;
          const dW3 = h2.map((h) => dz3 * h);
          const db3_ = dz3;
          const dh2 = W3.map((w) => w * dz3);
          const dz2 = dh2.map((d, i) => d * df(z2[i]));

          const dW2 = Array.from({ length: H }, (_, i) =>
            h1.map((h) => dz2[i] * h),
          );
          const db2_ = dz2.slice();
          const dh1 = new Array(H).fill(0);
          for (let j = 0; j < H; j++) {
            for (let i = 0; i < H; i++) dh1[j] += W2[i][j] * dz2[i];
          }
          const dz1 = dh1.map((d, i) => d * df(z1[i]));
          const dW1 = dz1.map((d) => [d * p.x, d * p.y]);
          const db1_ = dz1.slice();

          for (let i = 0; i < H; i++) {
            W3[i] -= lr * dW3[i];
            b2[i] -= lr * db2_[i];
            b1[i] -= lr * db1_[i];
            W1[i][0] -= lr * dW1[i][0];
            W1[i][1] -= lr * dW1[i][1];
            for (let j = 0; j < H; j++) W2[i][j] -= lr * dW2[i][j];
          }
          b3 -= lr * db3_;
        }
        epoch++;
      }
      loss /= hp.stepsPerTick;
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
