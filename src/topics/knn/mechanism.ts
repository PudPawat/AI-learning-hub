import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Store all the training data — there's no explicit training step (a \"lazy learner\").",
    "For a new point, compute its distance (commonly Euclidean) to every training point.",
    "Pick the k closest neighbors.",
    "Classify by majority vote among those neighbors (or average their values for regression).",
  ],
  characteristics: [
    "No training phase, but prediction is slow since it scans the whole dataset every time.",
    "Very sensitive to feature scaling — always normalize or standardize features first.",
    "The choice of k matters: small k overfits to noise, large k underfits and smooths the boundary too much.",
    "Suffers from the 'curse of dimensionality' — distances become less meaningful in high-dimensional spaces.",
    "The distance metric (Euclidean, Manhattan, cosine, ...) changes what 'close' means and affects results.",
    "Simple and intuitive, but doesn't scale well to large datasets without approximate nearest-neighbor tricks.",
  ],
};
