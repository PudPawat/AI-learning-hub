"use client";

import { AnimatePresence, motion } from "framer-motion";
import { StepControls } from "@/components/viz/StepControls";
import { VizFrame } from "@/components/viz/VizFrame";
import { useStepPlayer } from "@/components/viz/useStepPlayer";

const LABELS = [
  "Agent + environment: a robot on a grid with a goal (★) and walls.",
  "The robot picks an action (↑ → ↓ ←) and moves one cell.",
  "Environment returns a reward: step cost, wall bump, or goal bonus.",
  "Update Q(state, action) toward reward + discounted best next Q.",
  "Repeat many episodes — a greedy policy finds a path to the goal.",
];

const COLS = 6;
const ROWS = 4;
const CELL = 70;
const OX = 90;
const OY = 70;

const WALLS = new Set(["2,1", "2,2", "3,2"]);
const START = { x: 0, y: 0 };
const GOAL = { x: 5, y: 3 };

// Scripted path for the animation
const PATH = [
  { x: 0, y: 0 },
  { x: 1, y: 0 },
  { x: 1, y: 1 },
  { x: 1, y: 2 },
  { x: 1, y: 3 },
  { x: 2, y: 3 },
  { x: 3, y: 3 },
  { x: 4, y: 3 },
  { x: 5, y: 3 },
];

function cellCenter(x: number, y: number) {
  return { cx: OX + x * CELL + CELL / 2, cy: OY + y * CELL + CELL / 2 };
}

export function Visual() {
  const { step, playing, toggle, replay, goTo } = useStepPlayer(LABELS.length, 2000);

  const pathIdx =
    step === 0 ? 0 : step === 4 ? PATH.length - 1 : Math.min(step, PATH.length - 1);
  const robot = PATH[pathIdx];
  const showReward = step >= 2;
  const showQ = step >= 3;
  const showPolicy = step >= 4;

  const rewardLabel =
    step === 2
      ? "r = −0.05 (step)"
      : step >= 4
        ? "r = +1 (goal!)"
        : "r = −0.05";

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
            <text x={OX} y={40} fill="rgba(255,255,255,0.5)" fontSize={13}>
              2D gridworld · Q-learning loop
            </text>

            {Array.from({ length: ROWS }, (_, y) =>
              Array.from({ length: COLS }, (_, x) => {
                const wall = WALLS.has(`${x},${y}`);
                const goal = x === GOAL.x && y === GOAL.y;
                const start = x === START.x && y === START.y;
                return (
                  <rect
                    key={`${x}-${y}`}
                    x={OX + x * CELL}
                    y={OY + y * CELL}
                    width={CELL - 2}
                    height={CELL - 2}
                    rx={6}
                    fill={
                      wall
                        ? "rgba(100,116,139,0.55)"
                        : goal
                          ? "rgba(52,211,153,0.25)"
                          : start
                            ? "rgba(96,165,250,0.15)"
                            : "rgba(255,255,255,0.04)"
                    }
                    stroke="rgba(255,255,255,0.12)"
                  />
                );
              }),
            )}

            {/* Goal star */}
            <text
              x={cellCenter(GOAL.x, GOAL.y).cx}
              y={cellCenter(GOAL.x, GOAL.y).cy + 6}
              textAnchor="middle"
              fontSize={22}
              fill="#34d399"
            >
              ★
            </text>

            {showPolicy &&
              PATH.slice(0, -1).map((p, i) => {
                const a = cellCenter(p.x, p.y);
                const b = cellCenter(PATH[i + 1].x, PATH[i + 1].y);
                return (
                  <line
                    key={`p-${i}`}
                    x1={a.cx}
                    y1={a.cy}
                    x2={b.cx}
                    y2={b.cy}
                    stroke="#facc15"
                    strokeWidth={3}
                    strokeLinecap="round"
                    opacity={0.7}
                  />
                );
              })}

            {/* Robot */}
            <motion.g
              animate={{
                x: cellCenter(robot.x, robot.y).cx,
                y: cellCenter(robot.x, robot.y).cy,
              }}
              initial={false}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <circle r={16} fill="#38bdf8" stroke="white" strokeWidth={2} />
              <circle cx={-5} cy={-3} r={2.5} fill="#0f172a" />
              <circle cx={5} cy={-3} r={2.5} fill="#0f172a" />
              <path d="M -6 5 Q 0 10 6 5" stroke="#0f172a" strokeWidth={2} fill="none" />
            </motion.g>

            {step >= 1 && step < 4 && (
              <text
                x={OX + COLS * CELL + 16}
                y={OY + 30}
                fill="#fbbf24"
                fontSize={14}
              >
                action →
              </text>
            )}

            {showReward && (
              <text
                x={OX + COLS * CELL + 16}
                y={OY + 60}
                fill="#34d399"
                fontSize={14}
                fontFamily="ui-monospace, monospace"
              >
                {rewardLabel}
              </text>
            )}

            {showQ && (
              <text
                x={OX}
                y={OY + ROWS * CELL + 36}
                fill="rgba(255,255,255,0.65)"
                fontSize={13}
                fontFamily="ui-monospace, monospace"
              >
                Q(s,a) ← Q(s,a) + α [ r + γ max Q(s′,·) − Q(s,a) ]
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
