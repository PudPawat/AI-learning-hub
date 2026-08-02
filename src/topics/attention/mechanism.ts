import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "For each word, create three views of it: a Query (“what am I looking for?”), Keys (“what do I contain?”), and Values (“what info can I share?”).",
    "Compare this word’s Query to every word’s Key to get relevance scores — who should I listen to?",
    "Turn those scores into weights that add up to 1 (softmax) — thicker attention = more focus.",
    "Mix everyone’s Values using those weights. The result is a new representation of the word that includes useful context.",
  ],
  characteristics: [
    "Any word can look directly at any other word — no waiting for information to hop step by step like in an RNN.",
    "Cost grows quickly as sentences get longer (every word looks at every word).",
    "Multi-head attention runs several “focus patterns” in parallel (grammar, meaning, …).",
    "This is the core idea inside Transformers and modern LLMs.",
  ],
  keyTerms: [
    {
      term: "Token",
      meaning: "A chunk of text the model reads — often a word or sub-word piece.",
    },
    {
      term: "Query (Q)",
      meaning: "“What am I searching for right now?” — used to score other tokens.",
    },
    {
      term: "Key (K)",
      meaning: "“How should others find me?” — matched against Queries.",
    },
    {
      term: "Value (V)",
      meaning: "“What content do I contribute if someone attends to me?”",
    },
    {
      term: "Attention weight",
      meaning: "How much focus one token puts on another (higher = more influence).",
    },
    {
      term: "Softmax",
      meaning: "Turns raw scores into positive weights that sum to 1 — like percentages of attention.",
    },
  ],
};
