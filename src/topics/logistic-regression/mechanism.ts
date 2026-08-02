import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Start like linear regression: turn the inputs into one score (a weighted sum).",
    "Push that score through a sigmoid curve so it becomes a probability between 0 and 1 (for example, “70% chance of spam”).",
    "Pick a cutoff — often 0.5 — to turn the probability into a yes/no answer.",
    "During training, adjust the weights so correct classes get higher probability and wrong ones get lower.",
  ],
  characteristics: [
    "Name is confusing: it is used for classification (choosing a label), not for predicting any number.",
    "You get a probability, not only a hard yes/no — useful when you care about confidence.",
    "The boundary between classes is a straight line (or flat plane). Curvy boundaries need other models.",
    "Fast and simple — a classic starter for “is this A or B?” problems.",
  ],
  keyTerms: [
    {
      term: "Classification",
      meaning: "Predicting a category or label (spam/not spam, cat/dog) instead of a continuous number.",
    },
    {
      term: "Probability",
      meaning: "A number from 0 to 1 meaning “how likely.” 0.9 means the model is quite sure.",
    },
    {
      term: "Sigmoid",
      meaning: "An S-shaped curve that squeezes any score into a probability between 0 and 1.",
    },
    {
      term: "Decision boundary",
      meaning: "The dividing line in feature space: on one side predict class A, on the other side class B.",
    },
    {
      term: "Threshold",
      meaning: "The cutoff probability (often 0.5) used to turn “maybe” into a final class choice.",
    },
    {
      term: "Log loss (cross-entropy)",
      meaning: "The training error for probabilities: strongly penalizes being confidently wrong.",
    },
  ],
};
