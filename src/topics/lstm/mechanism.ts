import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Keep a cell state — think of it as a memory highway that can carry information across many steps.",
    "Forget gate: decide what old memory to drop (close to 0 = forget, close to 1 = keep).",
    "Input gate: decide what new information from this step to write into memory.",
    "Output gate: decide what parts of memory to show as the hidden state for this step’s prediction.",
  ],
  characteristics: [
    "Remembers farther back than a plain RNN — fewer vanishing-gradient issues.",
    "Was the go-to for NLP sequences before Transformers took over.",
    "Heavier and slower than a plain RNN; GRU is a lighter cousin.",
    "Still useful when data arrives as a stream and you can’t look at the whole sequence at once.",
  ],
  keyTerms: [
    {
      term: "Cell state",
      meaning: "LSTM’s long-term memory lane that runs through time with only light changes.",
    },
    {
      term: "Gate",
      meaning: "A learned valve (0 to 1) that controls how much information flows through.",
    },
    {
      term: "Forget gate",
      meaning: "Controls what to erase from the previous cell state.",
    },
    {
      term: "Input gate",
      meaning: "Controls what new content to add into the cell state.",
    },
    {
      term: "Output gate",
      meaning: "Controls what from the cell state becomes the hidden output right now.",
    },
    {
      term: "LSTM",
      meaning: "Long Short-Term Memory — a gated RNN cell designed to keep useful info longer.",
    },
  ],
};
