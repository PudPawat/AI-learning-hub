import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Convert tokens into embeddings and add positional encodings, since attention alone has no built-in sense of order.",
    "Pass the sequence through stacked blocks, each containing multi-head self-attention followed by a feed-forward network.",
    "Wrap each of those two sub-layers with a residual connection and layer normalization to keep training stable.",
    "Stack many such blocks so representations get progressively richer at each layer.",
    "For generation (decoder-style models), mask future tokens so a prediction can only depend on past context.",
  ],
  characteristics: [
    "Processes the whole sequence in parallel — no step-by-step recurrence — which makes training much faster than RNNs.",
    "Residual connections and layer norm are what make it possible to train very deep stacks without the signal vanishing.",
    "Needs large amounts of data and compute to train from scratch, but pretrained models transfer extremely well.",
    "The backbone architecture behind nearly all modern large language models (GPT, BERT, and their descendants).",
    "Positional encoding is what lets it tell 'dog bites man' apart from 'man bites dog'.",
  ],
};
