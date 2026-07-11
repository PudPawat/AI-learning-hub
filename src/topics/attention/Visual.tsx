"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const TOKENS = ["The", "cat", "sat", "on", "the", "mat"];

// Row i = attention weights when TOKENS[i] is the query (each row sums to ~1).
const WEIGHTS = [
  [0.4, 0.15, 0.1, 0.05, 0.2, 0.1],
  [0.1, 0.35, 0.25, 0.05, 0.05, 0.2],
  [0.05, 0.35, 0.15, 0.1, 0.05, 0.3],
  [0.05, 0.1, 0.2, 0.25, 0.1, 0.3],
  [0.15, 0.05, 0.05, 0.1, 0.35, 0.3],
  [0.05, 0.2, 0.25, 0.15, 0.15, 0.2],
];

const LABELS = TOKENS.map(
  (t) =>
    `Query "${t}" looks at every word and weighs how relevant each one is (thicker line = more attention).`,
);

const X_MIN = 60,
  X_MAX = 540;
const spacing = (X_MAX - X_MIN) / (TOKENS.length - 1);
const chipX = (i: number) => X_MIN + i * spacing;

const QUERY_Y = 70;
const ROW_Y = 260;

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(TOKENS.length, 1700);
  const weights = WEIGHTS[step];
  const qx = chipX(step);

  return (
    <div>
      <VizFrame>
        <text x={X_MIN} y={QUERY_Y - 34} fill="rgba(255,255,255,0.5)" fontSize={12}>
          query
        </text>

        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <rect x={qx - 40} y={QUERY_Y - 20} width={80} height={34} rx={6} fill="#facc15" fillOpacity={0.9} />
            <text x={qx} y={QUERY_Y + 2} textAnchor="middle" fontSize={14} fill="#0f172a" fontWeight="bold">
              {TOKENS[step]}
            </text>

            {TOKENS.map((_, j) => (
              <line
                key={j}
                x1={qx}
                y1={QUERY_Y + 16}
                x2={chipX(j)}
                y2={ROW_Y - 18}
                strokeWidth={1 + weights[j] * 9}
                opacity={0.15 + weights[j] * 0.75}
                stroke="#34d399"
              />
            ))}

            {TOKENS.map((t, j) => (
              <g key={j}>
                <rect
                  x={chipX(j) - 30}
                  y={ROW_Y}
                  width={60}
                  height={32}
                  rx={6}
                  fill="rgba(255,255,255,0.08)"
                  stroke={j === step ? "#facc15" : "rgba(255,255,255,0.2)"}
                  strokeWidth={j === step ? 2 : 1}
                />
                <text x={chipX(j)} y={ROW_Y + 21} textAnchor="middle" fontSize={13} fill="white">
                  {t}
                </text>
              </g>
            ))}
          </motion.g>
        </AnimatePresence>
      </VizFrame>
      <StepControls
        step={step}
        steps={TOKENS.length}
        playing={playing}
        labels={LABELS}
        onToggle={toggle}
        onReplay={replay}
        onGoTo={goTo}
      />
    </div>
  );
}
