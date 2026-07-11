import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "First note how common each class is overall (the prior) — e.g. “30% of emails are spam.”",
    "For each word or feature, look up how often it shows up in spam vs not-spam (the likelihood).",
    "Pretend features don’t affect each other (“naive”), and multiply prior × all those likelihoods for each class.",
    "Choose the class with the higher score. That’s the prediction.",
  ],
  characteristics: [
    "Extremely fast — mostly counting how often things appear.",
    "Surprisingly good for text (spam filters) even though the independence assumption is unrealistic.",
    "If two features always move together, the model overcounts that signal.",
    "Use smoothing so a never-seen word doesn’t wipe the whole score to zero.",
  ],
  keyTerms: [
    {
      term: "Prior",
      meaning: "Your starting belief: how common a class is before looking at this particular example.",
    },
    {
      term: "Likelihood P(feature | class)",
      meaning: "“If this really is spam, how often do we see this word?” — chance of the evidence given the class.",
    },
    {
      term: "Posterior",
      meaning: "Updated belief after seeing the features: how likely the class is now.",
    },
    {
      term: "Naive assumption",
      meaning: "Pretend features are independent given the class so we can multiply probabilities easily.",
    },
    {
      term: "Bayes’ rule",
      meaning: "A formula that flips “chance of evidence given class” into “chance of class given evidence.”",
    },
    {
      term: "Smoothing",
      meaning: "Add a little count to rare/unseen features so probabilities never become exactly zero.",
    },
  ],
};
