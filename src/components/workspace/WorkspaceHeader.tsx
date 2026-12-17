"use client";

/**
 * @fileoverview Workspace header with actions and speed control
 */

import { useEffect, useState } from "react";
import {
  Play,
  Square,
  RotateCcw,
  Undo2,
  Redo2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useUIStore } from "@/store/useUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useGameExecution } from "@/hooks/useGameExecution";
import { BlockCount } from "./BlockCount";
import { WORKSPACE_MESSAGES } from "@/constants/messages";
import { speak } from "@/lib/speech";
import { playRunStartSound, playStopSound } from "@/lib/audio";

/**
 * Header bar above the workspace.
 */
export function WorkspaceHeader() {
  const activeLevel = useWorkspaceStore((s) => s.activeLevel);
  const blockCount = useWorkspaceStore((s) => s.getBlockCount());
  const clearWorkspace = useWorkspaceStore((s) => s.clearWorkspace);
  const undo = useWorkspaceStore((s) => s.undo);
  const redo = useWorkspaceStore((s) => s.redo);
  const canUndo = useWorkspaceStore((s) => s.canUndo());
  const canRedo = useWorkspaceStore((s) => s.canRedo());
  const resetRobot = useWorkspaceStore((s) => s.resetRobot);
  const executionStatus = useWorkspaceStore((s) => s.executionStatus);

  const showFeedback = useUIStore((s) => s.showFeedback);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);

  const { run, stop } = useGameExecution();

  const isRunning = executionStatus === "running";

  // Listen for voice commands
  useEffect(() => {
    function handleVoiceRun() {
      handleRun();
    }
    function handleVoiceStop() {
      handleStop();
    }

    window.addEventListener("voice-run", handleVoiceRun);
    window.addEventListener("voice-stop", handleVoiceStop);

    return () => {
      window.removeEventListener("voice-run", handleVoiceRun);
      window.removeEventListener("voice-stop", handleVoiceStop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleClear(): void {
    if (blockCount === 0) return;
    const confirmed = window.confirm(WORKSPACE_MESSAGES.CONFIRM_CLEAR);
    if (!confirmed) return;
    clearWorkspace();
    showFeedback(WORKSPACE_MESSAGES.WORKSPACE_CLEARED, "info");
    if (ttsEnabled) speak("Workspace cleared");
  }

  function handleReset(): void {
    stop();
    resetRobot();
    showFeedback("Robot reset to start position", "info");
  }

  function handleRun(): void {
    playRunStartSound();
    run();
  }

  function handleStop(): void {
    playStopSound();
    stop();
  }

  return (
    <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-shrink-0">
      {/* Row 1: Title + Run button */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
            Level {activeLevel.number}: {activeLevel.title}
          </h2>
        </div>

        {isRunning ? (
          <Button
            size="sm"
            onClick={handleStop}
            className="ml-2 bg-red-600 hover:bg-red-700 text-white flex-shrink-0"
            aria-label="Stop program"
          >
            <Square className="h-4 w-4 mr-1 fill-current" />
            Stop
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={handleRun}
            disabled={blockCount === 0}
            className="ml-2 bg-emerald-600 hover:bg-emerald-700 text-white flex-shrink-0"
            aria-label="Run program"
          >
            <Play className="h-4 w-4 mr-1 fill-current" />
            Run
          </Button>
        )}
      </div>

      {/* Row 2: Block count + action buttons */}
      <div className="flex items-center justify-between">
        <BlockCount />

        <div className="flex items-center gap-0.5">
          <Button
            size="sm"
            variant="ghost"
            onClick={undo}
            disabled={!canUndo || isRunning}
            aria-label="Undo"
            title="Undo (Ctrl+Z)"
            className="h-7 w-7 p-0"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={redo}
            disabled={!canRedo || isRunning}
            aria-label="Redo"
            title="Redo (Ctrl+Shift+Z)"
            className="h-7 w-7 p-0"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </Button>

          <div className="h-3 w-px bg-slate-300 dark:bg-slate-700 mx-0.5" />

          <Button
            size="sm"
            variant="ghost"
            onClick={handleClear}
            disabled={blockCount === 0 || isRunning}
            aria-label="Clear workspace"
            title="Clear all blocks"
            className="h-7 w-7 p-0 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={handleReset}
            disabled={isRunning}
            aria-label="Reset robot"
            title="Reset robot"
            className="h-7 w-7 p-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}