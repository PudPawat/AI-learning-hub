"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "A cloud of points in 2D — correlated along a diagonal.",
  "Center the cloud at the origin (subtract the mean).",
  "Find PC1: the direction of greatest variance (long arrow).",
  "PC2 is orthogonal and captures leftover variance (short arrow).",
  "Project onto PC1 — compress 2D → 1D while keeping most structure.",
];

// Elongated cloud along diagonal
const POINTS = [
  { x: 220, y: 260 },
  { x: 250, y: 230 },
  { x: 280, y: 210 },
  { x: 310, y: 190 },
  { x: 340, y: 160 },
  { x: 370, y: 140 },
  { x: 240, y: 280 },
  { x: 270, y: 250 },
  { x: 300, y: 220 },
  { x: 330, y: 200 },
  { x: 360, y: 170 },
  { x: 290, y: 240 },
  { x: 320, y: 170 },
  { x: 260, y: 200 },
];

const CX = 300;
const CY = 200;

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1800);

  const centered = step >= 1;
  const shift = centered ? { dx: 20, dy: -30 } : { dx: 0, dy: 0 };

  return (
    <div>
      <VizFrame>
        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* axes when centered */}
            {centered && (
              <>
                <line x1={80} y1={CY} x2={520} y2={CY} stroke="rgba(255,255,255,0.15)" />
                <line x1={CX} y1={40} x2={CX} y2={360} stroke="rgba(255,255,255,0.15)" />
              </>
            )}

            {POINTS.map((p, i) => {
              const x = p.x + shift.dx;
              const y = p.y + shift.dy;
              // projection onto PC1 (direction ~ (1, -0.75))
              const proj =
                step >= 4
                  ? (() => {
                      const vx = 1;
                      const vy = -0.75;
                      const len = Math.hypot(vx, vy);
                      const ux = vx / len;
                      const uy = vy / len;
                      const t = (x - CX) * ux + (y - CY) * uy;
                      return { x: CX + t * ux, y: CY + t * uy };
                    })()
                  : { x, y };

              return (
                <g key={i}>
                  {step >= 4 && (
                    <line
                      x1={x}
                      y1={y}
                      x2={proj.x}
                      y2={proj.y}
                      stroke="rgba(250,204,21,0.35)"
                      strokeWidth={1}
                    />
                  )}
                  <circle cx={proj.x} cy={proj.y} r={6} fill="#60a5fa" opacity={step >= 4 ? 0.9 : 1} />
                </g>
              );
            })}

            {step >= 2 && (
              <g>
                <defs>
                  <marker id="pca-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#34d399" />
                  </marker>
                </defs>
                <line
                  x1={CX - 140}
                  y1={CY + 105}
                  x2={CX + 140}
                  y2={CY - 105}
                  stroke="#34d399"
                  strokeWidth={3}
                  markerEnd="url(#pca-arrow)"
                />
                <text x={CX + 150} y={CY - 110} fill="#34d399" fontSize={13}>
                  PC1
                </text>
              </g>
            )}

            {step >= 3 && (
              <g>
                <line
                  x1={CX - 50}
                  y1={CY - 67}
                  x2={CX + 50}
                  y2={CY + 67}
                  stroke="#facc15"
                  strokeWidth={2.5}
                />
                <text x={CX + 55} y={CY + 80} fill="#facc15" fontSize={13}>
                  PC2
                </text>
              </g>
            )}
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
