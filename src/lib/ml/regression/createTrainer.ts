import type { RegModelId, RegTrainer } from "./types";
import { createLinearTrainer, type LinearRegHyperparams } from "./trainers/linear";
import { createPolynomialTrainer, type PolyHyperparams } from "./trainers/polynomial";
import { createKnnRegTrainer, type KnnRegHyperparams } from "./trainers/knn";
import { createDecisionTreeRegTrainer, type TreeRegHyperparams } from "./trainers/decisionTree";
import { createRandomForestRegTrainer, type ForestRegHyperparams } from "./trainers/randomForest";
import { createGradientBoostingRegTrainer, type GbRegHyperparams } from "./trainers/gradientBoosting";
import { createMlpRegTrainer, type MlpRegHyperparams } from "./trainers/mlp";
import { DEFAULT_LINEAR } from "./trainers/linear";
import { DEFAULT_POLY } from "./trainers/polynomial";
import { DEFAULT_KNN_REG } from "./trainers/knn";
import { DEFAULT_TREE_REG } from "./trainers/decisionTree";
import { DEFAULT_FOREST_REG } from "./trainers/randomForest";
import { DEFAULT_GB_REG } from "./trainers/gradientBoosting";
import { DEFAULT_MLP_REG } from "./trainers/mlp";

export type RegHyperparamsByModel = {
  linear: LinearRegHyperparams;
  polynomial: PolyHyperparams;
  knn: KnnRegHyperparams;
  "decision-tree": TreeRegHyperparams;
  "random-forest": ForestRegHyperparams;
  "gradient-boosting": GbRegHyperparams;
  mlp: MlpRegHyperparams;
};

export const DEFAULT_REG_HYPERPARAMS: RegHyperparamsByModel = {
  linear: DEFAULT_LINEAR,
  polynomial: DEFAULT_POLY,
  knn: DEFAULT_KNN_REG,
  "decision-tree": DEFAULT_TREE_REG,
  "random-forest": DEFAULT_FOREST_REG,
  "gradient-boosting": DEFAULT_GB_REG,
  mlp: DEFAULT_MLP_REG,
};

export function createRegTrainer<M extends RegModelId>(
  model: M,
  hp: RegHyperparamsByModel[M],
): RegTrainer {
  switch (model) {
    case "linear":
      return createLinearTrainer(hp as LinearRegHyperparams);
    case "polynomial":
      return createPolynomialTrainer(hp as PolyHyperparams);
    case "knn":
      return createKnnRegTrainer(hp as KnnRegHyperparams);
    case "decision-tree":
      return createDecisionTreeRegTrainer(hp as TreeRegHyperparams);
    case "random-forest":
      return createRandomForestRegTrainer(hp as ForestRegHyperparams);
    case "gradient-boosting":
      return createGradientBoostingRegTrainer(hp as GbRegHyperparams);
    case "mlp":
      return createMlpRegTrainer(hp as MlpRegHyperparams);
    default:
      return createLinearTrainer(DEFAULT_LINEAR);
  }
}
