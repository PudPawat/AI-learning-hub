export interface LabeledPoint {
  x: number;
  y: number;
  cls: string;
}

export interface TreeNode {
  isLeaf: boolean;
  predictedClass?: string;
  splitFeature?: "x" | "y";
  splitValue?: number;
  left?: TreeNode;
  right?: TreeNode;
}

function gini(points: LabeledPoint[]): number {
  const counts: Record<string, number> = {};
  for (const p of points) counts[p.cls] = (counts[p.cls] ?? 0) + 1;
  const n = points.length;
  let impurity = 1;
  for (const c of Object.values(counts)) impurity -= (c / n) ** 2;
  return impurity;
}

function majorityClass(points: LabeledPoint[]): string {
  const counts: Record<string, number> = {};
  for (const p of points) counts[p.cls] = (counts[p.cls] ?? 0) + 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function bestSplit(points: LabeledPoint[]): { feature: "x" | "y"; value: number; gain: number } | null {
  const baseImpurity = gini(points);
  let best: { feature: "x" | "y"; value: number; gain: number } | null = null;

  for (const feature of ["x", "y"] as const) {
    const values = [...new Set(points.map((p) => p[feature]))].sort((a, b) => a - b);
    for (let i = 0; i < values.length - 1; i++) {
      const threshold = (values[i] + values[i + 1]) / 2;
      const left = points.filter((p) => p[feature] <= threshold);
      const right = points.filter((p) => p[feature] > threshold);
      if (left.length === 0 || right.length === 0) continue;

      const weighted = (left.length / points.length) * gini(left) + (right.length / points.length) * gini(right);
      const gain = baseImpurity - weighted;
      if (!best || gain > best.gain) best = { feature, value: threshold, gain };
    }
  }
  return best;
}

/** Real recursive Gini-impurity splitting — the actual CART algorithm, not scripted. */
export function buildTree(points: LabeledPoint[], maxDepth: number, depth = 0): TreeNode {
  const allSameClass = points.every((p) => p.cls === points[0].cls);
  if (allSameClass || depth >= maxDepth || points.length <= 1) {
    return { isLeaf: true, predictedClass: majorityClass(points) };
  }

  const split = bestSplit(points);
  if (!split || split.gain <= 0) {
    return { isLeaf: true, predictedClass: majorityClass(points) };
  }

  const left = points.filter((p) => p[split.feature] <= split.value);
  const right = points.filter((p) => p[split.feature] > split.value);

  return {
    isLeaf: false,
    splitFeature: split.feature,
    splitValue: split.value,
    left: buildTree(left, maxDepth, depth + 1),
    right: buildTree(right, maxDepth, depth + 1),
  };
}

export function predictTree(node: TreeNode, point: { x: number; y: number }): string {
  if (node.isLeaf) return node.predictedClass!;
  const value = node.splitFeature === "x" ? point.x : point.y;
  return value <= node.splitValue! ? predictTree(node.left!, point) : predictTree(node.right!, point);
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
    leaves.push({ predictedClass: node.predictedClass!, ...bounds });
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
