"use client";

interface Props {
  values: number[];
  label?: string;
}

export function LossChart({ values, label = "Loss / error" }: Props) {
  const w = 280;
  const h = 80;
  const pad = 6;
  if (values.length < 2) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <p className="text-xs text-white/50">{label}</p>
        <p className="mt-2 text-sm text-white/35">Start training to see the curve.</p>
      </div>
    );
  }
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = pad + (1 - (v - min) / span) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <p className="mb-1 text-xs text-white/50">{label}</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-20 w-full">
        <polyline fill="none" stroke="#34d399" strokeWidth="2" points={pts} />
      </svg>
    </div>
  );
}
