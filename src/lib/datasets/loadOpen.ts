import type { Point } from "@/lib/ml/classification/types";
import { WORLD } from "@/lib/ml/classification/types";
import { IRIS_RAW } from "./iris.raw";
import { LAND_PRICE_RAW } from "./landPrice.raw";
import { CALIFORNIA_HOUSING_RAW } from "./californiaHousing.raw";
import type { OpenDatasetId } from "./catalog";

export interface RegressionPoint {
  x: number;
  y: number;
}

export interface LoadedClassification {
  points: Point[];
  xLabel: string;
  yLabel: string;
  note: string;
}

export interface LoadedRegression {
  points: RegressionPoint[];
  /** Original-scale points for axis labels / display */
  raw: RegressionPoint[];
  xLabel: string;
  yLabel: string;
  note: string;
  /** Map normalized world coords back for tooltips if needed */
  xRange: [number, number];
  yRange: [number, number];
}

function scaleToWorld(values: number[], pad = 0.08): { scaled: number[]; min: number; max: number } {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * pad;
  const hi = max + span * pad;
  const worldSpan = WORLD.max - WORLD.min;
  const scaled = values.map((v) => WORLD.min + ((v - lo) / (hi - lo)) * worldSpan);
  return { scaled, min: lo, max: hi };
}

/** Load an open classification dataset into lab world coordinates. */
export function loadOpenClassification(id: OpenDatasetId): LoadedClassification | null {
  if (id === "iris-setosa") {
    const xs = IRIS_RAW.map((r) => r[0]);
    const ys = IRIS_RAW.map((r) => r[1]);
    const sx = scaleToWorld(xs);
    const sy = scaleToWorld(ys);
    const points: Point[] = IRIS_RAW.map((r, i) => ({
      x: sx.scaled[i],
      y: sy.scaled[i],
      // Setosa = 1 (pink), others = 0
      label: r[2] === 0 ? 1 : 0,
    }));
    return {
      points,
      xLabel: "Petal length (cm)",
      yLabel: "Petal width (cm)",
      note: "Open data: Fisher Iris — Setosa (pink) vs other species (blue).",
    };
  }

  if (id === "iris-versi-virgin") {
    const subset = IRIS_RAW.filter((r) => r[2] !== 0);
    const xs = subset.map((r) => r[0]);
    const ys = subset.map((r) => r[1]);
    const sx = scaleToWorld(xs);
    const sy = scaleToWorld(ys);
    const points: Point[] = subset.map((r, i) => ({
      x: sx.scaled[i],
      y: sy.scaled[i],
      label: r[2] === 2 ? 1 : 0,
    }));
    return {
      points,
      xLabel: "Petal length (cm)",
      yLabel: "Petal width (cm)",
      note: "Open data: Iris Versicolor (blue) vs Virginica (pink). Harder boundary.",
    };
  }

  return null;
}

/** Load an open regression dataset (normalized to ~[0,10] for training stability). */
export function loadOpenRegression(id: OpenDatasetId): LoadedRegression | null {
  if (id === "land-price") {
    const raw = LAND_PRICE_RAW.map(([x, y]) => ({ x, y }));
    return normalizeRegression(
      raw,
      "Lot area (m²)",
      "Price index",
      "Open-style educational land lots: larger area → higher price index.",
    );
  }
  if (id === "california-housing") {
    const raw = CALIFORNIA_HOUSING_RAW.map(([income, , value]) => ({
      x: income,
      y: value,
    }));
    return normalizeRegression(
      raw,
      "Median income",
      "Median house value ($100k)",
      "Open data: California Housing sample — income vs house value.",
    );
  }
  return null;
}

function normalizeRegression(
  raw: RegressionPoint[],
  xLabel: string,
  yLabel: string,
  note: string,
): LoadedRegression {
  const xs = raw.map((p) => p.x);
  const ys = raw.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;
  // Map into [0.5, 9.5] so existing GD learning rates stay sane
  const points = raw.map((p) => ({
    x: 0.5 + ((p.x - xMin) / xSpan) * 9,
    y: 0.5 + ((p.y - yMin) / ySpan) * 9,
  }));
  return {
    points,
    raw,
    xLabel,
    yLabel,
    note,
    xRange: [xMin, xMax],
    yRange: [yMin, yMax],
  };
}
