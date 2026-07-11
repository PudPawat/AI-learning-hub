import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Keep all the training examples in memory — there is almost no “learning” step beforehand.",
    "When a new point arrives, measure how far it is from every stored example.",
    "Find the k closest neighbors (k is a number you choose, like 3 or 5).",
    "Let those neighbors vote: the most common label wins. For numbers, average their values instead.",
  ],
  characteristics: [
    "Idea is very intuitive: “you are whatever your nearest neighbors are.”",
    "Prediction can be slow on big datasets because it compares against everyone.",
    "Always scale features first (so “age” and “income” are on similar ranges), or distance gets misleading.",
    "Small k follows noise; large k smooths too much. Try a few values.",
  ],
  keyTerms: [
    {
      term: "Neighbor",
      meaning: "A training example that is close to your new point in feature space.",
    },
    {
      term: "k",
      meaning: "How many neighbors you ask. k = 3 means look at the 3 closest points.",
    },
    {
      term: "Distance",
      meaning: "How far two points are. Common choice: straight-line (Euclidean) distance.",
    },
    {
      term: "Majority vote",
      meaning: "Whatever label appears most often among the k neighbors becomes the prediction.",
    },
    {
      term: "Lazy learner",
      meaning: "A model that does little work until prediction time — k-NN just stores the data.",
    },
    {
      term: "Feature scaling",
      meaning: "Rescaling inputs to similar ranges so one feature doesn’t dominate distance.",
    },
  ],
};
