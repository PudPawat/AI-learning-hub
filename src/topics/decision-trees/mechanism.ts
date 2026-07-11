import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "At each node, try every feature and threshold, and pick the split that best separates the classes (using Gini impurity or information gain/entropy).",
    "Recursively repeat the same splitting process on each child node.",
    "Stop when a stopping criterion is met — max depth, a minimum samples-per-leaf, or a pure node.",
    "Predict using the majority class (or average value) of the leaf a new point falls into.",
  ],
  characteristics: [
    "Highly interpretable — you can literally read off the decision rules.",
    "Prone to overfitting if grown too deep; it can end up memorizing the training data.",
    "No need for feature scaling, since splits are threshold-based rather than distance-based.",
    "Naturally handles both numerical and categorical features.",
    "Unstable: a small change in the training data can produce a very different tree.",
    "Pruning or limiting max depth is the standard way to control overfitting.",
  ],
};
