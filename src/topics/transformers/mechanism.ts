import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Turn tokens into vectors (embeddings) and add positional info so the model knows word order.",
    "Pass the whole sequence through stacked blocks. Each block does multi-head self-attention, then a small feed-forward network on each position.",
    "Add residual (“skip”) connections and normalization so deep stacks stay trainable.",
    "Stack many blocks so representations get richer layer by layer.",
    "For text generation, mask future words so the model can only use what’s already been written.",
  ],
  characteristics: [
    "Looks at the whole sequence in parallel — much faster to train than step-by-step RNNs.",
    "The architecture behind GPT, BERT, and most modern language models.",
    "Needs lots of data and compute from scratch, but pretrained models transfer well.",
    "Positional encoding is why “dog bites man” ≠ “man bites dog.”",
  ],
  keyTerms: [
    {
      term: "Embedding",
      meaning: "A list of numbers representing a token so the model can do math with language.",
    },
    {
      term: "Positional encoding",
      meaning: "Extra signal that tells the model each token’s place in the sentence.",
    },
    {
      term: "Self-attention",
      meaning: "Attention where tokens in the same sequence look at each other.",
    },
    {
      term: "Feed-forward network",
      meaning: "A small MLP applied to each position after attention, refining the representation.",
    },
    {
      term: "Residual connection",
      meaning: "Add the block’s input back to its output — helps information and gradients flow through deep stacks.",
    },
    {
      term: "Layer normalization",
      meaning: "Rescales activations inside a layer to keep training stable.",
    },
  ],
};
