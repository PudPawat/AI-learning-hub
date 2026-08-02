import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Treat an image as a grid of pixels.",
    "Slide a small filter (like a 3×3 window) across the grid. At each spot, mix nearby pixels into one number — that’s convolution.",
    "Many filters run at once, each learning a different pattern (edges, textures, shapes).",
    "Pooling shrinks the maps (keep the strongest signals). Stacking these layers builds from edges → parts → whole objects.",
  ],
  characteristics: [
    "Shines on images and other grid data where neighbors matter.",
    "The same filter is reused everywhere, so the model stays smaller than a huge fully connected net.",
    "Built-in bias: “local patterns” and “a cat is still a cat if it shifts a bit.”",
    "Modern vision often mixes CNNs with Transformers.",
  ],
  keyTerms: [
    {
      term: "Filter / kernel",
      meaning: "A small grid of weights that detects one local pattern as it slides over the image.",
    },
    {
      term: "Convolution",
      meaning: "The sliding-window multiply-and-add that builds a feature map from the image.",
    },
    {
      term: "Feature map",
      meaning: "The output grid after applying one filter — “where did this pattern fire?”",
    },
    {
      term: "Pooling",
      meaning: "Downsizing a map (often take the max in a small window) to reduce size and noise.",
    },
    {
      term: "Stride",
      meaning: "How many pixels the filter jumps each move. Larger stride = smaller output.",
    },
    {
      term: "Hierarchy",
      meaning: "Early layers find simple edges; deeper layers combine them into richer concepts.",
    },
  ],
};
