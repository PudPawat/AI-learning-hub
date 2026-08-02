import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Ask a yes/no question about one feature (e.g. “Is age > 30?”) that best separates the labels.",
    "Split the data into two groups based on that answer, then ask another question in each group.",
    "Keep splitting until groups are mostly pure (one label) or you hit a depth/size limit.",
    "To predict, follow the questions from the top (root) down to a leaf — that leaf’s majority label is the answer.",
  ],
  characteristics: [
    "Very readable: you can explain the rules like a flowchart.",
    "If the tree grows too deep, it memorizes training quirks (overfitting).",
    "No need to scale features — splits only care about thresholds.",
    "A small change in data can produce a very different tree — that instability is why forests exist.",
  ],
  keyTerms: [
    {
      term: "Split",
      meaning: "A yes/no rule on one feature that divides data into two branches.",
    },
    {
      term: "Root / node / leaf",
      meaning: "Root = first question. Nodes = questions along the way. Leaves = final answer boxes.",
    },
    {
      term: "Impurity (Gini / entropy)",
      meaning: "How mixed the labels are in a group. Good splits make groups less mixed.",
    },
    {
      term: "Depth",
      meaning: "How many questions deep the tree goes. Deeper = more complex (and risk of overfitting).",
    },
    {
      term: "Overfitting",
      meaning: "Fitting the training data so tightly that the model fails on new, unseen examples.",
    },
    {
      term: "Pruning",
      meaning: "Cutting back parts of the tree to keep it simpler and more general.",
    },
  ],
};
