"use client";

import Link from "next/link";

export function PlaygroundTabs({ active }: { active: "classification" | "regression" }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <Link
        href="/playground"
        className={`rounded-md px-3 py-1.5 text-sm ${
          active === "classification"
            ? "bg-emerald-500/90 text-slate-950"
            : "border border-white/15 text-white/70 hover:bg-white/10"
        }`}
      >
        Classification
      </Link>
      <Link
        href="/playground/regression"
        className={`rounded-md px-3 py-1.5 text-sm ${
          active === "regression"
            ? "bg-emerald-500/90 text-slate-950"
            : "border border-white/15 text-white/70 hover:bg-white/10"
        }`}
      >
        Regression
      </Link>
    </div>
  );
}
