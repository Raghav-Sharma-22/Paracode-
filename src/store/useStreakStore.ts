/**
 * @fileoverview Streak state store for ParaCode
 *
 * Tracks daily play streaks to encourage regular engagement.
 * Persists across sessions via localStorage.
 */

import { create } from "zustand";
import type { StreakData } from "@/lib/persistence";
import {
  loadStreakData,
  saveStreakData,
  updateStreakForToday,
  DEFAULT_STREAK_DATA,
} from "@/lib/persistence";

interface StreakState extends StreakData {
  isHydrated: boolean;
  recordPlaySession: () => { newStreak: boolean; streakIncreased: boolean };
  hydrateFromStorage: () => void;
  resetStreak: () => void;
}

/**
 * Zustand store for streak tracking.
 */
export const useStreakStore = create<StreakState>((set, get) => ({
  ...DEFAULT_STREAK_DATA,
  isHydrated: false,

  /**
   * Records a play session for today.
   * Returns info about whether this is a new streak or increased streak.
   */
  recordPlaySession: () => {
    const state = get();
    const before: StreakData = {
      currentStreak: state.currentStreak,
      longestStreak: state.longestStreak,
      lastPlayDate: state.lastPlayDate,
      totalDaysPlayed: state.totalDaysPlayed,
    };

    const updated = updateStreakForToday(before);
    saveStreakData(updated);
    set(updated);

    return {
      newStreak: before.currentStreak === 0 && updated.currentStreak > 0,
      streakIncreased: updated.currentStreak > before.currentStreak,
    };
  },

  hydrateFromStorage: () => {
    const data = loadStreakData();
    set({ ...data, isHydrated: true });
  },

  resetStreak: () => {
    saveStreakData(DEFAULT_STREAK_DATA);
    set({ ...DEFAULT_STREAK_DATA, isHydrated: true });
  },
}));