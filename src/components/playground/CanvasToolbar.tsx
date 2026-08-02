"use client";

import type { PaintMode } from "./DecisionBoundaryCanvas";

interface Props {
  paintMode: PaintMode;
  onPaintMode: (mode: PaintMode) => void;
  pointCount: number;
  onClear: () => void;
  onRegenerate: () => void;
  onCopyLink: () => void;
  copied: boolean;
  canRegenerate: boolean;
}

export function CanvasToolbar({
  paintMode,
  onPaintMode,
  pointCount,
  onClear,
  onRegenerate,
  onCopyLink,
  copied,
  canRegenerate,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-2">
      <span className="px-1 text-[11px] uppercase tracking-wide text-white/40">Paint</span>
      <ModeBtn
        active={paintMode === "add0"}
        onClick={() => onPaintMode("add0")}
        className="bg-sky-500/20 text-sky-200 ring-sky-400/50"
      >
        ● Blue
      </ModeBtn>
      <ModeBtn
        active={paintMode === "add1"}
        onClick={() => onPaintMode("add1")}
        className="bg-pink-500/20 text-pink-200 ring-pink-400/50"
      >
        ● Pink
      </ModeBtn>
      <ModeBtn
        active={paintMode === "erase"}
        onClick={() => onPaintMode("erase")}
        className="bg-white/10 text-white/80 ring-white/30"
      >
        Eraser
      </ModeBtn>

      <span className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />

      <button
        type="button"
        onClick={onClear}
        className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-white/60 hover:bg-white/10"
      >
        Clear points
      </button>
      <button
        type="button"
        onClick={onRegenerate}
        disabled={!canRegenerate}
        className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-white/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
        title="New random sample of the current toy dataset"
      >
        Shuffle data
      </button>
      <button
        type="button"
        onClick={onCopyLink}
        className="rounded-md border border-emerald-500/30 px-2.5 py-1 text-xs text-emerald-300/90 hover:bg-emerald-500/10"
      >
        {copied ? "Link copied!" : "Copy share link"}
      </button>

      <span className="ml-auto font-mono text-xs text-white/40">{pointCount} points</span>
    </div>
  );
}

function ModeBtn({
  active,
  onClick,
  className,
  children,
}: {
  active: boolean;
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
        active ? `ring-1 ${className}` : "border border-white/10 text-white/55 hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}
