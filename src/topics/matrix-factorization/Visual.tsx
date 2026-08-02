"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "A ratings matrix: users × movies. Blank cells are missing ratings.",
  "Factor into two thinner matrices: users × k and k × movies.",
  "Each user and movie gets a latent vector of length k.",
  "Multiply U × Vᵀ to reconstruct — filling in the blanks.",
  "Predict: Alice × Movie C ≈ 4.2 (dot product of their vectors).",
];

const RATINGS = [
  [5, 3, null, 1],
  [4, null, null, 1],
  [1, 1, null, 5],
  [null, null, 4, 4],
];

const FILLED = [
  [5, 3, 4.2, 1],
  [4, 2.8, 3.5, 1],
  [1, 1, 2.1, 5],
  [2.3, 2.5, 4, 4],
];

const CELL = 36;
const OX = 40;
const OY = 70;

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1800);
  const showFilled = step >= 3;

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
            <text x={OX} y={50} fill="rgba(255,255,255,0.5)" fontSize={12}>
              Users × Movies
            </text>

            {RATINGS.map((row, i) =>
              row.map((v, j) => {
                const val = showFilled ? FILLED[i][j] : v;
                const missing = v === null;
                const highlight = step >= 4 && i === 0 && j === 2;
                return (
                  <g key={`${i}-${j}`}>
                    <rect
                      x={OX + j * CELL}
                      y={OY + i * CELL}
                      width={CELL - 3}
                      height={CELL - 3}
                      rx={4}
                      fill={
                        highlight
                          ? "rgba(250,204,21,0.35)"
                          : missing && !showFilled
                            ? "rgba(255,255,255,0.04)"
                            : "rgba(255,255,255,0.1)"
                      }
                      stroke={highlight ? "#facc15" : "rgba(255,255,255,0.2)"}
                    />
                    <text
                      x={OX + j * CELL + CELL / 2 - 1.5}
                      y={OY + i * CELL + CELL / 2 + 4}
                      textAnchor="middle"
                      fontSize={12}
                      fill={missing && showFilled ? "#34d399" : "white"}
                    >
                      {val === null ? "" : typeof val === "number" && missing ? val.toFixed(1) : val}
                    </text>
                  </g>
                );
              }),
            )}

            {step >= 1 && (
              <>
                <text x={230} y={140} fill="white" fontSize={22}>
                  ≈
                </text>
                {/* U */}
                <rect x={270} y={OY} width={50} height={CELL * 4 - 3} rx={6} fill="rgba(96,165,250,0.25)" stroke="#60a5fa" />
                <text x={295} y={OY + 70} textAnchor="middle" fill="#60a5fa" fontSize={14}>
                  U
                </text>
                <text x={295} y={OY + 90} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize={11}>
                  4×k
                </text>
                <text x={340} y={140} fill="white" fontSize={18}>
                  ×
                </text>
                {/* Vᵀ */}
                <rect x={370} y={OY + 40} width={CELL * 4 - 3} height={50} rx={6} fill="rgba(244,114,182,0.25)" stroke="#f472b6" />
                <text x={440} y={OY + 70} textAnchor="middle" fill="#f472b6" fontSize={14}>
                  Vᵀ
                </text>
                <text x={440} y={OY + 88} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize={11}>
                  k×4
                </text>
              </>
            )}

            {step >= 2 && (
              <text x={270} y={280} fill="rgba(255,255,255,0.55)" fontSize={12}>
                Latent factors k (e.g. taste for action, comedy…)
              </text>
            )}

            {step >= 4 && (
              <text x={40} y={280} fill="#facc15" fontSize={14}>
                Alice · Movie C → 4.2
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
