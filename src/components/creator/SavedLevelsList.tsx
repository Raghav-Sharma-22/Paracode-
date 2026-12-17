"use client";

/**
 * @fileoverview List of saved custom levels
 *
 * Shows all user-created levels with options to play, edit, delete,
 * and share via export code.
 */

import { motion } from "framer-motion";
import { Play, Trash2, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEditorStore, type CustomLevel } from "@/store/useEditorStore";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SavedLevelsListProps {
  onPlayLevel: (level: CustomLevel) => void;
}

/**
 * Grid of saved custom level cards.
 */
export function SavedLevelsList({ onPlayLevel }: SavedLevelsListProps) {
  const savedLevels = useEditorStore((state) => state.savedLevels);
  const loadLevel = useEditorStore((state) => state.loadLevel);
  const deleteLevel = useEditorStore((state) => state.deleteLevel);

  function handleDelete(level: CustomLevel): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${level.title}"?`,
    );
    if (confirmed) {
      deleteLevel(level.id);
      toast.success(`Deleted "${level.title}"`);
    }
  }

  function handleExport(level: CustomLevel): void {
    try {
      const code = btoa(JSON.stringify(level));
      navigator.clipboard.writeText(code);
      toast.success("📋 Level code copied to clipboard! Share it with friends!");
    } catch {
      toast.error("Could not copy level code");
    }
  }

  function handleEdit(level: CustomLevel): void {
    loadLevel(level);
    toast.info(`Editing: ${level.title}`);
  }

  if (savedLevels.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 dark:text-slate-400">
        <div className="text-5xl mb-4">🎨</div>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">
          No saved levels yet
        </h3>
        <p className="text-sm max-w-xs mx-auto">
          Design your first level using the editor above, then click Save!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
        💾 Your Saved Levels ({savedLevels.length})
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {savedLevels.map((level, index) => (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-md transition-shadow"
          >
            {/* Level info */}
            <div className="mb-3">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                {level.title}
              </h4>
              {level.description && (
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {level.description}
                </p>
              )}
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  📐 {level.gridWidth}×{level.gridHeight}
                </span>
                <span>
                  🧱{" "}
                  {Object.values(level.cells).filter((c) => c === "wall").length}{" "}
                  walls
                </span>
                <span>📅 {formatDate(level.createdAt)}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={() => onPlayLevel(level)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white flex-1"
              >
                <Play className="h-3 w-3 mr-1" />
                Play
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleEdit(level)}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleExport(level)}
                title="Copy share code"
              >
                <Copy className="h-3 w-3" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleDelete(level)}
                className="text-red-500 hover:text-red-600"
                title="Delete level"
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}