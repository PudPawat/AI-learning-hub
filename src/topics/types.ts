import type { ComponentType } from "react";

export type TopicCategory =
  | "classical-ml"
  | "deep-learning-nlp"
  | "reinforcement-learning";

export interface TopicMeta {
  slug: string;
  title: string;
  category: TopicCategory;
  order: number;
  summary: string;
}

export interface QuizQuestion {
  question: string;
  choices: string[];
  correctIndex: number;
}

export interface KeyTerm {
  term: string;
  /** Plain-language definition for beginners. */
  meaning: string;
}

export interface TopicMechanism {
  /** Ordered steps explaining the underlying algorithm, beyond what the animation shows. */
  howItWorks: string[];
  /** Practical traits, tips, and gotchas practitioners should know. */
  characteristics: string[];
  /** Glossary of jargon used on this topic, explained simply. */
  keyTerms?: KeyTerm[];
}

export interface TopicModule {
  meta: TopicMeta;
  /** Always present: the scripted animated explanation. */
  Visual: ComponentType;
  /** Always present: written mechanism walkthrough + practical characteristics/tips. */
  mechanism: TopicMechanism;
  /** Future: hands-on parameter tuning. Undefined = "coming soon". */
  Playground?: ComponentType;
  /** Future: comprehension check. Undefined = "coming soon". */
  quiz?: QuizQuestion[];
}

export const CATEGORY_LABEL: Record<TopicCategory, string> = {
  "classical-ml": "Classical Machine Learning",
  "deep-learning-nlp": "Deep Learning & NLP",
  "reinforcement-learning": "Reinforcement Learning",
};
