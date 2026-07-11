"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";
import { POINTS } from "./data";

const STEPS = [
  { slope: 0.1, intercept: 1.0, loss: 42 },
  { slope: 0.3, intercept: 1.2, loss: 24 },
  { slope: 0.5, intercept: 1.4, loss: 12 },
  { slope: 0.65, intercept: 1.5, loss: 5 },
  { slope: 0.75, intercept: 1.6, loss: 2 },
];

const LABELS = [
  "Start with a random guess for the line.",
  "Compare predictions to actual points and measure the error (residuals).",
  "Nudge the slope and intercept to shrink the error a little.",
  "Keep nudging — the line fits better each round.",
  "Converged: the line that minimizes total squared error.",
];

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const DATA_MAX = 10;

const sx = (x: number) => X_MIN + (x / DATA_MAX) * (X_MAX - X_MIN);
const sy = (y: number) => Y_MAX - (y / DATA_MAX) * (Y_MAX - Y_MIN);

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(STEPS.length, 1800);
  const { slope, intercept, loss } = STEPS[step];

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
            {POINTS.map(([x, y], i) => (
              <line
                key={i}
                x1={sx(x)}
                x2={sx(x)}
                y1={sy(y)}
                y2={sy(slope * x + intercept)}
                stroke="rgba(248,113,113,0.55)"
                strokeDasharray="3 3"
                strokeWidth={1.5}
              />
            ))}
            <line
              x1={sx(0)}
              y1={sy(intercept)}
              x2={sx(DATA_MAX)}
              y2={sy(slope * DATA_MAX + intercept)}
              stroke="#34d399"
              strokeWidth={3}
            />
          </motion.g>
        </AnimatePresence>

        {POINTS.map(([x, y], i) => (
          <circle key={i} cx={sx(x)} cy={sy(y)} r={5} fill="#60a5fa" />
        ))}

        <text x={X_MAX - 10} y={Y_MIN + 8} textAnchor="end" fill="white" fontSize={14}>
          Loss: {loss.toFixed(0)}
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
