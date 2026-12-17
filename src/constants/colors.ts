/**
 * @fileoverview Master color constants for ParaCode
 */

export const CATEGORY_TEXT_CLASSES: Record<string, string> = {
  motion: "text-blue-600 dark:text-blue-400",
  control: "text-amber-600 dark:text-amber-400",
  logic: "text-orange-600 dark:text-orange-400",
  sensors: "text-teal-600 dark:text-teal-400",
  variables: "text-emerald-600 dark:text-emerald-400",
  operators: "text-emerald-600 dark:text-emerald-400",
  functions: "text-violet-600 dark:text-violet-400",
  lists: "text-rose-600 dark:text-rose-400",
  looks: "text-purple-600 dark:text-purple-400",
  sound: "text-pink-600 dark:text-pink-400",
};

export const SYNTAX_COLORS: Record<string, string> = {
  keyword: "text-purple-600 dark:text-purple-400 font-semibold",
  string: "text-emerald-600 dark:text-emerald-400",
  number: "text-amber-600 dark:text-amber-400 font-mono",
  function: "text-blue-600 dark:text-blue-400 font-semibold",
  operator: "text-pink-600 dark:text-pink-400",
  comment: "text-slate-400 dark:text-slate-500 italic",
  variable: "text-indigo-600 dark:text-indigo-400",
  punctuation: "text-slate-500 dark:text-slate-400",
  default: "text-slate-800 dark:text-slate-200",
};

// ─────────────────────────────────────────────
// Canvas Rendering Colors (Used by GameRenderer)
// ─────────────────────────────────────────────

export const CANVAS_COLORS = {
  // Lowercase / standard keys
  bg: "#ffffff",
  gridBg: "#ffffff",
  gridLine: "#e2e8f0",
  cellEmpty: "#ffffff",
  cellWall: "#334155",
  cellWater: "#3b82f6",
  cellIce: "#93c5fd",
  wall: "#334155",
  water: "#3b82f6",
  ice: "#93c5fd",
  trailLine: "#6366f1",
  trailDot: "#818cf8",
  trail: "#6366f1",
  goalStar: "#f59e0b",
  goalGlow: "rgba(245, 158, 11, 0.3)",
  star: "#f59e0b",
  starGlow: "rgba(245, 158, 11, 0.3)",
  speechBg: "#ffffff",
  speechText: "#0f172a",
  speechBorder: "#6366f1",
  robotDefault: "#6366f1",

  // Uppercase / Legacy keys expected by GameRenderer
  GRID_BACKGROUND: "#ffffff",
  GRID_BACKGROUND_DARK: "#ffffff",
  GRID_LINE: "#e2e8f0",
  GRID_LINE_DARK: "#cbd5e1",
  WALL: "#334155",
  WALL_DARK: "#1e293b",
  WATER: "#3b82f6",
  ICE: "#93c5fd",
  STAR_FILL: "#f59e0b",
  STAR_STROKE: "#d97706",
  TRAIL_COLOR: "#6366f1",
  TRAIL_COLOR_DARK: "#818cf8",
  TRAIL_OPACITY: 0.4,
  ROBOT_OUTLINE: "#1e1b4b",
  ROBOT_EYE: "#ffffff",
  ROBOT_PUPIL: "#0f172a",
  PARTICLE_COLORS: ["#f59e0b", "#6366f1", "#10b981", "#ec4899", "#3b82f6"],
};

export const BLOCK_COLOR_CLASSES: Record<string, string> = {
  move_forward: "bg-blue-600 dark:bg-blue-500",
  move_backward: "bg-blue-600 dark:bg-blue-500",
  turn_left: "bg-cyan-600 dark:bg-cyan-500",
  turn_right: "bg-cyan-600 dark:bg-cyan-500",
  wait: "bg-amber-500 dark:bg-amber-600",
  say: "bg-purple-600 dark:bg-purple-500",
  change_color: "bg-purple-600 dark:bg-purple-500",
  play_note: "bg-pink-600 dark:bg-pink-500",
  celebrate: "bg-pink-600 dark:bg-pink-500",
  repeat: "bg-amber-600 dark:bg-amber-500",
  for_loop: "bg-amber-600 dark:bg-amber-500",
  if_else: "bg-orange-600 dark:bg-orange-500",
  while_loop: "bg-orange-600 dark:bg-orange-500",
  sensor_wall_ahead: "bg-teal-600 dark:bg-teal-500",
  sensor_path_clear: "bg-teal-600 dark:bg-teal-500",
  sensor_on_star: "bg-teal-600 dark:bg-teal-500",
  set_variable: "bg-emerald-600 dark:bg-emerald-500",
  change_variable: "bg-emerald-600 dark:bg-emerald-500",
  show_variable: "bg-emerald-600 dark:bg-emerald-500",
  math_op: "bg-emerald-600 dark:bg-emerald-500",
  math_random: "bg-emerald-600 dark:bg-emerald-500",
  function_def: "bg-violet-600 dark:bg-violet-500",
  function_call: "bg-violet-600 dark:bg-violet-500",
  list_add: "bg-rose-600 dark:bg-rose-500",
  list_get: "bg-rose-600 dark:bg-rose-500",
  list_remove: "bg-rose-600 dark:bg-rose-500",
};

export const ROBOT_COLOR_OPTIONS = [
  { hex: "#6366f1", name: "Indigo" },
  { hex: "#ef4444", name: "Red" },
  { hex: "#f97316", name: "Orange" },
  { hex: "#f59e0b", name: "Yellow" },
  { hex: "#10b981", name: "Green" },
  { hex: "#06b6d4", name: "Cyan" },
  { hex: "#8b5cf6", name: "Purple" },
  { hex: "#ec4899", name: "Pink" },
];

export const BADGE_RARITY_BORDER: Record<string, string> = {
  common: "border-slate-300 dark:border-slate-700",
  rare: "border-blue-400 dark:border-blue-500",
  epic: "border-purple-400 dark:border-purple-500",
  legendary: "border-amber-400 dark:border-amber-500",
};

export const BADGE_RARITY_TEXT: Record<string, string> = {
  common: "text-slate-600 dark:text-slate-400",
  rare: "text-blue-600 dark:text-blue-400",
  epic: "text-purple-600 dark:text-purple-400",
  legendary: "text-amber-600 dark:text-amber-400",
};

export const BADGE_RARITY_GLOW: Record<string, string> = {
  common: "shadow-slate-500/10",
  rare: "shadow-blue-500/20",
  epic: "shadow-purple-500/20",
  legendary: "shadow-amber-500/30",
};

export const BADGE_CATEGORY_COLORS: Record<string, string> = {
  milestone: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  concept: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
  special: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  secret: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
};