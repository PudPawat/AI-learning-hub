import { LocalStorageProgressStore } from "./localStorageStore";
import type { ProgressStore } from "./types";

export type { ProgressStore } from "./types";

/**
 * Single swap point: replace this export with a different ProgressStore
 * implementation (e.g. a Supabase-backed one) to add cross-device sync
 * later. Nothing else in the app needs to change.
 */
export const progressStore: ProgressStore = new LocalStorageProgressStore();
