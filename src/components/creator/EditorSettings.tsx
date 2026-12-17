"use client";

/**
 * @fileoverview Editor settings panel for the level creator
 *
 * Controls grid size, robot direction, level title, and description.
 */

import { useEditorStore } from "@/store/useEditorStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Trash2, Save, Play } from "lucide-react";
import { toast } from "sonner";
import type { Direction } from "@/types";
import { cn } from "@/lib/utils";

const DIRECTIONS: Array<{ id: Direction; label: string; emoji: string }> = [
  { id: "north", label: "North", emoji: "⬆️" },
  { id: "east", label: "East", emoji: "➡️" },
  { id: "south", label: "South", emoji: "⬇️" },
  { id: "west", label: "West", emoji: "⬅️" },
];

/**
 * Settings panel for configuring the custom level.
 */
export function EditorSettings() {
  const title = useEditorStore((state) => state.title);
  const description = useEditorStore((state) => state.description);
  const gridWidth = useEditorStore((state) => state.gridWidth);
  const gridHeight = useEditorStore((state) => state.gridHeight);
  const robotDirection = useEditorStore((state) => state.robotDirection);
  const hasChanges = useEditorStore((state) => state.hasChanges);

  const setTitle = useEditorStore((state) => state.setTitle);
  const setDescription = useEditorStore((state) => state.setDescription);
  const setGridSize = useEditorStore((state) => state.setGridSize);
  const setRobotDirection = useEditorStore((state) => state.setRobotDirection);
  const clearGrid = useEditorStore((state) => state.clearGrid);
  const saveLevel = useEditorStore((state) => state.saveLevel);
  const resetEditor = useEditorStore((state) => state.resetEditor);

  function handleSave(): void {
    if (!title.trim()) {
      toast.error("Please give your level a title!");
      return;
    }

    const saved = saveLevel();
    if (saved) {
      toast.success(`✅ Level "${saved.title}" saved!`);
    } else {
      toast.error("Could not save level. Please add a title.");
    }
  }

  function handleClear(): void {
    const confirmed = window.confirm(
      "Are you sure you want to clear the entire grid?",
    );
    if (confirmed) {
      clearGrid();
      toast.info("Grid cleared!");
    }
  }

  function handleReset(): void {
    const confirmed = window.confirm(
      "Are you sure you want to reset everything? This will clear all unsaved changes.",
    );
    if (confirmed) {
      resetEditor();
      toast.info("Editor reset to defaults.");
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Level Title */}
      <div className="space-y-2">
        <Label htmlFor="level-title" className="text-sm font-bold">
          📝 Level Title
        </Label>
        <Input
          id="level-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="My awesome level"
          maxLength={50}
          className="bg-white dark:bg-slate-900"
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="level-desc" className="text-sm font-bold">
          📋 Description
        </Label>
        <Input
          id="level-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your level..."
          maxLength={100}
          className="bg-white dark:bg-slate-900"
        />
      </div>

      {/* Grid Width */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-bold">📐 Grid Width</Label>
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
            {gridWidth}
          </span>
        </div>
        <Slider
          value={[gridWidth]}
          min={3}
          max={10}
          step={1}
          onValueChange={([value]) => {
            if (typeof value === "number") setGridSize(value, gridHeight);
          }}
        />
      </div>

      {/* Grid Height */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-bold">📏 Grid Height</Label>
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
            {gridHeight}
          </span>
        </div>
        <Slider
          value={[gridHeight]}
          min={3}
          max={10}
          step={1}
          onValueChange={([value]) => {
            if (typeof value === "number") setGridSize(gridWidth, value);
          }}
        />
      </div>

      {/* Robot Direction */}
      <div className="space-y-2">
        <Label className="text-sm font-bold">🧭 Robot Facing</Label>
        <div className="grid grid-cols-4 gap-2">
          {DIRECTIONS.map((dir) => (
            <button
              key={dir.id}
              type="button"
              onClick={() => setRobotDirection(dir.id)}
              className={cn(
                "flex flex-col items-center gap-1 py-2 rounded-lg border-2 transition-all text-xs font-medium",
                robotDirection === dir.id
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300",
              )}
            >
              <span className="text-lg">{dir.emoji}</span>
              <span>{dir.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
        <Button
          onClick={handleSave}
          disabled={!title.trim()}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Level
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            onClick={handleClear}
            className="text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-800"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            className="text-red-600 dark:text-red-400 border-red-300 dark:border-red-800"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Reset All
          </Button>
        </div>
      </div>

      {/* Unsaved indicator */}
      {hasChanges && (
        <p className="text-xs text-amber-600 dark:text-amber-400 italic text-center">
          ⚠ You have unsaved changes
        </p>
      )}
    </div>
  );
}