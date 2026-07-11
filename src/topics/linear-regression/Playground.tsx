"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { fitLinearRegression } from "@/lib/ml/linearRegression";
import { POINTS } from "./data";

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const DATA_MAX = 10;

const sx = (x: number) => X_MIN + (x / DATA_MAX) * (X_MAX - X_MIN);
const sy = (y: number) => Y_MAX - (y / DATA_MAX) * (Y_MAX - Y_MIN);

export function Playground() {
  const [learningRate, setLearningRate] = useState(0.02);
  const [iterations, setIterations] = useState(50);

  const { slope, intercept, loss } = useMemo(
    () => fitLinearRegression(POINTS, learningRate, iterations),
    [learningRate, iterations],
  );

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        This runs real gradient descent on the dataset below — adjust the learning rate and
        iteration count and watch the fit actually recompute.
      </p>
      <VizFrame>
        <line x1={X_MIN} y1={Y_MAX} x2={X_MAX} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />
        <line x1={X_MIN} y1={Y_MIN} x2={X_MIN} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />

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

        {POINTS.map(([x, y], i) => (
          <circle key={i} cx={sx(x)} cy={sy(y)} r={5} fill="#60a5fa" />
        ))}

        <text x={X_MAX - 10} y={Y_MIN + 8} textAnchor="end" fill="white" fontSize={14}>
          Loss: {loss.toFixed(3)}
        </text>
        <text x={X_MAX - 10} y={Y_MIN + 26} textAnchor="end" fill="rgba(255,255,255,0.6)" fontSize={12}>
          y = {slope.toFixed(2)}x + {intercept.toFixed(2)}
        </text>
      </VizFrame>

      <div className="mt-4 grid gap-4 rounded-lg border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
        <Slider
          label="Learning rate"
          value={learningRate}
          min={0.001}
          max={0.05}
          step={0.001}
          onChange={setLearningRate}
          formatValue={(v) => v.toFixed(3)}
        />
        <Slider
          label="Iterations"
          value={iterations}
          min={1}
          max={300}
          step={1}
          onChange={setIterations}
        />
      </div>
    </div>
  );
}
