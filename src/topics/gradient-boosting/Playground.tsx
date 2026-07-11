"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { fitGradientBoosting } from "@/lib/ml/gradientBoosting";
import { XS, TRUE_Y } from "./data";

const X_MIN = 60,
  X_MAX = 560;
const sx = (x: number) => X_MIN + (x / 10) * (X_MAX - X_MIN);

const MAIN_BOT = 230;
const sy = (y: number) => MAIN_BOT - y * 20;

const RES_BASE = 300;
const RES_SCALE = 12;

function pathFrom(ys: number[]) {
  return ys.map((y, i) => `${i === 0 ? "M" : "L"} ${sx(XS[i])} ${sy(y)}`).join(" ");
}

export function Playground() {
  const [rounds, setRounds] = useState(4);
  const [learningRate, setLearningRate] = useState(0.8);

  const { predictions } = useMemo(
    () => fitGradientBoosting(XS, TRUE_Y, rounds, learningRate),
    [rounds, learningRate],
  );

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        This actually fits a new stump to the residuals each round — adjust the number of rounds
        and the learning rate and watch the ensemble prediction and residuals recompute for real.
      </p>
      <VizFrame>
        <line x1={X_MIN} y1={MAIN_BOT} x2={X_MAX} y2={MAIN_BOT} stroke="rgba(255,255,255,0.2)" />

        <path d={pathFrom(TRUE_Y)} fill="none" stroke="rgba(255,255,255,0.4)" strokeDasharray="5 4" strokeWidth={2} />
        <path d={pathFrom(predictions)} fill="none" stroke="#34d399" strokeWidth={3} />

        <text x={X_MAX - 10} y={sy(TRUE_Y[TRUE_Y.length - 1]) - 10} textAnchor="end" fill="rgba(255,255,255,0.5)" fontSize={12}>
          true function
        </text>

        <line x1={X_MIN} y1={RES_BASE} x2={X_MAX} y2={RES_BASE} stroke="rgba(255,255,255,0.15)" />
        <text x={X_MIN} y={RES_BASE + 24} fill="rgba(255,255,255,0.5)" fontSize={12}>
          residual error
        </text>

        {XS.map((x, i) => {
          const residual = TRUE_Y[i] - predictions[i];
          const barHeight = Math.abs(residual) * RES_SCALE;
          const y = residual >= 0 ? RES_BASE - barHeight : RES_BASE;
          return (
            <rect key={i} x={sx(x) - 12} y={y} width={24} height={barHeight} fill="#f87171" fillOpacity={0.6} />
          );
        })}
      </VizFrame>

      <div className="mt-4 grid gap-4 rounded-lg border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
        <Slider label="Number of rounds" value={rounds} min={0} max={10} step={1} onChange={setRounds} />
        <Slider
          label="Learning rate"
          value={learningRate}
          min={0.1}
          max={1}
          step={0.05}
          onChange={setLearningRate}
          formatValue={(v) => v.toFixed(2)}
        />
      </div>
    </div>
  );
}
