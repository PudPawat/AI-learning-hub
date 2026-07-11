"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { collectRenderRegions } from "@/lib/ml/decisionTree";
import { buildForest, predictForest } from "@/lib/ml/randomForest";
import { POINTS } from "@/topics/decision-trees/data";

const COLOR_A = "#60a5fa";
const COLOR_B = "#f472b6";

const PANEL_SIZE = 160;
const PANEL_Y = 50;
const PANEL_XS = [40, 220, 400];
const SCALE = PANEL_SIZE / 10;
const CHART_BOUNDS = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 };

export function Playground() {
  const [numTrees, setNumTrees] = useState(3);
  const [maxDepth, setMaxDepth] = useState(2);
  const [query, setQuery] = useState({ x: 5, y: 5 });

  const trees = useMemo(() => buildForest(POINTS, numTrees, maxDepth), [numTrees, maxDepth]);
  const regions = useMemo(() => trees.map((t) => collectRenderRegions(t, CHART_BOUNDS)), [trees]);
  const result = useMemo(() => predictForest(trees, query), [trees, query]);

  function panelFor(px: number, py: number) {
    for (let i = 0; i < Math.min(numTrees, 3); i++) {
      const x0 = PANEL_XS[i];
      if (px >= x0 && px <= x0 + PANEL_SIZE && py >= PANEL_Y && py <= PANEL_Y + PANEL_SIZE) {
        return { x: (px - x0) / SCALE, y: (PANEL_Y + PANEL_SIZE - py) / SCALE };
      }
    }
    return null;
  }

  function handleClick(e: React.MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 600;
    const py = ((e.clientY - rect.top) / rect.height) * 400;
    const local = panelFor(px, py);
    if (local) {
      setQuery({ x: Math.round(local.x * 10) / 10, y: Math.round(local.y * 10) / 10 });
    }
  }

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        Each panel is a real tree grown on its own bootstrap sample. Click inside any panel to
        place a query point (★) and see the real majority vote below.
      </p>
      <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
        <svg
          viewBox="0 0 600 400"
          onClick={handleClick}
          className="h-auto w-full cursor-crosshair rounded-lg bg-slate-950"
        >
          {Array.from({ length: Math.min(numTrees, 3) }).map((_, i) => {
            const x0 = PANEL_XS[i];
            const sx = (x: number) => x0 + x * SCALE;
            const sy = (y: number) => PANEL_Y + PANEL_SIZE - y * SCALE;
            const { splits, leaves } = regions[i];
            const vote = trees[i] ? predictForest([trees[i]], query).predicted : null;

            return (
              <g key={i}>
                <rect x={x0} y={PANEL_Y} width={PANEL_SIZE} height={PANEL_SIZE} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" />
                {leaves.map((leaf, li) => (
                  <rect
                    key={li}
                    x={sx(leaf.xMin)}
                    y={sy(leaf.yMax)}
                    width={(leaf.xMax - leaf.xMin) * SCALE}
                    height={(leaf.yMax - leaf.yMin) * SCALE}
                    fill={leaf.predictedClass === "A" ? COLOR_A : COLOR_B}
                    fillOpacity={0.18}
                  />
                ))}
                {splits.map((split, si) =>
                  split.feature === "x" ? (
                    <line key={si} x1={sx(split.value)} x2={sx(split.value)} y1={sy(split.yMax)} y2={sy(split.yMin)} stroke="#facc15" strokeWidth={1.5} />
                  ) : (
                    <line key={si} x1={sx(split.xMin)} x2={sx(split.xMax)} y1={sy(split.value)} y2={sy(split.value)} stroke="#facc15" strokeWidth={1.5} />
                  ),
                )}
                <text x={x0 + PANEL_SIZE / 2} y={PANEL_Y - 8} textAnchor="middle" fill="white" fontSize={13}>
                  Tree {i + 1}
                </text>
                <text
                  x={sx(query.x)}
                  y={sy(query.y) + 6}
                  textAnchor="middle"
                  fontSize={20}
                  fill={vote === "A" ? COLOR_A : COLOR_B}
                >
                  ★
                </text>
              </g>
            );
          })}

          <text x={300} y={280} textAnchor="middle" fill="white" fontSize={15}>
            Votes: {Object.entries(result.votes).map(([cls, n]) => `${cls} ×${n}`).join(", ")} → predict{" "}
            <tspan fill={result.predicted === "A" ? COLOR_A : COLOR_B} fontWeight="bold">
              {result.predicted}
            </tspan>
          </text>
        </svg>
      </div>

      <div className="mt-4 grid gap-4 rounded-lg border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
        <Slider label="Number of trees" value={numTrees} min={1} max={3} step={1} onChange={setNumTrees} />
        <Slider label="Max depth per tree" value={maxDepth} min={1} max={4} step={1} onChange={setMaxDepth} />
      </div>
    </div>
  );
}
