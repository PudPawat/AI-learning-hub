export interface LabeledPoint {
  x: number;
  y: number;
  cls: string;
}

export interface TreeNode {
  isLeaf: boolean;
  predictedClass?: string;
  /** Soft probability of class "B" for heatmap / confidence. */
  probaB?: number;
  splitFeature?: "x" | "y";
  splitValue?: number;
  left?: TreeNode;
  right?: TreeNode;
}

export interface BuildTreeOptions {
  maxDepth: number;
  minSamplesLeaf?: number;
}

function gini(points: LabeledPoint[]): number {
  const n = points.length;
  if (n === 0) return 0;
  const counts: Record<string, number> = {};
  for (const p of points) counts[p.cls] = (counts[p.cls] ?? 0) + 1;
  let impurity = 1;
  for (const c of Object.values(counts)) impurity -= (c / n) ** 2;
  return impurity;
}

function leafFrom(points: LabeledPoint[]): TreeNode {
  if (points.length === 0) {
    return { isLeaf: true, predictedClass: "A", probaB: 0.5 };
  }
  const counts: Record<string, number> = {};
  for (const p of points) counts[p.cls] = (counts[p.cls] ?? 0) + 1;
  const predictedClass = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const probaB = (counts["B"] ?? 0) / points.length;
  return { isLeaf: true, predictedClass, probaB };
}

function bestSplit(
  points: LabeledPoint[],
  minSamplesLeaf: number,
): { feature: "x" | "y"; value: number; gain: number } | null {
  const baseImpurity = gini(points);
  let best: { feature: "x" | "y"; value: number; gain: number } | null = null;

  for (const feature of ["x", "y"] as const) {
    const values = [...new Set(points.map((p) => p[feature]))].sort((a, b) => a - b);
    for (let i = 0; i < values.length - 1; i++) {
      const threshold = (values[i] + values[i + 1]) / 2;
      const left = points.filter((p) => p[feature] <= threshold);
      const right = points.filter((p) => p[feature] > threshold);
      if (left.length < minSamplesLeaf || right.length < minSamplesLeaf) continue;

      const weighted =
        (left.length / points.length) * gini(left) + (right.length / points.length) * gini(right);
      const gain = baseImpurity - weighted;
      if (!best || gain > best.gain) best = { feature, value: threshold, gain };
    }
  }
  return best;
}

/**
 * Real recursive Gini CART.
 * `maxDepth` is the max number of splits along any path (0 = single leaf).
 */
export function buildTree(
  points: LabeledPoint[],
  maxDepth: number,
  depth = 0,
  minSamplesLeaf = 1,
): TreeNode {
  if (points.length === 0) return leafFrom(points);

  const allSameClass = points.every((p) => p.cls === points[0].cls);
  if (allSameClass || depth >= maxDepth || points.length <= minSamplesLeaf) {
    return leafFrom(points);
  }

  const split = bestSplit(points, minSamplesLeaf);
  if (!split || split.gain <= 0) {
    return leafFrom(points);
  }

  const left = points.filter((p) => p[split.feature] <= split.value);
  const right = points.filter((p) => p[split.feature] > split.value);
  if (left.length === 0 || right.length === 0) return leafFrom(points);

  return {
    isLeaf: false,
    splitFeature: split.feature,
    splitValue: split.value,
    left: buildTree(left, maxDepth, depth + 1, minSamplesLeaf),
    right: buildTree(right, maxDepth, depth + 1, minSamplesLeaf),
  };
}

export function predictTree(node: TreeNode, point: { x: number; y: number }): string {
  if (node.isLeaf) return node.predictedClass ?? "A";
  const value = node.splitFeature === "x" ? point.x : point.y;
  const child = value <= node.splitValue! ? node.left : node.right;
  if (!child) return node.predictedClass ?? "A";
  return predictTree(child, point);
}

/** Soft probability of class B for decision-boundary heatmaps. */
export function predictProbaB(node: TreeNode, point: { x: number; y: number }): number {
  if (node.isLeaf) return node.probaB ?? (node.predictedClass === "B" ? 1 : 0);
  const value = node.splitFeature === "x" ? point.x : point.y;
  const child = value <= node.splitValue! ? node.left : node.right;
  if (!child) return node.probaB ?? 0.5;
  return predictProbaB(child, point);
}

export interface Bounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface RenderSplit extends Bounds {
  feature: "x" | "y";
  value: number;
}

export interface RenderLeaf extends Bounds {
  predictedClass: string;
}

/** Walks the tree to produce clipped split lines + leaf regions for rendering at any depth. */
export function collectRenderRegions(
  node: TreeNode,
  bounds: Bounds,
  splits: RenderSplit[] = [],
  leaves: RenderLeaf[] = [],
): { splits: RenderSplit[]; leaves: RenderLeaf[] } {
  if (node.isLeaf) {
    leaves.push({ predictedClass: node.predictedClass ?? "A", ...bounds });
    return { splits, leaves };
  }

  splits.push({ feature: node.splitFeature!, value: node.splitValue!, ...bounds });

  if (node.splitFeature === "x") {
    collectRenderRegions(node.left!, { ...bounds, xMax: node.splitValue! }, splits, leaves);
    collectRenderRegions(node.right!, { ...bounds, xMin: node.splitValue! }, splits, leaves);
  } else {
    collectRenderRegions(node.left!, { ...bounds, yMax: node.splitValue! }, splits, leaves);
    collectRenderRegions(node.right!, { ...bounds, yMin: node.splitValue! }, splits, leaves);
  }

  return { splits, leaves };
}
