"use client";

/**
 * @fileoverview Individual draggable block in the palette sidebar
 *
 * Clean block item with full visible text labels, accessible touch targets, and zero clipping.
 */

import React from "react";
import { useDraggable } from "@dnd-kit/core";
import type { PaletteBlockDefinition, PaletteDragData } from "@/types";
import { BLOCK_COLOR_CLASSES } from "@/constants/colors";
import { cn } from "@/lib/utils";
import { useWorkspaceStore, createBlockFromDefinition } from "@/store/useWorkspaceStore";
import { Plus } from "lucide-react";

interface PaletteBlockProps {
  block: PaletteBlockDefinition;
}

const BLOCK_ICONS: Record<string, string> = {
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
  if_else: "🤔",
  while_loop: "🔁",
  sensor_wall_ahead: "👀",
  sensor_path_clear: "🛤️",
  sensor_on_star: "⭐",
  set_variable: "📊",
  change_variable: "➕",
  show_variable: "💬",
  math_op: "🔢",
  math_random: "🎲",
};

export function PaletteBlock({ block }: PaletteBlockProps) {
  const addBlock = useWorkspaceStore((s) => s.addBlock);

  const dragData: PaletteDragData = {
    type: "palette",
    definition: block,
  };

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${block.kind}`,
    data: dragData,
  });

  const colorClass = BLOCK_COLOR_CLASSES[block.kind] || "bg-blue-600 dark:bg-blue-500";
  const icon = BLOCK_ICONS[block.kind] || "🧩";

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newBlock = createBlockFromDefinition(block);
    addBlock(newBlock);
  };

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={handleAdd}
      className={cn(
        "group relative flex items-center justify-between px-3.5 py-2.5 min-h-[44px] rounded-xl text-white font-bold text-xs sm:text-sm shadow-sm cursor-grab active:cursor-grabbing select-none transition-all duration-150 touch-none hover:shadow-md hover:scale-[1.01]",
        colorClass,
        isDragging && "opacity-40 scale-95"
      )}
      role="button"
      tabIndex={0}
      aria-label={`Add ${block.label} block`}
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-1">
        <span className="text-base sm:text-lg shrink-0 leading-none" aria-hidden="true">
          {icon}
        </span>
        <span className="leading-snug tracking-wide break-words">{block.label}</span>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="opacity-80 group-hover:opacity-100 p-1 rounded-lg hover:bg-white/20 transition-all shrink-0 ml-1"
        aria-label={`Click to add ${block.label}`}
      >
        <Plus className="w-4 h-4 text-white shrink-0" />
      </button>
    </div>
  );
}