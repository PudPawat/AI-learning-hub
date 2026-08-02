"use client";

interface Props {
  playing: boolean;
  epoch: number;
  accuracy: number;
  loss?: number;
  speed: number;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onStep: () => void;
  onSpeedChange: (speed: number) => void;
}

export function TrainControls({
  playing,
  epoch,
  accuracy,
  loss,
  speed,
  onStart,
  onPause,
  onReset,
  onStep,
  onSpeedChange,
}: Props) {
  return (
    <div className="space-y-3 rounded-lg border border-white/10 bg-white/5 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={playing ? onPause : onStart}
          className="rounded-md bg-emerald-500/90 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
        >
          {playing ? "Pause" : "▶ Start"}
        </button>
        <button
          type="button"
          onClick={onStep}
          disabled={playing}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          title="Run one training step"
        >
          Step ›
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
        >
          Reset model
        </button>

        <label className="ml-2 flex items-center gap-2 text-xs text-white/55">
          Speed
          <input
            type="range"
            min={1}
            max={5}
            step={1}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-24 accent-emerald-400"
          />
          <span className="font-mono text-emerald-300">{speed}×</span>
        </label>

        <div className="ml-auto flex flex-wrap gap-4 text-sm">
          <Stat label="Epoch" value={String(epoch)} />
          <Stat label="Accuracy" value={`${(accuracy * 100).toFixed(1)}%`} />
          <Stat label="Loss" value={loss === undefined ? "—" : loss.toFixed(3)} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-white/40">{label}</div>
      <div className="font-mono text-emerald-300">{value}</div>
    </div>
  );
}
