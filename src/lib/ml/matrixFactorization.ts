/** Sparse matrix factorization R ≈ U Vᵀ via SGD (collaborative filtering). */

export type Rating = number | null; // 1–5 or missing

export interface MfHyperparams {
  k: number;
  learningRate: number;
  reg: number;
  stepsPerTick: number;
}

export interface MfState {
  U: number[][]; // users × k
  V: number[][]; // items × k
  epoch: number;
  rmse: number;
  knownCount: number;
}

function dot(a: number[], b: number[]) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

function randn(seedObj: { s: number }) {
  let x = (seedObj.s = (Math.imul(seedObj.s ^ (seedObj.s >>> 16), 2246822507) + 1) >>> 0);
  x = Math.imul(x ^ (x >>> 13), 3266489909);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296 * 0.2 - 0.1;
}

export function listKnown(
  ratings: Rating[][],
): { u: number; i: number; r: number }[] {
  const out: { u: number; i: number; r: number }[] = [];
  for (let u = 0; u < ratings.length; u++) {
    for (let i = 0; i < ratings[u].length; i++) {
      const r = ratings[u][i];
      if (r !== null && r !== undefined) out.push({ u, i, r });
    }
  }
  return out;
}

export function createMatrixFactorizer(
  nUsers: number,
  nItems: number,
  hp: MfHyperparams,
) {
  const seed = { s: 42 };
  let U: number[][] = [];
  let V: number[][] = [];
  let epoch = 0;

  function init() {
    U = Array.from({ length: nUsers }, () =>
      Array.from({ length: hp.k }, () => randn(seed)),
    );
    V = Array.from({ length: nItems }, () =>
      Array.from({ length: hp.k }, () => randn(seed)),
    );
    epoch = 0;
  }

  init();

  function predict(u: number, i: number) {
    const p = dot(U[u], V[i]);
    return Math.max(1, Math.min(5, p));
  }

  function predictRaw(u: number, i: number) {
    return dot(U[u], V[i]);
  }

  function rmse(ratings: Rating[][]) {
    const known = listKnown(ratings);
    if (known.length === 0) return 0;
    let se = 0;
    for (const { u, i, r } of known) {
      const err = predictRaw(u, i) - r;
      se += err * err;
    }
    return Math.sqrt(se / known.length);
  }

  function step(ratings: Rating[][]): MfState {
    const known = listKnown(ratings);
    if (known.length === 0) {
      return { U, V, epoch, rmse: 0, knownCount: 0 };
    }
    const lr = hp.learningRate;
    const λ = hp.reg;

    for (let s = 0; s < hp.stepsPerTick; s++) {
      // shuffle index with simple LCG pick
      const idx = Math.floor(((seed.s = (seed.s * 1664525 + 1013904223) >>> 0) / 4294967296) * known.length);
      const { u, i, r } = known[idx];
      const pred = predictRaw(u, i);
      const err = pred - r;
      for (let f = 0; f < hp.k; f++) {
        const uf = U[u][f];
        const vf = V[i][f];
        U[u][f] -= lr * (err * vf + λ * uf);
        V[i][f] -= lr * (err * uf + λ * vf);
      }
      epoch++;
    }

    return { U, V, epoch, rmse: rmse(ratings), knownCount: known.length };
  }

  function reconstruct(ratings: Rating[][]): number[][] {
    return ratings.map((row, u) =>
      row.map((_, i) => Math.round(predict(u, i) * 10) / 10),
    );
  }

  /** Top items for a user among unrated cells. */
  function recommend(ratings: Rating[][], user: number, topN = 3) {
    const scored: { item: number; score: number }[] = [];
    for (let i = 0; i < ratings[user].length; i++) {
      if (ratings[user][i] === null) {
        scored.push({ item: i, score: predict(user, i) });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topN);
  }

  return {
    reset: init,
    step,
    predict,
    reconstruct,
    recommend,
    getFactors: () => ({ U, V }),
  };
}

export type MatrixFactorizer = ReturnType<typeof createMatrixFactorizer>;
