import type { ModelId, Trainer } from "./types";
import { createLogisticTrainer, type LogisticHyperparams } from "./trainers/logistic";
import { createKnnTrainer, type KnnHyperparams } from "./trainers/knn";
import { createDecisionTreeTrainer, type TreeHyperparams } from "./trainers/decisionTree";
import { createRandomForestTrainer, type ForestHyperparams } from "./trainers/randomForest";
import { createNaiveBayesTrainer, type NbHyperparams } from "./trainers/naiveBayes";
import { createSvmTrainer, type SvmHyperparams } from "./trainers/svm";
import { createMlpTrainer, type MlpHyperparams } from "./trainers/mlp";

export type HyperparamsByModel = {
  logistic: LogisticHyperparams;
  knn: KnnHyperparams;
  "decision-tree": TreeHyperparams;
  "random-forest": ForestHyperparams;
  "naive-bayes": NbHyperparams;
  svm: SvmHyperparams;
  mlp: MlpHyperparams;
};

export function createTrainer<M extends ModelId>(model: M, hp: HyperparamsByModel[M]): Trainer {
  switch (model) {
    case "logistic":
      return createLogisticTrainer(hp as LogisticHyperparams);
    case "knn":
      return createKnnTrainer(hp as KnnHyperparams);
    case "decision-tree":
      return createDecisionTreeTrainer(hp as TreeHyperparams);
    case "random-forest":
      return createRandomForestTrainer(hp as ForestHyperparams);
    case "naive-bayes":
      return createNaiveBayesTrainer(hp as NbHyperparams);
    case "svm":
      return createSvmTrainer(hp as SvmHyperparams);
    case "mlp":
      return createMlpTrainer(hp as MlpHyperparams);
    default:
      return createLogisticTrainer(hp as LogisticHyperparams);
  }
}
