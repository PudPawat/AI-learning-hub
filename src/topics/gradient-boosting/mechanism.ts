import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Start with a simple baseline prediction, such as the mean of the target.",
    "Compute the residual errors of the current model on the training data.",
    "Fit a new weak learner (usually a shallow tree) to predict those residuals.",
    "Add the new learner's predictions, scaled by a learning rate, to the running total.",
    "Repeat for many rounds — each new learner corrects the mistakes the ensemble has made so far.",
  ],
  characteristics: [
    "Often achieves top accuracy on structured/tabular data (e.g. XGBoost, LightGBM, CatBoost).",
    "Trains sequentially — each tree depends on the previous one — so it's slower and harder to parallelize than Random Forest.",
    "Sensitive to hyperparameters: learning rate, number of rounds, and tree depth all matter a lot.",
    "Prone to overfitting if run for too many rounds without regularization or early stopping.",
    "Learning rate trades off training speed against generalization — smaller is more robust but needs more rounds.",
  ],
};
