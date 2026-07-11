export function VizFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
      <svg
        viewBox="0 0 600 400"
        className="h-auto w-full rounded-lg bg-slate-950"
      >
        {children}
      </svg>
    </div>
  );
}
