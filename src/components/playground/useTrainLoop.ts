"use client";

import { useEffect, useRef } from "react";
import type { StepResult, Trainer } from "@/lib/ml/classification/types";

export function useTrainLoop(
  trainer: Trainer | null,
  playing: boolean,
  onStep: (result: StepResult) => void,
  ms = 50,
) {
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;

  useEffect(() => {
    if (!playing || !trainer) return;
    const id = window.setInterval(() => {
      const result = trainer.step();
      onStepRef.current(result);
      if (result.done) {
        // parent should pause; we still emit the final step
      }
    }, ms);
    return () => window.clearInterval(id);
  }, [playing, trainer, ms]);
}
