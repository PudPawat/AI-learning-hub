import { accuracyOf, type Point, type StepResult, type Trainer, WORLD } from "../types";

export interface KnnHyperparams {
  k: number;
  distance: "euclidean" | "manhattan";
  weighting: "uniform" | "distance";
  paintSpeed: number; // columns per tick for reveal
}

export const DEFAULT_KNN: KnnHyperparams = {
  k: 3,
  distance: "euclidean",
  weighting: "uniform",
  paintSpeed: 3,
};

function dist(a: Point, x: number, y: number, kind: KnnHyperparams["distance"]) {
  if (kind === "manhattan") return Math.abs(a.x - x) + Math.abs(a.y - y);
  return Math.hypot(a.x - x, a.y - y);
}

export function createKnnTrainer(hp: KnnHyperparams): Trainer {
  let points: Point[] = [];
  let epoch = 0;
  let revealCols = 0;
  const GRID = 40;

  function probaAt(x: number, y: number): number {
    if (points.length === 0) return 0.5;
    const k = Math.min(hp.k, points.length);
    const ranked = points
      .map((p) => ({ p, d: dist(p, x, y, hp.distance) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, k);

    if (hp.weighting === "uniform") {
      let votes = 0;
      for (const r of ranked) votes += r.p.label;
      return votes / ranked.length;
    }
    let num = 0;
    let den = 0;
    for (const r of ranked) {
      const w = 1 / (r.d + 1e-6);
      num += w * r.p.label;
      den += w;
    }
    return den === 0 ? 0.5 : num / den;
  }

  return {
    reset(next) {
      points = next;
      epoch = 0;
      revealCols = 0;
    },
    step(): StepResult {
      revealCols = Math.min(GRID, revealCols + hp.paintSpeed);
      epoch++;
      const done = revealCols >= GRID;
      return {
        epoch,
        accuracy: accuracyOf(points, probaAt, 0.5),
        done,
      };
    },
    predictProba(x, y) {
      // During paint animation, only show predictions for revealed columns
      const t = (x - WORLD.min) / (WORLD.max - WORLD.min);
      const col = Math.floor(t * GRID);
      if (col >= revealCols && revealCols < GRID) return 0.5;
      return probaAt(x, y);
    },
  };
}
