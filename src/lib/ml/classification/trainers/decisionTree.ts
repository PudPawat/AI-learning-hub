import { buildTree, predictProbaB, type TreeNode } from "@/lib/ml/decisionTree";
import { accuracyOf, toLabeled, type Point, type StepResult, type Trainer } from "../types";

export interface TreeHyperparams {
  maxDepth: number;
  minSamplesLeaf: number;
  criterion: "gini" | "entropy";
  animateGrow: boolean;
}

export const DEFAULT_TREE: TreeHyperparams = {
  maxDepth: 4,
  minSamplesLeaf: 1,
  criterion: "gini",
  animateGrow: true,
};

export function createDecisionTreeTrainer(hp: TreeHyperparams): Trainer {
  let points: Point[] = [];
  let epoch = 0;
  let depth = 0;
  let labeled = toLabeled([]);
  let current: TreeNode = buildTree([], 0, 0, hp.minSamplesLeaf);

  function treeAt(maxDepth: number) {
    // criterion is exposed for learning; this builder uses Gini (same as classic CART default).
    void hp.criterion;
    return buildTree(labeled, maxDepth, 0, Math.max(1, hp.minSamplesLeaf));
  }

  const predictProba = (x: number, y: number) => {
    if (labeled.length === 0) return 0.5;
    const p = predictProbaB(current, { x, y });
    return Number.isFinite(p) ? p : 0.5;
  };

  return {
    reset(next) {
      points = next;
      labeled = toLabeled(next);
      epoch = 0;
      // Start shallow so "animate grow" is visible; depth = number of allowed splits.
      depth = hp.animateGrow ? 0 : hp.maxDepth;
      current = treeAt(depth);
    },
    step(): StepResult {
      if (points.length === 0) {
        return { epoch, accuracy: 0, loss: 0, done: true };
      }
      epoch++;
      if (hp.animateGrow && depth < hp.maxDepth) {
        depth++;
        current = treeAt(depth);
      } else {
        depth = hp.maxDepth;
        current = treeAt(hp.maxDepth);
      }
      const accuracy = accuracyOf(points, predictProba, 0.5);
      return {
        epoch,
        loss: 1 - accuracy,
        accuracy,
        done: !hp.animateGrow || depth >= hp.maxDepth,
      };
    },
    predictProba,
  };
}
