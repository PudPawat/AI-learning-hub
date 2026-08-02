"use client";

import { useMemo } from "react";
import type { RegressionPoint } from "@/lib/datasets/loadOpen";

const W = 600;
const H = 400;
const PAD = 40;
const DATA_MIN = 0;
const DATA_MAX = 10;

interface Props {
  points: RegressionPoint[];
  predict: (x: number) => number;
  xLabel: string;
  yLabel: string;
  revision: number;
}

export function RegressionCanvas({ points, predict, xLabel, yLabel, revision }: Props) {
  const sx = (x: number) => PAD + ((x - DATA_MIN) / (DATA_MAX - DATA_MIN)) * (W - PAD * 2);
  const sy = (y: number) => H - PAD - ((y - DATA_MIN) / (DATA_MAX - DATA_MIN)) * (H - PAD * 2);

  const safePredict = (x: number) => {
    if (typeof predict !== "function") return 0;
    const y = predict(x);
    return Number.isFinite(y) ? y : 0;
  };

  const curvePath = useMemo(() => {
    const samples = 60;
    let d = "";
    for (let i = 0; i < samples; i++) {
      const x = DATA_MIN + (i / (samples - 1)) * (DATA_MAX - DATA_MIN);
      const y = safePredict(x);
      const clampedY = Math.max(-2, Math.min(12, y));
      d += `${i === 0 ? "M" : "L"} ${sx(x)} ${sy(clampedY)} `;
    }
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [predict, revision]);

  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full rounded-lg bg-slate-950">
        <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="rgba(255,255,255,0.2)" />
        <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} stroke="rgba(255,255,255,0.2)" />
        <text x={W / 2} y={H - 10} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize={12}>
          {xLabel}
        </text>
        <text
          x={14}
          y={H / 2}
          textAnchor="middle"
          fill="rgba(255,255,255,0.45)"
          fontSize={12}
          transform={`rotate(-90 14 ${H / 2})`}
        >
          {yLabel}
        </text>

        {points.map((p, i) => {
          const yPred = Math.max(-2, Math.min(12, safePredict(p.x)));
          return (
            <g key={i}>
              <line
                x1={sx(p.x)}
                y1={sy(p.y)}
                x2={sx(p.x)}
                y2={sy(yPred)}
                stroke="rgba(248,113,113,0.35)"
                strokeWidth={1}
              />
              <circle cx={sx(p.x)} cy={sy(p.y)} r={4.5} fill="#60a5fa" />
            </g>
          );
        })}

        <path d={curvePath} fill="none" stroke="#34d399" strokeWidth={3} />
      </svg>
      <p className="mt-2 text-xs text-white/45">
        Blue dots = data · Green curve = model prediction · Red sticks = residuals
      </p>
    </div>
  );
}
