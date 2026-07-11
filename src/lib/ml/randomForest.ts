import { buildTree, predictTree, type LabeledPoint, type TreeNode } from "./decisionTree";
import { mulberry32 } from "./rng";

/** Real bootstrap resampling (sampling with replacement) — a different random subset per tree. */
function bootstrapSample(points: LabeledPoint[], rng: () => number): LabeledPoint[] {
  const n = points.length;
  const sample: LabeledPoint[] = [];
  for (let i = 0; i < n; i++) sample.push(points[Math.floor(rng() * n)]);
  return sample;
}

export function buildForest(points: LabeledPoint[], numTrees: number, maxDepth: number): TreeNode[] {
  const trees: TreeNode[] = [];
  for (let i = 0; i < numTrees; i++) {
    const rng = mulberry32(1000 + i * 37);
    const sample = bootstrapSample(points, rng);
    trees.push(buildTree(sample, maxDepth));
  }
  return trees;
}

export function predictForest(
  trees: TreeNode[],
  point: { x: number; y: number },
): { predicted: string; votes: Record<string, number> } {
  const votes: Record<string, number> = {};
  for (const tree of trees) {
    const cls = predictTree(tree, point);
    votes[cls] = (votes[cls] ?? 0) + 1;
  }
  const predicted = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
  return { predicted, votes };
}
