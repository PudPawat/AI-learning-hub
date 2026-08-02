import type { RegressionPoint } from "@/lib/datasets/loadOpen";

export type RegModelId =
  | "linear"
  | "polynomial"
  | "knn"
  | "decision-tree"
  | "random-forest"
  | "gradient-boosting"
  | "mlp";

export const REG_MODEL_OPTIONS: {
  id: RegModelId;
  label: string;
  topicSlug?: string;
}[] = [
  { id: "linear", label: "Linear Regression", topicSlug: "linear-regression" },
  { id: "polynomial", label: "Polynomial Regression" },
  { id: "knn", label: "k-NN Regression", topicSlug: "knn" },
  { id: "decision-tree", label: "Decision Tree", topicSlug: "decision-trees" },
  { id: "random-forest", label: "Random Forest", topicSlug: "random-forest" },
  { id: "gradient-boosting", label: "Gradient Boosting", topicSlug: "gradient-boosting" },
  { id: "mlp", label: "Neural Net (MLP)", topicSlug: "perceptron-mlp" },
];

export interface RegStepResult {
  epoch: number;
  loss: number;
  r2: number;
  done: boolean;
}

export interface RegTrainer {
  reset: (points: RegressionPoint[]) => void;
  step: () => RegStepResult;
  predict: (x: number) => number;
}

export function mseLoss(points: RegressionPoint[], predict: (x: number) => number): number {
  if (points.length === 0) return 0;
  let loss = 0;
  for (const p of points) {
    const err = predict(p.x) - p.y;
    loss += err * err;
  }
  return loss / points.length;
}

export function r2Score(points: RegressionPoint[], predict: (x: number) => number): number {
  if (points.length === 0) return 0;
  const mean = points.reduce((s, p) => s + p.y, 0) / points.length;
  let ssRes = 0;
  let ssTot = 0;
  for (const p of points) {
    const err = p.y - predict(p.x);
    ssRes += err * err;
    ssTot += (p.y - mean) ** 2;
  }
  if (ssTot < 1e-12) return 1;
  return 1 - ssRes / ssTot;
}
