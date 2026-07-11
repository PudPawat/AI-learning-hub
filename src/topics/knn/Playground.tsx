"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { classifyKnn } from "@/lib/ml/knn";
import { POINTS } from "./data";

const X_MIN = 60,
  X_MAX = 560,
  Y_MIN = 30,
  Y_MAX = 330;
const SCALE = 40;
const ORIGIN_X = 3,
  ORIGIN_Y = 1;

const sx = (x: number) => X_MIN + (x - ORIGIN_X) * SCALE;
const sy = (y: number) => Y_MAX - (y - ORIGIN_Y) * SCALE;
const inv_x = (px: number) => (px - X_MIN) / SCALE + ORIGIN_X;
const inv_y = (py: number) => (Y_MAX - py) / SCALE + ORIGIN_Y;

const COLORS: Record<"A" | "B", string> = { A: "#60a5fa", B: "#f472b6" };

export function Playground() {
  const [k, setK] = useState(3);
  const [query, setQuery] = useState({ x: 5.2, y: 5.6 });

  const result = useMemo(() => classifyKnn(query, POINTS, k), [query, k]);
  const neighborSet = useMemo(
    () => new Set(result.neighbors.map((n) => `${n.x},${n.y}`)),
    [result],
  );

  function handleClick(e: React.MouseEvent<SVGSVGElement>) {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 600;
    const py = ((e.clientY - rect.top) / rect.height) * 400;
    setQuery({ x: Math.round(inv_x(px) * 10) / 10, y: Math.round(inv_y(py) * 10) / 10 });
  }

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        Click anywhere on the chart to drop a new query point — the real k nearest neighbors and
        majority vote are recomputed live.
      </p>
      <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
        <svg
          viewBox="0 0 600 400"
          onClick={handleClick}
          className="h-auto w-full cursor-crosshair rounded-lg bg-slate-950"
        >
          {POINTS.map((p, i) => (
            <circle
              key={i}
              cx={sx(p.x)}
              cy={sy(p.y)}
              r={neighborSet.has(`${p.x},${p.y}`) ? 8 : 5.5}
              fill={COLORS[p.cls]}
              stroke={neighborSet.has(`${p.x},${p.y}`) ? "#facc15" : "none"}
              strokeWidth={2.5}
            />
          ))}

          <circle
            cx={sx(query.x)}
            cy={sy(query.y)}
            r={7}
            stroke="white"
            strokeWidth={2}
            fill={COLORS[result.predicted as "A" | "B"]}
          />

          <text x={X_MIN} y={Y_MIN + 16} fill="white" fontSize={14}>
            Vote: {Object.entries(result.counts).map(([cls, n]) => `${cls} ×${n}`).join(", ")} → predict{" "}
            {result.predicted}
          </text>
        </svg>
      </div>

      <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
        <Slider label="k (number of neighbors)" value={k} min={1} max={9} step={1} onChange={setK} />
      </div>
    </div>
  );
}
