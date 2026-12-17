"use client";

/**
 * @fileoverview Editor toolbar for selecting placement tools
 *
 * Users click a tool then click on the grid to place that item.
 */

import { useEditorStore, type EditorTool } from "@/store/useEditorStore";
import { cn } from "@/lib/utils";

interface Tool {
  id: EditorTool;
  name: string;
  emoji: string;
  shortcut: string;
  colour: string;
}

const TOOLS: Tool[] = [
  {
    id: "wall",
    name: "Wall",
    emoji: "🧱",
    shortcut: "W",
    colour: "bg-slate-700 dark:bg-slate-300",
  },
  {
    id: "empty",
    name: "Eraser",
    emoji: "🧹",
    shortcut: "E",
    colour: "bg-white dark:bg-slate-900",
  },
  {
    id: "star",
    name: "Goal Star",
    emoji: "⭐",
    shortcut: "G",
    colour: "bg-amber-400",
  },
  {
    id: "robot",
    name: "Robot Start",
    emoji: "🤖",
    shortcut: "R",
    colour: "bg-indigo-500",
  },
  {
    id: "water",
    name: "Water",
    emoji: "🌊",
    shortcut: "A",
    colour: "bg-blue-400",
  },
  {
    id: "ice",
    name: "Ice",
    emoji: "🧊",
    shortcut: "I",
    colour: "bg-cyan-200",
  },
];

/**
 * Toolbar for selecting which item to place on the grid.
 */
export function EditorToolbar() {
  const selectedTool = useEditorStore((s) => s.selectedTool);
  const setSelectedTool = useEditorStore((s) => s.setSelectedTool);

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
        🛠️ Tools
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            type="button"
            onClick={() => setSelectedTool(tool.id)}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-lg text-left transition-all",
              "border-2 text-sm font-medium",
              selectedTool === tool.id
                ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950 shadow-md scale-105"
                : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700",
            )}
            title={`${tool.name} (${tool.shortcut})`}
          >
            <span className="text-xl">{tool.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="text-slate-900 dark:text-slate-100 font-semibold text-xs">
                {tool.name}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Press {tool.shortcut}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}