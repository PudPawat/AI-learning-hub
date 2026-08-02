export interface Stump {
  threshold: number;
  leftValue: number;
  rightValue: number;
}

function fitStump(xs: number[], residuals: number[]): Stump {
  const sorted = [...new Set(xs)].sort((a, b) => a - b);
  let best: Stump | null = null;
  let bestError = Infinity;

  for (let i = 0; i < sorted.length - 1; i++) {
    const threshold = (sorted[i] + sorted[i + 1]) / 2;
    const leftIdx = xs.map((_, idx) => idx).filter((idx) => xs[idx] <= threshold);
    const rightIdx = xs.map((_, idx) => idx).filter((idx) => xs[idx] > threshold);
    if (leftIdx.length === 0 || rightIdx.length === 0) continue;

    const leftValue = leftIdx.reduce((s, idx) => s + residuals[idx], 0) / leftIdx.length;
    const rightValue = rightIdx.reduce((s, idx) => s + residuals[idx], 0) / rightIdx.length;

    let error = 0;
    for (const idx of leftIdx) error += (residuals[idx] - leftValue) ** 2;
    for (const idx of rightIdx) error += (residuals[idx] - rightValue) ** 2;

    if (error < bestError) {
      bestError = error;
      best = { threshold, leftValue, rightValue };
    }
  }
  // Fallback: constant stump (no useful split found).
  if (!best) {
    const avg = residuals.reduce((s, r) => s + r, 0) / (residuals.length || 1);
    return { threshold: sorted[0] ?? 0, leftValue: avg, rightValue: avg };
  }
  return best;
}

export interface BoostingResult {
  predictions: number[];
  stumps: Stump[];
  baseline: number;
}

/** Real gradient boosting: fit a stump to the residuals each round, then add it in (scaled by learning rate). */
export function fitGradientBoosting(xs: number[], ys: number[], rounds: number, learningRate: number): BoostingResult {
  const baseline = ys.reduce((a, b) => a + b, 0) / ys.length;
  let predictions = xs.map(() => baseline);
  const stumps: Stump[] = [];

  for (let r = 0; r < rounds; r++) {
    const residuals = ys.map((y, i) => y - predictions[i]);
    const stump = fitStump(xs, residuals);
    stumps.push(stump);
    predictions = predictions.map(
      (pred, i) => pred + learningRate * (xs[i] <= stump.threshold ? stump.leftValue : stump.rightValue),
    );
  }

  return { predictions, stumps, baseline };
}
