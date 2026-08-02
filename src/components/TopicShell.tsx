"use client";

import { useState } from "react";
import Link from "next/link";
import type { TopicModule } from "@/topics/types";
import { useProgress } from "@/lib/useProgress";

type Tab = "visual" | "playground" | "quiz";

export function TopicShell({ module }: { module: TopicModule }) {
  const [tab, setTab] = useState<Tab>("visual");
  const { isComplete, toggleComplete, loaded } = useProgress();
  const { meta, Visual, Playground, quiz, mechanism } = module;
  const complete = isComplete(meta.slug);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <Link href="/" className="text-sm text-white/50 hover:text-white/80">
        &larr; All topics
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">
            {meta.title}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-white/60">{meta.summary}</p>
          {[
            "logistic-regression",
            "knn",
            "decision-trees",
            "random-forest",
            "naive-bayes",
            "svm",
            "perceptron-mlp",
          ].includes(meta.slug) && (
            <Link
              href={`/playground?model=${meta.slug}`}
              className="mt-2 inline-block text-sm text-emerald-300/90 hover:text-emerald-200"
            >
              Open in Classification Lab →
            </Link>
          )}
          {["linear-regression", "gradient-boosting"].includes(meta.slug) && (
            <Link
              href={`/playground/regression?model=${meta.slug}&dataset=land-price`}
              className="mt-2 inline-block text-sm text-emerald-300/90 hover:text-emerald-200"
            >
              Open in Regression Lab →
            </Link>
          )}

        </div>
        <button
          disabled={!loaded}
          onClick={() => toggleComplete(meta.slug)}
          className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            complete
              ? "bg-emerald-500/90 text-slate-950 hover:bg-emerald-400"
              : "border border-white/15 text-white/70 hover:bg-white/10"
          }`}
        >
          {complete ? "✓ Completed" : "Mark as complete"}
        </button>
      </div>

      <div className="mt-6 flex gap-1 border-b border-white/10">
        <TabButton active={tab === "visual"} onClick={() => setTab("visual")}>
          Visual
        </TabButton>
        <TabButton
          active={tab === "playground"}
          disabled={!Playground}
          onClick={() => Playground && setTab("playground")}
        >
          Playground{!Playground && " · Coming soon"}
        </TabButton>
        <TabButton
          active={tab === "quiz"}
          disabled={!quiz}
          onClick={() => quiz && setTab("quiz")}
        >
          Quiz{!quiz && " · Coming soon"}
        </TabButton>
      </div>

      <div className="mt-6">
        {tab === "visual" && <Visual />}
        {tab === "playground" && Playground && <Playground />}
        {tab === "quiz" && quiz && <div>{/* quiz UI: future work */}</div>}
      </div>

      {mechanism.keyTerms && mechanism.keyTerms.length > 0 && (
        <section className="mt-8 rounded-lg border border-white/10 bg-white/5 p-4">
          <h2 className="text-sm font-semibold text-white/80">Key terms (beginner guide)</h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {mechanism.keyTerms.map((item) => (
              <div key={item.term} className="rounded-md bg-black/20 px-3 py-2.5">
                <dt className="text-sm font-medium text-emerald-300">{item.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-white/65">{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-white/10 bg-white/5 p-4">
          <h2 className="text-sm font-semibold text-white/80">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm leading-relaxed text-white/70 marker:text-white/40">
            {mechanism.howItWorks.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
        <section className="rounded-lg border border-white/10 bg-white/5 p-4">
          <h2 className="text-sm font-semibold text-white/80">Key characteristics & tips</h2>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-white/70 marker:text-white/40">
            {mechanism.characteristics.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function TabButton({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-emerald-400 text-white"
          : disabled
            ? "border-transparent text-white/30 cursor-not-allowed"
            : "border-transparent text-white/60 hover:text-white/90"
      }`}
    >
      {children}
    </button>
  );
}
