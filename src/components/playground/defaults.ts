import type { HyperparamsByModel } from "@/lib/ml/classification/createTrainer";
import { DEFAULT_LOGISTIC } from "@/lib/ml/classification/trainers/logistic";
import { DEFAULT_KNN } from "@/lib/ml/classification/trainers/knn";
import { DEFAULT_TREE } from "@/lib/ml/classification/trainers/decisionTree";
import { DEFAULT_FOREST } from "@/lib/ml/classification/trainers/randomForest";
import { DEFAULT_NB } from "@/lib/ml/classification/trainers/naiveBayes";
import { DEFAULT_SVM } from "@/lib/ml/classification/trainers/svm";
import { DEFAULT_MLP } from "@/lib/ml/classification/trainers/mlp";

export const DEFAULT_HYPERPARAMS: HyperparamsByModel = {
  logistic: DEFAULT_LOGISTIC,
  knn: DEFAULT_KNN,
  "decision-tree": DEFAULT_TREE,
  "random-forest": DEFAULT_FOREST,
  "naive-bayes": DEFAULT_NB,
  svm: DEFAULT_SVM,
  mlp: DEFAULT_MLP,
};

export const MODEL_BLURBS: Record<string, string> = {
  logistic:
    "Watch a straight-ish soft boundary form as gradient descent lowers log loss. Best on Blobs.",
  knn: "No weights to learn — Start paints the neighbor-vote map. Try changing k on XOR.",
  "decision-tree":
    "Depth grows tick by tick. Axis-aligned regions appear; deep trees can overfit Spiral.",
  "random-forest":
    "Trees join the vote one by one. Soft pink/blue shows how sure the ensemble is.",
  "naive-bayes":
    "Class Gaussians update as more points are seen. Smooth blob-like boundaries.",
  svm: "Linear soft-margin hinge loss. Wide margin on Blobs; struggles on Circles/XOR — switch to MLP.",
  mlp: "Pick Perceptron (line) or MLP (curves). Spiral and XOR need the multilayer net.",
};
