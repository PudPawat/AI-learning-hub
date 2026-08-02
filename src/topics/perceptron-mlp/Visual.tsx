"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "A single perceptron: weighted inputs → sum → activation → output.",
  "It draws one linear decision boundary — fine for simple problems.",
  "XOR (and many real tasks) cannot be separated by one line.",
  "Add hidden layers: each neuron learns a piece of the pattern.",
  "Signals flow forward; stacked nonlinearities unlock complex functions.",
];

function Neuron({
  cx,
  cy,
  active,
  label,
}: {
  cx: number;
  cy: number;
  active?: boolean;
  label?: string;
}) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={18}
        fill={active ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.08)"}
        stroke={active ? "#34d399" : "rgba(255,255,255,0.35)"}
        strokeWidth={active ? 2.5 : 1.5}
      />
      {label && (
        <text x={cx} y={cy + 5} textAnchor="middle" fill="white" fontSize={11}>
          {label}
        </text>
      )}
    </g>
  );
}

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1800);
  const showMlp = step >= 3;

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
            {!showMlp ? (
              <>
                {/* single perceptron */}
                <Neuron cx={100} cy={120} label="x₁" />
                <Neuron cx={100} cy={200} label="x₂" />
                <Neuron cx={100} cy={280} label="x₃" />
                {["w₁", "w₂", "w₃"].map((w, i) => (
                  <g key={w}>
                    <line
                      x1={118}
                      y1={120 + i * 80}
                      x2={280}
                      y2={200}
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth={2}
                    />
                    <text
                      x={180}
                      y={150 + i * 40}
                      fill="#facc15"
                      fontSize={11}
                    >
                      {w}
                    </text>
                  </g>
                ))}
                <Neuron cx={300} cy={200} active={step >= 0} label="Σ" />
                <line x1={318} y1={200} x2={400} y2={200} stroke="#34d399" strokeWidth={2.5} />
                <Neuron cx={430} cy={200} active label="σ" />
                <text x={480} y={205} fill="white" fontSize={13}>
                  y
                </text>

                {step >= 1 && (
                  <>
                    <line x1={480} y1={80} x2={560} y2={320} stroke="#60a5fa" strokeWidth={2} />
                    <circle cx={500} cy={120} r={5} fill="#60a5fa" />
                    <circle cx={520} cy={100} r={5} fill="#60a5fa" />
                    <circle cx={530} cy={280} r={5} fill="#f472b6" />
                    <circle cx={510} cy={300} r={5} fill="#f472b6" />
                  </>
                )}

                {step >= 2 && (
                  <>
                    <text x={480} y={60} fill="#f472b6" fontSize={13}>
                      XOR — no single line works
                    </text>
                    <circle cx={500} cy={140} r={5} fill="#60a5fa" />
                    <circle cx={540} cy={260} r={5} fill="#60a5fa" />
                    <circle cx={500} cy={260} r={5} fill="#f472b6" />
                    <circle cx={540} cy={140} r={5} fill="#f472b6" />
                  </>
                )}
              </>
            ) : (
              <>
                {/* MLP */}
                {[100, 180, 260].map((y, i) => (
                  <Neuron key={`in${i}`} cx={80} cy={y} label={`x${i + 1}`} active={step >= 4} />
                ))}
                {[90, 160, 230, 300].map((y, i) => (
                  <Neuron key={`h1${i}`} cx={220} cy={y} active={step >= 4} />
                ))}
                {[120, 200, 280].map((y, i) => (
                  <Neuron key={`h2${i}`} cx={360} cy={y} active={step >= 4} />
                ))}
                <Neuron cx={500} cy={200} active={step >= 4} label="y" />

                {/* connections */}
                {[100, 180, 260].map((y1) =>
                  [90, 160, 230, 300].map((y2) => (
                    <line
                      key={`${y1}-${y2}`}
                      x1={98}
                      y1={y1}
                      x2={202}
                      y2={y2}
                      stroke="rgba(52,211,153,0.25)"
                      strokeWidth={1}
                    />
                  )),
                )}
                {[90, 160, 230, 300].map((y1) =>
                  [120, 200, 280].map((y2) => (
                    <line
                      key={`h-${y1}-${y2}`}
                      x1={238}
                      y1={y1}
                      x2={342}
                      y2={y2}
                      stroke="rgba(52,211,153,0.25)"
                      strokeWidth={1}
                    />
                  )),
                )}
                {[120, 200, 280].map((y1) => (
                  <line
                    key={`o-${y1}`}
                    x1={378}
                    y1={y1}
                    x2={482}
                    y2={200}
                    stroke="rgba(52,211,153,0.35)"
                    strokeWidth={1.5}
                  />
                ))}

                <text x={60} y={50} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  input
                </text>
                <text x={200} y={50} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  hidden
                </text>
                <text x={340} y={50} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  hidden
                </text>
                <text x={480} y={50} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  out
                </text>

                {step >= 4 && (
                  <motion.circle
                    cx={80}
                    cy={180}
                    r={6}
                    fill="#facc15"
                    animate={{ cx: [80, 220, 360, 500] }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                )}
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
