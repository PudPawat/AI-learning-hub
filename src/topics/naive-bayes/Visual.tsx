"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "A new email arrives. We want to decide: spam or not spam?",
  "Priors: spam is less common (30%) than not-spam (70%).",
  "Each word has a likelihood under spam vs not-spam (shown as bars).",
  "Multiply prior × all likelihoods for each class (the 'naive' product).",
  "Spam scores higher — classify as spam.",
];

const FEATURES = [
  { word: "free", spam: 0.8, ham: 0.2 },
  { word: "win", spam: 0.7, ham: 0.15 },
  { word: "meeting", spam: 0.1, ham: 0.55 },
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
            <rect
              x={40}
              y={30}
              width={200}
              height={50}
              rx={8}
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(255,255,255,0.25)"
            />
            <text x={140} y={60} textAnchor="middle" fill="white" fontSize={14}>
              Email: &quot;free win meeting&quot;
            </text>

            {step >= 1 && (
              <>
                <text x={320} y={48} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  Prior
                </text>
                <rect x={320} y={58} width={100} height={28} rx={6} fill="#f472b6" fillOpacity={0.85} />
                <text x={370} y={77} textAnchor="middle" fill="#0f172a" fontSize={13} fontWeight="bold">
                  Spam 0.30
                </text>
                <rect x={440} y={58} width={110} height={28} rx={6} fill="#60a5fa" fillOpacity={0.85} />
                <text x={495} y={77} textAnchor="middle" fill="#0f172a" fontSize={13} fontWeight="bold">
                  Ham 0.70
                </text>
              </>
            )}

            {step >= 2 &&
              FEATURES.map((f, i) => {
                const y = 120 + i * 55;
                return (
                  <g key={f.word}>
                    <text x={50} y={y + 14} fill="white" fontSize={14}>
                      {f.word}
                    </text>
                    <rect x={130} y={y} width={f.spam * 140} height={16} rx={3} fill="#f472b6" />
                    <text x={280} y={y + 13} fill="#f472b6" fontSize={11}>
                      P(|spam)={f.spam}
                    </text>
                    <rect x={130} y={y + 22} width={f.ham * 140} height={16} rx={3} fill="#60a5fa" />
                    <text x={280} y={y + 35} fill="#60a5fa" fontSize={11}>
                      P(|ham)={f.ham}
                    </text>
                  </g>
                );
              })}

            {step >= 3 && (
              <>
                <text x={420} y={160} fill="rgba(255,255,255,0.55)" fontSize={12}>
                  Score ∝ prior × ∏ P(w|c)
                </text>
                <text x={420} y={200} fill="#f472b6" fontSize={15} fontWeight="bold">
                  Spam ≈ 0.0134
                </text>
                <text x={420} y={230} fill="#60a5fa" fontSize={15} fontWeight="bold">
                  Ham ≈ 0.0116
                </text>
              </>
            )}

            {step >= 4 && (
              <g>
                <rect x={400} y={270} width={150} height={40} rx={8} fill="#facc15" fillOpacity={0.9} />
                <text x={475} y={295} textAnchor="middle" fill="#0f172a" fontSize={15} fontWeight="bold">
                  → Spam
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
