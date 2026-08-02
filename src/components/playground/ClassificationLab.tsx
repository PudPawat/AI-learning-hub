"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  TOY_DATASET_OPTIONS,
  generateDataset,
  datasetNote,
  type DatasetId,
  type ToyDatasetId,
} from "@/lib/ml/classification/datasets";
import { datasetsForTask } from "@/lib/datasets/catalog";
import { createTrainer, type HyperparamsByModel } from "@/lib/ml/classification/createTrainer";
import {
  MODEL_OPTIONS,
  type ModelId,
  type Point,
  type StepResult,
} from "@/lib/ml/classification/types";
import { DecisionBoundaryCanvas, type PaintMode } from "./DecisionBoundaryCanvas";
import { TrainControls } from "./TrainControls";
import { CanvasToolbar } from "./CanvasToolbar";
import { LossChart } from "./LossChart";
import { ModelSettingsPanel } from "./ModelSettingsPanel";
import { useTrainLoop } from "./useTrainLoop";
import { PlaygroundTabs } from "./PlaygroundTabs";
import { DEFAULT_HYPERPARAMS, MODEL_BLURBS } from "./defaults";

const OPEN_CLASS_DATASETS = datasetsForTask("classification");

function isToy(id: DatasetId): id is ToyDatasetId {
  return TOY_DATASET_OPTIONS.some((d) => d.id === id);
}

function parseModel(raw: string | null): ModelId {
  const found = MODEL_OPTIONS.find((m) => m.id === raw || m.topicSlug === raw);
  return found?.id ?? "logistic";
}

function parseDataset(raw: string | null): DatasetId {
  if (!raw) return "blobs";
  if (TOY_DATASET_OPTIONS.some((d) => d.id === raw)) return raw as ToyDatasetId;
  if (OPEN_CLASS_DATASETS.some((d) => d.id === raw)) return raw as DatasetId;
  return "blobs";
}

interface Props {
  initialModel?: string | null;
  initialDataset?: string | null;
}

export function ClassificationLab({ initialModel, initialDataset }: Props) {
  const [model, setModel] = useState<ModelId>(() => parseModel(initialModel ?? null));
  const [dataset, setDataset] = useState<DatasetId>(() => parseDataset(initialDataset ?? null));
  const [seed, setSeed] = useState(42);
  const [points, setPoints] = useState<Point[]>(() =>
    generateDataset(parseDataset(initialDataset ?? null), 42),
  );
  const [hyperparams, setHyperparams] = useState<HyperparamsByModel>(() => ({
    ...DEFAULT_HYPERPARAMS,
  }));
  const [playing, setPlaying] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [loss, setLoss] = useState<number | undefined>(undefined);
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [revision, setRevision] = useState(0);
  const [paintMode, setPaintMode] = useState<PaintMode>("add0");
  const [speed, setSpeed] = useState(2);
  const [copied, setCopied] = useState(false);

  const hp = hyperparams[model];
  const trainer = useMemo(() => createTrainer(model, hp), [model, hp]);
  const tickMs = Math.max(16, Math.round(90 / speed));

  const rebuildTrainer = useCallback(() => {
    trainer.reset(points);
    setEpoch(0);
    setAccuracy(0);
    setLoss(undefined);
    setLossHistory([]);
    setRevision((r) => r + 1);
  }, [trainer, points]);

  useEffect(() => {
    setPlaying(false);
    rebuildTrainer();
  }, [rebuildTrainer]);

  useEffect(() => {
    if (initialModel) setModel(parseModel(initialModel));
  }, [initialModel]);

  const syncUrl = useCallback(
    (patch: { model?: string; dataset?: string }) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      url.searchParams.set("model", patch.model ?? model);
      url.searchParams.set("dataset", patch.dataset ?? dataset);
      window.history.replaceState({}, "", url.toString());
    },
    [model, dataset],
  );

  const onStep = useCallback((result: StepResult) => {
    setEpoch(result.epoch);
    setAccuracy(result.accuracy);
    if (result.loss !== undefined) {
      setLoss(result.loss);
      setLossHistory((h) => [...h.slice(-120), result.loss!]);
    }
    setRevision((r) => r + 1);
    if (result.done) setPlaying(false);
  }, []);

  useTrainLoop(trainer, playing, onStep, tickMs);

  const topicSlug = MODEL_OPTIONS.find((m) => m.id === model)?.topicSlug;

  function selectDataset(id: DatasetId) {
    setDataset(id);
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    setPoints(generateDataset(id, nextSeed));
    setPlaying(false);
    syncUrl({ dataset: id });
  }

  function changeModel(id: ModelId) {
    setModel(id);
    setPlaying(false);
    syncUrl({ model: id });
  }

  function updateHp(next: HyperparamsByModel[ModelId]) {
    setHyperparams((prev) => ({ ...prev, [model]: next }));
    setPlaying(false);
  }

  function stepOnce() {
    if (playing) return;
    if (epoch === 0) trainer.reset(points);
    onStep(trainer.step());
  }

  async function copyShareLink() {
    syncUrl({});
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <PlaygroundTabs active="classification" />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">Classification Lab</h1>
          <p className="mt-1 max-w-2xl text-sm text-white/60">
            Paint data, probe predictions, and watch models learn — inspired by TensorFlow
            Playground-style direct manipulation.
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
        {MODEL_OPTIONS.map((m) => (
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

      <p className="mt-3 text-sm text-white/55">{MODEL_BLURBS[model]}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className="space-y-3">
            <div>
              <p className="mb-2 text-xs uppercase tracking-wide text-white/40">Toy datasets</p>
              <div className="flex flex-wrap gap-2">
                {TOY_DATASET_OPTIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => selectDataset(d.id)}
                    className={`rounded-md px-3 py-1.5 text-sm ${
                      dataset === d.id
                        ? "bg-white/15 text-white"
                        : "border border-white/10 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-wide text-white/40">Open datasets</p>
              <div className="flex flex-wrap gap-2">
                {OPEN_CLASS_DATASETS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => selectDataset(d.id)}
                    className={`rounded-md px-3 py-1.5 text-sm ${
                      dataset === d.id
                        ? "bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400/40"
                        : "border border-emerald-500/20 text-emerald-200/70 hover:bg-emerald-500/10"
                    }`}
                  >
                    {d.shortLabel}
                  </button>
                ))}
              </div>
              {datasetNote(dataset) && (
                <p className="mt-2 text-sm text-white/50">{datasetNote(dataset)}</p>
              )}
            </div>
          </div>

          <CanvasToolbar
            paintMode={paintMode}
            onPaintMode={setPaintMode}
            pointCount={points.length}
            onClear={() => {
              setPoints([]);
              setPlaying(false);
            }}
            onRegenerate={() => {
              if (!isToy(dataset)) return;
              const next = seed + 1;
              setSeed(next);
              setPoints(generateDataset(dataset, next));
              setPlaying(false);
            }}
            onCopyLink={copyShareLink}
            copied={copied}
            canRegenerate={isToy(dataset)}
          />

          <DecisionBoundaryCanvas
            points={points}
            predictProba={(x, y) => trainer.predictProba(x, y)}
            revision={revision}
            paintMode={paintMode}
            onAddPoint={(p) => {
              setPoints((prev) => [...prev, p]);
              setPlaying(false);
            }}
            onRemovePoint={(index) => {
              setPoints((prev) => prev.filter((_, i) => i !== index));
              setPlaying(false);
            }}
          />

          <TrainControls
            playing={playing}
            epoch={epoch}
            accuracy={accuracy}
            loss={loss}
            speed={speed}
            onSpeedChange={setSpeed}
            onStart={() => {
              if (epoch === 0) trainer.reset(points);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onStep={stepOnce}
            onReset={() => {
              setPlaying(false);
              rebuildTrainer();
            }}
          />

          <LossChart values={lossHistory} label="Loss / error over training" />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <ModelSettingsPanel model={model} value={hp} onChange={updateHp} />
          <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-white/50">
            <p className="font-medium text-white/70">Interaction tips</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>Hover anywhere to see P(class 1) under the cursor.</li>
              <li>Paint blue/pink, or right-click to drop the other class.</li>
              <li>Click a point (or use Eraser) to remove it — edits are reversible.</li>
              <li>Use Step › to watch one update at a time.</li>
              <li>Copy share link to send someone your model + dataset setup.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
