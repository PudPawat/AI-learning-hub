import { buildTree, predictTree, type TreeNode } from "@/lib/ml/decisionTree";
import { mulberry32 } from "@/lib/ml/rng";
import { accuracyOf, toLabeled, type Point, type StepResult, type Trainer } from "../types";

export interface ForestHyperparams {
  numTrees: number;
  maxDepth: number;
  bootstrapRatio: number;
  animateAdd: boolean;
}

export const DEFAULT_FOREST: ForestHyperparams = {
  numTrees: 8,
  maxDepth: 4,
  bootstrapRatio: 1,
  animateAdd: true,
};

export function createRandomForestTrainer(hp: ForestHyperparams): Trainer {
  let points: Point[] = [];
  let labeled: { x: number; y: number; cls: string }[] = [];
  let trees: TreeNode[] = [];
  let epoch = 0;
  let built = 0;

  function bootstrap(rng: () => number) {
    if (labeled.length === 0) return [];
    const n = Math.max(1, Math.floor(labeled.length * hp.bootstrapRatio));
    const sample = [];
    for (let i = 0; i < n; i++) sample.push(labeled[Math.floor(rng() * labeled.length)]);
    return sample;
  }

  function addTree(i: number) {
    if (labeled.length === 0) return;
    const rng = mulberry32(1000 + i * 37);
    trees.push(buildTree(bootstrap(rng), hp.maxDepth, 0, 1));
  }

  const predictProba = (x: number, y: number) => {
    if (trees.length === 0) return 0.5;
    let votes = 0;
    for (const t of trees) {
      if (predictTree(t, { x, y }) === "B") votes++;
    }
    return votes / trees.length;
  };

  return {
    reset(next) {
      points = next;
      labeled = toLabeled(next);
      trees = [];
      epoch = 0;
      built = 0;
      if (!hp.animateAdd) {
        for (let i = 0; i < hp.numTrees; i++) addTree(i);
        built = hp.numTrees;
      }
    },
    step(): StepResult {
      if (points.length === 0) return { epoch, accuracy: 0, done: true };
      epoch++;
      if (built < hp.numTrees) {
        addTree(built);
        built++;
      }
      const accuracy = accuracyOf(points, predictProba, 0.5);
      return {
        epoch,
        loss: 1 - accuracy,
        accuracy,
        done: built >= hp.numTrees,
      };
    },
    predictProba,
  };
}
