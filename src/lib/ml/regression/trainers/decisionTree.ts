import type { RegressionPoint } from "@/lib/datasets/loadOpen";
import { mseLoss, r2Score, type RegStepResult, type RegTrainer } from "../types";

export interface TreeRegHyperparams {
  maxDepth: number;
  minSamplesLeaf: number;
  animateGrow: boolean;
}

export const DEFAULT_TREE_REG: TreeRegHyperparams = {
  maxDepth: 4,
  minSamplesLeaf: 3,
  animateGrow: true,
};

interface RegNode {
  isLeaf: boolean;
  value?: number;
  threshold?: number;
  left?: RegNode;
  right?: RegNode;
}

function meanY(points: RegressionPoint[]) {
  if (points.length === 0) return 0;
  return points.reduce((s, p) => s + p.y, 0) / points.length;
}

function bestSplit(points: RegressionPoint[], minLeaf: number): { threshold: number } | null {
  const xs = [...new Set(points.map((p) => p.x))].sort((a, b) => a - b);
  let bestThr: number | null = null;
  let bestErr = Infinity;
  const baseMean = meanY(points);

  for (let i = 0; i < xs.length - 1; i++) {
    const threshold = (xs[i] + xs[i + 1]) / 2;
    const left = points.filter((p) => p.x <= threshold);
    const right = points.filter((p) => p.x > threshold);
    if (left.length < minLeaf || right.length < minLeaf) continue;
    const lm = meanY(left);
    const rm = meanY(right);
    let err = 0;
    for (const p of left) err += (p.y - lm) ** 2;
    for (const p of right) err += (p.y - rm) ** 2;
    if (err < bestErr) {
      bestErr = err;
      bestThr = threshold;
    }
  }
  // require improvement over single mean
  let baseErr = 0;
  for (const p of points) baseErr += (p.y - baseMean) ** 2;
  if (bestThr === null || bestErr >= baseErr - 1e-9) return null;
  return { threshold: bestThr };
}

function build(points: RegressionPoint[], depth: number, maxDepth: number, minLeaf: number): RegNode {
  if (depth >= maxDepth || points.length <= minLeaf) {
    return { isLeaf: true, value: meanY(points) };
  }
  const split = bestSplit(points, minLeaf);
  if (!split) return { isLeaf: true, value: meanY(points) };
  const left = points.filter((p) => p.x <= split.threshold);
  const right = points.filter((p) => p.x > split.threshold);
  return {
    isLeaf: false,
    threshold: split.threshold,
    left: build(left, depth + 1, maxDepth, minLeaf),
    right: build(right, depth + 1, maxDepth, minLeaf),
  };
}

function predictNode(node: RegNode, x: number): number {
  if (node.isLeaf) return node.value!;
  return x <= node.threshold! ? predictNode(node.left!, x) : predictNode(node.right!, x);
}

export function createDecisionTreeRegTrainer(hp: TreeRegHyperparams): RegTrainer {
  let points: RegressionPoint[] = [];
  let tree: RegNode = { isLeaf: true, value: 0 };
  let epoch = 0;
  let depth = 1;

  const predict = (x: number) => predictNode(tree, x);

  return {
    reset(next) {
      points = next;
      epoch = 0;
      depth = hp.animateGrow ? 1 : hp.maxDepth;
      tree = points.length
        ? build(points, 0, depth, hp.minSamplesLeaf)
        : { isLeaf: true, value: 0 };
    },
    step(): RegStepResult {
      if (points.length === 0) return { epoch, loss: 0, r2: 0, done: true };
      epoch++;
      if (hp.animateGrow && depth < hp.maxDepth) {
        depth++;
        tree = build(points, 0, depth, hp.minSamplesLeaf);
      } else {
        tree = build(points, 0, hp.maxDepth, hp.minSamplesLeaf);
        depth = hp.maxDepth;
      }
      return {
        epoch,
        loss: mseLoss(points, predict),
        r2: r2Score(points, predict),
        done: !hp.animateGrow || depth >= hp.maxDepth,
      };
    },
    predict,
  };
}
