import { mulberry32 } from "@/lib/ml/rng";
import { loadOpenClassification } from "@/lib/datasets/loadOpen";
import type { OpenDatasetId } from "@/lib/datasets/catalog";
import type { Point } from "./types";

export type ToyDatasetId = "blobs" | "circles" | "xor" | "spiral";
export type DatasetId = ToyDatasetId | OpenDatasetId;

export const TOY_DATASET_OPTIONS: { id: ToyDatasetId; label: string }[] = [
  { id: "blobs", label: "Blobs" },
  { id: "circles", label: "Circles" },
  { id: "xor", label: "XOR" },
  { id: "spiral", label: "Spiral" },
];

/** @deprecated use TOY_DATASET_OPTIONS + open catalog */
export const DATASET_OPTIONS = TOY_DATASET_OPTIONS;

function clamp(v: number, lo = -5.5, hi = 5.5) {
  return Math.max(lo, Math.min(hi, v));
}

export function generateToyDataset(id: ToyDatasetId, seed = 42, n = 80): Point[] {
  const rng = mulberry32(seed);
  const points: Point[] = [];

  if (id === "blobs") {
    for (let i = 0; i < n; i++) {
      const label = i < n / 2 ? 0 : 1;
      const cx = label === 0 ? -2.2 : 2.2;
      const cy = label === 0 ? -1.5 : 1.5;
      points.push({
        x: clamp(cx + (rng() - 0.5) * 3.2),
        y: clamp(cy + (rng() - 0.5) * 3.2),
        label,
      });
    }
  } else if (id === "circles") {
    for (let i = 0; i < n; i++) {
      const label = i < n / 2 ? 0 : 1;
      const angle = rng() * Math.PI * 2;
      const r = label === 0 ? 1.2 + rng() * 1.2 : 3.2 + rng() * 1.2;
      points.push({
        x: clamp(Math.cos(angle) * r + (rng() - 0.5) * 0.4),
        y: clamp(Math.sin(angle) * r + (rng() - 0.5) * 0.4),
        label,
      });
    }
  } else if (id === "xor") {
    for (let i = 0; i < n; i++) {
      const qx = rng() < 0.5 ? -1 : 1;
      const qy = rng() < 0.5 ? -1 : 1;
      const label = qx * qy < 0 ? 1 : 0;
      points.push({
        x: clamp(qx * (1.5 + rng() * 2.2) + (rng() - 0.5) * 0.8),
        y: clamp(qy * (1.5 + rng() * 2.2) + (rng() - 0.5) * 0.8),
        label,
      });
    }
  } else {
    const half = Math.floor(n / 2);
    for (let label = 0; label <= 1; label++) {
      for (let i = 0; i < half; i++) {
        const t = (i / half) * 3.2 * Math.PI;
        const r = 0.5 + (i / half) * 4.2;
        const angle = t + label * Math.PI + (rng() - 0.5) * 0.25;
        points.push({
          x: clamp(Math.cos(angle) * r),
          y: clamp(Math.sin(angle) * r),
          label: label as 0 | 1,
        });
      }
    }
  }

  return points;
}

export function generateDataset(id: DatasetId, seed = 42, n = 80): Point[] {
  if (id === "blobs" || id === "circles" || id === "xor" || id === "spiral") {
    return generateToyDataset(id, seed, n);
  }
  const loaded = loadOpenClassification(id);
  return loaded?.points ?? generateToyDataset("blobs", seed, n);
}

export function datasetNote(id: DatasetId): string | null {
  if (id === "blobs" || id === "circles" || id === "xor" || id === "spiral") return null;
  return loadOpenClassification(id)?.note ?? null;
}
