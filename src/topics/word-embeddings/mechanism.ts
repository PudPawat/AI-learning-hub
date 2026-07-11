import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Train on a huge text corpus with a simple prediction task: predict a word from its surrounding context (CBOW) or predict the context from a word (Skip-gram) — this is how Word2Vec works.",
    "GloVe instead factors a global word co-occurrence matrix built from the whole corpus.",
    "Either way, the model learns a dense vector per word as a byproduct of getting good at that prediction task.",
    "Words that tend to appear in similar contexts end up with similar vectors.",
  ],
  characteristics: [
    "Turns words into fixed-size dense vectors, replacing sparse one-hot representations.",
    "Captures semantic relationships geometrically — similarity becomes closeness, analogies become vector arithmetic.",
    "Each word gets exactly one vector regardless of context, so it can't distinguish 'bank' (river) from 'bank' (money) — a limitation later solved by contextual embeddings like BERT.",
    "Pretrained embeddings (Word2Vec, GloVe) can be reused across many downstream NLP tasks without retraining from scratch.",
    "Embedding dimensionality is a tunable hyperparameter — typically 50 to 300 for these classic methods.",
  ],
};
