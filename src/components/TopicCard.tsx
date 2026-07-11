"use client";

import Link from "next/link";
import type { TopicMeta } from "@/topics/types";
import { useProgress } from "@/lib/useProgress";

export function TopicCard({ meta }: { meta: TopicMeta }) {
  const { isComplete } = useProgress();
  const complete = isComplete(meta.slug);

  return (
    <Link
      href={`/topics/${meta.slug}`}
      className="group flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:border-emerald-400/40 hover:bg-white/10"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-medium text-white">{meta.title}</h3>
          {complete && (
            <span className="shrink-0 text-xs font-medium text-emerald-400">✓</span>
          )}
        </div>
        <p className="mt-1 text-sm text-white/60">{meta.summary}</p>
      </div>
    </Link>
  );
}
