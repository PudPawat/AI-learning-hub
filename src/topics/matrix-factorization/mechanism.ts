import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "Build a big table of users × items (movies, products…) with known ratings — most cells are empty.",
    "Break that table into two thinner tables: one for users and one for items, each with a few hidden “taste” numbers.",
    "Learn those numbers so multiplying the two tables roughly rebuilds the known ratings.",
    "Fill a missing rating by combining that user’s taste vector with that item’s vector (a dot product).",
  ],
  characteristics: [
    "Classic idea behind “people like you also liked…” recommenders.",
    "Discovers hidden tastes (like “loves sci-fi”) without you naming them.",
    "Brand-new users or items with no ratings are hard (cold start).",
    "Often combined today with other signals (content, deep learning).",
  ],
  keyTerms: [
    {
      term: "Rating matrix",
      meaning: "A table: rows = users, columns = items, cells = scores. Many cells are missing.",
    },
    {
      term: "Factorization",
      meaning: "Splitting one big matrix into two smaller ones whose product approximates the original.",
    },
    {
      term: "Latent factor",
      meaning: "A hidden taste dimension the model invents — e.g. “action-loving” — not labeled by humans.",
    },
    {
      term: "Dot product",
      meaning: "Combine two vectors into one number by multiplying matching slots and adding — used as the predicted rating.",
    },
    {
      term: "Collaborative filtering",
      meaning: "Recommend based on patterns across many users’ ratings, not on item descriptions alone.",
    },
    {
      term: "Cold start",
      meaning: "The problem of recommending for a new user/item with little or no history.",
    },
  ],
};
