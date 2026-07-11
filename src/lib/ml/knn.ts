export interface LabeledPoint {
  x: number;
  y: number;
  cls: string;
}

export interface KnnResult {
  neighbors: (LabeledPoint & { dist: number })[];
  predicted: string;
  counts: Record<string, number>;
}

/** Real distance computation + majority vote — no precomputed weights. */
export function classifyKnn(
  query: { x: number; y: number },
  points: LabeledPoint[],
  k: number,
): KnnResult {
  const withDist = points
    .map((p) => ({ ...p, dist: Math.hypot(p.x - query.x, p.y - query.y) }))
    .sort((a, b) => a.dist - b.dist);

  const neighbors = withDist.slice(0, k);
  const counts: Record<string, number> = {};
  for (const n of neighbors) counts[n.cls] = (counts[n.cls] ?? 0) + 1;

  let predicted = neighbors[0].cls;
  let max = 0;
  for (const [cls, count] of Object.entries(counts)) {
    if (count > max) {
      max = count;
      predicted = cls;
    }
  }

  return { neighbors, predicted, counts };
}
