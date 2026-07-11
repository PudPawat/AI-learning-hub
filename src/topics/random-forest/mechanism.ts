import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Train many decision trees, each on a bootstrap sample (a random sample with replacement) of the training data.",
    "At each split, only consider a random subset of features — this adds diversity between trees.",
    "Aggregate all the trees' predictions by majority vote (classification) or averaging (regression).",
  ],
  characteristics: [
    "Reduces overfitting compared to a single decision tree by averaging out each tree's noise.",
    "Handles high-dimensional data well and rarely needs much tuning to get decent results.",
    "Provides a built-in feature importance ranking as a side effect of training.",
    "Loses some interpretability versus a single tree — it's an ensemble, closer to a black box.",
    "Slower to train and predict than one tree, but each tree trains independently, so it's easy to parallelize.",
    "A strong, reliable default choice for most tabular data problems.",
  ],
};
