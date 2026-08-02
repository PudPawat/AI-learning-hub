"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  createMatrixFactorizer,
  type MfHyperparams,
  type Rating,
} from "@/lib/ml/matrixFactorization";
import {
  PRODUCTS,
  SHOPPERS,
  cloneRatings,
  emptyYouRatings,
  type StoreEvent,
} from "./data";
import { LiveStore } from "./LiveStore";
import { RatingLab } from "./RatingLab";
import { SessionAnalytics } from "./SessionAnalytics";

type Tab = "rating" | "store" | "analytics";

const LIVE_HP: MfHyperparams = {
  k: 3,
  learningRate: 0.05,
  reg: 0.04,
  stepsPerTick: 80,
};

/** Soft bump: view=2.5, open/click=3.5, like=5 (keep max). */
function bumpRating(current: number | null, next: number): number {
  if (current === null) return next;
  return Math.max(current, next);
}

export function Playground() {
  const [tab, setTab] = useState<Tab>("store");

  const [catalog] = useState(() => cloneRatings());
  const [youRatings, setYouRatings] = useState<(number | null)[]>(() => emptyYouRatings());
  const [events, setEvents] = useState<StoreEvent[]>([]);
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [modelTick, setModelTick] = useState(0);
  const eventId = useRef(0);

  const youIndex = SHOPPERS.length;

  const factorizer = useMemo(
    () => createMatrixFactorizer(SHOPPERS.length + 1, PRODUCTS.length, LIVE_HP),
    [],
  );

  const combinedMatrix = useCallback(
    (you: (number | null)[]): Rating[][] => [...catalog, you],
    [catalog],
  );

  const pushEvents = useCallback((batch: Omit<StoreEvent, "id" | "at">[]) => {
    const now = Date.now();
    setEvents((prev) => [
      ...prev,
      ...batch.map((e) => {
        eventId.current += 1;
        return { ...e, id: eventId.current, at: now };
      }),
    ]);
  }, []);

  const retrain = useCallback(
    (you: (number | null)[]) => {
      const matrix = combinedMatrix(you);
      // More steps so each click visibly shifts scores
      for (let i = 0; i < 18; i++) factorizer.step(matrix);
      setModelTick((t) => t + 1);
    },
    [combinedMatrix, factorizer],
  );

  useEffect(() => {
    const matrix = combinedMatrix(emptyYouRatings());
    for (let i = 0; i < 80; i++) factorizer.step(matrix);
    setModelTick((t) => t + 1);
  }, [combinedMatrix, factorizer]);

  const onOpenProduct = useCallback(
    (index: number) => {
      setActiveProduct(index);
      setYouRatings((prev) => {
        const next = [...prev];
        next[index] = bumpRating(next[index], 3.5);
        // Defer so we don't run SGD inside the state updater
        queueMicrotask(() => retrain(next));
        return next;
      });
      pushEvents([
        { type: "view", productIndex: index },
        { type: "click", productIndex: index, detail: "product page" },
      ]);
    },
    [pushEvents, retrain],
  );

  const onLike = useCallback(
    (index: number) => {
      setYouRatings((prev) => {
        const next = [...prev];
        next[index] = bumpRating(next[index], 5);
        queueMicrotask(() => retrain(next));
        return next;
      });
      pushEvents([{ type: "like", productIndex: index }]);
    },
    [pushEvents, retrain],
  );

  const onRecommendShown = useCallback(
    (indices: number[]) => {
      pushEvents(indices.map((i) => ({ type: "recommend_shown" as const, productIndex: i })));
    },
    [pushEvents],
  );

  const onClearSession = useCallback(() => {
    setYouRatings(emptyYouRatings());
    setEvents([]);
    setActiveProduct(null);
    factorizer.reset();
    const matrix = combinedMatrix(emptyYouRatings());
    for (let i = 0; i < 80; i++) factorizer.step(matrix);
    setModelTick((t) => t + 1);
  }, [combinedMatrix, factorizer]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["store", "Live store"],
            ["rating", "Rating lab"],
            ["analytics", "Session analytics"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-md px-3 py-1.5 text-sm ${
              tab === id
                ? "bg-emerald-500/90 text-slate-950"
                : "border border-white/15 text-white/70 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "rating" && <RatingLab />}
      {tab === "store" && (
        <LiveStore
          youIndex={youIndex}
          youRatings={youRatings}
          factorizer={factorizer}
          modelTick={modelTick}
          activeProduct={activeProduct}
          onOpenProduct={onOpenProduct}
          onBackToCatalog={() => setActiveProduct(null)}
          onLike={onLike}
          onRecommendShown={onRecommendShown}
        />
      )}
      {tab === "analytics" && (
        <SessionAnalytics
          events={events}
          youRatings={youRatings}
          onClearSession={onClearSession}
        />
      )}
    </div>
  );
}
