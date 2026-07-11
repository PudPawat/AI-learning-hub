import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Compute a linear score z = w·x + b, just like linear regression.",
    "Pass z through the sigmoid function to squash it into a probability between 0 and 1.",
    "Use a threshold (commonly 0.5) on that probability to decide the predicted class.",
    "Train by minimizing log loss (cross-entropy) instead of squared error, via gradient descent.",
  ],
  characteristics: [
    "Despite the name, it's a classification algorithm, not a regression one.",
    "Outputs calibrated probabilities, not just hard class labels.",
    "Assumes a linear decision boundary between classes in feature space.",
    "A fast, interpretable baseline for binary classification problems.",
    "L1/L2 regularization is commonly added to prevent overfitting.",
    "Extends to more than two classes via softmax (multinomial logistic regression).",
  ],
};
