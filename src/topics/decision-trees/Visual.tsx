"use client";

import { motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";
import { POINTS } from "./data";

const X_MIN = 150,
  X_MAX = 450,
  Y_MIN = 40,
  Y_MAX = 340;
const SCALE = 30;

const sx = (x: number) => X_MIN + x * SCALE;
const sy = (y: number) => Y_MAX - y * SCALE;

function rect(xMin: number, xMax: number, yMin: number, yMax: number) {
  return {
    x: sx(xMin),
    y: sy(yMax),
    width: (xMax - xMin) * SCALE,
    height: (yMax - yMin) * SCALE,
  };
}

const COLOR_A = "#60a5fa";
const COLOR_B = "#f472b6";

const LABELS = [
  "Start with all the training points in one region.",
  "First split: is feature x greater than 5?",
  "On the right side, split again: is y greater than 6?",
  "On the left side, split again: is y greater than 5?",
  "Done — 4 leaf regions, each predicting its majority class.",
];

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1900);

  const showRootSplit = step >= 1;
  const showRightLeaves = step >= 2;
  const showLeftLeaves = step >= 3;

  return (
    <div>
      <VizFrame>
        <rect
          x={X_MIN}
          y={Y_MIN}
          width={X_MAX - X_MIN}
          height={Y_MAX - Y_MIN}
          fill="rgba(255,255,255,0.03)"
        />

        {showRightLeaves && (
          <>
            <motion.rect
              {...rect(5, 10, 6, 10)}
              fill={COLOR_B}
              fillOpacity={0.18}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.rect
              {...rect(5, 10, 0, 6)}
              fill={COLOR_A}
              fillOpacity={0.18}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
          </>
        )}
        {showLeftLeaves && (
          <>
            <motion.rect
              {...rect(0, 5, 5, 10)}
              fill={COLOR_A}
              fillOpacity={0.18}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.rect
              {...rect(0, 5, 0, 5)}
              fill={COLOR_B}
              fillOpacity={0.18}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
          </>
        )}

        {showRootSplit && (
          <motion.line
            x1={sx(5)}
            x2={sx(5)}
            y1={Y_MIN}
            y2={Y_MAX}
            stroke="#facc15"
            strokeWidth={2.5}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}
        {showRightLeaves && (
          <motion.line
            x1={sx(5)}
            x2={X_MAX}
            y1={sy(6)}
            y2={sy(6)}
            stroke="#facc15"
            strokeWidth={2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}
        {showLeftLeaves && (
          <motion.line
            x1={X_MIN}
            x2={sx(5)}
            y1={sy(5)}
            y2={sy(5)}
            stroke="#facc15"
            strokeWidth={2}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {POINTS.map((p, i) => (
          <circle
            key={i}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r={5}
            fill={p.cls === "A" ? COLOR_A : COLOR_B}
          />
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
