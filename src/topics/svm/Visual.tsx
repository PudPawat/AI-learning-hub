"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "Two classes of points — we want a clean separating line.",
  "Many lines can separate them, but some leave a thin gap.",
  "SVM picks the line with the widest margin (dashed lines).",
  "Only the support vectors (highlighted) define the boundary.",
  "A new point is classified by which side of the line it falls on.",
];

const BLUE = [
  { x: 120, y: 280 },
  { x: 160, y: 240 },
  { x: 140, y: 200 },
  { x: 200, y: 260 },
  { x: 180, y: 300 },
];
const PINK = [
  { x: 380, y: 120 },
  { x: 420, y: 160 },
  { x: 440, y: 100 },
  { x: 360, y: 160 },
  { x: 400, y: 200 },
];
// Support vectors near the margin
const SV = [
  { x: 200, y: 220, c: "#60a5fa" },
  { x: 340, y: 180, c: "#f472b6" },
  { x: 220, y: 180, c: "#60a5fa" },
];

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1800);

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
            {BLUE.map((p, i) => (
              <circle key={`b${i}`} cx={p.x} cy={p.y} r={7} fill="#60a5fa" />
            ))}
            {PINK.map((p, i) => (
              <circle key={`p${i}`} cx={p.x} cy={p.y} r={7} fill="#f472b6" />
            ))}

            {step === 1 && (
              <>
                <line x1={100} y1={120} x2={480} y2={300} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
                <line x1={80} y1={200} x2={500} y2={220} stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
              </>
            )}

            {step >= 2 && (
              <>
                {/* margin band */}
                <line
                  x1={80}
                  y1={310}
                  x2={500}
                  y2={90}
                  stroke="rgba(52,211,153,0.35)"
                  strokeWidth={48}
                />
                <line x1={80} y1={310} x2={500} y2={90} stroke="#34d399" strokeWidth={2.5} />
                <line
                  x1={95}
                  y1={280}
                  x2={515}
                  y2={60}
                  stroke="#34d399"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                  opacity={0.7}
                />
                <line
                  x1={65}
                  y1={340}
                  x2={485}
                  y2={120}
                  stroke="#34d399"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                  opacity={0.7}
                />
              </>
            )}

            {step >= 3 &&
              SV.map((p, i) => (
                <circle
                  key={`sv${i}`}
                  cx={p.x}
                  cy={p.y}
                  r={10}
                  fill={p.c}
                  stroke="#facc15"
                  strokeWidth={3}
                />
              ))}

            {step >= 3 && (
              <text x={40} y={50} fill="#facc15" fontSize={13}>
                Support vectors
              </text>
            )}

            {step >= 4 && (
              <>
                <circle cx={300} cy={200} r={9} fill="#9ca3af" stroke="white" strokeWidth={2} />
                <text x={318} y={205} fill="white" fontSize={13}>
                  new → blue side
                </text>
              </>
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
