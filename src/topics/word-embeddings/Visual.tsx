"use client";

import { motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const WORDS = {
  man: { x: 2, y: 3 },
  king: { x: 2.6, y: 6 },
  woman: { x: 6, y: 3 },
  queen: { x: 6.5, y: 6.1 },
  apple: { x: 8.2, y: 1 },
  orange: { x: 8.8, y: 1.4 },
  banana: { x: 9.2, y: 0.6 },
};

const COMPUTED = {
  x: WORDS.woman.x + (WORDS.king.x - WORDS.man.x),
  y: WORDS.woman.y + (WORDS.king.y - WORDS.man.y),
};

const LABELS = [
  "Word embeddings place semantically similar words near each other — notice the fruit words clustering apart from the royalty/gender words.",
  "The vector from \"man\" to \"king\" captures a direction: roughly, 'add royalty'.",
  "Apply that same direction, starting at \"woman\"...",
  "...and you land almost exactly where \"queen\" already sits in the space.",
  "king − man + woman ≈ queen. Relationships between words become directions you can add and subtract.",
];

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const DATA_MAX = 10;
const sx = (x: number) => X_MIN + (x / DATA_MAX) * (X_MAX - X_MIN);
const sy = (y: number) => Y_MAX - (y / DATA_MAX) * (Y_MAX - Y_MIN);

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1900);

  const showArrow1 = step >= 1;
  const showArrow2 = step >= 2;
  const showResult = step >= 3;

  return (
    <div>
      <VizFrame>
        <defs>
          <marker id="we-arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#facc15" />
          </marker>
        </defs>

        {(["apple", "orange", "banana"] as const).map((w) => (
          <g key={w}>
            <circle cx={sx(WORDS[w].x)} cy={sy(WORDS[w].y)} r={5} fill="rgba(255,255,255,0.35)" />
            <text x={sx(WORDS[w].x) + 8} y={sy(WORDS[w].y) + 4} fontSize={12} fill="rgba(255,255,255,0.45)">
              {w}
            </text>
          </g>
        ))}

        {showArrow1 && (
          <motion.line
            x1={sx(WORDS.man.x)}
            y1={sy(WORDS.man.y)}
            x2={sx(WORDS.king.x)}
            y2={sy(WORDS.king.y)}
            stroke="#facc15"
            strokeWidth={2.5}
            markerEnd="url(#we-arrowhead)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {showArrow2 && (
          <motion.line
            x1={sx(WORDS.woman.x)}
            y1={sy(WORDS.woman.y)}
            x2={sx(COMPUTED.x)}
            y2={sy(COMPUTED.y)}
            stroke="#facc15"
            strokeWidth={2.5}
            strokeDasharray="5 4"
            markerEnd="url(#we-arrowhead)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {showArrow2 && (
          <circle cx={sx(COMPUTED.x)} cy={sy(COMPUTED.y)} r={5} fill="none" stroke="#facc15" strokeDasharray="2 2" />
        )}

        {(["man", "king", "woman", "queen"] as const).map((w) => (
          <g key={w}>
            <circle
              cx={sx(WORDS[w].x)}
              cy={sy(WORDS[w].y)}
              r={6}
              fill={w === "queen" && showResult ? "#facc15" : "#60a5fa"}
            />
            <text x={sx(WORDS[w].x) + 9} y={sy(WORDS[w].y) + 4} fontSize={13} fill="white">
              {w}
            </text>
          </g>
        ))}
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
