import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Shift the cloud of points so its center sits at the origin (subtract the average of each feature).",
    "Find the direction where the cloud stretches the most — that is principal component 1 (PC1).",
    "Find the next most stretched direction that is at a right angle to PC1 — that is PC2, and so on.",
    "Project points onto just the top few directions to shrink many features down to a few numbers while keeping most of the shape.",
  ],
  characteristics: [
    "Needs no labels — it only looks at the shape of the data.",
    "Useful for plotting high-dimensional data in 2D, or as a cleanup step before another model.",
    "Only captures straight-line patterns of variation; swirly structure needs other tools.",
    "Scale features first, or a big-range feature will dominate the “stretch.”",
  ],
  keyTerms: [
    {
      term: "Dimension",
      meaning: "One feature axis. 100 features = 100-dimensional data — hard to picture, so we compress.",
    },
    {
      term: "Variance",
      meaning: "How spread out the data is along a direction. PCA keeps the high-variance directions.",
    },
    {
      term: "Principal component (PC)",
      meaning: "A direction through the data ordered by how much spread it explains (PC1 explains the most).",
    },
    {
      term: "Projection",
      meaning: "Dropping points onto a line or plane — like casting a shadow to reduce dimensions.",
    },
    {
      term: "Centering",
      meaning: "Subtracting the mean so the cloud is centered at zero before finding directions.",
    },
    {
      term: "Unsupervised",
      meaning: "Learning structure without answer labels — clustering and PCA are unsupervised.",
    },
  ],
};
