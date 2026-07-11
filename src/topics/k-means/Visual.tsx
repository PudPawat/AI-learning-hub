"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "Unlabeled points — we want to discover natural groups.",
  "Place k = 3 centroids at random (stars).",
  "Assign each point to its nearest centroid (color = cluster).",
  "Move each centroid to the mean of its assigned points.",
  "Repeat until stable — three tight clusters emerge.",
];

const COLORS = ["#60a5fa", "#f472b6", "#34d399"];

const POINTS = [
  { x: 120, y: 100 },
  { x: 150, y: 130 },
  { x: 100, y: 140 },
  { x: 140, y: 90 },
  { x: 420, y: 110 },
  { x: 450, y: 140 },
  { x: 400, y: 150 },
  { x: 440, y: 100 },
  { x: 280, y: 280 },
  { x: 310, y: 310 },
  { x: 250, y: 300 },
  { x: 300, y: 270 },
];

// Initial random centroids (step 1), then after first update (step 3+), then final
const CENTROIDS = [
  [
    { x: 250, y: 180 },
    { x: 350, y: 220 },
    { x: 200, y: 250 },
  ],
  [
    { x: 250, y: 180 },
    { x: 350, y: 220 },
    { x: 200, y: 250 },
  ],
  [
    { x: 250, y: 180 },
    { x: 350, y: 220 },
    { x: 200, y: 250 },
  ],
  [
    { x: 130, y: 115 },
    { x: 430, y: 125 },
    { x: 285, y: 290 },
  ],
  [
    { x: 128, y: 115 },
    { x: 428, y: 125 },
    { x: 285, y: 290 },
  ],
];

function nearest(px: number, py: number, cents: { x: number; y: number }[]) {
  let best = 0;
  let bestD = Infinity;
  cents.forEach((c, i) => {
    const d = (px - c.x) ** 2 + (py - c.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}

function Star({ x, y, color }: { x: number; y: number; color: string }) {
  const r = 10;
  const points = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 72 - 90) * (Math.PI / 180);
    const a2 = ((i * 72 - 90 + 36) * Math.PI) / 180;
    return `${x + r * Math.cos(a)},${y + r * Math.sin(a)} ${x + r * 0.45 * Math.cos(a2)},${y + r * 0.45 * Math.sin(a2)}`;
  }).join(" ");
  return <polygon points={points} fill={color} stroke="white" strokeWidth={1.5} />;
}

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1800);
  const cents = CENTROIDS[step];
  const showAssign = step >= 2;
  const showCents = step >= 1;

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
            {POINTS.map((p, i) => {
              const c = showAssign ? nearest(p.x, p.y, cents) : -1;
              return (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={7}
                  fill={c >= 0 ? COLORS[c] : "rgba(255,255,255,0.45)"}
                />
              );
            })}

            {showCents &&
              cents.map((c, i) => <Star key={i} x={c.x} y={c.y} color={COLORS[i]} />)}

            {step >= 4 && (
              <text x={40} y={370} fill="rgba(255,255,255,0.55)" fontSize={13}>
                Converged — centroids no longer move
              </text>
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
