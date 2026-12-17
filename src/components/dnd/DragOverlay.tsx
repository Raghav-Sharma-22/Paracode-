"use client";

/**
 * @fileoverview Drag overlay preview for ParaCode
 *
 * Shows a visual preview of the block being dragged.
 * Appears at the cursor position during drag operations.
 */

import type { Block } from "@/types";
import { BLOCK_COLOR_CLASSES } from "@/constants/colors";
import { cn } from "@/lib/utils";

interface DragPreviewProps {
  block: Block;
}

/**
 * Compact block preview shown floating under the cursor during drag.
 */
export function DragPreview({ block }: DragPreviewProps) {
  const colorClass = BLOCK_COLOR_CLASSES[block.kind];

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-2.5 rounded-lg text-white shadow-2xl",
        "cursor-grabbing opacity-95 scale-105",
        "border-2 border-white/40",
        colorClass
      )}
    >
      <span className="text-lg" aria-hidden="true">
        {getBlockIcon(block)}
      </span>
      <span className="font-medium text-sm">{block.label}</span>
    </div>
  );
}

function getBlockIcon(block: Block): string {
  const icons: Record<Block["kind"], string> = {
    move_forward: "⬆️",
    move_backward: "⬇️",
    turn_left: "↩️",
    turn_right: "↪️",
    wait: "⏸️",
    say: "💬",
    change_color: "🎨",
    play_note: "🎵",
    celebrate: "🎉",
    repeat: "🔄",
  };
  return icons[block.kind];
}