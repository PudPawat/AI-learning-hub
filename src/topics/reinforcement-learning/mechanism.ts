import type { TopicMechanism } from "@/topics/types";

export const mechanism: TopicMechanism = {
  howItWorks: [
    "The agent (our robot) is in an environment (a 2D grid). At each step it picks an action: up, right, down, or left.",
    "The environment replies with a new position and a reward — small penalties for each step, a bump penalty for walls, and a big bonus for reaching the goal.",
    "Q-learning stores a table Q(state, action) ≈ “how good is this move from here?” After each step it updates: Q ← Q + α · (reward + γ · maxQ(next) − Q).",
    "ε-greedy exploration: with probability ε the robot tries a random action; otherwise it picks the best Q-value so far. Over time ε can stay fixed or you can lower it.",
    "After enough episodes, greedy actions (always pick max Q) form a path from start to goal that avoids walls.",
  ],
  characteristics: [
    "Learns from rewards, not labeled examples — classic trial-and-error learning.",
    "Tabular Q-learning works well when states and actions are discrete and not too many (like a small grid).",
    "Needs exploration: if ε = 0 from the start, the robot may never discover the goal.",
    "Credit assignment takes time: early random walks look silly before a clear policy emerges.",
    "Deep RL (DQN, PPO, etc.) replaces the Q-table with a neural net for huge state spaces — same idea, bigger scale.",
  ],
  keyTerms: [
    {
      term: "Agent",
      meaning: "The learner that chooses actions — here, the 2D robot.",
    },
    {
      term: "Environment",
      meaning: "The world the agent acts in — the grid, walls, and goal.",
    },
    {
      term: "Reward",
      meaning: "A number telling the agent if the last action was helpful or not.",
    },
    {
      term: "Policy",
      meaning: "The strategy for picking actions — often “choose the action with highest Q”.",
    },
    {
      term: "Q-value",
      meaning: "Estimated future reward for taking an action in a state.",
    },
    {
      term: "α (alpha)",
      meaning: "Learning rate — how hard each new experience overwrites the old Q-value.",
    },
    {
      term: "γ (gamma)",
      meaning: "Discount factor — how much the agent cares about future rewards vs. immediate ones.",
    },
    {
      term: "ε (epsilon)",
      meaning: "Exploration rate — chance of trying a random action instead of the current best.",
    },
    {
      term: "Episode",
      meaning: "One attempt from start until the goal (or a step limit).",
    },
  ],
};
