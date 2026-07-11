import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Train on lots of text with a simple game: guess a word from its neighbors (or neighbors from a word) — that’s Word2Vec-style learning.",
    "GloVe instead studies a big table of “how often does word A appear near word B?” across the whole corpus.",
    "As a side effect, each word gets a dense vector of numbers (the embedding).",
    "Words used in similar contexts end up with similar vectors — meaning becomes geometry.",
  ],
  characteristics: [
    "Replaces huge sparse one-hot vectors with compact meaningful ones.",
    "Similar words cluster; analogies can look like vector arithmetic (king − man + woman ≈ queen).",
    "Classic Word2Vec/GloVe give one vector per word — they can’t tell river “bank” from money “bank.” Later models (BERT) fix that with context.",
    "You can download pretrained embeddings and reuse them on many tasks.",
  ],
  keyTerms: [
    {
      term: "Embedding",
      meaning: "A fixed-length list of numbers that stands for a word’s meaning in vector space.",
    },
    {
      term: "Vector space",
      meaning: "A map where closeness means similarity — nearby points ≈ related words.",
    },
    {
      term: "Context window",
      meaning: "The neighboring words around a target word used during training.",
    },
    {
      term: "Word2Vec",
      meaning: "A family of models (Skip-gram / CBOW) that learn embeddings by predicting context.",
    },
    {
      term: "GloVe",
      meaning: "An embedding method based on global word co-occurrence statistics.",
    },
    {
      term: "One-hot",
      meaning: "A naïve encoding: one giant vector with a single 1 for that word and 0s elsewhere — no notion of similarity.",
    },
  ],
};
