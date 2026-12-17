/**
 * @fileoverview Level progress store for ParaCode
 *
 * Manages which levels the player has completed, their star ratings,
 * and the currently selected level. Guest players have progress
 * stored in localStorage. Authenticated players sync to the database.
 */

import { create } from "zustand";
import type { AllLevelProgress, LevelProgress } from "@/types";
import {
  saveLevelProgress,
  loadLevelProgress,
  saveActiveLevel,
  loadActiveLevel,
} from "@/lib/persistence";

// ─────────────────────────────────────────────
// Store State Shape
// ─────────────────────────────────────────────

interface LevelState {
  /** Map of level ID → LevelProgress */
  progress: AllLevelProgress;

  /** Currently selected level ID */
  activeLevelId: string;

  /** Whether progress has been hydrated from storage yet */
  isHydrated: boolean;

  // Actions
  setActiveLevelId: (id: string) => void;
  markLevelComplete: (
    levelId: string,
    stars: number,
    blockCount: number,
  ) => LevelProgress;
  updateProgress: (levelId: string, progress: Partial<LevelProgress>) => void;
  resetProgress: () => void;
  hydrateFromStorage: () => void;
  setProgressFromServer: (progress: AllLevelProgress) => void;

  // Getters
  getLevelProgress: (levelId: string) => LevelProgress | null;
  isLevelComplete: (levelId: string) => boolean;
  getCompletedCount: () => number;
  getTotalStars: () => number;
  getCompletedLevelIds: () => Set<string>;
}

// ─────────────────────────────────────────────
// Empty Progress Factory
// ─────────────────────────────────────────────

/**
 * Creates a fresh LevelProgress entry for a level not yet attempted.
 */
function createEmptyProgress(levelId: string): LevelProgress {
  return {
    levelId,
    completed: false,
    stars: 0,
    bestBlockCount: null,
    completedAt: null,
  };
}

// ─────────────────────────────────────────────
// Zustand Store
// ─────────────────────────────────────────────

/**
 * Level progress store — tracks completion, stars, and active level.
 */
export const useLevelStore = create<LevelState>((set, get) => ({
  // ─── Initial State ────────────────────────
  progress: {},
  activeLevelId: "level-1",
  isHydrated: false,

  // ─── Actions ──────────────────────────────

  setActiveLevelId: (id) => {
    saveActiveLevel(id);
    set({ activeLevelId: id });
  },

  /**
   * Marks a level as complete and updates stars/block count if better.
   * Returns the updated progress entry.
   */
  markLevelComplete: (levelId, stars, blockCount) => {
    const existing =
      get().progress[levelId] ?? createEmptyProgress(levelId);

    // Only update stars if new score is better
    const newStars = Math.max(existing.stars, stars);
    const newBestBlockCount =
      existing.bestBlockCount === null
        ? blockCount
        : Math.min(existing.bestBlockCount, blockCount);

    const updated: LevelProgress = {
      levelId,
      completed: true,
      stars: newStars,
      bestBlockCount: newBestBlockCount,
      completedAt: existing.completedAt ?? new Date().toISOString(),
    };

    const newProgress = { ...get().progress, [levelId]: updated };
    saveLevelProgress(newProgress);
    set({ progress: newProgress });

    return updated;
  },

  /**
   * Partially updates a level's progress record.
   */
  updateProgress: (levelId, updates) => {
    const existing =
      get().progress[levelId] ?? createEmptyProgress(levelId);
    const merged = { ...existing, ...updates };
    const newProgress = { ...get().progress, [levelId]: merged };
    saveLevelProgress(newProgress);
    set({ progress: newProgress });
  },

  /**
   * Clears all level progress. Used in settings "reset" option.
   */
  resetProgress: () => {
    saveLevelProgress({});
    set({ progress: {} });
  },

  /**
   * Loads progress from localStorage on app startup.
   */
  hydrateFromStorage: () => {
    const saved = loadLevelProgress();
    const savedActive = loadActiveLevel();
    set({
      progress: saved,
      activeLevelId: savedActive,
      isHydrated: true,
    });
  },

  /**
   * Replaces local progress with server data.
   * Called after successful login for authenticated users.
   */
  setProgressFromServer: (progress) => {
    saveLevelProgress(progress);
    set({ progress, isHydrated: true });
  },

  // ─── Getters ──────────────────────────────

  getLevelProgress: (levelId) => get().progress[levelId] ?? null,

  isLevelComplete: (levelId) => {
    const p = get().progress[levelId];
    return p?.completed ?? false;
  },

  getCompletedCount: () =>
    Object.values(get().progress).filter((p) => p.completed).length,

  getTotalStars: () =>
    Object.values(get().progress).reduce((sum, p) => sum + p.stars, 0),

  getCompletedLevelIds: () => {
    const ids = new Set<string>();
    for (const p of Object.values(get().progress)) {
      if (p.completed) ids.add(p.levelId);
    }
    return ids;
  },
}));