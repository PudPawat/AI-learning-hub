"use client";

import { useCallback, useEffect, useState } from "react";
import { progressStore } from "./progress";

export function useProgress() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(() => {
    progressStore.getCompleted().then((set) => {
      setCompleted(set);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    refresh();
    return progressStore.subscribe(refresh);
  }, [refresh]);

  const isComplete = useCallback((slug: string) => completed.has(slug), [completed]);

  const toggleComplete = useCallback(
    async (slug: string) => {
      if (completed.has(slug)) {
        await progressStore.markIncomplete(slug);
      } else {
        await progressStore.markComplete(slug);
      }
    },
    [completed],
  );

  return { completed, loaded, isComplete, toggleComplete };
}
