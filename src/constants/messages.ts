/**
 * @fileoverview User-facing message constants for ParaCode
 *
 * All strings shown to the player, read by TTS, or sent as
 * toast notifications live here. Never hardcode UI strings
 * in components — import from this file instead.
 *
 * Messages that include dynamic values use functions that
 * accept the variable parts and return the full string.
 */

import type { Direction } from "@/types";
import { DIRECTION_LABELS, DIRECTION_ARROWS } from "./directions";

// ─────────────────────────────────────────────
// App-wide Messages
// ─────────────────────────────────────────────

export const APP_MESSAGES = {
  APP_NAME: "ParaCode",
  APP_TAGLINE: "Learn to code through adventure",
  LOADING: "Loading...",
  SAVING: "Saving your progress...",
  SAVED: "Progress saved!",
  SAVE_FAILED: "Could not save progress. Please check your connection.",
  GENERIC_ERROR: "Something went wrong. Please try again.",
} as const;

// ─────────────────────────────────────────────
// Auth Messages
// ─────────────────────────────────────────────

export const AUTH_MESSAGES = {
  LOGIN_SUCCESS: "Welcome back! 👋",
  LOGIN_FAILED: "Incorrect email or password. Please try again.",
  REGISTER_SUCCESS: "Account created! Let's start coding 🚀",
  REGISTER_FAILED: "Could not create account. Please try again.",
  EMAIL_TAKEN: "That email address is already registered.",
  LOGOUT_SUCCESS: "You have been signed out.",
  SESSION_EXPIRED: "Your session has expired. Please log in again.",
  PASSWORD_TOO_SHORT: "Password must be at least 8 characters.",
  INVALID_EMAIL: "Please enter a valid email address.",
  NAME_REQUIRED: "Please enter your name.",
} as const;

// ─────────────────────────────────────────────
// Workspace Messages
// ─────────────────────────────────────────────

export const WORKSPACE_MESSAGES = {
  EMPTY_WORKSPACE: "Drag blocks here to build your program!",
  BLOCK_ADDED: (label: string) => `${label} block added`,
  BLOCK_REMOVED: (label: string) => `${label} block removed`,
  BLOCK_MOVED: (label: string) => `${label} block moved`,
  WORKSPACE_CLEARED: "All blocks cleared",
  CONFIRM_CLEAR: "Are you sure you want to clear all blocks?",
  MAX_BLOCKS_REACHED: (max: number) =>
    `Maximum of ${max} blocks reached for this level`,
  FORBIDDEN_BLOCK: (label: string) =>
    `The ${label} block cannot be used in this level`,
  REPEAT_EMPTY: "Add blocks inside the repeat to repeat them",
} as const;

// ─────────────────────────────────────────────
// Execution Messages
// ─────────────────────────────────────────────

export const EXECUTION_MESSAGES = {
  RUN_STARTED: "Running your program!",
  RUN_PAUSED: "Program paused",
  RUN_RESUMED: "Resuming...",
  RUN_STOPPED: "Program stopped",
  RUN_COMPLETE: "Program finished!",
  NOTHING_TO_RUN: "Add some blocks first, then press Run!",

  // Step-by-step narration messages
  STEP_MOVE_FORWARD: (direction: Direction) =>
    `Moving forward, heading ${DIRECTION_LABELS[direction]} ${DIRECTION_ARROWS[direction]}`,
  STEP_MOVE_BACKWARD: (direction: Direction) =>
    `Moving backward, away from ${DIRECTION_LABELS[direction]}`,
  STEP_TURN_LEFT: (newDirection: Direction) =>
    `Turning left, now facing ${DIRECTION_LABELS[newDirection]} ${DIRECTION_ARROWS[newDirection]}`,
  STEP_TURN_RIGHT: (newDirection: Direction) =>
    `Turning right, now facing ${DIRECTION_LABELS[newDirection]} ${DIRECTION_ARROWS[newDirection]}`,
  STEP_WAIT: "Waiting for a moment...",
  STEP_SAY: (message: string) => `Saying: ${message}`,
  STEP_CHANGE_COLOR: (color: string) => `Changing colour to ${color}`,
  STEP_PLAY_NOTE: (note: string) => `Playing note ${note}`,
  STEP_CELEBRATE: "Celebrating! 🎉",
  STEP_REPEAT_START: (count: number) => `Starting repeat, ${count} times`,
  STEP_REPEAT_ITERATION: (current: number, total: number) =>
    `Repeat loop, time ${current} of ${total}`,
} as const;

// ─────────────────────────────────────────────
// Error Messages (robot collisions)
// ─────────────────────────────────────────────

export const ERROR_MESSAGES = {
  HIT_WALL: "Oops! The robot hit a wall and cannot move there.",
  OFF_GRID: "Oops! The robot tried to move off the grid.",
  HIT_WATER: "Oops! The robot cannot cross the water.",
  EXECUTION_ERROR: "Something went wrong while running your program.",
} as const;

// ─────────────────────────────────────────────
// Level Messages
// ─────────────────────────────────────────────

export const LEVEL_MESSAGES = {
  LEVEL_COMPLETE: "You did it! The robot reached the star! ⭐",
  LEVEL_COMPLETE_PERFECT: "Perfect run! Three stars! ⭐⭐⭐",
  LEVEL_LOCKED: (unlocksAfter: string) =>
    `Complete "${unlocksAfter}" to unlock this level`,
  STARS_EARNED: (count: number) =>
    `You earned ${count} star${count === 1 ? "" : "s"}!`,
  NEW_BEST: "New best score!",
  FIRST_COMPLETION: "Level complete for the first time!",
} as const;

// ─────────────────────────────────────────────
// Badge Messages
// ─────────────────────────────────────────────

export const BADGE_MESSAGES = {
  BADGE_EARNED: (title: string) => `Badge earned: ${title}! 🏅`,
  BADGE_HINT: "Keep going to unlock more badges!",
  SECRET_BADGE: "???",
  SECRET_BADGE_DESCRIPTION: "Complete special challenges to reveal this badge",
  NO_BADGES_YET: "Complete levels to earn your first badge!",
} as const;

// ─────────────────────────────────────────────
// Voice Coding Messages
// ─────────────────────────────────────────────

export const VOICE_MESSAGES = {
  LISTENING: "Listening... speak a command",
  NOT_SUPPORTED: "Voice coding is not supported in this browser",
  COMMAND_RECOGNISED: (command: string) => `Command: "${command}"`,
  COMMAND_UNKNOWN: (command: string) =>
    `Sorry, I did not understand "${command}". Try saying "move forward" or "turn left".`,
  VOICE_START_HINT: "Press and hold the microphone button to speak",
  VOICE_COMMANDS_AVAILABLE: [
    "move forward",
    "move backward",
    "turn left",
    "turn right",
    "wait",
    "celebrate",
    "repeat [number] times",
    "say [message]",
    "run program",
    "stop program",
    "clear workspace",
    "undo",
  ],
} as const;

// ─────────────────────────────────────────────
// TTS Messages
// ─────────────────────────────────────────────

export const TTS_MESSAGES = {
  TTS_ON: "Text to speech is now on",
  TTS_OFF: "Text to speech is now off",
  NOT_SUPPORTED: "Text to speech is not supported in this browser",
  READING_CODE: "Reading your code aloud",
} as const;

// ─────────────────────────────────────────────
// Custom Level Creator Messages
// ─────────────────────────────────────────────

export const CREATOR_MESSAGES = {
  LEVEL_SAVED: "Your custom level has been saved!",
  LEVEL_SAVE_FAILED: "Could not save level. Please try again.",
  LEVEL_DELETED: "Custom level deleted",
  NO_GOAL_SET: "Please place a star on the grid before saving",
  NO_START_SET: "Please set a robot start position before saving",
  TITLE_REQUIRED: "Please give your level a title",
  MAX_CUSTOM_LEVELS: (max: number) =>
    `You can save up to ${max} custom levels`,
} as const;

// ─────────────────────────────────────────────
// Keyboard Shortcut Descriptions
// ─────────────────────────────────────────────

/**
 * Human-readable descriptions of all keyboard shortcuts.
 * Displayed in the help modal and screen reader announcements.
 */
export const KEYBOARD_SHORTCUTS = [
  { keys: ["Space"], description: "Run or stop the program" },
  { keys: ["Ctrl", "Z"], description: "Undo last block change" },
  { keys: ["Ctrl", "Shift", "Z"], description: "Redo last block change" },
  { keys: ["Ctrl", "Enter"], description: "Run the program" },
  { keys: ["Escape"], description: "Stop the program" },
  { keys: ["Delete", "Backspace"], description: "Remove selected block" },
  { keys: ["Tab"], description: "Focus next block" },
  { keys: ["Shift", "Tab"], description: "Focus previous block" },
  { keys: ["M"], description: "Toggle microphone for voice coding" },
  { keys: ["T"], description: "Toggle text to speech narration" },
  { keys: ["H"], description: "Open help modal" },
  { keys: ["L"], description: "Open levels modal" },
  { keys: ["B"], description: "Open badges modal" },
] as const;

// ─────────────────────────────────────────────
// Accessibility Announcements
// ─────────────────────────────────────────────

/**
 * Messages announced to screen readers via aria-live regions.
 * Kept separate from visual messages as they need different phrasing.
 */
export const A11Y_MESSAGES = {
  DRAG_START: (label: string) =>
    `${label} block picked up. Use arrow keys to move, space to drop.`,
  DRAG_OVER_WORKSPACE: "Over workspace. Release to drop here.",
  DRAG_OVER_REPEAT: "Over repeat block. Release to nest inside.",
  DRAG_DROPPED: (label: string) => `${label} block placed`,
  DRAG_CANCELLED: "Block drag cancelled",
  EXECUTION_STEP: (stepNumber: number, total: number) =>
    `Step ${stepNumber} of ${total}`,
  LEVEL_COMPLETE_ANNOUNCEMENT:
    "Congratulations! You completed the level! A modal is now open.",
  BADGE_EARNED_ANNOUNCEMENT: (title: string) =>
    `New badge earned: ${title}. Check your badges to see it.`,
} as const;