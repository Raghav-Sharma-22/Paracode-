"use client";

/**
 * @fileoverview Help modal for ParaCode
 *
 * Shows keyboard shortcuts, all block descriptions, and concept explanations.
 * Uses native flexbox scrolling (overflow-y-auto) to prevent scroll lock inside Radix Dialogs.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Keyboard, Blocks, Lightbulb, HelpCircle } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { KEYBOARD_SHORTCUTS } from "@/constants/messages";
import { BLOCK_COLOR_CLASSES } from "@/constants/colors";
import { ALL_PALETTE_BLOCKS } from "@/data/demoLevel";
import { explainConcept } from "@/lib/explain";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────
// Data Maps for Help Modal
// ─────────────────────────────────────────────

const CONCEPTS = [
  "sequence",
  "loop",
  "condition",
  "while_loop",
  "sensor",
  "variable",
  "instruction",
  "output",
];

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
  for_loop: "🔢",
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
  function_def: "📦",
  function_call: "🚀",
  list_add: "📝",
  list_get: "🔍",
  list_remove: "❌",
};

const BLOCK_DESCRIPTIONS: Record<string, string> = {
  move_forward: "Moves the robot forward by 1 step.",
  move_backward: "Moves the robot backward by 1 step.",
  turn_left: "Turns the robot 90 degrees to the left.",
  turn_right: "Turns the robot 90 degrees to the right.",
  wait: "Pauses the program for a specific number of seconds.",
  say: "Makes the robot say a message in a speech bubble.",
  change_color: "Changes the color of the robot.",
  play_note: "Plays a musical note.",
  celebrate: "Makes the robot do a happy dance!",
  repeat: "Repeats the blocks inside it a specific number of times.",
  for_loop: "Loops a variable from a start value to an end value with a step size.",
  if_else: "Runs different blocks depending on a condition.",
  while_loop: "Keeps repeating blocks as long as a condition is true.",
  sensor_wall_ahead: "Checks if there is a wall directly in front of the robot.",
  sensor_path_clear: "Checks if the path ahead is clear.",
  sensor_on_star: "Checks if the robot is standing on the goal star.",
  set_variable: "Creates or updates a variable with a specific value.",
  change_variable: "Increases or decreases a variable by a number.",
  show_variable: "Displays the current value of a variable.",
  math_op: "Performs math calculations like addition or multiplication.",
  math_random: "Picks a random number between a minimum and maximum.",
  function_def: "Creates a reusable custom function block container.",
  function_call: "Executes the code inside a defined custom function.",
  list_add: "Appends a new value or item to a named list.",
  list_get: "Gets an item from a list by index position and saves it to a variable.",
  list_remove: "Removes an item from a list at a specified position index.",
};

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export function HelpModal() {
  const isOpen = useUIStore((s) => s.openModal === "help");
  const closeModal = useUIStore((s) => s.closeModal);

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-3xl h-[85vh] max-h-[720px] p-0 flex flex-col overflow-hidden">
        {/* Fixed Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <HelpCircle className="h-7 w-7 text-indigo-500 shrink-0" />
            Help & Guide
          </DialogTitle>
          <DialogDescription>
            Everything you need to know to code with ParaCode
          </DialogDescription>
        </DialogHeader>

        {/* Tabbed Content Shell */}
        <Tabs defaultValue="blocks" className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="px-6 pt-4 pb-2 shrink-0 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/50">
            <TabsList className="h-auto p-1.5 bg-slate-200/80 dark:bg-slate-800 rounded-xl gap-1 inline-flex w-auto">
              <TabsTrigger
                value="blocks"
                className="px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm transition-all"
              >
                <Blocks className="h-4 w-4 text-indigo-500 shrink-0" />
                <span>Blocks</span>
              </TabsTrigger>
              <TabsTrigger
                value="shortcuts"
                className="px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm transition-all"
              >
                <Keyboard className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Shortcuts</span>
              </TabsTrigger>
              <TabsTrigger
                value="concepts"
                className="px-4 py-2 text-xs sm:text-sm font-bold flex items-center gap-2 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm transition-all"
              >
                <Lightbulb className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Concepts</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Blocks Tab - Native Scroll View */}
          <TabsContent
            value="blocks"
            className="mt-0 flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 focus:outline-none custom-scrollbar"
          >
            <div className="space-y-3 pb-8">
              {ALL_PALETTE_BLOCKS.map((block) => {
                const colorClass = BLOCK_COLOR_CLASSES[block.kind] || "bg-slate-700 dark:bg-slate-800";
                const icon = BLOCK_ICONS[block.kind] || "🧩";
                const description = BLOCK_DESCRIPTIONS[block.kind] || "No description available.";

                return (
                  <div
                    key={block.kind}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 shadow-sm"
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center h-11 w-11 rounded-lg text-white text-xl shrink-0 shadow-sm",
                        colorClass,
                      )}
                    >
                      {icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug mb-0.5">
                        {block.label}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          {/* Shortcuts Tab - Native Scroll View */}
          <TabsContent
            value="shortcuts"
            className="mt-0 flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 focus:outline-none custom-scrollbar"
          >
            <div className="space-y-2.5 pb-8">
              {KEYBOARD_SHORTCUTS.map((shortcut, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800"
                >
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300 pr-4">
                    {shortcut.description}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {shortcut.keys.map((key, j) => (
                      <kbd
                        key={j}
                        className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md shadow-sm"
                      >
                        {key}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Concepts Tab - Native Scroll View */}
          <TabsContent
            value="concepts"
            className="mt-0 flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 focus:outline-none custom-scrollbar"
          >
            <div className="space-y-4 pb-8">
              {CONCEPTS.map((c) => {
                const concept = explainConcept(c);
                return (
                  <div
                    key={c}
                    className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm"
                  >
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                      <span className="text-2xl shrink-0">{concept.emoji}</span>
                      {concept.title}
                    </h3>
                    <div className="space-y-2">
                      {concept.paragraphs.map((p, i) => (
                        <p
                          key={i}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}