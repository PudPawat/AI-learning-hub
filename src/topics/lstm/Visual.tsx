"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "LSTM cell: a cell state highway carries long-term memory.",
  "Forget gate: decide what old memory to drop (σ near 0 = forget).",
  "Input gate: decide what new info from xₜ to write into memory.",
  "Update cell state: forget some, add some → cₜ.",
  "Output gate: filter cell state into hidden state hₜ for this step.",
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
            {/* cell state highway */}
            <rect
              x={60}
              y={70}
              width={480}
              height={36}
              rx={18}
              fill={step >= 3 ? "rgba(52,211,153,0.25)" : "rgba(255,255,255,0.08)"}
              stroke={step >= 3 ? "#34d399" : "rgba(255,255,255,0.3)"}
              strokeWidth={2}
            />
            <text x={300} y={93} textAnchor="middle" fill="white" fontSize={13}>
              cell state cₜ (memory highway)
            </text>

            {/* main box */}
            <rect
              x={120}
              y={140}
              width={360}
              height={180}
              rx={14}
              fill="rgba(255,255,255,0.05)"
              stroke="rgba(255,255,255,0.25)"
            />

            {/* gates */}
            {[
              { label: "Forget", x: 160, active: step >= 1, color: "#f472b6" },
              { label: "Input", x: 280, active: step >= 2, color: "#60a5fa" },
              { label: "Output", x: 400, active: step >= 4, color: "#facc15" },
            ].map((g) => (
              <g key={g.label}>
                <rect
                  x={g.x}
                  y={180}
                  width={80}
                  height={50}
                  rx={8}
                  fill={g.active ? g.color : "rgba(255,255,255,0.08)"}
                  fillOpacity={g.active ? 0.85 : 1}
                  stroke={g.active ? g.color : "rgba(255,255,255,0.3)"}
                  strokeWidth={2}
                />
                <text
                  x={g.x + 40}
                  y={210}
                  textAnchor="middle"
                  fill={g.active ? "#0f172a" : "white"}
                  fontSize={13}
                  fontWeight="bold"
                >
                  {g.label}
                </text>
              </g>
            ))}

            {/* arrows from gates to highway */}
            {step >= 1 && (
              <line x1={200} y1={180} x2={200} y2={106} stroke="#f472b6" strokeWidth={2} strokeDasharray="4 3" />
            )}
            {step >= 2 && (
              <line x1={320} y1={180} x2={320} y2={106} stroke="#60a5fa" strokeWidth={2} strokeDasharray="4 3" />
            )}
            {step >= 4 && (
              <line x1={440} y1={180} x2={440} y2={106} stroke="#facc15" strokeWidth={2} strokeDasharray="4 3" />
            )}

            {/* inputs */}
            <text x={40} y={250} fill="rgba(255,255,255,0.55)" fontSize={13}>
              xₜ
            </text>
            <line x1={60} y1={245} x2={120} y2={245} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
            <text x={40} y={290} fill="rgba(255,255,255,0.55)" fontSize={13}>
              hₜ₋₁
            </text>
            <line x1={60} y1={285} x2={120} y2={285} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />

            {/* outputs */}
            {step >= 4 && (
              <>
                <line x1={480} y1={245} x2={540} y2={245} stroke="#facc15" strokeWidth={2.5} />
                <text x={550} y={250} fill="#facc15" fontSize={14} fontWeight="bold">
                  hₜ
                </text>
              </>
            )}

            {step >= 3 && (
              <text x={300} y={350} textAnchor="middle" fill="#34d399" fontSize={13}>
                cₜ = forget(cₜ₋₁) + input(new)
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
