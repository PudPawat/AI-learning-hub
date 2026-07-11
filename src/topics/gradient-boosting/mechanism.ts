import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Start with a simple guess (often the average of the target).",
    "See where that guess is wrong — those leftover mistakes are called residuals.",
    "Train a small, weak model (often a shallow tree) that tries to predict those residuals.",
    "Add a fraction of that new model’s fixes to the running total (the learning rate controls the fraction).",
    "Repeat: each new model focuses on whatever errors are still left.",
  ],
  characteristics: [
    "Often wins accuracy contests on tabular data (think XGBoost / LightGBM).",
    "Trees are added one after another, so training is more sequential than Random Forest.",
    "Needs careful settings: too many rounds or too high a learning rate → overfitting.",
    "Small learning rate + more rounds usually generalizes better than rushing.",
  ],
  keyTerms: [
    {
      term: "Residual",
      meaning: "The leftover error: true value minus what the model currently predicts.",
    },
    {
      term: "Weak learner",
      meaning: "A simple model that is only a little better than chance — useful when many are combined.",
    },
    {
      term: "Boosting",
      meaning: "Build models in sequence, each one fixing mistakes of the ones before it.",
    },
    {
      term: "Learning rate",
      meaning: "How strongly each new model is allowed to correct the total. Smaller = gentler steps.",
    },
    {
      term: "Round / iteration",
      meaning: "One cycle of “find residuals → fit a new weak model → add it.”",
    },
    {
      term: "Early stopping",
      meaning: "Stop adding rounds when validation error stops improving, to avoid overfitting.",
    },
  ],
};
