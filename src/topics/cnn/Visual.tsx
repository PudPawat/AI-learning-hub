"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "An image is a grid of pixels (shown as cells).",
  "A small filter slides across the grid — convolution.",
  "Each position produces one value in a feature map.",
  "Pooling shrinks the map, keeping the strongest signals.",
  "Stack more layers: edges → textures → object parts.",
];

const GRID = 6;
const CELL = 28;
const OX = 40;
const OY = 80;

const FILTER_POS = [
  { r: 0, c: 0 },
  { r: 1, c: 1 },
  { r: 2, c: 2 },
  { r: 3, c: 2 },
];

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 1700);
  const fp = FILTER_POS[Math.min(step, FILTER_POS.length - 1)];

  return (
    <div>
      <VizFrame>
        <AnimatePresence mode="sync">
          <motion.g
            key={step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <text x={OX} y={55} fill="rgba(255,255,255,0.5)" fontSize={12}>
              Input image
            </text>

            {Array.from({ length: GRID }, (_, r) =>
              Array.from({ length: GRID }, (_, c) => {
                const shade = 0.08 + ((r + c) % 3) * 0.06;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={OX + c * CELL}
                    y={OY + r * CELL}
                    width={CELL - 2}
                    height={CELL - 2}
                    fill={`rgba(255,255,255,${shade})`}
                    stroke="rgba(255,255,255,0.15)"
                  />
                );
              }),
            )}

            {step >= 1 && step < 3 && (
              <rect
                x={OX + fp.c * CELL}
                y={OY + fp.r * CELL}
                width={CELL * 3 - 2}
                height={CELL * 3 - 2}
                fill="rgba(52,211,153,0.2)"
                stroke="#34d399"
                strokeWidth={2.5}
              />
            )}

            {step >= 1 && (
              <text x={OX + 200} y={55} fill="#34d399" fontSize={12}>
                3×3 filter
              </text>
            )}

            {step >= 2 && (
              <>
                <text x={280} y={55} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  Feature map
                </text>
                {Array.from({ length: 4 }, (_, r) =>
                  Array.from({ length: 4 }, (_, c) => (
                    <rect
                      key={`fm${r}${c}`}
                      x={280 + c * 32}
                      y={OY + r * 32}
                      width={30}
                      height={30}
                      rx={3}
                      fill={`rgba(52,211,153,${0.15 + ((r * c) % 3) * 0.2})`}
                      stroke="#34d399"
                      strokeWidth={1}
                    />
                  )),
                )}
              </>
            )}

            {step >= 3 && (
              <>
                <text x={450} y={55} fill="rgba(255,255,255,0.5)" fontSize={12}>
                  Pooled
                </text>
                {Array.from({ length: 2 }, (_, r) =>
                  Array.from({ length: 2 }, (_, c) => (
                    <rect
                      key={`p${r}${c}`}
                      x={460 + c * 44}
                      y={OY + 40 + r * 44}
                      width={40}
                      height={40}
                      rx={4}
                      fill="rgba(250,204,21,0.35)"
                      stroke="#facc15"
                    />
                  )),
                )}
              </>
            )}

            {step >= 4 && (
              <g>
                {["edges", "textures", "objects"].map((label, i) => (
                  <g key={label}>
                    <rect
                      x={40 + i * 170}
                      y={310}
                      width={150}
                      height={40}
                      rx={8}
                      fill="rgba(255,255,255,0.06)"
                      stroke={i === 2 ? "#facc15" : "rgba(255,255,255,0.25)"}
                    />
                    <text x={115 + i * 170} y={335} textAnchor="middle" fill="white" fontSize={13}>
                      {label}
                    </text>
                    {i < 2 && (
                      <text x={195 + i * 170} y={335} fill="rgba(255,255,255,0.4)" fontSize={16}>
                        →
                      </text>
                    )}
                  </g>
                ))}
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
