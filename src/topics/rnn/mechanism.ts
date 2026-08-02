import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Read the sequence one item at a time (one word, one time step).",
    "At each step, combine the new input with a memory vector from the previous step (the hidden state).",
    "Update that memory and optionally make a prediction for this step.",
    "The same cell is reused at every step — that’s the “recurrent” part — so order matters.",
  ],
  characteristics: [
    "Natural for text, speech, and time series.",
    "Plain RNNs forget far-away info — gradients shrink or blow up over long sequences.",
    "LSTM / GRU add gates to remember longer.",
    "Must run step-by-step, so they’re harder to parallelize than Transformers.",
  ],
  keyTerms: [
    {
      term: "Sequence",
      meaning: "Data with order: words in a sentence, prices over time, frames in a clip.",
    },
    {
      term: "Time step",
      meaning: "One position in the sequence (the 1st word, 2nd word, …).",
    },
    {
      term: "Hidden state",
      meaning: "The model’s short summary of “what I’ve seen so far,” passed to the next step.",
    },
    {
      term: "Recurrent",
      meaning: "The same computation loops over time, feeding its own previous output back in.",
    },
    {
      term: "Unrolling",
      meaning: "Drawing the loop as a chain of copies — one box per time step — for training.",
    },
    {
      term: "Vanishing gradient",
      meaning: "When training signals shrink to near zero across many steps, so early words stop learning.",
    },
  ],
};
