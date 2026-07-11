"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const TOKENS = ["The", "cat", "sat", "down"];
const LABELS = [
  "A sequence of tokens enters one at a time.",
  "Step 1: read \"The\", create hidden state h₁.",
  "Step 2: read \"cat\" + h₁ → update to h₂.",
  "Step 3: read \"sat\" + h₂ → h₃ (memory carries forward).",
  "Step 4: final state h₄ summarizes the whole phrase.",
];

const CELL_W = 90;
const CELL_H = 70;
const TOP = 140;
const startX = 50;
const gap = 30;

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1700);
  const activeT = Math.max(0, step - 1);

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
            {TOKENS.map((tok, i) => {
              const x = startX + i * (CELL_W + gap);
              const lit = step >= 1 && i <= activeT;
              return (
                <g key={tok}>
                  <text
                    x={x + CELL_W / 2}
                    y={TOP - 50}
                    textAnchor="middle"
                    fill={lit ? "#facc15" : "rgba(255,255,255,0.4)"}
                    fontSize={14}
                  >
                    {tok}
                  </text>
                  <line
                    x1={x + CELL_W / 2}
                    y1={TOP - 35}
                    x2={x + CELL_W / 2}
                    y2={TOP}
                    stroke={lit ? "#facc15" : "rgba(255,255,255,0.2)"}
                    strokeWidth={2}
                  />
                  <rect
                    x={x}
                    y={TOP}
                    width={CELL_W}
                    height={CELL_H}
                    rx={10}
                    fill={lit ? "rgba(52,211,153,0.25)" : "rgba(255,255,255,0.06)"}
                    stroke={lit ? "#34d399" : "rgba(255,255,255,0.25)"}
                    strokeWidth={lit ? 2.5 : 1}
                  />
                  <text
                    x={x + CELL_W / 2}
                    y={TOP + CELL_H / 2 + 5}
                    textAnchor="middle"
                    fill="white"
                    fontSize={14}
                  >
                    h{i + 1}
                  </text>
                  {i < TOKENS.length - 1 && (
                    <g>
                      <line
                        x1={x + CELL_W}
                        y1={TOP + CELL_H / 2}
                        x2={x + CELL_W + gap}
                        y2={TOP + CELL_H / 2}
                        stroke={step >= 1 && i < activeT ? "#34d399" : "rgba(255,255,255,0.25)"}
                        strokeWidth={2.5}
                        markerEnd="url(#rnn-arrow)"
                      />
                    </g>
                  )}
                </g>
              );
            })}

            <defs>
              <marker id="rnn-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill="#34d399" />
              </marker>
            </defs>

            <text x={50} y={280} fill="rgba(255,255,255,0.5)" fontSize={13}>
              Same cell reused at every time step → hidden state carries memory
            </text>

            {step >= 4 && (
              <g>
                <rect x={380} y={300} width={160} height={40} rx={8} fill="#facc15" fillOpacity={0.9} />
                <text x={460} y={325} textAnchor="middle" fill="#0f172a" fontSize={13} fontWeight="bold">
                  sequence summary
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
