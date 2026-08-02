export type Label = 0 | 1;

export interface Point {
  x: number;
  y: number;
  label: Label;
}

/** World coordinates for the shared 2D lab canvas. */
export const WORLD = { min: -6, max: 6 } as const;

export type ModelId =
  | "logistic"
  | "knn"
  | "decision-tree"
  | "random-forest"
  | "naive-bayes"
  | "svm"
  | "mlp";

export const MODEL_OPTIONS: { id: ModelId; label: string; topicSlug: string }[] = [
  { id: "logistic", label: "Logistic Regression", topicSlug: "logistic-regression" },
  { id: "knn", label: "k-NN", topicSlug: "knn" },
  { id: "decision-tree", label: "Decision Tree", topicSlug: "decision-trees" },
  { id: "random-forest", label: "Random Forest", topicSlug: "random-forest" },
  { id: "naive-bayes", label: "Naive Bayes", topicSlug: "naive-bayes" },
  { id: "svm", label: "SVM", topicSlug: "svm" },
  { id: "mlp", label: "Perceptron / MLP", topicSlug: "perceptron-mlp" },
];

export interface StepResult {
  epoch: number;
  loss?: number;
  accuracy: number;
  done: boolean;
}

export interface Trainer {
  reset: (points: Point[]) => void;
  step: () => StepResult;
  predictProba: (x: number, y: number) => number;
}

export function accuracyOf(points: Point[], predict: (x: number, y: number) => number, threshold = 0.5): number {
  if (points.length === 0) return 0;
  let correct = 0;
  for (const p of points) {
    const pred = predict(p.x, p.y) >= threshold ? 1 : 0;
    if (pred === p.label) correct++;
  }
  return correct / points.length;
}

export function toLabeled(points: Point[]): { x: number; y: number; cls: string }[] {
  return points.map((p) => ({ x: p.x, y: p.y, cls: p.label === 1 ? "B" : "A" }));
}
