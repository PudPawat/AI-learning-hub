import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Plot the two classes of points. Many lines could separate them.",
    "SVM looks for the separator with the widest empty strip (margin) between the classes.",
    "Only the points that sit on the edge of that strip matter — those are support vectors.",
    "If a straight line isn’t enough, a kernel maps the data so a straight separator works in a new space.",
  ],
  characteristics: [
    "Great when you have many features and not as many examples.",
    "At prediction time it only needs the support vectors, not every training point.",
    "Kernel and the C setting change how strict vs flexible the boundary is.",
    "Can be slow to train on very large datasets.",
  ],
  keyTerms: [
    {
      term: "Margin",
      meaning: "The empty gap between the decision boundary and the nearest points of either class. Wider is better.",
    },
    {
      term: "Support vector",
      meaning: "A training point that sits on (or defines) the margin. Only these points shape the boundary.",
    },
    {
      term: "Hyperplane",
      meaning: "A flat separator: a line in 2D, a plane in 3D, and so on in higher dimensions.",
    },
    {
      term: "Kernel",
      meaning: "A trick that lets SVM handle curved patterns by measuring similarity as if in a richer space.",
    },
    {
      term: "C (regularization)",
      meaning: "How much you allow points inside/across the margin. Large C = stricter fit to training data.",
    },
    {
      term: "Soft margin",
      meaning: "Allowing a few mistakes so the model doesn’t overfit noisy points.",
    },
  ],
};
