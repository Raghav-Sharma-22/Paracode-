"use client";

/**
 * @fileoverview Text-to-speech hook for ParaCode
 *
 * Wraps the browser SpeechSynthesis API with settings-aware
 * defaults (rate, language, enabled state).
 */

import { useCallback } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  speak as speakRaw,
  stopSpeaking,
  isSpeaking,
  isTTSSupported,
} from "@/lib/speech";

interface UseTTS {
  /** Speaks text using current TTS settings. No-op if TTS disabled. */
  speak: (text: string, force?: boolean) => void;
  /** Stops any currently playing speech immediately */
  stop: () => void;
  /** Returns true if TTS is currently active */
  isActive: () => boolean;
  /** Returns true if the browser supports TTS */
  isSupported: boolean;
  /** Current enabled state from settings */
  enabled: boolean;
}

/**
 * Hook for text-to-speech narration.
 *
 * @example
 * ```tsx
 * const tts = useTTS();
 * tts.speak("Level complete!");
 * ```
 */
export function useTTS(): UseTTS {
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);
  const ttsRate = useSettingsStore((s) => s.ttsRate);
  const ttsLang = useSettingsStore((s) => s.ttsLang);

  const speak = useCallback(
    (text: string, force = false) => {
      if (!force && !ttsEnabled) return;
      speakRaw(text, {
        rate: ttsRate,
        lang: ttsLang,
      });
    },
    [ttsEnabled, ttsRate, ttsLang],
  );

  const stop = useCallback(() => {
    stopSpeaking();
  }, []);

  const isActive = useCallback(() => isSpeaking(), []);

  return {
    speak,
    stop,
    isActive,
    isSupported: isTTSSupported(),
    enabled: ttsEnabled,
  };
}