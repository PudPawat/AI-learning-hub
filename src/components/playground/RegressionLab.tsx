"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { datasetsForTask, type OpenDatasetId } from "@/lib/datasets/catalog";
import { loadOpenRegression, type RegressionPoint } from "@/lib/datasets/loadOpen";
import {
  createRegTrainer,
  DEFAULT_REG_HYPERPARAMS,
  type RegHyperparamsByModel,
} from "@/lib/ml/regression/createTrainer";
import { REG_MODEL_OPTIONS, type RegModelId, type RegStepResult } from "@/lib/ml/regression/types";
import { PlaygroundTabs } from "./PlaygroundTabs";
import { RegressionCanvas } from "./RegressionCanvas";
import { RegressionModelSettings } from "./RegressionModelSettings";
import { LossChart } from "./LossChart";

const REG_DATASETS = datasetsForTask("regression");

const BLURBS: Record<RegModelId, string> = {
  linear: "A straight line — great baseline when the trend looks roughly linear.",
  polynomial: "A curved polynomial — try this when land price bends with area.",
  knn: "Local average of neighbors — flexible, but can look jagged.",
  "decision-tree": "Step-wise regions — easy to read, can overfit if very deep.",
  "random-forest": "Average of many trees — usually smoother and more stable than one tree.",
  "gradient-boosting": "Adds stumps that fix leftovers — watch the curve refine round by round.",
  mlp: "A tiny neural net — can learn smooth nonlinear shapes with enough training.",
};

function parseModel(raw: string | null): RegModelId {
  const found = REG_MODEL_OPTIONS.find((m) => m.id === raw || m.topicSlug === raw);
  return found?.id ?? "linear";
}

export function RegressionLab({
  initialDataset,
  initialModel,
}: {
  initialDataset?: string | null;
  initialModel?: string | null;
}) {
  const initialId = (
    REG_DATASETS.some((d) => d.id === initialDataset) ? initialDataset : "land-price"
  ) as OpenDatasetId;

  const [model, setModel] = useState<RegModelId>(() => parseModel(initialModel ?? null));
  const [datasetId, setDatasetId] = useState<OpenDatasetId>(initialId);
  const [hyperparams, setHyperparams] = useState<RegHyperparamsByModel>(() => ({
    ...DEFAULT_REG_HYPERPARAMS,
  }));
  const [playing, setPlaying] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0);
  const [r2, setR2] = useState(0);
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [revision, setRevision] = useState(0);

  const loaded = useMemo(() => loadOpenRegression(datasetId)!, [datasetId]);
  const [points, setPoints] = useState<RegressionPoint[]>(
    () => loadOpenRegression(initialId)!.points,
  );

  const hp = hyperparams[model];
  const trainer = useMemo(() => {
    const t = createRegTrainer(model, hp);
    t.reset(points);
    return t;
  }, [model, hp, points]);

  const rebuild = useCallback(() => {
    trainer.reset(points);
    setEpoch(0);
    setLoss(0);
    setR2(0);
    setLossHistory([]);
    setRevision((r) => r + 1);
  }, [trainer, points]);

  useEffect(() => {
    setPoints(loaded.points);
    setPlaying(false);
  }, [loaded]);

  useEffect(() => {
    // Fresh trainer already reset in useMemo; clear metrics when model/data/settings change.
    setPlaying(false);
    setEpoch(0);
    setLoss(0);
    setR2(0);
    setLossHistory([]);
    setRevision((r) => r + 1);
  }, [trainer]);

  useEffect(() => {
    if (initialModel) setModel(parseModel(initialModel));
  }, [initialModel]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const result: RegStepResult = trainer.step();
      setEpoch(result.epoch);
      setLoss(result.loss);
      setR2(result.r2);
      setLossHistory((h) => [...h.slice(-120), result.loss]);
      setRevision((r) => r + 1);
      if (result.done) setPlaying(false);
    }, 45);
    return () => window.clearInterval(id);
  }, [playing, trainer]);

  const meta = REG_DATASETS.find((d) => d.id === datasetId);
  const topicSlug = REG_MODEL_OPTIONS.find((m) => m.id === model)?.topicSlug;

  function selectDataset(id: OpenDatasetId) {
    setDatasetId(id);
    setPlaying(false);
    syncUrl({ dataset: id });
  }

  function changeModel(id: RegModelId) {
    setModel(id);
    setPlaying(false);
    syncUrl({ model: id });
  }

  function syncUrl(patch: { model?: string; dataset?: string }) {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (patch.model) url.searchParams.set("model", patch.model);
    if (patch.dataset) url.searchParams.set("dataset", patch.dataset);
    window.history.replaceState({}, "", url.toString());
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <PlaygroundTabs active="regression" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">Regression Lab</h1>
          <p className="mt-1 max-w-2xl text-sm text-white/60">
            Predict continuous values (price, house value) with several algorithms — switch models,
            tune settings, and compare curves on the same open dataset.
          </p>
        </div>
        {topicSlug && (
          <Link
            href={`/topics/${topicSlug}`}
            className="text-sm text-emerald-300/90 hover:text-emerald-200"
          >
            Learn this model →
          </Link>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {REG_MODEL_OPTIONS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => changeModel(m.id)}
            className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
              model === m.id
                ? "bg-emerald-500/90 text-slate-950"
                : "border border-white/15 text-white/70 hover:bg-white/10"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-white/55">{BLURBS[model]}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-wide text-white/40">Open datasets</p>
            <div className="flex flex-wrap gap-2">
              {REG_DATASETS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => selectDataset(d.id)}
                  className={`rounded-md px-3 py-1.5 text-sm ${
                    datasetId === d.id
                      ? "bg-white/15 text-white"
                      : "border border-white/10 text-white/60 hover:bg-white/10"
                  }`}
                >
                  {d.shortLabel}
                </button>
              ))}
            </div>
            {meta && (
              <p className="mt-2 text-sm text-white/50">
                {meta.description}{" "}
                <span className="text-white/35">Source: {meta.source}</span>
              </p>
            )}
          </div>

          <RegressionCanvas
            points={points}
            predict={(x) => trainer.predict(x)}
            xLabel={loaded.xLabel}
            yLabel={loaded.yLabel}
            revision={revision}
          />

          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
            <button
              type="button"
              onClick={() => {
                if (epoch === 0) trainer.reset(points);
                setPlaying(true);
              }}
              className="rounded-md bg-emerald-500/90 px-3 py-1.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
            >
              {playing ? "Training…" : "Start training"}
            </button>
            <button
              type="button"
              onClick={() => setPlaying(false)}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
            >
              Pause
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                rebuild();
              }}
              className="rounded-md border border-white/15 px-3 py-1.5 text-sm text-white/70 hover:bg-white/10"
            >
              Reset
            </button>
            <div className="ml-auto flex flex-wrap gap-4 text-sm">
              <Metric label="Epoch" value={String(epoch)} />
              <Metric label="MSE loss" value={loss.toFixed(3)} />
              <Metric label="R²" value={r2.toFixed(3)} />
            </div>
          </div>

          <LossChart values={lossHistory} label="Mean squared error over training" />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <RegressionModelSettings
            model={model}
            value={hp}
            onChange={(next) => {
              setHyperparams((prev) => ({ ...prev, [model]: next }));
              setPlaying(false);
            }}
          />
          <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/50">
            <p className="font-medium text-white/70">Try this</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Land price + Linear vs Polynomial — see who fits the bend.</li>
              <li>CA housing + Gradient Boosting vs Random Forest.</li>
              <li>Trees make stair-steps; MLP / polynomial make smooth curves.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-white/40">{label}</div>
      <div className="font-mono text-emerald-300">{value}</div>
    </div>
  );
}
