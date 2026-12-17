/**
 * @fileoverview Level and mission type definitions for ParaCode
 *
 * Levels are story-driven missions where the robot must navigate
 * a grid world to reach a goal. Each level defines the grid layout,
 * robot start position, goal position, and any optional constraints.
 */

// ─────────────────────────────────────────────
// Grid and Position
// ─────────────────────────────────────────────

/**
 * A 2D grid coordinate.
 * Origin (0,0) is the top-left corner of the canvas grid.
 */
export interface GridPosition {
  /** Column index, increases left to right */
  x: number;

  /** Row index, increases top to bottom */
  y: number;
}

/**
 * Cardinal directions the robot can face.
 * Determines which way "move forward" travels.
 */
export type Direction = "north" | "east" | "south" | "west";

// ─────────────────────────────────────────────
// Grid Cell Types
// ─────────────────────────────────────────────

/**
 * What can occupy a single grid cell.
 *
 * - empty    — robot can move here freely
 * - wall     — robot cannot enter
 * - star     — the goal the robot must reach
 * - water    — optional hazard, robot cannot cross
 * - ice      — optional, robot slides an extra step
 */
export type CellType = "empty" | "wall" | "star" | "water" | "ice";

/**
 * A single cell in the level grid.
 */
export interface GridCell {
  position: GridPosition;
  type: CellType;
}

// ─────────────────────────────────────────────
// Level Difficulty and Story
// ─────────────────────────────────────────────

/**
 * Difficulty rating shown to the player.
 */
export type LevelDifficulty = "beginner" | "easy" | "medium" | "hard";

/**
 * A single line of story dialogue shown before the level starts.
 */
export interface StoryDialogue {
  /** Character speaking the line */
  speaker: "narrator" | "robot" | "guide";

  /** The dialogue text — read aloud by TTS */
  text: string;
}

// ─────────────────────────────────────────────
// Level Constraints
// ─────────────────────────────────────────────

/**
 * Optional block usage constraints for a level.
 * When defined, these add an extra star rating challenge.
 */
export interface LevelConstraints {
  /**
   * Maximum number of blocks the player may use.
   * Encourages use of repeat blocks for efficiency.
   */
  maxBlocks?: number;

  /**
   * Block kinds that are not allowed in this level.
   * Used to force creative problem solving.
   */
  forbiddenBlocks?: string[];

  /**
   * Block kinds that must appear at least once.
   * Used to teach a specific concept.
   */
  requiredBlocks?: string[];
}

// ─────────────────────────────────────────────
// Level Star Rating
// ─────────────────────────────────────────────

/**
 * The three-star rating breakdown for level completion.
 * Players always earn at least one star for completing the level.
 */
export interface LevelStarRating {
  /** Always true if level is complete */
  completion: boolean;

  /** Earned when constraints like maxBlocks are satisfied */
  efficiency: boolean;

  /** Earned when required blocks were used */
  technique: boolean;
}

// ─────────────────────────────────────────────
// Main Level Definition
// ─────────────────────────────────────────────

/**
 * A complete level definition.
 *
 * @remarks
 * Levels are defined statically in src/data/levels.ts.
 * Custom levels created by players are stored in the database
 * via the CustomLevel Prisma model and share this same shape.
 *
 * @example
 * ```ts
 * const level: Level = {
 *   id: "level-1",
 *   number: 1,
 *   title: "First Steps",
 *   story: [{ speaker: "narrator", text: "Help the robot find the star!" }],
 *   gridSize: { width: 5, height: 5 },
 *   robotStart: { position: { x: 0, y: 0 }, direction: "east" },
 *   goalPosition: { x: 4, y: 0 },
 *   cells: [],
 *   difficulty: "beginner",
 *   conceptTaught: "Sequential instructions",
 *   constraints: {},
 *   isLocked: false,
 *   unlocksAfter: null,
 * };
 * ```
 */
export interface Level {
  /** Unique string identifier e.g. "level-1" */
  id: string;

  /** Numeric order in the campaign — 1-indexed */
  number: number;

  /** Display title shown in the levels modal */
  title: string;

  /** Short description of the level goal */
  description: string;

  /** Story dialogue shown before the level begins */
  story: StoryDialogue[];

  /** Grid dimensions in cells */
  gridSize: {
    width: number;
    height: number;
  };

  /** Robot's starting state */
  robotStart: {
    position: GridPosition;
    direction: Direction;
  };

  /** Position of the star the robot must reach */
  goalPosition: GridPosition;

  /**
   * Non-empty cells (walls, water, ice).
   * Empty cells don't need to be listed.
   */
  cells: GridCell[];

  /** Difficulty label displayed to the player */
  difficulty: LevelDifficulty;

  /** What programming concept this level teaches */
  conceptTaught: string;

  /** Optional badge ID awarded specifically for this level */
  badgeReward?: string;

  /** Block usage constraints for bonus star ratings */
  constraints: LevelConstraints;

  /** Whether this level requires a previous level to be complete */
  isLocked: boolean;

  /** Level ID that must be completed to unlock this one */
  unlocksAfter: string | null;
}

// ─────────────────────────────────────────────
// Player Level Progress
// ─────────────────────────────────────────────

/**
 * A player's saved progress on a single level.
 * Stored in the UserProgress database table.
 */
export interface LevelProgress {
  levelId: string;

  /** Whether the level has been completed at least once */
  completed: boolean;

  /** Stars earned (0–3) */
  stars: number;

  /** Fewest blocks used in a successful run */
  bestBlockCount: number | null;

  /** ISO timestamp of first completion */
  completedAt: string | null;
}

/**
 * Complete progress state for all levels.
 * Keyed by level ID for fast lookup.
 */
export type AllLevelProgress = Record<string, LevelProgress>;