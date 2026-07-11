"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";
import { POINTS } from "./data";

const STEPS = [
  { steepness: 0.25, midpoint: 5 },
  { steepness: 0.6, midpoint: 5.6 },
  { steepness: 1.0, midpoint: 5.3 },
  { steepness: 1.7, midpoint: 5.1 },
  { steepness: 2.6, midpoint: 5.1 },
];

const LABELS = [
  "Start with a flat sigmoid — barely distinguishes the classes.",
  "Steepen the curve and shift its midpoint toward the data.",
  "The S-curve starts separating class 0 (left) from class 1 (right).",
  "Almost there — most points now fall on the correct side.",
  "Converged: a crisp decision boundary between the two classes.",
];

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const DATA_MAX = 10;

const sx = (x: number) => X_MIN + (x / DATA_MAX) * (X_MAX - X_MIN);
const sy = (y: number) => Y_MAX - (y / DATA_MAX) * (Y_MAX - Y_MIN);

function sigmoidPath(steepness: number, midpoint: number) {
  const samples = 41;
  let d = "";
  for (let i = 0; i < samples; i++) {
    const x = (i / (samples - 1)) * DATA_MAX;
    const p = 1 / (1 + Math.exp(-steepness * (x - midpoint)));
    const cmd = i === 0 ? "M" : "L";
    d += `${cmd} ${sx(x)} ${sy(p * DATA_MAX)} `;
  }
  return d;
}

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(STEPS.length, 1800);
  const { steepness, midpoint } = STEPS[step];

  return (
    <div>
      <VizFrame>
        <line x1={X_MIN} y1={Y_MAX} x2={X_MAX} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />
        <line x1={X_MIN} y1={Y_MIN} x2={X_MIN} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />

        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <line
              x1={sx(midpoint)}
              x2={sx(midpoint)}
              y1={Y_MIN}
              y2={Y_MAX}
              stroke="rgba(250,204,21,0.6)"
              strokeDasharray="4 4"
            />
            <path d={sigmoidPath(steepness, midpoint)} fill="none" stroke="#34d399" strokeWidth={3} />
          </motion.g>
        </AnimatePresence>

        {POINTS.map(([x, cls], i) => (
          <circle
            key={i}
            cx={sx(x)}
            cy={sy(cls === 1 ? 9.3 : 0.7)}
            r={5}
            fill={cls === 1 ? "#f472b6" : "#60a5fa"}
          />
        ))}

        <text x={X_MIN + 6} y={Y_MAX - 10} fill="#60a5fa" fontSize={12}>
          class 0
        </text>
        <text x={X_MAX - 55} y={Y_MIN + 18} fill="#f472b6" fontSize={12}>
          class 1
        </text>
      </VizFrame>
      <StepControls
        step={step}
        steps={STEPS.length}
        playing={playing}
        labels={LABELS}
        onToggle={toggle}
        onReplay={replay}
        onGoTo={goTo}
      />
    </div>
  );
}
