import type { ProgressStore } from "./types";

const STORAGE_KEY = "ai-learning-hub:completed-topics";

function readAll(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeAll(slugs: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...slugs]));
}

/**
 * v1 progress store: everything lives in the browser's localStorage.
 * Free, zero setup. Swap in a different ProgressStore implementation
 * (e.g. backed by Supabase) in ./index.ts if cross-device sync is ever needed —
 * nothing else in the app talks to localStorage directly.
 */
export class LocalStorageProgressStore implements ProgressStore {
  private listeners = new Set<() => void>();

  constructor() {
    if (typeof window !== "undefined") {
      window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) this.notify();
      });
    }
  }

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  async getCompleted(): Promise<Set<string>> {
    return readAll();
  }

  async markComplete(slug: string): Promise<void> {
    const all = readAll();
    all.add(slug);
    writeAll(all);
    this.notify();
  }

  async markIncomplete(slug: string): Promise<void> {
    const all = readAll();
    all.delete(slug);
    writeAll(all);
    this.notify();
  }

  subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }
}
