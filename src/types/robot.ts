/**
 * @fileoverview Robot state and animation type definitions for ParaCode
 *
 * The robot is the player's avatar on the canvas grid.
 * Its state includes position, direction, appearance, and
 * any active speech bubble or animation.
 */

import type { GridPosition, Direction } from "./level";

// ─────────────────────────────────────────────
// Re-exports for convenience
// ─────────────────────────────────────────────

export type { GridPosition, Direction };

// ─────────────────────────────────────────────
// Robot Appearance
// ─────────────────────────────────────────────

/**
 * The robot's current visual state on the canvas.
 */
export interface RobotAppearance {
  /**
   * Body colour as a CSS hex string.
   * Changed by the "change_color" block.
   */
  color: string;

  /**
   * Whether the celebrate animation is playing.
   * Triggers a spinning particle effect on the canvas.
   */
  isCelebrating: boolean;
}

// ─────────────────────────────────────────────
// Speech Bubble
// ─────────────────────────────────────────────

/**
 * Data for the speech bubble shown above the robot.
 * Triggered by the "say" block.
 */
export interface SpeechBubble {
  /** The message to display */
  text: string;

  /** Whether the bubble is currently visible */
  visible: boolean;

  /** How long the bubble shows in milliseconds before hiding */
  duration: number;
}

// ─────────────────────────────────────────────
// Robot State
// ─────────────────────────────────────────────

/**
 * The complete state of the robot at any point in time.
 *
 * @remarks
 * This state is managed in useWorkspaceStore and passed
 * to GameCanvas and GameRenderer for drawing each frame.
 *
 * @example
 * ```ts
 * const robot: RobotState = {
 *   position: { x: 0, y: 0 },
 *   direction: "east",
 *   appearance: { color: "#6366f1", isCelebrating: false },
 *   speechBubble: { text: "", visible: false, duration: 1500 },
 *   isMoving: false,
 *   hasReachedGoal: false,
 *   trail: [],
 * };
 * ```
 */
export interface RobotState {
  /** Current grid cell the robot occupies */
  position: GridPosition;

  /** Which direction the robot is facing */
  direction: Direction;

  /** Visual appearance properties */
  appearance: RobotAppearance;

  /** Active speech bubble state */
  speechBubble: SpeechBubble;

  /**
   * Whether a movement animation is in progress.
   * Prevents new commands during active animation.
   */
  isMoving: boolean;

  /**
   * True when the robot has landed on the star cell.
   * Triggers level complete modal.
   */
  hasReachedGoal: boolean;

  /**
   * History of grid positions visited this run.
   * Used to draw the path trail on the canvas.
   */
  trail: GridPosition[];
}

// ─────────────────────────────────────────────
// Execution Status
// ─────────────────────────────────────────────

/**
 * The current status of program execution.
 */
export type ExecutionStatus =
  | "idle" // No program running
  | "running" // Actively executing steps
  | "paused" // User paused mid-run
  | "complete" // Robot reached the goal
  | "error"; // Robot hit a wall or ran off the grid

/**
 * Result of executing a single block step.
 */
export interface StepResult {
  /** Whether this step succeeded */
  success: boolean;

  /**
   * Updated robot state after this step.
   * Null if the step caused an error.
   */
  nextState: RobotState | null;

  /**
   * Human-readable description of what happened.
   * Read aloud by TTS if enabled.
   */
  message: string;

  /**
   * Whether this step triggered goal completion.
   */
  reachedGoal: boolean;
}

// ─────────────────────────────────────────────
// Canvas Render Config
// ─────────────────────────────────────────────

/**
 * Configuration passed to the GameRenderer for drawing the grid.
 */
export interface CanvasConfig {
  /** Pixel size of each grid cell */
  cellSize: number;

  /** Total canvas width in pixels */
  width: number;

  /** Total canvas height in pixels */
  height: number;

  /** Whether to show the grid lines */
  showGrid: boolean;

  /** Whether to show the robot's path trail */
  showTrail: boolean;
}