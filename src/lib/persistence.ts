/**
 * @fileoverview Local storage persistence utilities for ParaCode
 *
 * Handles saving and loading workspace state, settings, guest progress,
 * streaks, and costumes. Authenticated user progress syncs to the
 * database via API routes — this handles the offline/guest case.
 */

import type { Block, CodeLanguage, AllLevelProgress } from "@/types";

// ─────────────────────────────────────────────
// Storage Keys
// ─────────────────────────────────────────────

/**
 * All localStorage keys used by ParaCode, namespaced to avoid conflicts.
 */
export const STORAGE_KEYS = {
  WORKSPACE_BLOCKS: "paracode_workspace_blocks",
  ACTIVE_LEVEL: "paracode_active_level",
  LEVEL_PROGRESS: "paracode_level_progress",
  CODE_LANGUAGE: "paracode_code_language",
  DARK_MODE: "paracode_dark_mode",
  TTS_ENABLED: "paracode_tts_enabled",
  TTS_RATE: "paracode_tts_rate",
  SHOW_TRAIL: "paracode_show_trail",
  SHOW_GRID: "paracode_show_grid",
  VOLUME: "paracode_volume",
  GUEST_BADGES: "paracode_guest_badges",
  STREAK_DATA: "paracode_streak_data",
  SELECTED_COSTUME: "paracode_selected_costume",
  SELECTED_SOUND_PACK: "paracode_selected_sound_pack",
  UNLOCKED_COSTUMES: "paracode_unlocked_costumes",
  DYSLEXIC_FONT: "paracode_dyslexic_font",
  HIGH_CONTRAST: "paracode_high_contrast",
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

// ─────────────────────────────────────────────
// Core Storage Helpers (Exported for use by other stores)
// ─────────────────────────────────────────────

/**
 * Safely reads and parses a JSON value from localStorage.
 * Returns the fallback value if the key is missing or parsing fails.
 */
export function readStorage<T>(key: StorageKey, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Safely serialises and writes a value to localStorage.
 * Silently ignores errors (e.g. private browsing quota exceeded).
 */
export function writeStorage<T>(key: StorageKey, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or private browsing — non-fatal
  }
}

/**
 * Removes a key from localStorage.
 */
function removeStorage(key: StorageKey): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(key);
  } catch {
    // Non-fatal
  }
}

// ─────────────────────────────────────────────
// Workspace Persistence
// ─────────────────────────────────────────────

export function saveWorkspaceBlocks(blocks: Block[]): void {
  writeStorage(STORAGE_KEYS.WORKSPACE_BLOCKS, blocks);
}

export function loadWorkspaceBlocks(): Block[] {
  return readStorage<Block[]>(STORAGE_KEYS.WORKSPACE_BLOCKS, []);
}

export function clearWorkspaceBlocks(): void {
  removeStorage(STORAGE_KEYS.WORKSPACE_BLOCKS);
}

// ─────────────────────────────────────────────
// Active Level Persistence
// ─────────────────────────────────────────────

export function saveActiveLevel(levelId: string): void {
  writeStorage(STORAGE_KEYS.ACTIVE_LEVEL, levelId);
}

export function loadActiveLevel(): string {
  return readStorage<string>(STORAGE_KEYS.ACTIVE_LEVEL, "level-1");
}

// ─────────────────────────────────────────────
// Level Progress Persistence (Guest)
// ─────────────────────────────────────────────

export function saveLevelProgress(progress: AllLevelProgress): void {
  writeStorage(STORAGE_KEYS.LEVEL_PROGRESS, progress);
}

export function loadLevelProgress(): AllLevelProgress {
  return readStorage<AllLevelProgress>(STORAGE_KEYS.LEVEL_PROGRESS, {});
}

// ─────────────────────────────────────────────
// Settings Persistence
// ─────────────────────────────────────────────

export function saveCodeLanguage(language: CodeLanguage): void {
  writeStorage(STORAGE_KEYS.CODE_LANGUAGE, language);
}

export function loadCodeLanguage(): CodeLanguage {
  return readStorage<CodeLanguage>(STORAGE_KEYS.CODE_LANGUAGE, "python");
}

export function saveDarkMode(isDark: boolean): void {
  writeStorage(STORAGE_KEYS.DARK_MODE, isDark);
}

export function loadDarkMode(): boolean {
  return readStorage<boolean>(STORAGE_KEYS.DARK_MODE, false);
}

export function saveTTSEnabled(enabled: boolean): void {
  writeStorage(STORAGE_KEYS.TTS_ENABLED, enabled);
}

export function loadTTSEnabled(): boolean {
  return readStorage<boolean>(STORAGE_KEYS.TTS_ENABLED, false);
}

export function saveTTSRate(rate: number): void {
  writeStorage(STORAGE_KEYS.TTS_RATE, rate);
}

export function loadTTSRate(): number {
  return readStorage<number>(STORAGE_KEYS.TTS_RATE, 1);
}

export function saveShowTrail(show: boolean): void {
  writeStorage(STORAGE_KEYS.SHOW_TRAIL, show);
}

export function loadShowTrail(): boolean {
  return readStorage<boolean>(STORAGE_KEYS.SHOW_TRAIL, true);
}

export function saveShowGrid(show: boolean): void {
  writeStorage(STORAGE_KEYS.SHOW_GRID, show);
}

export function loadShowGrid(): boolean {
  return readStorage<boolean>(STORAGE_KEYS.SHOW_GRID, true);
}

// ─────────────────────────────────────────────
// Full Settings Snapshot
// ─────────────────────────────────────────────

export interface PersistedSettings {
  codeLanguage: CodeLanguage;
  darkMode: boolean;
  ttsEnabled: boolean;
  ttsRate: number;
  showTrail: boolean;
  showGrid: boolean;
}

export function loadAllSettings(): PersistedSettings {
  return {
    codeLanguage: loadCodeLanguage(),
    darkMode: loadDarkMode(),
    ttsEnabled: loadTTSEnabled(),
    ttsRate: loadTTSRate(),
    showTrail: loadShowTrail(),
    showGrid: loadShowGrid(),
  };
}

// ─────────────────────────────────────────────
// Streak Data Persistence
// ─────────────────────────────────────────────

/**
 * Streak data structure.
 */
export interface StreakData {
  /** Current streak count in days */
  currentStreak: number;

  /** Longest streak ever achieved */
  longestStreak: number;

  /** Last date the user played (YYYY-MM-DD format) */
  lastPlayDate: string | null;

  /** Total days played (all-time) */
  totalDaysPlayed: number;
}

/**
 * Default streak data for new users.
 */
export const DEFAULT_STREAK_DATA: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastPlayDate: null,
  totalDaysPlayed: 0,
};

/**
 * Saves the streak data to localStorage.
 */
export function saveStreakData(data: StreakData): void {
  writeStorage(STORAGE_KEYS.STREAK_DATA, data);
}

/**
 * Loads the streak data from localStorage.
 */
export function loadStreakData(): StreakData {
  return readStorage<StreakData>(STORAGE_KEYS.STREAK_DATA, DEFAULT_STREAK_DATA);
}

/**
 * Updates streak based on today's date.
 * - If played today already, no change
 * - If played yesterday, increment streak
 * - If missed a day or more, reset streak to 1
 * - If first time ever, start streak at 1
 */
export function updateStreakForToday(current: StreakData): StreakData {
  const today = new Date().toISOString().split("T")[0]!;

  // Already played today — no change
  if (current.lastPlayDate === today) {
    return current;
  }

  // Calculate day difference
  let newStreak = 1;
  if (current.lastPlayDate) {
    const lastDate = new Date(current.lastPlayDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor(
      (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (daysDiff === 1) {
      // Played yesterday — continue streak
      newStreak = current.currentStreak + 1;
    } else if (daysDiff === 0) {
      // Same day (shouldn't happen, safety check)
      return current;
    }
    // Otherwise streak broken — newStreak stays at 1
  }

  return {
    currentStreak: newStreak,
    longestStreak: Math.max(current.longestStreak, newStreak),
    lastPlayDate: today,
    totalDaysPlayed: current.totalDaysPlayed + 1,
  };
}

// ─────────────────────────────────────────────
// Clear Everything
// ─────────────────────────────────────────────

/**
 * Clears all ParaCode data from localStorage.
 * Used in the settings panel as a "reset everything" option.
 */
export function clearAllStorage(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    removeStorage(key as StorageKey);
  });
}