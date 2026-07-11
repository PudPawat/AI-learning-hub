"use client";

interface StepControlsProps {
  step: number;
  steps: number;
  playing: boolean;
  labels: string[];
  onToggle: () => void;
  onReplay: () => void;
  onGoTo: (i: number) => void;
}

export function StepControls({
  step,
  steps,
  playing,
  labels,
  onToggle,
  onReplay,
  onGoTo,
}: StepControlsProps) {
  return (
    <div className="mt-4 flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-white/70">{labels[step]}</p>
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5">
          {Array.from({ length: steps }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to step ${i + 1}`}
              onClick={() => onGoTo(i)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                i === step ? "bg-emerald-400" : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          onClick={onToggle}
          className="rounded-md bg-emerald-500/90 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
        >
          {playing ? "Pause" : step >= steps - 1 ? "Replay" : "Play"}
        </button>
        <button
          onClick={onReplay}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
        >
          Restart
        </button>
      </div>
    </div>
  );
}
