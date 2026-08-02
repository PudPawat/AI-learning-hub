"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { MatrixFactorizer } from "@/lib/ml/matrixFactorization";
import { CATEGORIES, PRODUCTS } from "./data";

interface Props {
  youIndex: number;
  youRatings: (number | null)[];
  factorizer: MatrixFactorizer;
  modelTick: number;
  activeProduct: number | null;
  onOpenProduct: (index: number) => void;
  onBackToCatalog: () => void;
  onLike: (index: number) => void;
  onRecommendShown: (indices: number[]) => void;
}

export function LiveStore({
  youIndex,
  youRatings,
  factorizer,
  modelTick,
  activeProduct,
  onOpenProduct,
  onBackToCatalog,
  onLike,
  onRecommendShown,
}: Props) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  /** Last "For you" set — excluded on the next refresh so the strip rotates. */
  const prevRecs = useRef<number[]>([]);
  const lastClickCategory = useRef<string | null>(null);

  useEffect(() => {
    if (activeProduct !== null) {
      lastClickCategory.current = PRODUCTS[activeProduct].category;
    }
  }, [activeProduct]);

  const recs = useMemo(() => {
    void modelTick;
    const exclude = new Set<number>(prevRecs.current);
    if (activeProduct !== null) exclude.add(activeProduct);

    const scoreItem = (i: number) => {
      let s = factorizer.predict(youIndex, i);
      // Pull same-category items up after each click so the bar clearly shifts
      if (
        lastClickCategory.current &&
        PRODUCTS[i].category === lastClickCategory.current
      ) {
        s += 0.85;
      }
      return s;
    };

    const candidates: { item: number; score: number }[] = [];
    for (let i = 0; i < PRODUCTS.length; i++) {
      if (youRatings[i] !== null) continue;
      if (exclude.has(i)) continue;
      candidates.push({ item: i, score: scoreItem(i) });
    }
    candidates.sort((a, b) => b.score - a.score);

    // If rotation filtered too hard, refill from remaining unrated (still skip active)
    if (candidates.length < 4) {
      const need = 4 - candidates.length;
      const taken = new Set(candidates.map((c) => c.item));
      const refill: { item: number; score: number }[] = [];
      for (let i = 0; i < PRODUCTS.length; i++) {
        if (youRatings[i] !== null) continue;
        if (i === activeProduct) continue;
        if (taken.has(i)) continue;
        refill.push({ item: i, score: scoreItem(i) });
      }
      refill.sort((a, b) => b.score - a.score);
      candidates.push(...refill.slice(0, need));
    }

    return candidates.slice(0, 4);
  }, [factorizer, modelTick, youIndex, youRatings, activeProduct]);

  const shownKey = `${modelTick}:${recs.map((r) => r.item).join(",")}`;
  const lastShown = useRef("");
  useEffect(() => {
    if (!shownKey || shownKey === lastShown.current) return;
    lastShown.current = shownKey;
    prevRecs.current = recs.map((r) => r.item);
    onRecommendShown(recs.map((r) => r.item));
  }, [shownKey, recs, onRecommendShown]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.map((p, index) => ({ p, index })).filter(({ p }) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-4">
      <style>{`@keyframes mfRecFade { from { opacity: 0.35; transform: translateY(4px); } to { opacity: 1; transform: none; } }`}</style>
      <p className="text-sm text-white/60">
        Browse {PRODUCTS.length} products with photos (DummyJSON sample catalog). Opening a
        product counts as interest; liking it is a strong signal. Recommendations refresh on
        every click.
      </p>

      <div className="sticky top-2 z-10 rounded-xl border border-emerald-500/30 bg-slate-950/95 p-3 shadow-lg shadow-emerald-950/40 backdrop-blur">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] uppercase tracking-wide text-emerald-300/80">
              For you · live
            </div>
            <div className="text-xs text-white/45">
              {youRatings.some((r) => r !== null)
                ? "Refreshes on every click…"
                : "Click any product to start personalizing"}
            </div>
          </div>
          <div className="font-mono text-xs text-white/35">
            {youRatings.filter((r) => r !== null).length} signals
          </div>
        </div>
        {recs.length === 0 ? (
          <p className="text-sm text-white/50">
            You’ve engaged with every item — clear session in Analytics to restart.
          </p>
        ) : (
          <div
            key={modelTick}
            className="flex gap-2 overflow-x-auto pb-1"
            style={{ animation: "mfRecFade 0.35s ease" }}
          >
            {recs.map((rec) => {
              const p = PRODUCTS[rec.item];
              return (
                <button
                  key={`${modelTick}-${p.id}`}
                  type="button"
                  onClick={() => onOpenProduct(rec.item)}
                  className="min-w-[140px] flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left hover:border-emerald-400/40 hover:bg-emerald-500/10"
                >
                  <ProductThumb src={p.image} alt={p.short} className="mb-2 h-16 w-full" />
                  <div className="text-xs font-medium text-white/90">{p.short}</div>
                  <div className="font-mono text-[11px] text-emerald-300">
                    {rec.score.toFixed(2)}★ pred
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeProduct === null ? (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, name…"
              className="w-full rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/35 sm:max-w-xs"
            />
            <div className="text-xs text-white/40">
              Showing {filtered.length} of {PRODUCTS.length}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["All", ...CATEGORIES].map((c) => (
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
          <CatalogGrid
            items={filtered}
            youRatings={youRatings}
            onOpenProduct={onOpenProduct}
          />
        </>
      ) : (
        <ProductPage
          index={activeProduct}
          liked={youRatings[activeProduct] !== null && (youRatings[activeProduct] ?? 0) >= 5}
          signal={youRatings[activeProduct]}
          onBack={onBackToCatalog}
          onLike={() => onLike(activeProduct)}
          related={recs.filter((r) => r.item !== activeProduct).slice(0, 3)}
          onOpenRelated={onOpenProduct}
          predictScore={factorizer.predict(youIndex, activeProduct)}
        />
      )}
    </div>
  );
}

function ProductThumb({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-white/90 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function CatalogGrid({
  items,
  youRatings,
  onOpenProduct,
}: {
  items: { p: (typeof PRODUCTS)[number]; index: number }[];
  youRatings: (number | null)[];
  onOpenProduct: (i: number) => void;
}) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-white/15 px-4 py-10 text-center text-sm text-white/45">
        No products match that filter.
      </p>
    );
  }

  return (
    <div className="grid max-h-[70vh] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ p, index: i }) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onOpenProduct(i)}
          className="group rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-white/25 hover:bg-white/[0.06]"
        >
          <div className="relative mb-3">
            <ProductThumb src={p.image} alt={p.name} className="h-36 w-full" />
            <span className="absolute left-2 bottom-2 rounded bg-black/55 px-1.5 py-0.5 text-[10px] text-white/90">
              {p.category}
            </span>
            {youRatings[i] !== null && (
              <span className="absolute right-2 top-2 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-medium text-slate-950">
                {youRatings[i] === 5 ? "Liked" : `Signal ${youRatings[i]}`}
              </span>
            )}
          </div>
          <div className="text-sm font-medium text-white/90 group-hover:text-white">
            {p.brand}
          </div>
          <div className="text-xs leading-snug text-white/55">{p.name}</div>
          <div className="mt-2 text-sm text-emerald-300">${p.price}</div>
        </button>
      ))}
    </div>
  );
}

function ProductPage({
  index,
  liked,
  signal,
  onBack,
  onLike,
  related,
  onOpenRelated,
  predictScore,
}: {
  index: number;
  liked: boolean;
  signal: number | null;
  onBack: () => void;
  onLike: () => void;
  related: { item: number; score: number }[];
  onOpenRelated: (i: number) => void;
  predictScore: number;
}) {
  const p = PRODUCTS[index];
  const gallery = p.images.length > 0 ? p.images : [p.image];
  const [hero, setHero] = useState(p.image);

  useEffect(() => {
    setHero(p.images[0] ?? p.image);
  }, [p]);

  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/40 p-4 sm:p-6">
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-white/50 hover:text-white/80"
      >
        ← Back to catalog
      </button>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <ProductThumb src={hero} alt={p.name} className="aspect-square w-full" />
          {gallery.length > 1 && (
            <div className="mt-2 flex gap-2 overflow-x-auto">
              {gallery.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setHero(src)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-md border ${
                    hero === src ? "border-emerald-400/70" : "border-white/10"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-contain bg-white/90" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="text-xs uppercase tracking-wide text-white/45">{p.category}</div>
          <h2 className="mt-1 text-xl font-semibold text-white">{p.name}</h2>
          <p className="mt-1 text-sm text-white/50">{p.brand}</p>
          <p className="mt-1 text-lg text-emerald-300">${p.price}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{p.blurb}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onLike}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                liked
                  ? "bg-emerald-500/90 text-slate-950"
                  : "border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/15"
              }`}
            >
              {liked ? "★ Liked" : "♡ Love it"}
            </button>
            <div className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/50">
              Your signal: {signal === null ? "view only" : `${signal} / 5`}
              <span className="mx-2 text-white/20">·</span>
              Model score: {predictScore.toFixed(2)}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-white/80">You may also like</h3>
              <div className="mt-2 space-y-2">
                {related.map((rec) => {
                  const rp = PRODUCTS[rec.item];
                  return (
                    <button
                      key={rp.id}
                      type="button"
                      onClick={() => onOpenRelated(rec.item)}
                      className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-left hover:border-emerald-400/30"
                    >
                      <ProductThumb src={rp.image} alt={rp.short} className="h-12 w-12 shrink-0" />
                      <span className="min-w-0 flex-1 text-sm text-white/85">{rp.short}</span>
                      <span className="font-mono text-xs text-emerald-300">
                        {rec.score.toFixed(2)}★
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
