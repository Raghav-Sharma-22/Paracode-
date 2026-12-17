"use client";

/**
 * @fileoverview Displays the number of blocks used in the workspace
 *
 * Shows the current block count with a visual indicator when
 * approaching or exceeding the level's max block constraint.
 */

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { cn } from "@/lib/utils";

/**
 * Block count badge shown in the workspace header.
 * Turns amber near the limit and red if exceeded.
 */
export function BlockCount() {
  const blockCount = useWorkspaceStore((s) => s.getBlockCount());
  const activeLevel = useWorkspaceStore((s) => s.activeLevel);

  const maxBlocks = activeLevel.constraints?.maxBlocks;
  const hasLimit = typeof maxBlocks === "number";

  const isAtLimit = hasLimit && blockCount === maxBlocks;
  const isOverLimit = hasLimit && blockCount > (maxBlocks ?? 0);
  const isNearLimit =
    hasLimit && blockCount >= (maxBlocks ?? 0) - 2 && !isAtLimit && !isOverLimit;

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        isOverLimit && "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300",
        isAtLimit && "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
        isNearLimit && "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
        !isOverLimit && !isAtLimit && !isNearLimit &&
          "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
      )}
      title={hasLimit ? `${blockCount} of ${maxBlocks} allowed` : "Total blocks"}
    >
      <span aria-hidden="true">🧱</span>
      <span>
        {blockCount}
        {hasLimit && (
          <>
            <span className="opacity-60 mx-0.5">/</span>
            <span>{maxBlocks}</span>
          </>
        )}
      </span>
    </div>
  );
}