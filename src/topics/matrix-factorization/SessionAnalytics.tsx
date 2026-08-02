"use client";

import { PRODUCTS, type StoreEvent } from "./data";

interface Props {
  events: StoreEvent[];
  youRatings: (number | null)[];
  onClearSession: () => void;
}

export function SessionAnalytics({ events, youRatings, onClearSession }: Props) {
  const views = countByProduct(events, "view");
  const clicks = countByProduct(events, "click");
  const likes = countByProduct(events, "like");
  const shown = countByProduct(events, "recommend_shown");

  const engaged = PRODUCTS.map((_, i) => ({
    index: i,
    views: views[i] ?? 0,
    clicks: clicks[i] ?? 0,
    likes: likes[i] ?? 0,
    shown: shown[i] ?? 0,
    signal: youRatings[i],
  }))
    .filter(
      (row) =>
        row.views + row.clicks + row.likes + row.shown > 0 || row.signal !== null,
    )
    .sort(
      (a, b) =>
        b.likes * 10 + b.clicks * 3 + b.views - (a.likes * 10 + a.clicks * 3 + a.views),
    );

  const totalViews = events.filter((e) => e.type === "view").length;
  const totalClicks = events.filter((e) => e.type === "click").length;
  const totalLikes = events.filter((e) => e.type === "like").length;
  const uniqueProducts = new Set(
    events.filter((e) => e.type !== "recommend_shown").map((e) => e.productIndex),
  ).size;

  const recent = [...events].reverse().slice(0, 24);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="max-w-xl text-sm text-white/60">
          Session log of what you browsed, clicked, and liked in the Live store — plus which
          products the model recommended. Clear to reset your personalization row.
        </p>
        <button
          type="button"
          onClick={onClearSession}
          className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:border-rose-400/40 hover:text-rose-200"
        >
          Clear session
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Views" value={totalViews} />
        <Stat label="Clicks / opens" value={totalClicks} />
        <Stat label="Likes" value={totalLikes} />
        <Stat label="Products touched" value={uniqueProducts} />
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-white/85">Product engagement</h3>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-wide text-white/45">
              <tr>
                <th className="px-3 py-2 font-medium">Product</th>
                <th className="px-3 py-2 font-medium">Views</th>
                <th className="px-3 py-2 font-medium">Opens</th>
                <th className="px-3 py-2 font-medium">Likes</th>
                <th className="px-3 py-2 font-medium">Recs shown</th>
                <th className="px-3 py-2 font-medium">Signal</th>
              </tr>
            </thead>
            <tbody>
              {engaged.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-sm text-white/45">
                    No product engagement yet — browse the Live store.
                  </td>
                </tr>
              ) : (
                engaged.map((row) => {
                  const p = PRODUCTS[row.index];
                  return (
                    <tr key={p.id} className="border-t border-white/5 text-white/80">
                      <td className="px-3 py-2">
                        <div className="font-medium text-inherit">{p.short}</div>
                        <div className="text-xs text-white/35">{p.category}</div>
                      </td>
                      <td className="px-3 py-2 font-mono text-xs">{row.views}</td>
                      <td className="px-3 py-2 font-mono text-xs">{row.clicks}</td>
                      <td className="px-3 py-2 font-mono text-xs">{row.likes}</td>
                      <td className="px-3 py-2 font-mono text-xs">{row.shown}</td>
                      <td className="px-3 py-2 font-mono text-xs">
                        {row.signal === null ? "—" : `${row.signal}/5`}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-white/85">Event timeline</h3>
        {recent.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-white/45">
            No events yet — open the Live store and click a product.
          </p>
        ) : (
          <ul className="max-h-72 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 p-3">
            {recent.map((e) => {
              const p = PRODUCTS[e.productIndex];
              return (
                <li
                  key={e.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-md bg-white/[0.03] px-2.5 py-1.5 text-xs"
                >
                  <span>
                    <EventBadge type={e.type} />
                    <span className="ml-2 text-white/80">
                      {p.short}
                      {e.detail ? (
                        <span className="text-white/40"> · {e.detail}</span>
                      ) : null}
                    </span>
                  </span>
                  <span className="font-mono text-white/35">
                    {new Date(e.at).toLocaleTimeString()}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
      <div className="text-[11px] uppercase tracking-wide text-white/40">{label}</div>
      <div className="mt-1 font-mono text-2xl text-white/90">{value}</div>
    </div>
  );
}

function EventBadge({ type }: { type: StoreEvent["type"] }) {
  const styles: Record<StoreEvent["type"], string> = {
    view: "bg-sky-500/20 text-sky-200",
    click: "bg-amber-500/20 text-amber-200",
    like: "bg-emerald-500/20 text-emerald-200",
    recommend_shown: "bg-violet-500/20 text-violet-200",
  };
  const labels: Record<StoreEvent["type"], string> = {
    view: "view",
    click: "open",
    like: "like",
    recommend_shown: "rec",
  };
  return (
    <span className={`rounded px-1.5 py-0.5 font-medium ${styles[type]}`}>
      {labels[type]}
    </span>
  );
}

function countByProduct(events: StoreEvent[], type: StoreEvent["type"]) {
  const counts: Record<number, number> = {};
  for (const e of events) {
    if (e.type !== type) continue;
    counts[e.productIndex] = (counts[e.productIndex] ?? 0) + 1;
  }
  return counts;
}
