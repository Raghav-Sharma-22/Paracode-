/**
 * @fileoverview Web Speech API utilities for ParaCode
 *
 * Handles both:
 * - Text-to-Speech (TTS) narration via SpeechSynthesis
 * - Voice coding input via SpeechRecognition
 *
 * Both APIs are browser-native. No external libraries are used.
 */

import type { BlockKind } from "@/types";
import { VOICE_MESSAGES } from "@/constants/messages";

// ─────────────────────────────────────────────
// Browser Support Detection
// ─────────────────────────────────────────────

/**
 * Returns true if the SpeechSynthesis API is available.
 */
export function isTTSSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Returns true if the SpeechRecognition API is available.
 */
export function isVoiceInputSupported(): boolean {
  if (typeof window === "undefined") return false;
  return (
    "SpeechRecognition" in window || "webkitSpeechRecognition" in window
  );
}

// ─────────────────────────────────────────────
// Text to Speech
// ─────────────────────────────────────────────

/** Currently speaking utterance reference for cancellation */
let currentUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Speaks the given text aloud using the SpeechSynthesis API.
 * Cancels any currently playing speech before starting.
 *
 * @param text - The text to read aloud
 * @param options - Optional voice configuration
 */
export function speak(
  text: string,
  options: {
    rate?: number;
    pitch?: number;
    volume?: number;
    lang?: string;
  } = {},
): void {
  if (!isTTSSupported()) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = options.rate ?? 1;
  utterance.pitch = options.pitch ?? 1;
  utterance.volume = options.volume ?? 1;
  utterance.lang = options.lang ?? "en-GB";

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

/**
 * Stops any currently playing TTS speech immediately.
 */
export function stopSpeaking(): void {
  if (!isTTSSupported()) return;
  window.speechSynthesis.cancel();
  currentUtterance = null;
}

/**
 * Returns true if TTS is currently speaking.
 */
export function isSpeaking(): boolean {
  if (!isTTSSupported()) return false;
  return window.speechSynthesis.speaking;
}

/**
 * Returns available voices filtered to English.
 */
export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (!isTTSSupported()) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.startsWith("en"));
}

// ─────────────────────────────────────────────
// Voice Command Recognition
// ─────────────────────────────────────────────

/**
 * A recognised voice command mapped to a block kind or action.
 */
export interface RecognisedCommand {
  blockKind: BlockKind | null;
  transcript: string;
  data: Record<string, string | number>;
  confident: boolean;
}

/**
 * Maps voice transcript phrases to block kinds.
 * Order matters — more specific phrases are listed first.
 */
const VOICE_COMMAND_MAP: Array<{
  patterns: RegExp[];
  blockKind: BlockKind;
  extract?: (match: RegExpMatchArray) => Record<string, string | number>;
}> = [
  // Motion — Backward (comes first so "back" isn't caught by other patterns)
  {
    patterns: [
      /move backward/i,
      /go backward/i,
      /move back/i,
      /step back/i,
      /^back$/i,
      /reverse/i,
      /backward/i,
    ],
    blockKind: "move_backward",
  },
  {
    patterns: [
      /move forward/i,
      /go forward/i,
      /step forward/i,
      /^move$/i,
      /^forward$/i,
      /walk/i,
    ],
    blockKind: "move_forward",
  },
  // Turns
  {
    patterns: [/turn left/i, /rotate left/i, /face left/i, /^left$/i],
    blockKind: "turn_left",
  },
  {
    patterns: [/turn right/i, /rotate right/i, /face right/i, /^right$/i],
    blockKind: "turn_right",
  },
  // Control — Repeat (with number word support)
  {
    patterns: [
      /repeat (\d+) times?/i,
      /loop (\d+) times?/i,
      /do (\d+) times?/i,
      /repeat (one|two|three|four|five|six|seven|eight|nine|ten) times?/i,
      /loop (one|two|three|four|five|six|seven|eight|nine|ten) times?/i,
      /^repeat$/i,
      /^loop$/i,
    ],
    blockKind: "repeat",
    extract: (match) => {
      const raw = match[1];
      if (!raw) return { count: 3 };
      // Try parsing as number first
      const num = parseInt(raw, 10);
      if (!isNaN(num)) return { count: Math.max(1, Math.min(20, num)) };
      // Convert word to number
      const wordToNum: Record<string, number> = {
        one: 1,
        two: 2,
        three: 3,
        four: 4,
        five: 5,
        six: 6,
        seven: 7,
        eight: 8,
        nine: 9,
        ten: 10,
      };
      return { count: wordToNum[raw.toLowerCase()] ?? 3 };
    },
  },
  {
    patterns: [/^wait$/i, /pause/i, /stop for a moment/i, /hold on/i],
    blockKind: "wait",
  },
  // Actions
  {
    patterns: [/^celebrate$/i, /^party$/i, /^dance$/i, /^cheer$/i],
    blockKind: "celebrate",
  },
  {
    patterns: [/say (.+)/i, /speak (.+)/i, /tell me (.+)/i],
    blockKind: "say",
    extract: (match) => ({ message: match[1]?.trim() ?? "Hello!" }),
  },
  // Appearance — Change Color (with named color support)
  {
    patterns: [
      /change colou?r to (\w+)/i,
      /set colou?r to (\w+)/i,
      /colou?r (\w+)/i,
      /paint (\w+)/i,
    ],
    blockKind: "change_color",
    extract: (match) => {
      const colorMap: Record<string, string> = {
        red: "#ef4444",
        orange: "#f97316",
        yellow: "#eab308",
        green: "#22c55e",
        blue: "#3b82f6",
        purple: "#8b5cf6",
        pink: "#ec4899",
        white: "#ffffff",
        black: "#000000",
        cyan: "#06b6d4",
        indigo: "#6366f1",
        violet: "#8b5cf6",
      };
      const colorName = match[1]?.toLowerCase() ?? "indigo";
      return { color: colorMap[colorName] ?? "#6366f1" };
    },
  },
  // Sound — Play Note (with letter shortcuts)
  {
    patterns: [/play note (\w+)/i, /^play (\w+)$/i, /note (\w+)/i],
    blockKind: "play_note",
    extract: (match) => {
      const noteMap: Record<string, string> = {
        c: "C4",
        c4: "C4",
        d: "D4",
        d4: "D4",
        e: "E4",
        e4: "E4",
        f: "F4",
        f4: "F4",
        g: "G4",
        g4: "G4",
        a: "A4",
        a4: "A4",
        b: "B4",
        b4: "B4",
        c5: "C5",
      };
      const raw = match[1]?.toLowerCase() ?? "c4";
      return { note: noteMap[raw] ?? "C4", duration: 500 };
    },
  },
];

/**
 * Non-block action commands (run, stop, clear, undo).
 */
const ACTION_COMMAND_PATTERNS: Array<{
  patterns: RegExp[];
  action: string;
}> = [
  {
    patterns: [
      /^run$/i,
      /run program/i,
      /execute program/i,
      /start program/i,
      /^execute$/i,
      /play program/i,
    ],
    action: "run",
  },
  {
    patterns: [/^stop$/i, /halt/i, /^cancel$/i, /stop program/i],
    action: "stop",
  },
  {
    patterns: [
      /clear workspace/i,
      /clear all/i,
      /reset workspace/i,
      /remove all/i,
      /^clear$/i,
      /delete all/i,
    ],
    action: "clear",
  },
  {
    patterns: [/^undo$/i, /^go back$/i, /undo last/i],
    action: "undo",
  },
];

/**
 * Parses a raw speech transcript into a recognised command.
 *
 * @param transcript - Raw text from SpeechRecognition result
 * @returns A RecognisedCommand describing what was said
 *
 * @example
 * ```ts
 * parseVoiceCommand("move forward")
 * // → { blockKind: "move_forward", data: {}, confident: true, ... }
 *
 * parseVoiceCommand("repeat 4 times")
 * // → { blockKind: "repeat", data: { count: 4 }, confident: true, ... }
 *
 * parseVoiceCommand("repeat five times")
 * // → { blockKind: "repeat", data: { count: 5 }, confident: true, ... }
 * ```
 */
export function parseVoiceCommand(transcript: string): RecognisedCommand {
  const trimmed = transcript.trim();

  // Check block commands
  for (const entry of VOICE_COMMAND_MAP) {
    for (const pattern of entry.patterns) {
      const match = trimmed.match(pattern);
      if (match) {
        return {
          blockKind: entry.blockKind,
          transcript: trimmed,
          data: entry.extract ? entry.extract(match) : {},
          confident: true,
        };
      }
    }
  }

  // Check action commands (run, stop, clear, undo)
  for (const entry of ACTION_COMMAND_PATTERNS) {
    for (const pattern of entry.patterns) {
      if (pattern.test(trimmed)) {
        return {
          blockKind: null,
          transcript: trimmed,
          data: { action: entry.action },
          confident: true,
        };
      }
    }
  }

  // No match found
  return {
    blockKind: null,
    transcript: trimmed,
    data: {},
    confident: false,
  };
}

// ─────────────────────────────────────────────
// SpeechRecognition Instance Factory
// ─────────────────────────────────────────────

/**
 * Creates and configures a SpeechRecognition instance.
 * Returns null if the browser does not support voice input.
 *
 * Uses `any` casts because the Web Speech API's global TypeScript
 * types are inconsistent across TS versions. This is the standard
 * workaround for this browser-only API.
 *
 * @param onResult - Called with the recognised transcript
 * @param onError - Called if recognition fails
 * @param onEnd - Called when recognition session ends
 * @returns Configured SpeechRecognition or null
 */
export function createSpeechRecognition(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (error: string) => void,
  onEnd: () => void,
): { start: () => void; stop: () => void } | null {
  if (!isVoiceInputSupported()) {
    console.warn(VOICE_MESSAGES.NOT_SUPPORTED);
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const SpeechRecognitionAPI =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).SpeechRecognition ||
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognitionAPI) {
    console.warn(VOICE_MESSAGES.NOT_SUPPORTED);
    return null;
  }

  const recognition = new SpeechRecognitionAPI();

  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = "en-GB";
  recognition.maxAlternatives = 1;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onresult = (event: any) => {
    const result = event.results[event.results.length - 1];
    if (result) {
      const transcript = result[0]?.transcript ?? "";
      const isFinal = result.isFinal;
      onResult(transcript, isFinal);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onerror = (event: any) => {
    onError(event.error);
  };

  recognition.onend = () => {
    onEnd();
  };

  return recognition;
}