"use client";

/**
 * @fileoverview Voice coding hook for ParaCode
 *
 * Handles the Web Speech API's SpeechRecognition to let users
 * add blocks by speaking commands like "move forward" or
 * "repeat 4 times". Also handles action commands like "run" or "stop".
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSpeechRecognition,
  parseVoiceCommand,
  isVoiceInputSupported,
} from "@/lib/speech";
import type { BlockKind, PaletteBlockDefinition } from "@/types";
import { useWorkspaceStore, createBlockFromDefinition } from "@/store/useWorkspaceStore";
import { useUIStore } from "@/store/useUIStore";
import { useBadgeStore } from "@/store/useBadgeStore";
import { useTTS } from "./useTTS";
import { ALL_PALETTE_BLOCKS } from "@/data/demoLevel";
import { VOICE_MESSAGES } from "@/constants/messages";
import { playBlockDropSound } from "@/lib/audio";

interface UseVoiceCoding {
  /** True if the browser supports SpeechRecognition */
  isSupported: boolean;
  /** True if currently listening for voice input */
  isListening: boolean;
  /** Last recognised transcript (for showing preview) */
  transcript: string;
  /** Starts listening for a voice command */
  startListening: () => void;
  /** Stops listening immediately */
  stopListening: () => void;
  /** Toggles listening state */
  toggleListening: () => void;
}

/**
 * Voice-controlled block insertion.
 *
 * Users press the mic button, speak a command, and the corresponding
 * block is added to the workspace (or an action is triggered).
 *
 * @example
 * ```tsx
 * const voice = useVoiceCoding();
 * <button onClick={voice.toggleListening}>
 *   {voice.isListening ? "Listening..." : "Speak"}
 * </button>
 * ```
 */
export function useVoiceCoding(): UseVoiceCoding {
  const recognitionRef = useRef<{ stop: () => void; start: () => void } | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const addBlock = useWorkspaceStore((s) => s.addBlock);
  const clearWorkspace = useWorkspaceStore((s) => s.clearWorkspace);
  const undo = useWorkspaceStore((s) => s.undo);

  const showFeedback = useUIStore((s) => s.showFeedback);
  const setListeningInStore = useUIStore((s) => s.setListening);
  const setLastVoiceCommand = useUIStore((s) => s.setLastVoiceCommand);

  const awardBadge = useBadgeStore((s) => s.awardBadge);
  const hasBadge = useBadgeStore((s) => s.hasBadge);

  const tts = useTTS();

  const isSupported = isVoiceInputSupported();

  /**
   * Processes a final transcript into an action.
   */
  const handleFinalResult = useCallback(
    (finalTranscript: string) => {
      const command = parseVoiceCommand(finalTranscript);
      setLastVoiceCommand(finalTranscript);

      if (!command.confident) {
        showFeedback(
          VOICE_MESSAGES.COMMAND_UNKNOWN(finalTranscript),
          "warning",
          3000,
        );
        tts.speak(`Sorry, I didn't understand ${finalTranscript}`);
        return;
      }

      // Action commands
      if (command.blockKind === null) {
        const action = command.data.action as string | undefined;
        switch (action) {
          case "run":
            showFeedback("Voice command: Run", "info");
            tts.speak("Running your program");
            // Actual run wiring — dispatch via window event so any component can respond
            window.dispatchEvent(new CustomEvent("voice-run"));
            break;
          case "stop":
            showFeedback("Voice command: Stop", "info");
            tts.speak("Stopping program");
            window.dispatchEvent(new CustomEvent("voice-stop"));
            break;
          case "clear":
            showFeedback("Voice command: Clear workspace", "info");
            clearWorkspace();
            tts.speak("Workspace cleared");
            break;
          case "undo":
            showFeedback("Voice command: Undo", "info");
            undo();
            tts.speak("Undone");
            break;
          default:
            showFeedback(`Unknown action: ${action}`, "warning");
        }
        return;
      }

      // Block commands — find the palette definition
      const definition = findPaletteDefinition(command.blockKind);
      if (!definition) {
        showFeedback(`Cannot find block: ${command.blockKind}`, "error");
        return;
      }

      // Create the block with any extracted params
      const newBlock = createBlockFromDefinition(definition);
      const mergedParams = {
        ...definition.defaultParams,
        ...command.data,
      };
      newBlock.params = mergedParams as typeof newBlock.params;

      addBlock(newBlock);
      playBlockDropSound();
      showFeedback(
        `Added ${definition.label} block via voice`,
        "success",
        2000,
      );
      tts.speak(`Added ${definition.label}`);

      // Award voice-coder badge on first voice command
      if (!hasBadge("voice-coder")) {
        awardBadge({
          badgeId: "voice-coder",
          earnedAt: new Date().toISOString(),
          seen: false,
        });
      }
    },
    [
      addBlock,
      clearWorkspace,
      undo,
      showFeedback,
      tts,
      awardBadge,
      hasBadge,
      setLastVoiceCommand,
    ],
  );

  /**
   * Sets up a new SpeechRecognition instance.
   */
  const initRecognition = useCallback(() => {
    if (!isSupported) return null;

    const recognition = createSpeechRecognition(
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          handleFinalResult(text);
        }
      },
      (error) => {
        console.warn("Voice recognition error:", error);
        if (error === "no-speech") {
          showFeedback("No speech detected. Try again!", "warning");
        } else if (error === "not-allowed") {
          showFeedback(
            "Microphone permission denied. Please allow access.",
            "error",
            5000,
          );
        } else if (error !== "aborted") {
          showFeedback(`Voice error: ${error}`, "error");
        }
        setIsListening(false);
        setListeningInStore(false);
      },
      () => {
        setIsListening(false);
        setListeningInStore(false);
      },
    );

    return recognition;
  }, [isSupported, handleFinalResult, showFeedback, setListeningInStore]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      showFeedback(VOICE_MESSAGES.NOT_SUPPORTED, "error");
      return;
    }
    if (isListening) return;

    // Create a fresh instance each time (recognition can't be reused)
    const recognition = initRecognition();
    if (!recognition) return;

    recognitionRef.current = recognition;
    setTranscript("");
    setIsListening(true);
    setListeningInStore(true);

    try {
      recognition.start();
      showFeedback(VOICE_MESSAGES.LISTENING, "info", 2000);
      tts.speak("Listening");
    } catch (error) {
      console.warn("Failed to start voice recognition:", error);
      setIsListening(false);
      setListeningInStore(false);
    }
  }, [isSupported, isListening, initRecognition, showFeedback, setListeningInStore, tts]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setListeningInStore(false);
  }, [setListeningInStore]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    startListening,
    stopListening,
    toggleListening,
  };
}

// ─────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────

/**
 * Finds the palette definition for a given block kind.
 */
function findPaletteDefinition(
  kind: BlockKind,
): PaletteBlockDefinition | null {
  return ALL_PALETTE_BLOCKS.find((b) => b.kind === kind) ?? null;
}