"use client";

/**
 * @fileoverview Friendly "Oops! Try Again" Pop-up Modal for ParaCode
 *
 * Automatically pops up when execution status becomes "error" (hit wall, fell in water, etc.).
 * Encourages debugging and provides a one-click "Reset & Try Again" action.
 */

import React, { useEffect } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { RotateCcw, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function TryAgainModal() {
  const executionStatus = useWorkspaceStore((s) => s.executionStatus);
  const resetRobot = useWorkspaceStore((s) => s.resetRobot);
  const activeLevel = useWorkspaceStore((s) => s.activeLevel);

  const isOpen = executionStatus === "error";

  // Keyboard shortcut: Space or Enter resets and closes
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        resetRobot();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, resetRobot]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="oops-modal-title"
        onClick={resetRobot} // Clicking outside resets and closes
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0.3 }}
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside card
          className="relative max-w-md w-full bg-white dark:bg-slate-900 border-2 border-amber-400 dark:border-amber-500/60 rounded-3xl p-6 shadow-2xl overflow-hidden text-center"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={resetRobot}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Decorative Sparkles */}
          <div className="flex justify-center mb-3">
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 border-4 border-amber-300 dark:border-amber-500/40 shadow-inner">
              <span className="text-4xl animate-bounce" role="img" aria-label="Dizzy robot">
                💫
              </span>
            </div>
          </div>

          {/* Title */}
          <h2
            id="oops-modal-title"
            className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight mb-2"
          >
            Oops! Robo had a little tumble! 🤖
          </h2>

          {/* Message */}
          <p className="text-slate-600 dark:text-slate-300 text-sm font-medium leading-relaxed mb-6 px-2">
            Robo bumped into an obstacle or path boundary. Don't worry — finding and fixing mistakes is what real coders call <strong className="text-amber-600 dark:text-amber-400">debugging</strong>! 🐛
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={resetRobot}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold text-base shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Reset &amp; Try Again</span>
            </button>

            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-[10px]">Space</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-[10px]">Enter</kbd> to reset instantly
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}