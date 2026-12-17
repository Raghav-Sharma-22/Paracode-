"use client";

/**
 * @fileoverview Game execution hook for ParaCode
 */

import { useRef, useCallback } from "react";
import type { Block, MusicalNote } from "@/types";
import type { ExecutionSession } from "@/lib/execution";
import {
  startExecution,
  calculateStars,
  checkBadges,
} from "@/lib/execution";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useLevelStore } from "@/store/useLevelStore";
import { useBadgeStore } from "@/store/useBadgeStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import {
  playLevelCompleteSound,
  playErrorSound,
  playNote,
  playBadgeEarnedSound,
} from "@/lib/audio";
import { speak, stopSpeaking } from "@/lib/speech";
import { useServerSync } from "./useServerSync";

interface UseGameExecution {
  run: () => void;
  stop: () => void;
  isRunning: () => boolean;
}

/**
 * Returns execution controls that bridge the UI to the engine.
 */
export function useGameExecution(): UseGameExecution {
  const sessionRef = useRef<ExecutionSession | null>(null);

  const blocks = useWorkspaceStore((s) => s.blocks);
  const activeLevel = useWorkspaceStore((s) => s.activeLevel);
  const setRobotState = useWorkspaceStore((s) => s.setRobotState);
  const setExecutionStatus = useWorkspaceStore((s) => s.setExecutionStatus);
  const setActiveBlockId = useWorkspaceStore((s) => s.setActiveBlockId);
  const setGeneratedCode = useWorkspaceStore((s) => s.setGeneratedCode);
  const resetRobot = useWorkspaceStore((s) => s.resetRobot);
  const getBlockCount = useWorkspaceStore((s) => s.getBlockCount);

  const markLevelComplete = useLevelStore((s) => s.markLevelComplete);
  const getCompletedLevelIds = useLevelStore((s) => s.getCompletedLevelIds);

  const awardBadges = useBadgeStore((s) => s.awardBadges);
  const getEarnedBadgeIds = useBadgeStore((s) => s.getEarnedBadgeIds);

  const codeLanguage = useSettingsStore((s) => s.codeLanguage);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);

  const showFeedback = useUIStore((s) => s.showFeedback);
  const openModalById = useUIStore((s) => s.openModalById);
  const setCompleteData = useUIStore((s) => s.setCompleteData);

  const { syncProgress, syncBadge, syncStats } = useServerSync();

  const run = useCallback(() => {
    if (blocks.length === 0) {
      showFeedback("Add some blocks first, then press Run!", "warning");
      return;
    }

    resetRobot();

    if (sessionRef.current) {
      sessionRef.current.cancel();
    }

    setTimeout(() => {
      const startingRobot = useWorkspaceStore.getState().robotState;
      const currentBlocks = useWorkspaceStore.getState().blocks;
      const currentLevel = useWorkspaceStore.getState().activeLevel;

      sessionRef.current = startExecution(
        currentBlocks,
        startingRobot,
        currentLevel,
        {
          onStateUpdate: (state) => setRobotState(state),
          onActiveBlockChange: (id) => setActiveBlockId(id),
          onCodeUpdate: (code) => setGeneratedCode(code),
          onStatusChange: (status) => setExecutionStatus(status),
          onMessage: (msg) => {
            if (ttsEnabled) speak(msg);
          },
          onPlayNote: (note, duration) => {
            playNote(note as MusicalNote, duration);
          },
          onComplete: (_finalState, _stepsUsed) => {
            playLevelCompleteSound();

            const usedKinds = collectBlockKinds(currentBlocks);
            const totalBlocks = getBlockCount();
            const stars = calculateStars(currentLevel, totalBlocks, usedKinds);

            const progress = markLevelComplete(
              currentLevel.id,
              stars,
              totalBlocks,
            );
            const isNewBest = progress.bestBlockCount === totalBlocks;

            // Sync to server
            syncProgress(
              currentLevel.id,
              true,
              stars,
              progress.bestBlockCount,
            );

            // Update stats on server
            syncStats({
              totalBlocks,
              usedRepeat: usedKinds.has("repeat"),
              usedNote: usedKinds.has("play_note"),
              usedColor: usedKinds.has("change_color"),
            });

            setCompleteData(stars, isNewBest);
            openModalById("complete");

            if (ttsEnabled) {
              speak(
                `Level complete! You earned ${stars} star${stars === 1 ? "" : "s"}!`,
              );
            }

            const completedIds = getCompletedLevelIds();
            const earnedIds = getEarnedBadgeIds();
            const newBadges = checkBadges(
              currentLevel.id,
              totalBlocks,
              usedKinds,
              completedIds,
              earnedIds,
            );

            if (newBadges.length > 0) {
              awardBadges(newBadges);
              playBadgeEarnedSound();

              // Sync each new badge to server
              for (const badge of newBadges) {
                syncBadge(badge.badgeId);
              }
            }

            sessionRef.current = null;
          },
          onError: (msg) => {
            playErrorSound();
            showFeedback(msg, "error", 3000);
            if (ttsEnabled) speak(msg);
            sessionRef.current = null;
          },
          onBadgeEarned: () => {},
        },
        codeLanguage,
      );
    }, 50);
  }, [
    blocks,
    resetRobot,
    setRobotState,
    setActiveBlockId,
    setGeneratedCode,
    setExecutionStatus,
    ttsEnabled,
    getBlockCount,
    markLevelComplete,
    setCompleteData,
    openModalById,
    getCompletedLevelIds,
    getEarnedBadgeIds,
    awardBadges,
    codeLanguage,
    showFeedback,
    syncProgress,
    syncBadge,
    syncStats,
  ]);

  const stop = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.cancel();
      sessionRef.current = null;
    }
    stopSpeaking();
    setExecutionStatus("idle");
    setActiveBlockId(null);
  }, [setExecutionStatus, setActiveBlockId]);

  const isRunning = useCallback(() => sessionRef.current !== null, []);

  return { run, stop, isRunning };
}

/**
 * Collects all block kinds used in the tree (recursively).
 */
function collectBlockKinds(blocks: Block[]): Set<string> {
  const kinds = new Set<string>();

  function walk(bs: Block[]): void {
    for (const block of bs) {
      kinds.add(block.kind);
      if (block.children.length > 0) {
        walk(block.children);
      }
    }
  }

  walk(blocks);
  return kinds;
}