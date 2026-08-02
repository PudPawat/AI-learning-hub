export type TaskType = "classification" | "regression";

export type OpenDatasetId =
  | "iris-setosa"
  | "iris-versi-virgin"
  | "land-price"
  | "california-housing";

export interface DatasetMeta {
  id: OpenDatasetId;
  name: string;
  task: TaskType;
  shortLabel: string;
  description: string;
  source: string;
  xLabel: string;
  yLabel: string;
  /** For classification: what label 0 / 1 mean */
  classLabels?: [string, string];
}

export const OPEN_DATASETS: DatasetMeta[] = [
  {
    id: "iris-setosa",
    name: "Iris — Setosa vs others",
    shortLabel: "Iris (Setosa)",
    task: "classification",
    description:
      "Classic Fisher Iris flowers. Plot petal length vs petal width; predict whether the flower is Setosa.",
    source: "UCI / Fisher (1936), via scikit-learn",
    xLabel: "Petal length (cm)",
    yLabel: "Petal width (cm)",
    classLabels: ["Not setosa", "Setosa"],
  },
  {
    id: "iris-versi-virgin",
    name: "Iris — Versicolor vs Virginica",
    shortLabel: "Iris (V vs V)",
    task: "classification",
    description:
      "Harder Iris split: Versicolor vs Virginica using petal length and width (Setosa removed).",
    source: "UCI / Fisher (1936), via scikit-learn",
    xLabel: "Petal length (cm)",
    yLabel: "Petal width (cm)",
    classLabels: ["Versicolor", "Virginica"],
  },
  {
    id: "land-price",
    name: "Land lot price",
    shortLabel: "Land price",
    task: "regression",
    description:
      "Predict a land price index from lot area (m²). Educational sample inspired by open size→price patterns.",
    source: "Educational open-style sample (bundled)",
    xLabel: "Lot area (m²)",
    yLabel: "Price index",
  },
  {
    id: "california-housing",
    name: "California housing value",
    shortLabel: "CA housing",
    task: "regression",
    description:
      "Predict median house value from median income (block-group sample of the California Housing dataset).",
    source: "StatLib / Pace & Barry, via scikit-learn",
    xLabel: "Median income",
    yLabel: "Median house value ($100k)",
  },
];

export function datasetsForTask(task: TaskType): DatasetMeta[] {
  return OPEN_DATASETS.filter((d) => d.task === task);
}
