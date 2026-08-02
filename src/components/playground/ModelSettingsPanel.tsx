"use client";

import { Slider } from "@/components/viz/Slider";
import type { ModelId } from "@/lib/ml/classification/types";
import type { HyperparamsByModel } from "@/lib/ml/classification/createTrainer";
import type { LogisticHyperparams } from "@/lib/ml/classification/trainers/logistic";
import type { KnnHyperparams } from "@/lib/ml/classification/trainers/knn";
import type { TreeHyperparams } from "@/lib/ml/classification/trainers/decisionTree";
import type { ForestHyperparams } from "@/lib/ml/classification/trainers/randomForest";
import type { NbHyperparams } from "@/lib/ml/classification/trainers/naiveBayes";
import type { SvmHyperparams } from "@/lib/ml/classification/trainers/svm";
import type { MlpHyperparams } from "@/lib/ml/classification/trainers/mlp";

interface Props {
  model: ModelId;
  value: HyperparamsByModel[ModelId];
  onChange: (next: HyperparamsByModel[ModelId]) => void;
}

export function ModelSettingsPanel({ model, value, onChange }: Props) {
  return (
    <div className="space-y-4 rounded-lg border border-white/10 bg-white/5 p-4">
      <h2 className="text-sm font-semibold text-white/80">Model setup</h2>
      {model === "logistic" && (
        <LogisticSettings
          value={value as LogisticHyperparams}
          onChange={onChange as (v: LogisticHyperparams) => void}
        />
      )}
      {model === "knn" && (
        <KnnSettings value={value as KnnHyperparams} onChange={onChange as (v: KnnHyperparams) => void} />
      )}
      {model === "decision-tree" && (
        <TreeSettings
          value={value as TreeHyperparams}
          onChange={onChange as (v: TreeHyperparams) => void}
        />
      )}
      {model === "random-forest" && (
        <ForestSettings
          value={value as ForestHyperparams}
          onChange={onChange as (v: ForestHyperparams) => void}
        />
      )}
      {model === "naive-bayes" && (
        <NbSettings value={value as NbHyperparams} onChange={onChange as (v: NbHyperparams) => void} />
      )}
      {model === "svm" && (
        <SvmSettings value={value as SvmHyperparams} onChange={onChange as (v: SvmHyperparams) => void} />
      )}
      {model === "mlp" && (
        <MlpSettings value={value as MlpHyperparams} onChange={onChange as (v: MlpHyperparams) => void} />
      )}
    </div>
  );
}

function ToggleRow({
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

function SelectRow<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm text-white/70">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="rounded-md border border-white/15 bg-slate-950 px-2 py-1.5 text-white"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && <span className="text-xs text-white/40">{hint}</span>}
    </label>
  );
}

function LogisticSettings({
  value,
  onChange,
}: {
  value: LogisticHyperparams;
  onChange: (v: LogisticHyperparams) => void;
}) {
  return (
    <>
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.01}
        max={1}
        step={0.01}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(2)}
        hint="How big each weight update is. Too high can bounce; too low learns slowly."
      />
      <Slider
        label="L2 regularization (λ)"
        value={value.l2}
        min={0}
        max={0.5}
        step={0.01}
        onChange={(l2) => onChange({ ...value, l2 })}
        formatValue={(v) => v.toFixed(2)}
        hint="Penalizes large weights to reduce overfitting."
      />
      <Slider
        label="Decision threshold"
        value={value.threshold}
        min={0.1}
        max={0.9}
        step={0.05}
        onChange={(threshold) => onChange({ ...value, threshold })}
        formatValue={(v) => v.toFixed(2)}
        hint="Probability cutoff used for accuracy (heatmap still shows soft probabilities)."
      />
      <Slider
        label="Steps per tick"
        value={value.stepsPerTick}
        min={1}
        max={20}
        step={1}
        onChange={(stepsPerTick) => onChange({ ...value, stepsPerTick })}
        hint="How many gradient updates between animation frames."
      />
    </>
  );
}

function KnnSettings({
  value,
  onChange,
}: {
  value: KnnHyperparams;
  onChange: (v: KnnHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        k-NN does not learn weights — it looks up neighbors at prediction time. “Training” paints the
        decision map.
      </p>
      <Slider
        label="k (neighbors)"
        value={value.k}
        min={1}
        max={15}
        step={1}
        onChange={(k) => onChange({ ...value, k })}
        hint="Odd numbers avoid ties. Small k = wiggly boundary; large k = smoother."
      />
      <SelectRow
        label="Distance"
        value={value.distance}
        options={[
          { id: "euclidean", label: "Euclidean (straight line)" },
          { id: "manhattan", label: "Manhattan (city blocks)" },
        ]}
        onChange={(distance) => onChange({ ...value, distance })}
      />
      <SelectRow
        label="Vote weighting"
        value={value.weighting}
        options={[
          { id: "uniform", label: "Uniform (each neighbor equal)" },
          { id: "distance", label: "Distance-weighted" },
        ]}
        onChange={(weighting) => onChange({ ...value, weighting })}
        hint="Distance-weighted gives closer neighbors more say."
      />
      <Slider
        label="Paint speed"
        value={value.paintSpeed}
        min={1}
        max={10}
        step={1}
        onChange={(paintSpeed) => onChange({ ...value, paintSpeed })}
        hint="How fast the decision map fills in during Start."
      />
    </>
  );
}

function TreeSettings({
  value,
  onChange,
}: {
  value: TreeHyperparams;
  onChange: (v: TreeHyperparams) => void;
}) {
  return (
    <>
      <Slider
        label="Max depth"
        value={value.maxDepth}
        min={1}
        max={8}
        step={1}
        onChange={(maxDepth) => onChange({ ...value, maxDepth })}
        hint="Deeper trees fit more detail (and can overfit)."
      />
      <Slider
        label="Min samples per leaf"
        value={value.minSamplesLeaf}
        min={1}
        max={10}
        step={1}
        onChange={(minSamplesLeaf) => onChange({ ...value, minSamplesLeaf })}
        hint="Stops tiny leaves — higher values make simpler trees."
      />
      <SelectRow
        label="Split criterion"
        value={value.criterion}
        options={[
          { id: "gini", label: "Gini impurity" },
          { id: "entropy", label: "Entropy (info gain)" },
        ]}
        onChange={(criterion) => onChange({ ...value, criterion })}
        hint="This lab builds trees with Gini; Entropy is shown for learning the terms."
      />
      <ToggleRow
        label="Animate growing depth"
        hint="Each tick increases depth until max depth."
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
  value: ForestHyperparams;
  onChange: (v: ForestHyperparams) => void;
}) {
  return (
    <>
      <Slider
        label="Number of trees"
        value={value.numTrees}
        min={1}
        max={25}
        step={1}
        onChange={(numTrees) => onChange({ ...value, numTrees })}
        hint="More trees usually stabilize the vote (slower to build)."
      />
      <Slider
        label="Max depth per tree"
        value={value.maxDepth}
        min={1}
        max={8}
        step={1}
        onChange={(maxDepth) => onChange({ ...value, maxDepth })}
      />
      <Slider
        label="Bootstrap sample ratio"
        value={value.bootstrapRatio}
        min={0.4}
        max={1}
        step={0.05}
        onChange={(bootstrapRatio) => onChange({ ...value, bootstrapRatio })}
        formatValue={(v) => v.toFixed(2)}
        hint="Fraction of points each tree trains on (sampled with replacement)."
      />
      <ToggleRow
        label="Animate adding trees"
        hint="Each tick grows the forest by one tree."
        checked={value.animateAdd}
        onChange={(animateAdd) => onChange({ ...value, animateAdd })}
      />
    </>
  );
}

function NbSettings({
  value,
  onChange,
}: {
  value: NbHyperparams;
  onChange: (v: NbHyperparams) => void;
}) {
  return (
    <>
      <Slider
        label="Variance smoothing (ε)"
        value={value.epsilon}
        min={0.05}
        max={1}
        step={0.05}
        onChange={(epsilon) => onChange({ ...value, epsilon })}
        formatValue={(v) => v.toFixed(2)}
        hint="Keeps Gaussian variances from collapsing to zero."
      />
      <Slider
        label="Batch size (animation)"
        value={value.batchSize}
        min={2}
        max={20}
        step={1}
        onChange={(batchSize) => onChange({ ...value, batchSize })}
        hint="How many points are folded into the class stats each tick."
      />
      <ToggleRow
        label="Shared variance"
        hint="Force both classes to share the same spread (simpler decision boundary)."
        checked={value.sharedVariance}
        onChange={(sharedVariance) => onChange({ ...value, sharedVariance })}
      />
    </>
  );
}

function SvmSettings({
  value,
  onChange,
}: {
  value: SvmHyperparams;
  onChange: (v: SvmHyperparams) => void;
}) {
  return (
    <>
      <p className="text-xs text-white/45">
        Linear soft-margin SVM. On Circles / XOR / Spiral a straight separator will struggle — try
        MLP.
      </p>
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
        label="C (soft-margin penalty)"
        value={value.C}
        min={0.1}
        max={10}
        step={0.1}
        onChange={(C) => onChange({ ...value, C })}
        formatValue={(v) => v.toFixed(1)}
        hint="Large C = fewer margin violations (stricter fit). Small C = wider soft margin."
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

function MlpSettings({
  value,
  onChange,
}: {
  value: MlpHyperparams;
  onChange: (v: MlpHyperparams) => void;
}) {
  return (
    <>
      <SelectRow
        label="Architecture"
        value={value.mode}
        options={[
          { id: "perceptron", label: "Perceptron (2 → 1)" },
          { id: "mlp", label: "MLP (2 → H → H → 1)" },
        ]}
        onChange={(mode) => onChange({ ...value, mode })}
        hint="A single perceptron only draws a straight boundary. MLP can bend."
      />
      {value.mode === "mlp" && (
        <>
          <Slider
            label="Hidden size (H)"
            value={value.hidden}
            min={4}
            max={16}
            step={1}
            onChange={(hidden) => onChange({ ...value, hidden })}
          />
          <SelectRow
            label="Activation"
            value={value.activation}
            options={[
              { id: "tanh", label: "tanh" },
              { id: "relu", label: "ReLU" },
            ]}
            onChange={(activation) => onChange({ ...value, activation })}
          />
        </>
      )}
      <Slider
        label="Learning rate"
        value={value.learningRate}
        min={0.01}
        max={0.3}
        step={0.01}
        onChange={(learningRate) => onChange({ ...value, learningRate })}
        formatValue={(v) => v.toFixed(2)}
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
