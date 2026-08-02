"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Slider } from "@/components/viz/Slider";
import {
  createMatrixFactorizer,
  type MfHyperparams,
  type Rating,
} from "@/lib/ml/matrixFactorization";
import { CATEGORIES, PRODUCTS, SHOPPERS, cloneRatings } from "./data";

const DEFAULT_HP: MfHyperparams = {
  k: 3,
  learningRate: 0.02,
  reg: 0.05,
  stepsPerTick: 40,
};

function ratingColor(r: number | null, predicted: boolean) {
  if (r === null) return "transparent";
  // 1 red-ish → 5 green-ish
  const t = (r - 1) / 4;
  if (predicted) {
    return `rgba(52, 211, 153, ${0.15 + t * 0.45})`;
  }
  const rC = Math.round(96 + t * (52 - 96));
  const gC = Math.round(165 + t * (211 - 165));
  const bC = Math.round(250 + t * (153 - 250));
  return `rgba(${rC},${gC},${bC},0.35)`;
}

export function RatingLab() {
  const [ratings, setRatings] = useState<Rating[][]>(() => cloneRatings());
  const [hp, setHp] = useState<MfHyperparams>({ ...DEFAULT_HP });
  const [playing, setPlaying] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [rmse, setRmse] = useState(0);
  const [selectedUser, setSelectedUser] = useState(0);
  const [showPredictions, setShowPredictions] = useState(true);
  const [tick, setTick] = useState(0);
  const [category, setCategory] = useState<string>(CATEGORIES[0] ?? "All");

  const visibleItems = useMemo(
    () =>
      PRODUCTS.map((p, index) => ({ p, index })).filter(
        ({ p }) => category === "All" || p.category === category,
      ),
    [category],
  );

  const factorizer = useMemo(
    () => createMatrixFactorizer(SHOPPERS.length, PRODUCTS.length, hp),
    [hp],
  );

  const rebuild = useCallback(() => {
    factorizer.reset();
    setEpoch(0);
    setRmse(0);
    setTick((t) => t + 1);
  }, [factorizer]);

  useEffect(() => {
    setPlaying(false);
    rebuild();
  }, [rebuild]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const state = factorizer.step(ratings);
      setEpoch(state.epoch);
      setRmse(state.rmse);
      setTick((t) => t + 1);
    }, 40);
    return () => window.clearInterval(id);
  }, [playing, factorizer, ratings]);

  const predicted = useMemo(() => {
    void tick;
    return factorizer.reconstruct(ratings);
  }, [factorizer, ratings, tick]);

  const recommendations = useMemo(() => {
    void tick;
    return factorizer.recommend(ratings, selectedUser, 3);
  }, [factorizer, ratings, selectedUser, tick]);

  function cycleRating(u: number, i: number) {
    setPlaying(false);
    setRatings((prev) => {
      const next = prev.map((row) => [...row]);
      const cur = next[u][i];
      // null → 1 → 2 → 3 → 4 → 5 → null
      if (cur === null) next[u][i] = 1;
      else if (cur >= 5) next[u][i] = null;
      else next[u][i] = cur + 1;
      return next;
    });
  }

  function clearUser(u: number) {
    setPlaying(false);
    setRatings((prev) => {
      const next = prev.map((row) => [...row]);
      next[u] = next[u].map(() => null);
      return next;
    });
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-white/60">
        {PRODUCTS.length} DummyJSON products (with photos in Live store) across{" "}
        {CATEGORIES.length} categories. Click a cell to set a shopper’s rating (1–5), leave blanks
        for “not bought yet,” then train — the model fills missing scores and recommends products.
        Filter columns by category to keep the matrix readable.
      </p>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`rounded-md px-2.5 py-1 text-xs ${
              category === c
                ? "bg-emerald-500/90 text-slate-950"
                : "border border-white/15 text-white/65 hover:bg-white/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-900/50 p-3">
            <table className="w-full min-w-[640px] border-collapse text-center text-xs">
              <thead>
                <tr>
                  <th className="sticky left-0 bg-slate-950/80 px-2 py-2 text-left text-white/40">
                    Shopper ↓ / {category} →
                  </th>
                  {visibleItems.map(({ p }) => (
                    <th key={p.id} className="px-1 py-2 font-medium text-white/70">
                      <div className="mx-auto max-w-[72px] leading-tight">{p.short}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SHOPPERS.map((user, u) => (
                  <tr key={user.id} className={u === selectedUser ? "bg-emerald-500/5" : ""}>
                    <th className="sticky left-0 bg-slate-950/80 px-2 py-1.5 text-left">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(u)}
                        className={`rounded px-1.5 py-0.5 text-sm ${
                          u === selectedUser
                            ? "bg-emerald-500/20 text-emerald-200"
                            : "text-white/70 hover:bg-white/10"
                        }`}
                      >
                        {user.name}
                      </button>
                    </th>
                    {visibleItems.map(({ p, index: i }) => {
                      const known = ratings[u][i];
                      const pred = predicted[u][i];
                      const display = known ?? (showPredictions ? pred : null);
                      const isPred = known === null && showPredictions;
                      return (
                        <td key={p.id} className="p-1">
                          <button
                            type="button"
                            onClick={() => cycleRating(u, i)}
                            title={
                              known === null
                                ? `Predicted ${pred.toFixed(1)} — click to rate`
                                : `Rated ${known} — click to change`
                            }
                            className={`flex h-10 w-full min-w-[48px] items-center justify-center rounded-md border text-sm font-mono transition-colors ${
                              known === null
                                ? "border-dashed border-white/15 text-emerald-300/90 hover:border-emerald-400/40"
                                : "border-white/20 text-white hover:border-white/40"
                            }`}
                            style={{ background: ratingColor(display, isPred) }}
                          >
                            {display === null ? "·" : isPred ? pred.toFixed(1) : known}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[11px] text-white/40">
              Solid cells = real ratings you set · Dashed green cells = model predictions for
              missing ratings · Click a shopper’s name to focus recommendations
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-3">
            <button
              type="button"
              onClick={() => {
                if (epoch === 0) factorizer.reset();
                setPlaying(true);
              }}
              className="rounded-md bg-emerald-500/90 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
            >
              {playing ? "Training…" : "▶ Start training"}
            </button>
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
            >
              Pause
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                rebuild();
              }}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
            >
              Reset model
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setRatings(cloneRatings());
                rebuild();
              }}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
            >
              Reset ratings
            </button>
            <label className="ml-2 flex items-center gap-2 text-xs text-white/55">
              <input
                type="checkbox"
                checked={showPredictions}
                onChange={(e) => setShowPredictions(e.target.checked)}
                className="accent-emerald-400"
              />
              Show predictions
            </label>
            <div className="ml-auto flex gap-4 text-sm">
              <Metric label="Updates" value={String(epoch)} />
              <Metric label="RMSE" value={rmse.toFixed(3)} />
            </div>
          </div>

          {/* Recommendations */}
          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-white/80">
                Recommended for {SHOPPERS[selectedUser].name}
              </h3>
              <button
                type="button"
                onClick={() => clearUser(selectedUser)}
                className="text-xs text-white/40 hover:text-white/70"
              >
                Clear {SHOPPERS[selectedUser].name}&apos;s ratings
              </button>
            </div>
            <p className="mt-1 text-xs text-white/45">
              Unrated products ranked by predicted score (higher ≈ more likely to like).
            </p>
            {recommendations.length === 0 ? (
              <p className="mt-3 text-sm text-white/50">
                {SHOPPERS[selectedUser].name} has rated everything — clear some cells to see
                recommendations.
              </p>
            ) : (
              <ol className="mt-3 space-y-2">
                {recommendations.map((rec, rank) => {
                  const product = PRODUCTS[rec.item];
                  return (
                    <li
                      key={product.id}
                      className="flex items-start gap-3 rounded-md bg-black/20 px-3 py-2"
                    >
                      <span className="font-mono text-emerald-300">{rank + 1}.</span>
                      <div className="flex-1">
                        <div className="text-sm text-white/90">
                          {product.brand} {product.name}
                        </div>
                        <div className="text-xs text-white/40">{product.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm text-emerald-300">
                          {rec.score.toFixed(2)}
                        </div>
                        <div className="text-[10px] text-white/35">pred. stars</div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <div className="space-y-4 rounded-lg border border-white/10 bg-white/5 p-4">
            <h2 className="text-sm font-semibold text-white/80">Model setup</h2>
            <p className="text-xs text-white/45">
              Learns R ≈ U × Vᵀ with SGD on known ratings only — classic collaborative filtering.
            </p>
            <Slider
              label="Latent factors (k)"
              value={hp.k}
              min={2}
              max={8}
              step={1}
              onChange={(k) => {
                setHp((h) => ({ ...h, k }));
                setPlaying(false);
              }}
              hint="Hidden taste dimensions (e.g. “loves audio”, “into outdoors”)."
            />
            <Slider
              label="Learning rate"
              value={hp.learningRate}
              min={0.005}
              max={0.08}
              step={0.005}
              onChange={(learningRate) => {
                setHp((h) => ({ ...h, learningRate }));
                setPlaying(false);
              }}
              formatValue={(v) => v.toFixed(3)}
            />
            <Slider
              label="Regularization"
              value={hp.reg}
              min={0}
              max={0.2}
              step={0.01}
              onChange={(reg) => {
                setHp((h) => ({ ...h, reg }));
                setPlaying(false);
              }}
              formatValue={(v) => v.toFixed(2)}
              hint="Keeps latent vectors from growing too large."
            />
            <Slider
              label="SGD steps per tick"
              value={hp.stepsPerTick}
              min={5}
              max={100}
              step={5}
              onChange={(stepsPerTick) => {
                setHp((h) => ({ ...h, stepsPerTick }));
                setPlaying(false);
              }}
            />
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/50">
            <p className="font-medium text-white/70">Try this</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Rate Sony XM5 highly for Maya, leave Dyson blank — see if it recommends home gear.</li>
              <li>Give Kai 5★ on Air Max + LEGO, train, check what else ranks high.</li>
              <li>Watch RMSE fall as predictions fit the known stars.</li>
              <li>
                Merchandise names are real products; the rating grid is a teaching sample, not live
                store data.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-white/40">{label}</div>
      <div className="font-mono text-emerald-300">{value}</div>
    </div>
  );
}
