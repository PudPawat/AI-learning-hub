import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Assume a linear relationship between inputs and output: y = w·x + b.",
    "Define a loss function — typically Mean Squared Error — that measures how far predictions are from actual values.",
    "Use gradient descent (or a closed-form solution like the Normal Equation) to find the w, b that minimize that loss.",
    "Iteratively nudge w and b in the direction that reduces the loss until the fit converges.",
  ],
  characteristics: [
    "Fast to train and easy to interpret — each coefficient shows how much a feature moves the prediction.",
    "Assumes the relationship is linear; it underfits strongly non-linear patterns.",
    "Sensitive to outliers, since squared error penalizes large deviations heavily.",
    "Scaling features helps gradient descent converge faster and more reliably.",
    "Correlated features (multicollinearity) can make coefficients unstable and hard to interpret.",
    "A great first baseline before reaching for something more complex.",
  ],
};
