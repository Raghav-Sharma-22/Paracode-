"use client";

/**
 * @fileoverview Per-block action tools (delete, edit)
 *
 * Small icon buttons shown on hover for each workspace block.
 * Delete removes the block. Edit opens the params inline editor.
 */

import { Trash2 } from "lucide-react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useUIStore } from "@/store/useUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { speak } from "@/lib/speech";
import { WORKSPACE_MESSAGES } from "@/constants/messages";
import { cn } from "@/lib/utils";

interface BlockToolsProps {
  blockId: string;
  blockLabel: string;
}

/**
 * Delete and other action buttons for a workspace block.
 */
export function BlockTools({ blockId, blockLabel }: BlockToolsProps) {
  const removeBlock = useWorkspaceStore((s) => s.removeBlock);
  const showFeedback = useUIStore((s) => s.showFeedback);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);

  function handleDelete(e: React.MouseEvent): void {
    e.stopPropagation();
    removeBlock(blockId);
    showFeedback(WORKSPACE_MESSAGES.BLOCK_REMOVED(blockLabel), "info", 1500);
    if (ttsEnabled) speak(`Removed ${blockLabel} block`);
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Remove ${blockLabel} block`}
        title={`Remove ${blockLabel}`}
        className={cn(
          "p-1.5 rounded-md",
          "text-white/70 hover:text-white hover:bg-white/20",
          "focus:outline-none focus:ring-2 focus:ring-white/50",
          "transition-colors"
        )}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}