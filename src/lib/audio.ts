/**
 * @fileoverview Web Audio API utilities for ParaCode
 *
 * Handles all sound generation using the browser-native Web Audio API.
 * Respects user volume, mute state, and selected sound pack.
 */

import type { MusicalNote } from "@/types";
import { useSettingsStore, type SoundPackId } from "@/store/useSettingsStore";

// ─────────────────────────────────────────────
// Sound Pack Configuration
// ─────────────────────────────────────────────

/**
 * Different sound packs give different feel to the game.
 * Each pack modifies the base frequencies and waveform.
 */
interface SoundPackConfig {
  waveform: OscillatorType;
  pitchMultiplier: number;
  volumeMultiplier: number;
}

const SOUND_PACKS: Record<SoundPackId, SoundPackConfig> = {
  classic: {
    waveform: "sine",
    pitchMultiplier: 1,
    volumeMultiplier: 1,
  },
  chip: {
    waveform: "square",
    pitchMultiplier: 1,
    volumeMultiplier: 0.6,
  },
  cute: {
    waveform: "triangle",
    pitchMultiplier: 1.2,
    volumeMultiplier: 0.9,
  },
  space: {
    waveform: "sawtooth",
    pitchMultiplier: 0.8,
    volumeMultiplier: 0.5,
  },
};

// ─────────────────────────────────────────────
// Audio Context Singleton
// ─────────────────────────────────────────────

/**
 * Lazily initialised AudioContext.
 * Must be created after a user gesture due to browser autoplay policy.
 */
let audioContext: AudioContext | null = null;

/**
 * Returns the shared AudioContext, creating it on first call.
 */
function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  return audioContext;
}

// ─────────────────────────────────────────────
// Note Frequency Map
// ─────────────────────────────────────────────

const NOTE_FREQUENCIES: Record<MusicalNote, number> = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
};

// ─────────────────────────────────────────────
// Core Oscillator Helper
// ─────────────────────────────────────────────

/**
 * Plays a sine wave tone at the given frequency and duration.
 * Respects user volume settings, mute state, and selected sound pack.
 */
function playTone(
  frequency: number,
  duration: number,
  volume: number = 0.3,
): void {
  try {
    const settings = useSettingsStore.getState();
    if (settings.soundMuted) return;

    const pack = SOUND_PACKS[settings.soundPack] ?? SOUND_PACKS.classic;
    const finalVolume = volume * settings.soundVolume * pack.volumeMultiplier;
    if (finalVolume <= 0) return;

    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = pack.waveform;
    oscillator.frequency.setValueAtTime(
      frequency * pack.pitchMultiplier,
      ctx.currentTime,
    );

    const durationSeconds = duration / 1000;
    const fadeTime = Math.min(0.01, durationSeconds * 0.1);

    // Fade in
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(
      finalVolume,
      ctx.currentTime + fadeTime,
    );

    // Fade out
    gainNode.gain.setValueAtTime(
      finalVolume,
      ctx.currentTime + durationSeconds - fadeTime,
    );
    gainNode.gain.linearRampToValueAtTime(
      0,
      ctx.currentTime + durationSeconds,
    );

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + durationSeconds);
  } catch {
    // Audio failure is non-fatal — silently ignore
  }
}

// ─────────────────────────────────────────────
// Public Audio API
// ─────────────────────────────────────────────

/**
 * Plays a musical note as triggered by the play_note block.
 */
export function playNote(note: MusicalNote, duration: number): void {
  const frequency = NOTE_FREQUENCIES[note];
  playTone(frequency, duration);
}

/**
 * Plays a short satisfying click sound when a block is dropped.
 */
export function playBlockDropSound(): void {
  playTone(600, 80, 0.15);
}

/**
 * Plays a short ascending two-note sound when Run is pressed.
 */
export function playRunStartSound(): void {
  playTone(440, 100, 0.2);
  setTimeout(() => playTone(554, 100, 0.2), 110);
}

/**
 * Plays a descending two-note sound when the program stops or errors.
 */
export function playStopSound(): void {
  playTone(440, 100, 0.15);
  setTimeout(() => playTone(330, 150, 0.15), 110);
}

/**
 * Plays a triumphant fanfare when the robot reaches the star.
 */
export function playLevelCompleteSound(): void {
  playTone(523, 150, 0.25);
  setTimeout(() => playTone(659, 150, 0.25), 160);
  setTimeout(() => playTone(784, 300, 0.3), 320);
}

/**
 * Plays a short celebratory arpeggio for badge earned events.
 */
export function playBadgeEarnedSound(): void {
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 120, 0.2), i * 100);
  });
}

/**
 * Plays a gentle error thud when the robot hits a wall.
 */
export function playErrorSound(): void {
  playTone(110, 200, 0.25);
}

/**
 * Plays the celebrate block animation sound.
 */
export function playCelebrateSound(): void {
  const notes = [
    NOTE_FREQUENCIES.C4,
    NOTE_FREQUENCIES.E4,
    NOTE_FREQUENCIES.G4,
    NOTE_FREQUENCIES.C5,
  ];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 150, 0.2), i * 80);
  });
}

/**
 * Returns true if the Web Audio API is available in this browser.
 */
export function isAudioSupported(): boolean {
  return typeof AudioContext !== "undefined";
}

/**
 * Closes and nulls the AudioContext.
 */
export async function disposeAudio(): Promise<void> {
  if (audioContext) {
    await audioContext.close();
    audioContext = null;
  }
}