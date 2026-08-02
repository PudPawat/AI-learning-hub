"use client";

import { useMemo, useRef, useState } from "react";
import type { Label, Point } from "@/lib/ml/classification/types";
import { WORLD } from "@/lib/ml/classification/types";

const W = 600;
const H = 400;
const PAD = 24;
const GRID = 40;
const HIT_R = 12; // screen px hit radius for deleting points

const COLOR0 = { r: 96, g: 165, b: 250 };
const COLOR1 = { r: 244, g: 114, b: 182 };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function probaColor(p: number): string {
  const t = Math.max(0, Math.min(1, p));
  const r = Math.round(lerp(COLOR0.r, COLOR1.r, t));
  const g = Math.round(lerp(COLOR0.g, COLOR1.g, t));
  const b = Math.round(lerp(COLOR0.b, COLOR1.b, t));
  return `rgb(${r},${g},${b})`;
}

function toScreen(x: number, y: number) {
  const sx = PAD + ((x - WORLD.min) / (WORLD.max - WORLD.min)) * (W - PAD * 2);
  const sy = PAD + ((WORLD.max - y) / (WORLD.max - WORLD.min)) * (H - PAD * 2);
  return { sx, sy };
}

function toWorld(px: number, py: number) {
  const x = WORLD.min + ((px - PAD) / (W - PAD * 2)) * (WORLD.max - WORLD.min);
  const y = WORLD.max - ((py - PAD) / (H - PAD * 2)) * (WORLD.max - WORLD.min);
  return { x, y };
}

export type PaintMode = "add0" | "add1" | "erase";

interface Props {
  points: Point[];
  predictProba: (x: number, y: number) => number;
  onAddPoint: (point: Point) => void;
  onRemovePoint: (index: number) => void;
  revision: number;
  paintMode: PaintMode;
}

export function DecisionBoundaryCanvas({
  points,
  predictProba,
  onAddPoint,
  onRemovePoint,
  revision,
  paintMode,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<null | {
    sx: number;
    sy: number;
    x: number;
    y: number;
    proba: number;
    nearIndex: number | null;
  }>(null);
  const painting = useRef(false);
  const lastPaint = useRef<{ x: number; y: number } | null>(null);

  const cells = useMemo(() => {
    const out: { x: number; y: number; w: number; h: number; color: string; op: number }[] = [];
    const cellW = (W - PAD * 2) / GRID;
    const cellH = (H - PAD * 2) / GRID;
    for (let i = 0; i < GRID; i++) {
      for (let j = 0; j < GRID; j++) {
        const wx = WORLD.min + ((i + 0.5) / GRID) * (WORLD.max - WORLD.min);
        const wy = WORLD.max - ((j + 0.5) / GRID) * (WORLD.max - WORLD.min);
        const p = predictProba(wx, wy);
        const conf = Math.abs(p - 0.5) * 2;
        out.push({
          x: PAD + i * cellW,
          y: PAD + j * cellH,
          w: cellW + 0.5,
          h: cellH + 0.5,
          color: probaColor(p),
          op: 0.12 + conf * 0.38,
        });
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [predictProba, revision]);

  function clientToSvg(clientX: number, clientY: number) {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    return {
      px: ((clientX - rect.left) / rect.width) * W,
      py: ((clientY - rect.top) / rect.height) * H,
    };
  }

  function nearestPoint(px: number, py: number): number | null {
    let best: number | null = null;
    let bestD = HIT_R;
    points.forEach((p, i) => {
      const { sx, sy } = toScreen(p.x, p.y);
      const d = Math.hypot(sx - px, sy - py);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  }

  function applyAt(clientX: number, clientY: number, button: number, dragging: boolean) {
    const pos = clientToSvg(clientX, clientY);
    if (!pos) return;
    const { px, py } = pos;
    const near = nearestPoint(px, py);
    const { x, y } = toWorld(px, py);
    if (x < WORLD.min || x > WORLD.max || y < WORLD.min || y > WORLD.max) return;

    if (paintMode === "erase") {
      if (near !== null) onRemovePoint(near);
      return;
    }

    if (near !== null && !dragging) {
      onRemovePoint(near);
      return;
    }
    if (near !== null) return;

    // Space out drag-paint so the canvas doesn't flood with points
    if (dragging && lastPaint.current) {
      if (Math.hypot(x - lastPaint.current.x, y - lastPaint.current.y) < 0.45) return;
    }

    let label: Label = paintMode === "add1" ? 1 : 0;
    if (button === 2) label = label === 0 ? 1 : 0; // right-click = other class
    onAddPoint({ x, y, label });
    lastPaint.current = { x, y };
  }

  function handlePointerDown(e: React.PointerEvent<SVGSVGElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    painting.current = true;
    lastPaint.current = null;
    if (e.button === 0 || e.button === 2) {
      applyAt(e.clientX, e.clientY, e.button, false);
    }
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    const pos = clientToSvg(e.clientX, e.clientY);
    if (!pos) return;
    const { px, py } = pos;
    const { x, y } = toWorld(px, py);
    const inBounds = x >= WORLD.min && x <= WORLD.max && y >= WORLD.min && y <= WORLD.max;
    if (!inBounds) {
      setHover(null);
      return;
    }
    const proba = predictProba(x, y);
    const nearIndex = nearestPoint(px, py);
    setHover({ sx: px, sy: py, x, y, proba, nearIndex });

    if (painting.current && (e.buttons & 1 || e.buttons & 2)) {
      const button = e.buttons & 2 ? 2 : 0;
      applyAt(e.clientX, e.clientY, button, true);
    }
  }

  function handlePointerUp(e: React.PointerEvent<SVGSVGElement>) {
    painting.current = false;
    lastPaint.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  const cursor =
    paintMode === "erase" || hover?.nearIndex !== null ? "pointer" : "crosshair";

  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3 sm:p-4">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full touch-none rounded-lg bg-slate-950"
        style={{ cursor }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          painting.current = false;
          setHover(null);
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        {cells.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill={c.color} opacity={c.op} />
        ))}

        {points.map((p, i) => {
          const { sx, sy } = toScreen(p.x, p.y);
          const active = hover?.nearIndex === i;
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={active ? 8 : 5.5}
              fill={p.label === 1 ? "#f472b6" : "#60a5fa"}
              stroke={active ? "#facc15" : "rgba(15,23,42,0.85)"}
              strokeWidth={active ? 2.5 : 1.5}
            />
          );
        })}

        {hover && (
          <g>
            <circle
              cx={hover.sx}
              cy={hover.sy}
              r={6}
              fill="none"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth={1.5}
              strokeDasharray="3 2"
            />
            <rect
              x={Math.min(hover.sx + 12, W - 168)}
              y={Math.max(hover.sy - 44, 8)}
              width={156}
              height={38}
              rx={6}
              fill="rgba(15,23,42,0.92)"
              stroke="rgba(255,255,255,0.15)"
            />
            <text
              x={Math.min(hover.sx + 20, W - 160)}
              y={Math.max(hover.sy - 28, 24)}
              fill="white"
              fontSize={11}
            >
              P(class 1) = {(hover.proba * 100).toFixed(1)}%
            </text>
            <text
              x={Math.min(hover.sx + 20, W - 160)}
              y={Math.max(hover.sy - 12, 40)}
              fill="rgba(255,255,255,0.55)"
              fontSize={10}
            >
              {hover.nearIndex !== null
                ? "Click to remove point"
                : paintMode === "erase"
                  ? "Drag to erase"
                  : `Click to add ${paintMode === "add1" ? "pink" : "blue"}`}
            </text>
          </g>
        )}
      </svg>
      <p className="mt-2 text-xs text-white/45">
        Hover to probe the model · Click empty space to paint · Click a point to erase · Drag to
        sketch · Stronger background color = more confident
      </p>
    </div>
  );
}
