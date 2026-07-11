"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { fitLogisticRegression, sigmoid } from "@/lib/ml/logisticRegression";
import { POINTS } from "./data";

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const DATA_MAX = 10;

const sx = (x: number) => X_MIN + (x / DATA_MAX) * (X_MAX - X_MIN);
const sy = (y: number) => Y_MAX - (y / DATA_MAX) * (Y_MAX - Y_MIN);

function curvePath(w: number, b: number) {
  const samples = 41;
  let d = "";
  for (let i = 0; i < samples; i++) {
    const x = (i / (samples - 1)) * DATA_MAX;
    const p = sigmoid(w * x + b);
    d += `${i === 0 ? "M" : "L"} ${sx(x)} ${sy(p * DATA_MAX)} `;
  }
  return d;
}

export function Playground() {
  const [learningRate, setLearningRate] = useState(0.5);
  const [iterations, setIterations] = useState(80);

  const { w, b, loss } = useMemo(
    () => fitLogisticRegression(POINTS, learningRate, iterations),
    [learningRate, iterations],
  );

  const boundary = -b / w;

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        This runs real gradient descent minimizing log loss — adjust the sliders and watch the
        sigmoid and decision boundary actually recompute.
      </p>
      <VizFrame>
        <line x1={X_MIN} y1={Y_MAX} x2={X_MAX} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />
        <line x1={X_MIN} y1={Y_MIN} x2={X_MIN} y2={Y_MAX} stroke="rgba(255,255,255,0.2)" />

        <line
          x1={sx(boundary)}
          x2={sx(boundary)}
          y1={Y_MIN}
          y2={Y_MAX}
          stroke="rgba(250,204,21,0.6)"
          strokeDasharray="4 4"
        />

        <path d={curvePath(w, b)} fill="none" stroke="#34d399" strokeWidth={3} />

        {POINTS.map(([x, cls], i) => (
          <circle
            key={i}
            cx={sx(x)}
            cy={sy(cls === 1 ? 9.3 : 0.7)}
            r={5}
            fill={cls === 1 ? "#f472b6" : "#60a5fa"}
          />
        ))}

        <text x={X_MAX - 10} y={Y_MIN + 8} textAnchor="end" fill="white" fontSize={14}>
          Loss: {loss.toFixed(3)}
        </text>
      </VizFrame>

      <div className="mt-4 grid gap-4 rounded-lg border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
        <Slider
          label="Learning rate"
          value={learningRate}
          min={0.05}
          max={2}
          step={0.05}
          onChange={setLearningRate}
          formatValue={(v) => v.toFixed(2)}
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
