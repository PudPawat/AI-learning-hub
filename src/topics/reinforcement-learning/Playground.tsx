"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Slider } from "@/components/viz/Slider";
import {
  ACTION_DELTA,
  ACTIONS,
  type Action,
  argmaxQ,
  createDefaultWorld,
  createQTable,
  greedyPath,
  isGoal,
  isWall,
  maxQ,
  mulberry32,
  qLearnStep,
  runEpisode,
  selectAction,
  type QHyperparams,
} from "@/lib/ml/qLearning";

const CELL = 52;
const PAD = 12;

export function Playground() {
  const world = useMemo(() => createDefaultWorld(), []);
  const [Q, setQ] = useState(() => createQTable(world));
  const [hp, setHp] = useState<QHyperparams>({
    alpha: 0.45,
    gamma: 0.95,
    epsilon: 0.35,
  });
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(2); // episodes-per-tick multiplier
  const [autoDecay, setAutoDecay] = useState(true);
  const [episode, setEpisode] = useState(0);
  const [successes, setSuccesses] = useState(0);
  const [rewardHistory, setRewardHistory] = useState<number[]>([]);
  const [live, setLive] = useState({
    x: world.start.x,
    y: world.start.y,
    steps: 0,
    reward: 0,
  });
  const [showValues, setShowValues] = useState(true);
  const [showPolicy, setShowPolicy] = useState(true);
  const [demoPath, setDemoPath] = useState<{ x: number; y: number }[] | null>(null);
  const [demoIdx, setDemoIdx] = useState(0);

  const rng = useRef(mulberry32(7));
  const QRef = useRef(Q);
  const hpRef = useRef(hp);
  const episodeRef = useRef(0);
  QRef.current = Q;
  hpRef.current = hp;
  episodeRef.current = episode;

  const trainBatch = useCallback(
    (batch: number, visualizeLast: boolean) => {
      const base = hpRef.current;
      const table = QRef.current.map((row) => row.map((c) => [...c]));
      const rewards: number[] = [];
      let wins = 0;
      let lastPos = { x: world.start.x, y: world.start.y, steps: 0, reward: 0 };
      const startEps = 0.35;

      for (let i = 0; i < batch; i++) {
        const eps = autoDecay
          ? Math.max(0.05, startEps * Math.exp(-(episodeRef.current + i) / 100))
          : base.epsilon;
        const useHp = { ...base, epsilon: eps };

        if (visualizeLast && i === batch - 1) {
          let x = world.start.x;
          let y = world.start.y;
          let reward = 0;
          let steps = 0;
          while (steps < world.maxSteps) {
            const action = selectAction(table, x, y, useHp.epsilon, rng.current);
            const next = qLearnStep(world, table, x, y, action, useHp);
            reward += next.reward;
            steps++;
            x = next.x;
            y = next.y;
            if (next.done) {
              wins++;
              break;
            }
          }
          rewards.push(reward);
          lastPos = { x, y, steps, reward };
        } else {
          const stats = runEpisode(world, table, useHp, rng.current);
          rewards.push(stats.reward);
          if (stats.reachedGoal) wins++;
        }
      }

      setQ(table);
      setEpisode((e) => e + batch);
      setSuccesses((s) => s + wins);
      setRewardHistory((h) => [...h, ...rewards].slice(-80));
      setLive(lastPos);
      setDemoPath(null);
      if (autoDecay) {
        const nextEps = Math.max(
          0.05,
          startEps * Math.exp(-(episodeRef.current + batch) / 100),
        );
        setHp((h) => ({ ...h, epsilon: nextEps }));
      }
    },
    [autoDecay, world],
  );

  const reset = useCallback(() => {
    setPlaying(false);
    setQ(createQTable(world));
    setEpisode(0);
    setSuccesses(0);
    setRewardHistory([]);
    setLive({ x: world.start.x, y: world.start.y, steps: 0, reward: 0 });
    setDemoPath(null);
    setDemoIdx(0);
    setHp({ alpha: 0.45, gamma: 0.95, epsilon: 0.35 });
    rng.current = mulberry32(7);
  }, [world]);

  // Training loop — many episodes per tick so a usable policy appears in a few seconds
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      trainBatch(Math.max(4, Math.round(speed * 8)), true);
    }, 50);
    return () => clearInterval(id);
  }, [playing, speed, trainBatch]);

  // Demo greedy path animation when not training
  useEffect(() => {
    if (playing || !demoPath || demoPath.length === 0) return;
    if (demoIdx >= demoPath.length - 1) return;
    const id = window.setTimeout(() => setDemoIdx((i) => i + 1), 220);
    return () => clearTimeout(id);
  }, [playing, demoPath, demoIdx]);

  const robotPos = demoPath ? demoPath[Math.min(demoIdx, demoPath.length - 1)] : live;

  const path = useMemo(() => greedyPath(world, Q), [world, Q]);
  const avgRecent =
    rewardHistory.length === 0
      ? 0
      : rewardHistory.slice(-20).reduce((a, b) => a + b, 0) /
        Math.min(20, rewardHistory.length);

  function runDemo() {
    setPlaying(false);
    const p = greedyPath(world, QRef.current);
    setDemoPath(p);
    setDemoIdx(0);
    setLive({
      x: world.start.x,
      y: world.start.y,
      steps: p.length - 1,
      reward: 0,
    });
  }

  const W = PAD * 2 + world.width * CELL;
  const H = PAD * 2 + world.height * CELL;

  return (
    <div className="space-y-4">
      <p className="text-sm text-white/60">
        Watch a 2D robot learn to reach the goal with Q-learning. Hit <strong className="font-medium text-white/80">Train</strong>{" "}
        — a usable path usually appears within a couple of seconds. Or use{" "}
        <strong className="font-medium text-white/80">Fast train</strong> to jump ahead instantly.
      </p>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/80 p-3">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]">
              {Array.from({ length: world.height }, (_, y) =>
                Array.from({ length: world.width }, (_, x) => {
                  const wall = isWall(world, x, y);
                  const goal = isGoal(world, x, y);
                  const start = x === world.start.x && y === world.start.y;
                  const v = maxQ(Q[y][x]);
                  const heat = wall ? 0 : Math.max(0, Math.min(1, v / 10));
                  const best = argmaxQ(Q[y][x]) as Action;
                  const { dx, dy } = ACTION_DELTA[best];
                  const cx = PAD + x * CELL + CELL / 2;
                  const cy = PAD + y * CELL + CELL / 2;

                  return (
                    <g key={`${x}-${y}`}>
                      <rect
                        x={PAD + x * CELL}
                        y={PAD + y * CELL}
                        width={CELL - 2}
                        height={CELL - 2}
                        rx={7}
                        fill={
                          wall
                            ? "rgba(71,85,105,0.85)"
                            : goal
                              ? "rgba(52,211,153,0.28)"
                              : start
                                ? "rgba(56,189,248,0.18)"
                                : showValues
                                  ? `rgba(52,211,153,${0.05 + heat * 0.5})`
                                  : "rgba(255,255,255,0.04)"
                        }
                        stroke="rgba(255,255,255,0.1)"
                      />
                      {goal && (
                        <text
                          x={cx}
                          y={cy + 6}
                          textAnchor="middle"
                          fontSize={20}
                          fill="#34d399"
                        >
                          ★
                        </text>
                      )}
                      {!wall && !goal && showPolicy && (
                        <line
                          x1={cx}
                          y1={cy}
                          x2={cx + dx * 14}
                          y2={cy + dy * 14}
                          stroke="rgba(250,204,21,0.85)"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          markerEnd="url(#arrow)"
                        />
                      )}
                      {!wall && showValues && episode > 0 && !goal && (
                        <text
                          x={cx}
                          y={cy + 18}
                          textAnchor="middle"
                          fontSize={9}
                          fill="rgba(255,255,255,0.35)"
                          fontFamily="ui-monospace, monospace"
                        >
                          {v.toFixed(1)}
                        </text>
                      )}
                    </g>
                  );
                }),
              )}

              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="rgba(250,204,21,0.9)" />
                </marker>
              </defs>

              {/* Greedy path ghost when paused */}
              {!playing && path.length > 1 && demoPath === null && episode > 10 && (
                <polyline
                  fill="none"
                  stroke="rgba(250,204,21,0.35)"
                  strokeWidth={3}
                  strokeLinejoin="round"
                  points={path
                    .map(
                      (p) =>
                        `${PAD + p.x * CELL + CELL / 2},${PAD + p.y * CELL + CELL / 2}`,
                    )
                    .join(" ")}
                />
              )}

              {/* Robot */}
              <g
                transform={`translate(${PAD + robotPos.x * CELL + CELL / 2}, ${
                  PAD + robotPos.y * CELL + CELL / 2
                })`}
              >
                <circle r={15} fill="#38bdf8" stroke="white" strokeWidth={2} />
                <circle cx={-4.5} cy={-3} r={2.2} fill="#0f172a" />
                <circle cx={4.5} cy={-3} r={2.2} fill="#0f172a" />
                <path
                  d="M -5 4 Q 0 9 5 4"
                  stroke="#0f172a"
                  strokeWidth={1.8}
                  fill="none"
                />
              </g>
            </svg>
          </div>

          {/* Reward chart */}
          <div className="rounded-xl border border-white/10 bg-slate-900/40 p-3">
            <div className="mb-2 flex justify-between text-xs text-white/45">
              <span>Episode return (last {rewardHistory.length})</span>
              <span className="font-mono text-emerald-300/80">
                avg₂₀ {avgRecent.toFixed(2)}
              </span>
            </div>
            <svg viewBox="0 0 320 64" className="h-16 w-full">
              <line
                x1={0}
                y1={32}
                x2={320}
                y2={32}
                stroke="rgba(255,255,255,0.08)"
              />
              {rewardHistory.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#34d399"
                  strokeWidth={1.5}
                  points={rewardHistory
                    .map((r, i) => {
                      const x =
                        (i / Math.max(1, rewardHistory.length - 1)) * 320;
                      const y = 52 - ((r + 2) / 14) * 44;
                      return `${x},${Math.max(4, Math.min(60, y))}`;
                    })
                    .join(" ")}
                />
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="rounded-md bg-emerald-500/90 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
            >
              {playing ? "Pause" : "Train"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                trainBatch(250, true);
              }}
              className="rounded-md border border-emerald-400/40 px-3 py-1.5 text-sm text-emerald-200 hover:bg-emerald-500/15"
            >
              Fast train
            </button>
            <button
              type="button"
              onClick={runDemo}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/80 hover:bg-white/10"
            >
              Demo policy
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/80 hover:bg-white/10"
            >
              Reset
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <Stat label="Episodes" value={String(episode)} />
            <Stat
              label="Goals hit"
              value={`${successes}`}
            />
          </div>

          <Slider
            label="Learning rate α"
            value={hp.alpha}
            min={0.05}
            max={0.8}
            step={0.05}
            onChange={(alpha) => setHp((h) => ({ ...h, alpha }))}
            formatValue={(v) => v.toFixed(2)}
          />
          <Slider
            label="Discount γ"
            value={hp.gamma}
            min={0.5}
            max={0.99}
            step={0.01}
            onChange={(gamma) => setHp((h) => ({ ...h, gamma }))}
            formatValue={(v) => v.toFixed(2)}
          />
          <Slider
            label="Explore ε"
            value={hp.epsilon}
            min={0}
            max={0.8}
            step={0.05}
            onChange={(epsilon) => {
              setAutoDecay(false);
              setHp((h) => ({ ...h, epsilon }));
            }}
            formatValue={(v) => v.toFixed(2)}
            hint="Higher = more random moves while learning"
          />
          <Slider
            label="Train speed"
            value={speed}
            min={1}
            max={6}
            step={1}
            onChange={setSpeed}
            formatValue={(v) => `${v}×`}
          />

          <label className="flex items-center gap-2 text-sm text-white/65">
            <input
              type="checkbox"
              checked={autoDecay}
              onChange={(e) => setAutoDecay(e.target.checked)}
              className="accent-emerald-400"
            />
            Auto-decay ε while training
          </label>
          <label className="flex items-center gap-2 text-sm text-white/65">
            <input
              type="checkbox"
              checked={showPolicy}
              onChange={(e) => setShowPolicy(e.target.checked)}
              className="accent-emerald-400"
            />
            Show policy arrows
          </label>
          <label className="flex items-center gap-2 text-sm text-white/65">
            <input
              type="checkbox"
              checked={showValues}
              onChange={(e) => setShowValues(e.target.checked)}
              className="accent-emerald-400"
            />
            Show Q heat / values
          </label>

          <p className="text-xs leading-relaxed text-white/40">
            Tip: click <em>Fast train</em>, then <em>Demo policy</em>. Or leave Train running —
            arrows should point to the goal within a few seconds.
          </p>

          <div className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/50">
            Actions:{" "}
            {ACTIONS.map((a) => (
              <span key={a} className="mr-2 font-mono text-white/70">
                {["↑", "→", "↓", "←"][a]}
              </span>
            ))}
            · live steps {live.steps}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 px-2 py-2">
      <div className="text-[10px] uppercase tracking-wide text-white/40">{label}</div>
      <div className="mt-0.5 font-mono text-lg text-white/90">{value}</div>
    </div>
  );
}
