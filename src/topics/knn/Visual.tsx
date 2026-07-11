"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";
import { POINTS } from "./data";

const NEIGHBOR_INDICES = new Set([3, 6, 8]);
const QUERY = { x: 5.2, y: 5.6 };
const NEIGHBOR_RADIUS = 70;

const LABELS = [
  "Here's a labeled dataset (blue = A, pink = B) and a new query point (gray).",
  "Expand a circle outward from the query point...",
  "...until it catches the k = 3 nearest neighbors (highlighted).",
  "Take a majority vote among the neighbors: 2 pink vs 1 blue.",
  "The query point is classified as pink (class B).",
];

const X_MIN = 150,
  X_MAX = 450,
  Y_MIN = 40,
  Y_MAX = 340;
const SCALE = 30;

const sx = (x: number) => X_MIN + x * SCALE;
const sy = (y: number) => Y_MAX - y * SCALE;

const COLORS: Record<"A" | "B", string> = { A: "#60a5fa", B: "#f472b6" };

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1900);

  const radius = step >= 1 ? NEIGHBOR_RADIUS : 0;
  const showNeighbors = step >= 2;
  const showVote = step >= 3;
  const classified = step >= 4;

  return (
    <div>
      <VizFrame>
        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <circle
              cx={sx(QUERY.x)}
              cy={sy(QUERY.y)}
              r={radius}
              fill="rgba(52,211,153,0.08)"
              stroke="rgba(52,211,153,0.5)"
              strokeDasharray="4 4"
            />

            {POINTS.map((p, i) => (
              <circle
                key={i}
                cx={sx(p.x)}
                cy={sy(p.y)}
                r={showNeighbors && NEIGHBOR_INDICES.has(i) ? 8 : 5.5}
                fill={COLORS[p.cls]}
                stroke={showNeighbors && NEIGHBOR_INDICES.has(i) ? "#facc15" : "none"}
                strokeWidth={2.5}
              />
            ))}

            <circle
              cx={sx(QUERY.x)}
              cy={sy(QUERY.y)}
              r={7}
              stroke="white"
              strokeWidth={2}
              fill={classified ? COLORS.B : "#9ca3af"}
            />

            {showVote && (
              <text x={X_MIN + 6} y={Y_MIN + 16} fill="white" fontSize={14}>
                Vote: A ×1, B ×2 → predict B
              </text>
            )}
          </motion.g>
        </AnimatePresence>
      </VizFrame>
      <StepControls
        step={step}
        steps={LABELS.length}
        playing={playing}
        labels={LABELS}
        onToggle={toggle}
        onReplay={replay}
        onGoTo={goTo}
      />
    </div>
  );
}
