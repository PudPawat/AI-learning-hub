"use client";

import { motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const COLOR_A = "#60a5fa";
const COLOR_B = "#f472b6";

const PANEL_W = 160;
const PANEL_H = 160;
const PANEL_Y = 60;
const PANEL_XS = [40, 220, 400];
const QUERY_LOCAL_X = 0.48;

const TREES = [
  { splitX: 0.5, label: "Tree 1" },
  { splitX: 0.45, label: "Tree 2" },
  { splitX: 0.55, label: "Tree 3" },
];

const votes = TREES.map((t) => (t.splitX > QUERY_LOCAL_X ? "A" : "B"));
const countA = votes.filter((v) => v === "A").length;
const countB = votes.length - countA;
const winner = countA >= countB ? "A" : "B";

const LABELS = [
  "Random Forest trains many decision trees, each on a random bootstrap sample.",
  "Tree 1 learns its own split from its sample.",
  "Trees 2 and 3 see slightly different data, so they learn slightly different splits.",
  "A new query point (★) falls on different sides for different trees — they disagree.",
  `Majority vote combines them: ${countA} vs ${countB} → predict class ${winner}.`,
];

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1900);

  const showTree1 = step >= 1;
  const showTree23 = step >= 2;
  const showQuery = step >= 3;
  const showVote = step >= 4;

  return (
    <div>
      <VizFrame>
        {TREES.map((tree, i) => {
          const px = PANEL_XS[i];
          const reveal = i === 0 ? showTree1 : showTree23;
          return (
            <g key={i}>
              <rect
                x={px}
                y={PANEL_Y}
                width={PANEL_W}
                height={PANEL_H}
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.15)"
              />
              {reveal && (
                <>
                  <motion.rect
                    x={px}
                    y={PANEL_Y}
                    width={tree.splitX * PANEL_W}
                    height={PANEL_H}
                    fill={COLOR_A}
                    fillOpacity={0.18}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.rect
                    x={px + tree.splitX * PANEL_W}
                    y={PANEL_Y}
                    width={(1 - tree.splitX) * PANEL_W}
                    height={PANEL_H}
                    fill={COLOR_B}
                    fillOpacity={0.18}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.line
                    x1={px + tree.splitX * PANEL_W}
                    x2={px + tree.splitX * PANEL_W}
                    y1={PANEL_Y}
                    y2={PANEL_Y + PANEL_H}
                    stroke="#facc15"
                    strokeWidth={2}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                </>
              )}
              <text
                x={px + PANEL_W / 2}
                y={PANEL_Y - 10}
                textAnchor="middle"
                fill="white"
                fontSize={13}
              >
                {tree.label}
              </text>
              {showQuery && (
                <motion.text
                  x={px + QUERY_LOCAL_X * PANEL_W}
                  y={PANEL_Y + PANEL_H / 2 + 5}
                  textAnchor="middle"
                  fontSize={22}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, fill: votes[i] === "A" ? COLOR_A : COLOR_B }}
                  transition={{ duration: 0.5 }}
                >
                  ★
                </motion.text>
              )}
            </g>
          );
        })}

        {showVote && (
          <motion.text
            x={300}
            y={280}
            textAnchor="middle"
            fill="white"
            fontSize={16}
            initial={{ opacity: 0, y: 290 }}
            animate={{ opacity: 1, y: 280 }}
            transition={{ duration: 0.5 }}
          >
            Votes: A ×{countA} B ×{countB} → final prediction:{" "}
            <tspan fill={winner === "A" ? COLOR_A : COLOR_B} fontWeight="bold">
              {winner}
            </tspan>
          </motion.text>
        )}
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
