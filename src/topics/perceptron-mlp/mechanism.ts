import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "A single perceptron takes inputs, multiplies each by a weight, adds them up, then applies a simple on/off (or smooth) activation.",
    "One perceptron can only draw a straight decision boundary — puzzles like XOR need more.",
    "An MLP stacks layers of neurons. Each layer’s outputs feed the next, with nonlinear activations in between.",
    "Training uses backpropagation: measure the mistake, send blame backward through the layers, and nudge every weight a little.",
  ],
  characteristics: [
    "The basic idea behind almost all neural networks.",
    "With enough neurons and layers, it can approximate very complex patterns.",
    "Without nonlinear activations, stacking layers collapses into one boring linear map.",
    "Fully connected MLPs don’t “know” about image grids or word order — CNNs / RNNs / Transformers add that structure.",
  ],
  keyTerms: [
    {
      term: "Neuron / unit",
      meaning: "A tiny calculator: weighted sum of inputs → activation → output number.",
    },
    {
      term: "Weight",
      meaning: "How strongly one connection matters. Learning = adjusting weights.",
    },
    {
      term: "Activation",
      meaning: "A nonlinear function (like ReLU) after the sum — this is what lets networks learn curves.",
    },
    {
      term: "Layer",
      meaning: "A group of neurons at the same depth: input → hidden → … → output.",
    },
    {
      term: "MLP",
      meaning: "Multilayer Perceptron — a stack of fully connected layers.",
    },
    {
      term: "Backpropagation",
      meaning: "The algorithm that figures out how much each weight contributed to the error so we can fix it.",
    },
  ],
};
