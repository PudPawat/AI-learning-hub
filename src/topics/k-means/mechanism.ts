import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Pick k — how many groups you want — and place k centroids (group centers), often randomly at first.",
    "Assign every point to the nearest centroid (that becomes its temporary cluster).",
    "Move each centroid to the average position of the points assigned to it.",
    "Repeat assign → move until the groups stop changing. You’ve discovered clusters.",
  ],
  characteristics: [
    "Simple and fast — a classic first clustering algorithm.",
    "Works best when clusters are blob-shaped and similar in size.",
    "Bad starting centroids or a wrong k can give poor groups — try a few runs.",
    "Every point must join a cluster, so outliers can drag centers around.",
  ],
  keyTerms: [
    {
      term: "Cluster",
      meaning: "A group of points that are similar / close to each other.",
    },
    {
      term: "Centroid",
      meaning: "The center of a cluster — usually the average of its points.",
    },
    {
      term: "k",
      meaning: "How many clusters you ask for. You choose this ahead of time.",
    },
    {
      term: "Assignment step",
      meaning: "Give each point to the closest centroid.",
    },
    {
      term: "Update step",
      meaning: "Recalculate each centroid as the mean of its assigned points.",
    },
    {
      term: "Convergence",
      meaning: "Stopping when assignments (or centroids) no longer change meaningfully.",
    },
  ],
};
