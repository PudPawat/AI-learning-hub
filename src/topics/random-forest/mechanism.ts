import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Build many decision trees, each on a slightly different random sample of the training data.",
    "When each tree picks a split, it only looks at a random subset of features — so trees don’t all look the same.",
    "For a new example, every tree votes. The majority (or the average, for numbers) is the final answer.",
    "The “wisdom of the crowd” cancels out mistakes that any single tree would make alone.",
  ],
  characteristics: [
    "Usually more accurate and less overfit than one deep tree.",
    "Works well on spreadsheet-style (tabular) data with little tuning.",
    "Harder to explain than a single tree because there are dozens or hundreds of them.",
    "A strong default choice for many real-world prediction problems.",
  ],
  keyTerms: [
    {
      term: "Ensemble",
      meaning: "A team of models whose answers are combined — often better than any one member.",
    },
    {
      term: "Bootstrap sample",
      meaning: "A random sample drawn with replacement — some rows repeat, some are left out.",
    },
    {
      term: "Bagging",
      meaning: "Train models on different bootstrap samples, then average or vote. Random Forest is bagging + extra randomness.",
    },
    {
      term: "Feature randomness",
      meaning: "At each split, only some features are allowed — this makes trees more diverse.",
    },
    {
      term: "Feature importance",
      meaning: "A score for how often/how much each feature helped the forest make good splits.",
    },
    {
      term: "Vote / average",
      meaning: "How the forest combines tree outputs: majority label, or mean for regression.",
    },
  ],
};
