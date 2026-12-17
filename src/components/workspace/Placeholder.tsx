"use client";

/**
 * @fileoverview Empty workspace placeholder for ParaCode
 *
 * Friendly illustration and hint shown when the workspace has no blocks.
 */

import { MousePointerClick } from "lucide-react";

/**
 * Placeholder displayed when the workspace is empty.
 */
export function Placeholder() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] text-center px-6 py-12 text-slate-400 dark:text-slate-500">
      <div className="relative mb-4">
        <div className="absolute inset-0 animate-pulse bg-indigo-100 dark:bg-indigo-950 rounded-full blur-xl" />
        <div className="relative flex items-center justify-center h-20 w-20 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 dark:text-indigo-400">
          <MousePointerClick className="h-10 w-10" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-2">
        Your workspace is empty
      </h3>
      <p className="text-sm max-w-xs">
        Click any block on the left to add it here and start building your program!
      </p>
    </div>
  );
}