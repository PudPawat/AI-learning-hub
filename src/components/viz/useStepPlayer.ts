"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useStepPlayer(steps: number, stepDurationMs = 1600) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s >= steps - 1) {
          setPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, stepDurationMs);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, steps, stepDurationMs]);

  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && step >= steps - 1) setStep(0);
      return !p;
    });
  }, [step, steps]);

  const replay = useCallback(() => {
    setStep(0);
    setPlaying(true);
  }, []);

  const goTo = useCallback((i: number) => {
    setStep(i);
    setPlaying(false);
  }, []);

  return { step, playing, toggle, replay, goTo, isLast: step >= steps - 1 };
}
