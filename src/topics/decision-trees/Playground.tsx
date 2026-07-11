"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { Slider } from "@/components/viz/Slider";
import { buildTree, collectRenderRegions } from "@/lib/ml/decisionTree";
import { POINTS } from "./data";

const X_MIN = 150,
  X_MAX = 450,
  Y_MIN = 40,
  Y_MAX = 340;
const SCALE = 30;

const sx = (x: number) => X_MIN + x * SCALE;
const sy = (y: number) => Y_MAX - y * SCALE;

const COLOR_A = "#60a5fa";
const COLOR_B = "#f472b6";
const CHART_BOUNDS = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 };

export function Playground() {
  const [maxDepth, setMaxDepth] = useState(2);

  const { splits, leaves } = useMemo(() => {
    const tree = buildTree(POINTS, maxDepth);
    return collectRenderRegions(tree, CHART_BOUNDS);
  }, [maxDepth]);

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        This grows a real decision tree with Gini-impurity splitting — increase max depth and
        watch it capture more structure (and eventually stop improving once leaves are pure).
      </p>
      <VizFrame>
        <rect x={X_MIN} y={Y_MIN} width={X_MAX - X_MIN} height={Y_MAX - Y_MIN} fill="rgba(255,255,255,0.03)" />

        {leaves.map((leaf, i) => (
          <rect
            key={i}
            x={sx(leaf.xMin)}
            y={sy(leaf.yMax)}
            width={(leaf.xMax - leaf.xMin) * SCALE}
            height={(leaf.yMax - leaf.yMin) * SCALE}
            fill={leaf.predictedClass === "A" ? COLOR_A : COLOR_B}
            fillOpacity={0.18}
          />
        ))}

        {splits.map((split, i) =>
          split.feature === "x" ? (
            <line
              key={i}
              x1={sx(split.value)}
              x2={sx(split.value)}
              y1={sy(split.yMax)}
              y2={sy(split.yMin)}
              stroke="#facc15"
              strokeWidth={2}
            />
          ) : (
            <line
              key={i}
              x1={sx(split.xMin)}
              x2={sx(split.xMax)}
              y1={sy(split.value)}
              y2={sy(split.value)}
              stroke="#facc15"
              strokeWidth={2}
            />
          ),
        )}

        {POINTS.map((p, i) => (
          <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={5} fill={p.cls === "A" ? COLOR_A : COLOR_B} />
        ))}

        <text x={X_MAX - 10} y={Y_MIN + 16} textAnchor="end" fill="white" fontSize={13}>
          {leaves.length} leaf region{leaves.length !== 1 ? "s" : ""}
        </text>
      </VizFrame>

      <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
        <Slider label="Max depth" value={maxDepth} min={1} max={5} step={1} onChange={setMaxDepth} />
      </div>
    </div>
  );
}
