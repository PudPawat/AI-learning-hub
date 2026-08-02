import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Imagine drawing a straight line through a scatter plot of data points (for example, hours studied vs. test score).",
    "The line makes a prediction for every point. We measure how wrong those predictions are — usually by squaring the distance from each point to the line.",
    "We adjust the line’s slope and height until those mistakes are as small as possible. That best-fit line is the model.",
    "To predict a new value, plug its x into the line equation and read off y.",
  ],
  characteristics: [
    "Easy to understand: the slope tells you “if x goes up by 1, how much does y change?”",
    "Only works well when the real pattern is roughly a straight line. Curves need other models.",
    "Oddball points far from the rest (outliers) can pull the line off course.",
    "A great first model to try before more complex ones.",
  ],
  keyTerms: [
    {
      term: "Feature (x)",
      meaning: "An input you already know — like hours studied or house size — used to predict something else.",
    },
    {
      term: "Target (y)",
      meaning: "The number you want to predict — like a test score or house price.",
    },
    {
      term: "Slope (weight)",
      meaning: "How steep the line is. It says how strongly the feature pushes the prediction up or down.",
    },
    {
      term: "Intercept (bias)",
      meaning: "Where the line sits when the feature is zero — the starting height of the prediction.",
    },
    {
      term: "Loss / error",
      meaning: "A score for “how wrong” the model is. Training tries to make this number smaller.",
    },
    {
      term: "Gradient descent",
      meaning: "A step-by-step way of nudging the slope and intercept in the direction that reduces error.",
    },
  ],
};
