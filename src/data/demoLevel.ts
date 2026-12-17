/**
 * @fileoverview Demo Level & Palette Definitions for ParaCode
 *
 * Defines the initial demo level and all available palette categories and blocks,
 * including Sprint A (Operators) and Sprint B (Functions, Lists & For Loops).
 */

import type { Level, PaletteBlockDefinition, BlockCategory } from "@/types";

// ─────────────────────────────────────────────
// Palette Categories Definition
// ─────────────────────────────────────────────

export interface PaletteCategoryDef {
  id: BlockCategory;
  label: string;
  emoji: string;
  description: string;
}

export const PALETTE_CATEGORIES: PaletteCategoryDef[] = [
  {
    id: "motion",
    label: "MOTION",
    emoji: "🏃",
    description: "Move and turn the robot",
  },
  {
    id: "control",
    label: "CONTROL",
    emoji: "🔄",
    description: "Repeat, pause, and loop code",
  },
  {
    id: "logic",
    label: "LOGIC",
    emoji: "🤔",
    description: "If conditions and while loops",
  },
  {
    id: "variables",
    label: "VARIABLES",
    emoji: "📊",
    description: "Store and change numbers",
  },
  {
    id: "operators",
    label: "OPERATORS",
    emoji: "🔢",
    description: "Do math and generate random numbers",
  },
  {
    id: "functions",
    label: "FUNCTIONS",
    emoji: "📦",
    description: "Define and call custom code functions",
  },
  {
    id: "lists",
    label: "LISTS",
    emoji: "📋",
    description: "Create and manage list items",
  },
  {
    id: "looks",
    label: "LOOKS",
    emoji: "💬",
    description: "Speech and appearance",
  },
  {
    id: "sound",
    label: "SOUND",
    emoji: "🎵",
    description: "Music and celebrations",
  },
];

// ─────────────────────────────────────────────
// All Available Palette Blocks
// ─────────────────────────────────────────────

export const ALL_PALETTE_BLOCKS: PaletteBlockDefinition[] = [
  // ─── Motion ───
  {
    kind: "move_forward",
    category: "motion",
    label: "Move Forward",
    defaultParams: {},
  },
  {
    kind: "move_backward",
    category: "motion",
    label: "Move Backward",
    defaultParams: {},
  },
  {
    kind: "turn_left",
    category: "motion",
    label: "Turn Left",
    defaultParams: {},
  },
  {
    kind: "turn_right",
    category: "motion",
    label: "Turn Right",
    defaultParams: {},
  },

  // ─── Control ───
  {
    kind: "repeat",
    category: "control",
    label: "Repeat",
    defaultParams: { count: 3 },
  },
  {
    kind: "for_loop",
    category: "control",
    label: "For Loop",
    defaultParams: { varName: "i", from: 1, to: 5, step: 1 },
  },
  {
    kind: "wait",
    category: "control",
    label: "Wait",
    defaultParams: { seconds: 1 },
  },

  // ─── Logic / Sensors ───
  {
    kind: "if_else",
    category: "logic",
    label: "If / Else",
    defaultParams: { condition: "wall_ahead" },
  },
  {
    kind: "while_loop",
    category: "logic",
    label: "While",
    defaultParams: { condition: "path_clear", maxIterations: 20 },
  },

  // ─── Variables ───
  {
    kind: "set_variable",
    category: "variables",
    label: "Set Variable",
    defaultParams: { name: "score", value: 0 },
  },
  {
    kind: "change_variable",
    category: "variables",
    label: "Change Variable",
    defaultParams: { name: "score", amount: 1 },
  },
  {
    kind: "show_variable",
    category: "variables",
    label: "Show Variable",
    defaultParams: { name: "score" },
  },

  // ─── Operators ───
  {
    kind: "math_op",
    category: "operators",
    label: "Math Operation",
    defaultParams: { targetVar: "score", left: 5, op: "+", right: 3 },
  },
  {
    kind: "math_random",
    category: "operators",
    label: "Random Number",
    defaultParams: { targetVar: "score", min: 1, max: 10 },
  },

  // ─── Functions (Sprint B) ───
  {
    kind: "function_def",
    category: "functions",
    label: "Define Function",
    defaultParams: { name: "myFunction" },
  },
  {
    kind: "function_call",
    category: "functions",
    label: "Call Function",
    defaultParams: { name: "myFunction" },
  },

  // ─── Lists (Sprint B) ───
  {
    kind: "list_add",
    category: "lists",
    label: "Add to List",
    defaultParams: { listName: "myList", item: "star" },
  },
  {
    kind: "list_get",
    category: "lists",
    label: "Get from List",
    defaultParams: { listName: "myList", index: 1, targetVar: "item" },
  },
  {
    kind: "list_remove",
    category: "lists",
    label: "Remove from List",
    defaultParams: { listName: "myList", index: 1 },
  },

  // ─── Looks ───
  {
    kind: "say",
    category: "looks",
    label: "Say",
    defaultParams: { message: "Hello!" },
  },
  {
    kind: "change_color",
    category: "looks",
    label: "Change Color",
    defaultParams: { color: "#6366f1" },
  },

  // ─── Sound ───
  {
    kind: "play_note",
    category: "sound",
    label: "Play Note",
    defaultParams: { note: "C4", duration: 500 },
  },
  {
    kind: "celebrate",
    category: "sound",
    label: "Celebrate",
    defaultParams: {},
  },
];

// ─────────────────────────────────────────────
// Demo Level Definition (Fallback Level)
// ─────────────────────────────────────────────

export const DEMO_LEVEL: Level = {
  id: "level-1",
  number: 1,
  title: "First Steps",
  description: "Help the robot walk forward 4 steps to reach the star!",
  story: [
    {
      speaker: "narrator",
      text: "Welcome to ParaCode! A little robot needs your help.",
    },
    {
      speaker: "robot",
      text: "Hi there! I can see a shiny star 4 steps ahead. Can you help me reach it?",
    },
    {
      speaker: "guide",
      text: "Drag a Move Forward block into the workspace! You can use the + button to change steps to 4.",
    },
  ],
  gridSize: { width: 5, height: 1 },
  robotStart: {
    position: { x: 0, y: 0 },
    direction: "east",
  },
  goalPosition: { x: 4, y: 0 },
  cells: [],
  difficulty: "beginner",
  conceptTaught: "Sequential instructions — run blocks one after another",
  badgeReward: "first-steps",
  constraints: {
    maxBlocks: 10,
  },
  isLocked: false,
  unlocksAfter: null,
};