"use client";

/**
 * @fileoverview Code view status bar
 *
 * Shows line count, language badge, and execution status
 * at the bottom of the code view panel.
 */

import type { CodeLanguage } from "@/types";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

interface CodeStatusProps {
  language: CodeLanguage;
  lineCount: number;
}

/**
 * Status bar at the bottom of the code view.
 */
export function CodeStatus({ language, lineCount }: CodeStatusProps) {
  const executionStatus = useWorkspaceStore((s) => s.executionStatus);
  const activeBlockId = useWorkspaceStore((s) => s.activeBlockId);

  const isRunning = executionStatus === "running";
  const isComplete = executionStatus === "complete";
  const isError = executionStatus === "error";

  return (
    <div className="flex items-center justify-between px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs text-slate-500 dark:text-slate-400">
      {/* Left — execution status */}
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-medium",
            isRunning &&
              "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
            isComplete &&
              "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
            isError &&
              "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300",
            !isRunning &&
              !isComplete &&
              !isError &&
              "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
          )}
        >
          {isRunning && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          )}
          {isRunning
            ? "Running"
            : isComplete
            ? "✓ Complete"
            : isError
            ? "✗ Error"
            : "Ready"}
        </span>

        {isRunning && activeBlockId && (
          <span className="text-slate-400">executing block...</span>
        )}
      </div>

      {/* Right — file info */}
      <div className="flex items-center gap-3">
        <span>{lineCount} lines</span>
        <span
          className={cn(
            "px-2 py-0.5 rounded font-semibold",
            language === "python"
              ? "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
              : "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300"
          )}
        >
          {language === "python" ? "Python" : "JavaScript"}
        </span>
      </div>
    </div>
  );
}