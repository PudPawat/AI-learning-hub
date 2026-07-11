export interface ProgressStore {
  getCompleted(): Promise<Set<string>>;
  markComplete(slug: string): Promise<void>;
  markIncomplete(slug: string): Promise<void>;
  /** Notify on any change (including changes from other tabs). Returns an unsubscribe function. */
  subscribe(callback: () => void): () => void;
}
