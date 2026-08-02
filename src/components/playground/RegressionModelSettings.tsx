"use client";

import { Slider } from "@/components/viz/Slider";
import type { RegModelId } from "@/lib/ml/regression/types";
import type { RegHyperparamsByModel } from "@/lib/ml/regression/createTrainer";
import type { LinearRegHyperparams } from "@/lib/ml/regression/trainers/linear";
import type { PolyHyperparams } from "@/lib/ml/regression/trainers/polynomial";
import type { KnnRegHyperparams } from "@/lib/ml/regression/trainers/knn";
import type { TreeRegHyperparams } from "@/lib/ml/regression/trainers/decisionTree";
import type { ForestRegHyperparams } from "@/lib/ml/regression/trainers/randomForest";
import type { GbRegHyperparams } from "@/lib/ml/regression/trainers/gradientBoosting";
import type { MlpRegHyperparams } from "@/lib/ml/regression/trainers/mlp";

interface Props {
  model: RegModelId;
  value: RegHyperparamsByModel[RegModelId];
  onChange: (next: RegHyperparamsByModel[RegModelId]) => void;
}

export function RegressionModelSettings({ model, value, onChange }: Props) {
  return (
    <div className="space-y-4 rounded-lg border border-white/10 bg-white/5 p-4">
      <h2 className="text-sm font-semibold text-white/80">Model setup</h2>
      {model === "linear" && (
        <LinearSettings
          value={value as LinearRegHyperparams}
          onChange={onChange as (v: LinearRegHyperparams) => void}
        />
      )}
      {model === "polynomial" && (
        <PolySettings
          value={value as PolyHyperparams}
          onChange={onChange as (v: PolyHyperparams) => void}
        />
      )}
      {model === "knn" && (
        <KnnSettings
          value={value as KnnRegHyperparams}
          onChange={onChange as (v: KnnRegHyperparams) => void}
        />
      )}
      {model === "decision-tree" && (
        <TreeSettings
          value={value as TreeRegHyperparams}
          onChange={onChange as (v: TreeRegHyperparams) => void}
        />
      )}
      {model === "random-forest" && (
        <ForestSettings
          value={value as ForestRegHyperparams}
          onChange={onChange as (v: ForestRegHyperparams) => void}
        />
      )}
      {model === "gradient-boosting" && (
        <GbSettings
          value={value as GbRegHyperparams}
          onChange={onChange as (v: GbRegHyperparams) => void}
        />
      )}
      {model === "mlp" && (
        <MlpSettings
          value={value as MlpRegHyperparams}
          onChange={onChange as (v: MlpRegHyperparams) => void}
        />
      )}
    </div>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 text-sm text-white/70">
      <span>
        <span className="block">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-white/40">{hint}</span>}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 accent-emerald-400"
      />
    </label>
  );
}

function LinearSettings({
  value,
  onChange,
}: {
  value: LinearRegHyperparams;
  onChange: (v: LinearRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">Fits a straight line: y = slope · x + intercept.</p>
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.005}
        max={0.2}
        step={0.005}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(3)}
      />
      <Slider
        label="Steps per tick"
        value={value.stepsPerTick}
        min={1}
        max={30}
        step={1}
        onChange={(stepsPerTick) => onChange({ ...value, stepsPerTick })}
      />
    </>
  );
}

function PolySettings({
  value,
  onChange,
}: {
  value: PolyHyperparams;
  onChange: (v: PolyHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Fits a curved polynomial. Higher degree can wiggle more (and overfit).
      </p>
      <Slider
        label="Degree"
        value={value.degree}
        min={2}
        max={5}
        step={1}
        onChange={(degree) => onChange({ ...value, degree })}
      />
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.001}
        max={0.05}
        step={0.001}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(3)}
      />
      <Slider
        label="Steps per tick"
        value={value.stepsPerTick}
        min={1}
        max={40}
        step={1}
        onChange={(stepsPerTick) => onChange({ ...value, stepsPerTick })}
      />
    </>
  );
}

function KnnSettings({
  value,
  onChange,
}: {
  value: KnnRegHyperparams;
  onChange: (v: KnnRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Predicts the average y of the k nearest neighbors — no weights to train.
      </p>
      <Slider
        label="k (neighbors)"
        value={value.k}
        min={1}
        max={15}
        step={1}
        onChange={(k) => onChange({ ...value, k })}
        hint="Small k = wiggly; large k = smoother."
      />
      <Slider
        label="Paint speed"
        value={value.paintSpeed}
        min={1}
        max={8}
        step={1}
        onChange={(paintSpeed) => onChange({ ...value, paintSpeed })}
      />
    </>
  );
}

function TreeSettings({
  value,
  onChange,
}: {
  value: TreeRegHyperparams;
  onChange: (v: TreeRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Splits the x-axis into regions; each leaf predicts the mean y in that region (step curve).
      </p>
      <Slider
        label="Max depth"
        value={value.maxDepth}
        min={1}
        max={8}
        step={1}
        onChange={(maxDepth) => onChange({ ...value, maxDepth })}
      />
      <Slider
        label="Min samples per leaf"
        value={value.minSamplesLeaf}
        min={1}
        max={15}
        step={1}
        onChange={(minSamplesLeaf) => onChange({ ...value, minSamplesLeaf })}
      />
      <Toggle
        label="Animate growing depth"
        hint="Each tick increases tree depth."
        checked={value.animateGrow}
        onChange={(animateGrow) => onChange({ ...value, animateGrow })}
      />
    </>
  );
}

function ForestSettings({
  value,
  onChange,
}: {
  value: ForestRegHyperparams;
  onChange: (v: ForestRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Averages many regression trees trained on bootstrap samples.
      </p>
      <Slider
        label="Number of trees"
        value={value.numTrees}
        min={1}
        max={20}
        step={1}
        onChange={(numTrees) => onChange({ ...value, numTrees })}
      />
      <Slider
        label="Max depth"
        value={value.maxDepth}
        min={1}
        max={8}
        step={1}
        onChange={(maxDepth) => onChange({ ...value, maxDepth })}
      />
      <Slider
        label="Min samples per leaf"
        value={value.minSamplesLeaf}
        min={1}
        max={15}
        step={1}
        onChange={(minSamplesLeaf) => onChange({ ...value, minSamplesLeaf })}
      />
      <Slider
        label="Bootstrap ratio"
        value={value.bootstrapRatio}
        min={0.4}
        max={1}
        step={0.05}
        onChange={(bootstrapRatio) => onChange({ ...value, bootstrapRatio })}
        formatValue={(v) => v.toFixed(2)}
      />
    </>
  );
}

function GbSettings({
  value,
  onChange,
}: {
  value: GbRegHyperparams;
  onChange: (v: GbRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Adds shallow stumps one by one, each correcting the residual errors.
      </p>
      <Slider
        label="Max rounds"
        value={value.maxRounds}
        min={1}
        max={40}
        step={1}
        onChange={(maxRounds) => onChange({ ...value, maxRounds })}
      />
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.05}
        max={1}
        step={0.05}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(2)}
        hint="Smaller = gentler updates, usually needs more rounds."
      />
    </>
  );
}

function MlpSettings({
  value,
  onChange,
}: {
  value: MlpRegHyperparams;
  onChange: (v: MlpRegHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Small neural net (1 → H → 1) trained with gradient descent — can learn smooth curves.
      </p>
      <Slider
        label="Hidden size (H)"
        value={value.hidden}
        min={4}
        max={24}
        step={1}
        onChange={(hidden) => onChange({ ...value, hidden })}
      />
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.005}
        max={0.2}
        step={0.005}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(3)}
      />
      <Slider
        label="Steps per tick"
        value={value.stepsPerTick}
        min={1}
        max={40}
        step={1}
        onChange={(stepsPerTick) => onChange({ ...value, stepsPerTick })}
      />
    </>
  );
}
