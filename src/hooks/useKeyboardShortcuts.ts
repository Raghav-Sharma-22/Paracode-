"use client";

/**
 * @fileoverview Global keyboard shortcuts for ParaCode
 *
 * Handles keyboard shortcuts on the play page:
 * - Space: Run program
 * - Escape: Stop / Close modal
 * - Ctrl+Z: Undo
 * - Ctrl+Shift+Z: Redo
 */

import { useEffect } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useUIStore } from "@/store/useUIStore";
import { useGameExecution } from "./useGameExecution";

/**
 * Sets up global keyboard shortcuts for the play page.
 */
export function useKeyboardShortcuts(): void {
  const undo = useWorkspaceStore((s) => s.undo);
  const redo = useWorkspaceStore((s) => s.redo);
  const canUndo = useWorkspaceStore((s) => s.canUndo);
  const canRedo = useWorkspaceStore((s) => s.canRedo);
  const executionStatus = useWorkspaceStore((s) => s.executionStatus);
  const openModal = useUIStore((s) => s.openModal);
  const closeModal = useUIStore((s) => s.closeModal);

  const { run, stop } = useGameExecution();

  useEffect(() => {
    function handleKey(e: KeyboardEvent): void {
      // Ignore if typing in input
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      // Escape — close modal or stop execution
      if (e.key === "Escape") {
        if (openModal) {
          closeModal();
        } else if (executionStatus === "running") {
          stop();
        }
        return;
      }

      // Space — run/stop toggle
      if (e.key === " " && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        if (executionStatus === "running") {
          stop();
        } else {
          run();
        }
        return;
      }

      // Ctrl+Enter — run
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        run();
        return;
      }

      // Ctrl+Z — undo
      if (e.key === "z" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
        e.preventDefault();
        if (canUndo()) undo();
        return;
      }

      // Ctrl+Shift+Z — redo
      if (e.key === "z" && (e.ctrlKey || e.metaKey) && e.shiftKey) {
        e.preventDefault();
        if (canRedo()) redo();
        return;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [
    run,
    stop,
    undo,
    redo,
    canUndo,
    canRedo,
    executionStatus,
    openModal,
    closeModal,
  ]);
}