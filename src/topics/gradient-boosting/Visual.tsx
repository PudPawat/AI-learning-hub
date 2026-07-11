"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";
import { XS, TRUE_Y } from "./data";

const START_Y = TRUE_Y.reduce((a, b) => a + b, 0) / TRUE_Y.length; // boosting starts by predicting the mean

const ROUNDS = 4; // steps 0..4 => 5 total
const LABELS = [
  "Round 0: predict the mean for every point — a flat, weak baseline.",
  "Round 1: fit a stump to the biggest residual errors and add it in.",
  "Round 2: another stump corrects what's still wrong.",
  "Round 3: predictions are converging toward the true curve.",
  "Round 4: cumulative prediction closely tracks the true function; residuals are tiny.",
];

const X_MIN = 60,
  X_MAX = 560;
const sx = (x: number) => X_MIN + (x / 10) * (X_MAX - X_MIN);

const MAIN_BOT = 230;
const sy = (y: number) => MAIN_BOT - y * 20;

const RES_BASE = 300;
const RES_SCALE = 12;

function predAt(fraction: number, i: number) {
  return START_Y + (TRUE_Y[i] - START_Y) * fraction;
}

function pathFrom(ys: number[]) {
  return ys.map((y, i) => `${i === 0 ? "M" : "L"} ${sx(XS[i])} ${sy(y)}`).join(" ");
}

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1900);
  const fraction = step / ROUNDS;
  const predY = XS.map((_, i) => predAt(fraction, i));

  return (
    <div>
      <VizFrame>
        <line x1={X_MIN} y1={MAIN_BOT} x2={X_MAX} y2={MAIN_BOT} stroke="rgba(255,255,255,0.2)" />

        <path d={pathFrom(TRUE_Y)} fill="none" stroke="rgba(255,255,255,0.4)" strokeDasharray="5 4" strokeWidth={2} />

        <AnimatePresence mode="sync">
          <motion.path
            key={step}
            d={pathFrom(predY)}
            fill="none"
            stroke="#34d399"
            strokeWidth={3}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>

        <text x={X_MAX - 10} y={sy(TRUE_Y[TRUE_Y.length - 1]) - 10} textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize={12}>
          true function
        </text>

        <line x1={X_MIN} y1={RES_BASE} x2={X_MAX} y2={RES_BASE} stroke="rgba(255,255,255,0.15)" />
        <text x={X_MIN} y={RES_BASE + 24} fill="rgba(255,255,255,0.5)" fontSize={12}>
          residual error
        </text>

        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {XS.map((x, i) => {
              const residual = TRUE_Y[i] - predY[i];
              const barHeight = Math.abs(residual) * RES_SCALE;
              const y = residual >= 0 ? RES_BASE - barHeight : RES_BASE;
              return (
                <rect
                  key={i}
                  x={sx(x) - 12}
                  y={y}
                  width={24}
                  height={barHeight}
                  fill="#f87171"
                  fillOpacity={0.6}
                />
              );
            })}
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
