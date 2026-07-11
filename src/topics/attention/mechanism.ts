import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "For each token, compute three vectors — Query, Key, and Value — via learned linear projections.",
    "Compare the Query of the current token against the Keys of every token (dot product) to get relevance scores.",
    "Scale the scores and apply softmax so they turn into attention weights that sum to 1.",
    "Take a weighted sum of the Values using those attention weights — this becomes the token's new, context-aware representation.",
  ],
  characteristics: [
    "Lets every token directly access information from every other token, regardless of distance — unlike RNNs, which pass information step by step.",
    "Computation grows quadratically with sequence length, since every token attends to every other — a key scaling bottleneck.",
    "'Multi-head' attention runs several attention computations in parallel to capture different kinds of relationships at once.",
    "Attention weights are often visualized to interpret what the model is 'focusing on' for a given prediction.",
    "The core building block that the Transformer architecture is built around.",
  ],
};
