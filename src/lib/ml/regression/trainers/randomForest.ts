import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mulberry32 } from "@/lib/ml/rng";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";
import { createDecisionTreeRegTrainer, type TreeRegHyperparams } from "./decisionTree";

export interface ForestRegHyperparams {
  numTrees: number;
  maxDepth: number;
  minSamplesLeaf: number;
  bootstrapRatio: number;
}

export const DEFAULT_FOREST_REG: ForestRegHyperparams = {
  numTrees: 8,
  maxDepth: 4,
  minSamplesLeaf: 3,
  bootstrapRatio: 0.8,
};

/** Each “tree” is a full decision-tree trainer fit on a bootstrap sample. */
export function createRandomForestRegTrainer(hp: ForestRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let predictors: ((x: number) => number)[] = [];
  let epoch = 0;
  let built = 0;

  function bootstrap(rng: () => number): RegressionPoint[] {
    const n = Math.max(1, Math.floor(points.length * hp.bootstrapRatio));
    const sample: RegressionPoint[] = [];
    for (let i = 0; i < n; i++) sample.push(points[Math.floor(rng() * points.length)]);
    return sample;
  }

  function addTree(i: number) {
    const rng = mulberry32(2000 + i * 41);
    const sample = bootstrap(rng);
    const treeHp: TreeRegHyperparams = {
      maxDepth: hp.maxDepth,
      minSamplesLeaf: hp.minSamplesLeaf,
      animateGrow: false,
    };
    const t = createDecisionTreeRegTrainer(treeHp);
    t.reset(sample);
    // finish build
    t.step();
    predictors.push((x) => t.predict(x));
  }

  const predict = (x: number) => {
    if (predictors.length === 0) {
      return points.length ? points.reduce((s, p) => s + p.y, 0) / points.length : 0;
    }
    return predictors.reduce((s, f) => s + f(x), 0) / predictors.length;
  };

  return {
    reset(next) {
      points = next;
      predictors = [];
      epoch = 0;
      built = 0;
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      epoch++;
      if (built < hp.numTrees) {
        addTree(built);
        built++;
      }
      return {
        epoch,
        loss: mseLoss(points, predict),
        r2: r2Score(points, predict),
        done: built >= hp.numTrees,
      };
    },
    predict,
  };
}
