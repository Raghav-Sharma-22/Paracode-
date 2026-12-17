/**
 * @fileoverview User settings store for ParaCode
 *
 * Persists user preferences to localStorage — dark mode, code language,
 * TTS settings, accessibility options (dyslexia font, high contrast),
 * canvas display options, voice input, sound volume, and sound pack selection.
 */

import { create } from "zustand";
import type { CodeLanguage } from "@/types";
import {
  saveCodeLanguage,
  saveDarkMode,
  saveTTSEnabled,
  saveTTSRate,
  saveShowTrail,
  saveShowGrid,
  loadAllSettings,
  readStorage,
  writeStorage,
  STORAGE_KEYS,
} from "@/lib/persistence";

// ─────────────────────────────────────────────
// Sound Pack Types
// ─────────────────────────────────────────────

export type SoundPackId = "classic" | "chip" | "cute" | "space";

// ─────────────────────────────────────────────
// Store State Shape
// ─────────────────────────────────────────────

interface SettingsState {
  // Display
  darkMode: boolean;
  codeLanguage: CodeLanguage;

  // Accessibility (Sprint C4)
  dyslexicFont: boolean;
  highContrast: boolean;

  // Canvas
  showGrid: boolean;
  showTrail: boolean;

  // TTS
  ttsEnabled: boolean;
  ttsRate: number;
  ttsLang: string;

  // Voice input
  voiceInputEnabled: boolean;

  // Sound effects
  soundVolume: number;
  soundMuted: boolean;
  soundPack: SoundPackId;

  // Hydration
  isHydrated: boolean;

  // Actions
  setDarkMode: (isDark: boolean) => void;
  toggleDarkMode: () => void;
  setCodeLanguage: (language: CodeLanguage) => void;

  // Accessibility Actions
  setDyslexicFont: (enabled: boolean) => void;
  toggleDyslexicFont: () => void;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;

  toggleShowGrid: () => void;
  toggleShowTrail: () => void;
  setTTSEnabled: (enabled: boolean) => void;
  toggleTTSEnabled: () => void;
  setTTSRate: (rate: number) => void;
  setTTSLang: (lang: string) => void;
  setVoiceInputEnabled: (enabled: boolean) => void;
  toggleVoiceInputEnabled: () => void;
  setSoundVolume: (volume: number) => void;
  toggleSoundMuted: () => void;
  setSoundPack: (pack: SoundPackId) => void;
  hydrateFromStorage: () => void;
  resetSettings: () => void;
}

// ─────────────────────────────────────────────
// Default Settings
// ─────────────────────────────────────────────

const DEFAULT_SETTINGS = {
  darkMode: false,
  codeLanguage: "python" as CodeLanguage,
  dyslexicFont: false,
  highContrast: false,
  showGrid: true,
  showTrail: true,
  ttsEnabled: false,
  ttsRate: 1,
  ttsLang: "en-GB",
  voiceInputEnabled: false,
  soundVolume: 0.5,
  soundMuted: false,
  soundPack: "classic" as SoundPackId,
};

// ─────────────────────────────────────────────
// Zustand Store
// ─────────────────────────────────────────────

export const useSettingsStore = create<SettingsState>((set, get) => ({
  // ─── Initial State ────────────────────────
  ...DEFAULT_SETTINGS,
  isHydrated: false,

  // ─── Display Actions ──────────────────────

  setDarkMode: (darkMode) => {
    saveDarkMode(darkMode);
    applyDarkModeClass(darkMode);
    set({ darkMode });
  },

  toggleDarkMode: () => {
    const newValue = !get().darkMode;
    saveDarkMode(newValue);
    applyDarkModeClass(newValue);
    set({ darkMode: newValue });
  },

  setCodeLanguage: (codeLanguage) => {
    saveCodeLanguage(codeLanguage);
    set({ codeLanguage });
  },

  // ─── Accessibility Actions (Sprint C4) ─────

  setDyslexicFont: (dyslexicFont) => {
    writeStorage(STORAGE_KEYS.DYSLEXIC_FONT, dyslexicFont);
    applyDyslexicFontClass(dyslexicFont);
    set({ dyslexicFont });
  },

  toggleDyslexicFont: () => {
    const newValue = !get().dyslexicFont;
    writeStorage(STORAGE_KEYS.DYSLEXIC_FONT, newValue);
    applyDyslexicFontClass(newValue);
    set({ dyslexicFont: newValue });
  },

  setHighContrast: (highContrast) => {
    writeStorage(STORAGE_KEYS.HIGH_CONTRAST, highContrast);
    applyHighContrastClass(highContrast);
    set({ highContrast });
  },

  toggleHighContrast: () => {
    const newValue = !get().highContrast;
    writeStorage(STORAGE_KEYS.HIGH_CONTRAST, newValue);
    applyHighContrastClass(newValue);
    set({ highContrast: newValue });
  },

  // ─── Canvas Actions ───────────────────────

  toggleShowGrid: () => {
    const newValue = !get().showGrid;
    saveShowGrid(newValue);
    set({ showGrid: newValue });
  },

  toggleShowTrail: () => {
    const newValue = !get().showTrail;
    saveShowTrail(newValue);
    set({ showTrail: newValue });
  },

  // ─── TTS Actions ──────────────────────────

  setTTSEnabled: (ttsEnabled) => {
    saveTTSEnabled(ttsEnabled);
    set({ ttsEnabled });
  },

  toggleTTSEnabled: () => {
    const newValue = !get().ttsEnabled;
    saveTTSEnabled(newValue);
    set({ ttsEnabled: newValue });
  },

  setTTSRate: (ttsRate) => {
    saveTTSRate(ttsRate);
    set({ ttsRate });
  },

  setTTSLang: (ttsLang) => set({ ttsLang }),

  // ─── Voice Input Actions ──────────────────

  setVoiceInputEnabled: (voiceInputEnabled) => set({ voiceInputEnabled }),

  toggleVoiceInputEnabled: () =>
    set((state) => ({ voiceInputEnabled: !state.voiceInputEnabled })),

  // ─── Sound Actions ────────────────────────

  setSoundVolume: (volume) => {
    set({ soundVolume: Math.max(0, Math.min(1, volume)) });
  },

  toggleSoundMuted: () => {
    set((state) => ({ soundMuted: !state.soundMuted }));
  },

  setSoundPack: (soundPack) => {
    writeStorage(STORAGE_KEYS.SELECTED_SOUND_PACK, soundPack);
    set({ soundPack });
  },

  // ─── Hydration ────────────────────────────

  hydrateFromStorage: () => {
    const settings = loadAllSettings();
    const savedSoundPack = readStorage<SoundPackId>(
      STORAGE_KEYS.SELECTED_SOUND_PACK,
      "classic",
    );
    const savedDyslexic = readStorage<boolean>(STORAGE_KEYS.DYSLEXIC_FONT, false);
    const savedHighContrast = readStorage<boolean>(STORAGE_KEYS.HIGH_CONTRAST, false);

    applyDarkModeClass(settings.darkMode);
    applyDyslexicFontClass(savedDyslexic);
    applyHighContrastClass(savedHighContrast);

    set({
      ...settings,
      soundPack: savedSoundPack,
      dyslexicFont: savedDyslexic,
      highContrast: savedHighContrast,
      isHydrated: true,
    });
  },

  resetSettings: () => {
    applyDarkModeClass(DEFAULT_SETTINGS.darkMode);
    applyDyslexicFontClass(DEFAULT_SETTINGS.dyslexicFont);
    applyHighContrastClass(DEFAULT_SETTINGS.highContrast);

    saveDarkMode(DEFAULT_SETTINGS.darkMode);
    saveCodeLanguage(DEFAULT_SETTINGS.codeLanguage);
    saveTTSEnabled(DEFAULT_SETTINGS.ttsEnabled);
    saveTTSRate(DEFAULT_SETTINGS.ttsRate);
    saveShowTrail(DEFAULT_SETTINGS.showTrail);
    saveShowGrid(DEFAULT_SETTINGS.showGrid);
    writeStorage(STORAGE_KEYS.DYSLEXIC_FONT, DEFAULT_SETTINGS.dyslexicFont);
    writeStorage(STORAGE_KEYS.HIGH_CONTRAST, DEFAULT_SETTINGS.highContrast);
    writeStorage(STORAGE_KEYS.SELECTED_SOUND_PACK, DEFAULT_SETTINGS.soundPack);

    set({ ...DEFAULT_SETTINGS });
  },
}));

// ─────────────────────────────────────────────
// Accessibility Class Helpers
// ─────────────────────────────────────────────

function applyDarkModeClass(isDark: boolean): void {
  if (typeof document === "undefined") return;
  if (isDark) document.documentElement.classList.add("dark");
  else document.documentElement.classList.remove("dark");
}

function applyDyslexicFontClass(enabled: boolean): void {
  if (typeof document === "undefined") return;
  if (enabled) document.documentElement.classList.add("font-dyslexic");
  else document.documentElement.classList.remove("font-dyslexic");
}

function applyHighContrastClass(enabled: boolean): void {
  if (typeof document === "undefined") return;
  if (enabled) document.documentElement.classList.add("high-contrast");
  else document.documentElement.classList.remove("high-contrast");
}