"use client";

import { useMemo, useState } from "react";
import { VizFrame } from "@/components/viz/VizFrame";
import { cosineSimilarity } from "@/lib/ml/cosine";
import embeddingsData from "./data/embeddings-data.json";
import type { EmbeddingsData } from "./data/types";

const data = embeddingsData as EmbeddingsData;
const WORDS = data.words;
const byWord = new Map(WORDS.map((w) => [w.word, w]));

const CENTER_X = 300,
  CENTER_Y = 200;
const SCALE = 42;
const sx = (x: number) => CENTER_X + x * SCALE;
const sy = (y: number) => CENTER_Y - y * SCALE;

export function Playground() {
  const [selected, setSelected] = useState<string[]>(["king", "queen"]);
  const [analogyA, setAnalogyA] = useState("king");
  const [analogyB, setAnalogyB] = useState("man");
  const [analogyC, setAnalogyC] = useState("woman");

  function handleWordClick(word: string) {
    setSelected((prev) => {
      if (prev.includes(word)) return prev.filter((w) => w !== word);
      if (prev.length >= 2) return [prev[1], word];
      return [...prev, word];
    });
  }

  const similarity = useMemo(() => {
    if (selected.length !== 2) return null;
    const a = byWord.get(selected[0]);
    const b = byWord.get(selected[1]);
    if (!a || !b) return null;
    return cosineSimilarity(a.vector, b.vector);
  }, [selected]);

  const analogyResults = useMemo(() => {
    const a = byWord.get(analogyA);
    const b = byWord.get(analogyB);
    const c = byWord.get(analogyC);
    if (!a || !b || !c) return [];
    const vec = a.vector.map((v, i) => v - b.vector[i] + c.vector[i]);
    const exclude = new Set([analogyA, analogyB, analogyC]);
    return WORDS.filter((w) => !exclude.has(w.word))
      .map((w) => ({ word: w.word, similarity: cosineSimilarity(vec, w.vector) }))
      .sort((x, y) => y.similarity - x.similarity)
      .slice(0, 3);
  }, [analogyA, analogyB, analogyC]);

  return (
    <div>
      <p className="mb-3 text-sm text-white/60">
        Real GloVe vectors, PCA-projected to 2D. Click two words to see their real cosine
        similarity, or run the analogy calculator below with any words in the vocabulary.
      </p>
      <VizFrame>
        {WORDS.map((w) => {
          const isSelected = selected.includes(w.word);
          return (
            <g key={w.word} className="cursor-pointer" onClick={() => handleWordClick(w.word)}>
              <circle
                cx={sx(w.xy[0])}
                cy={sy(w.xy[1])}
                r={isSelected ? 7 : 4.5}
                fill={isSelected ? "#facc15" : "#60a5fa"}
              />
              <text
                x={sx(w.xy[0]) + 8}
                y={sy(w.xy[1]) + 4}
                fontSize={11}
                fill={isSelected ? "#facc15" : "rgba(255,255,255,0.7)"}
              >
                {w.word}
              </text>
            </g>
          );
        })}

        {selected.length === 2 && similarity !== null && (
          <line
            x1={sx(byWord.get(selected[0])!.xy[0])}
            y1={sy(byWord.get(selected[0])!.xy[1])}
            x2={sx(byWord.get(selected[1])!.xy[0])}
            y2={sy(byWord.get(selected[1])!.xy[1])}
            stroke="#facc15"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
        )}

        {similarity !== null && (
          <text x={20} y={24} fill="white" fontSize={14}>
            cosine({selected[0]}, {selected[1]}) = {similarity.toFixed(3)}
          </text>
        )}
      </VizFrame>

      <div className="mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
        <h3 className="text-sm font-semibold text-white/80">Analogy calculator: A − B + C ≈ ?</h3>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <WordSelect value={analogyA} onChange={setAnalogyA} />
          <span className="text-white/50">−</span>
          <WordSelect value={analogyB} onChange={setAnalogyB} />
          <span className="text-white/50">+</span>
          <WordSelect value={analogyC} onChange={setAnalogyC} />
          <span className="text-white/50">≈</span>
          <span className="font-mono text-emerald-400">
            {analogyResults.map((r) => `${r.word} (${r.similarity.toFixed(2)})`).join(", ")}
          </span>
        </div>
      </div>
    </div>
  );
}

function WordSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border border-white/15 bg-slate-900 px-2 py-1 text-white"
    >
      {WORDS.map((w) => (
        <option key={w.word} value={w.word}>
          {w.word}
        </option>
      ))}
    </select>
  );
}
