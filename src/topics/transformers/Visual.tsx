"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const BLOCKS = [
  "Input Embedding",
  "Positional Encoding",
  "Multi-Head Attention",
  "Add & Norm",
  "Feed Forward",
  "Add & Norm → Output",
];

const LABELS = [
  "Tokens are converted into embedding vectors.",
  "Positional encoding injects information about word order.",
  "Multi-head attention lets every token exchange context with every other token.",
  "A residual connection + normalization stabilizes training.",
  "A feed-forward network transforms each position independently.",
  "One more Add & Norm, then the output flows to the next layer (or the final prediction).",
];

const BOX_W = 300;
const BOX_X = 150;
const BOX_H = 40;
const GAP = 18;
const TOP = 30;
const blockY = (i: number) => TOP + i * (BOX_H + GAP);

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(BLOCKS.length, 1700);

  return (
    <div>
      <VizFrame>
        {BLOCKS.map((_, i) =>
          i < BLOCKS.length - 1 ? (
            <line
              key={`arrow-${i}`}
              x1={300}
              y1={blockY(i) + BOX_H}
              x2={300}
              y2={blockY(i + 1)}
              stroke="rgba(255,255,255,0.3)"
              strokeWidth={2}
              markerEnd="url(#arrowhead)"
            />
          ) : null,
        )}
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="rgba(255,255,255,0.4)" />
          </marker>
        </defs>

        {BLOCKS.map((label, i) => (
          <g key={label}>
            <rect
              x={BOX_X}
              y={blockY(i)}
              width={BOX_W}
              height={BOX_H}
              rx={8}
              fill="rgba(255,255,255,0.06)"
              stroke={i === step ? "#34d399" : "rgba(255,255,255,0.2)"}
              strokeWidth={i === step ? 2.5 : 1}
            />
            <text
              x={300}
              y={blockY(i) + BOX_H / 2 + 5}
              textAnchor="middle"
              fontSize={14}
              fill={i === step ? "#34d399" : "white"}
            >
              {label}
            </text>
          </g>
        ))}

        <AnimatePresence mode="sync">
          <motion.circle
            key={step}
            cx={300}
            cy={blockY(step) + BOX_H / 2}
            r={7}
            fill="#facc15"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>
      </VizFrame>
      <StepControls
        step={step}
        steps={BLOCKS.length}
        playing={playing}
        labels={LABELS}
        onToggle={toggle}
        onReplay={replay}
        onGoTo={goTo}
      />
    </div>
  );
}
