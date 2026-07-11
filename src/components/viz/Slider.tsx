"use client";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

export function Slider({ label, value, min, max, step, onChange, formatValue }: SliderProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-white/70">
      <span className="flex items-center justify-between">
        <span>{label}</span>
        <span className="font-mono text-emerald-400">{formatValue ? formatValue(value) : value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-emerald-400"
      />
    </label>
  );
}
