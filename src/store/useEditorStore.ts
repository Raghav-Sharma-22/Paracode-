/**
 * @fileoverview Level editor state store for ParaCode
 *
 * Manages the grid editor state — cell types, grid size,
 * robot position, star position, and level metadata.
 */

import { create } from "zustand";
import type { CellType, Direction, GridPosition } from "@/types";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/persistence";

// ─────────────────────────────────────────────
// Editor Tool Types
// ─────────────────────────────────────────────

export type EditorTool = "wall" | "empty" | "star" | "robot" | "water" | "ice";

// ─────────────────────────────────────────────
// Custom Level Structure
// ─────────────────────────────────────────────

export interface CustomLevel {
  id: string;
  title: string;
  description: string;
  gridWidth: number;
  gridHeight: number;
  cells: Record<string, CellType>;
  robotStart: GridPosition;
  robotDirection: Direction;
  goalPosition: GridPosition;
  createdAt: string;
}

// ─────────────────────────────────────────────
// Store State Shape
// ─────────────────────────────────────────────

interface EditorState {
  // Grid
  gridWidth: number;
  gridHeight: number;
  cells: Record<string, CellType>;

  // Robot
  robotStart: GridPosition;
  robotDirection: Direction;

  // Goal
  goalPosition: GridPosition;

  // Metadata
  title: string;
  description: string;

  // Current tool
  selectedTool: EditorTool;

  // Saved levels
  savedLevels: CustomLevel[];

  // Editor state
  isPlaying: boolean;
  hasChanges: boolean;

  // Actions — Grid
  setGridSize: (width: number, height: number) => void;
  setCellType: (x: number, y: number, type: CellType) => void;
  toggleCell: (x: number, y: number) => void;
  clearGrid: () => void;

  // Actions — Robot
  setRobotStart: (position: GridPosition) => void;
  setRobotDirection: (direction: Direction) => void;

  // Actions — Goal
  setGoalPosition: (position: GridPosition) => void;

  // Actions — Metadata
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;

  // Actions — Tool
  setSelectedTool: (tool: EditorTool) => void;

  // Actions — Save/Load
  saveLevel: () => CustomLevel | null;
  loadLevel: (level: CustomLevel) => void;
  deleteLevel: (id: string) => void;
  hydrateFromStorage: () => void;

  // Actions — Play
  setIsPlaying: (playing: boolean) => void;

  // Actions — Reset
  resetEditor: () => void;
}

// ─────────────────────────────────────────────
// Storage Key
// ─────────────────────────────────────────────

const CUSTOM_LEVELS_KEY = "paracode_custom_levels" as const;

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────

function posKey(x: number, y: number): string {
  return `${x},${y}`;
}

function generateId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ─────────────────────────────────────────────
// Default State
// ─────────────────────────────────────────────

const DEFAULT_STATE = {
  gridWidth: 6,
  gridHeight: 6,
  cells: {} as Record<string, CellType>,
  robotStart: { x: 0, y: 0 } as GridPosition,
  robotDirection: "east" as Direction,
  goalPosition: { x: 5, y: 5 } as GridPosition,
  title: "",
  description: "",
  selectedTool: "wall" as EditorTool,
  isPlaying: false,
  hasChanges: false,
};

// ─────────────────────────────────────────────
// Zustand Store
// ─────────────────────────────────────────────

export const useEditorStore = create<EditorState>((set, get) => ({
  ...DEFAULT_STATE,
  savedLevels: [],

  // ─── Grid Actions ─────────────────────────

  setGridSize: (width, height) => {
    // Clamp robot and goal positions to new grid
    const state = get();
    const newRobot = {
      x: Math.min(state.robotStart.x, width - 1),
      y: Math.min(state.robotStart.y, height - 1),
    };
    const newGoal = {
      x: Math.min(state.goalPosition.x, width - 1),
      y: Math.min(state.goalPosition.y, height - 1),
    };

    // Remove cells outside new bounds
    const newCells: Record<string, CellType> = {};
    Object.entries(state.cells).forEach(([key, type]) => {
      const [xStr, yStr] = key.split(",");
      const x = parseInt(xStr ?? "0", 10);
      const y = parseInt(yStr ?? "0", 10);
      if (x < width && y < height) {
        newCells[key] = type;
      }
    });

    set({
      gridWidth: width,
      gridHeight: height,
      cells: newCells,
      robotStart: newRobot,
      goalPosition: newGoal,
      hasChanges: true,
    });
  },

  setCellType: (x, y, type) => {
    const key = posKey(x, y);
    set((state) => {
      const newCells = { ...state.cells };
      if (type === "empty") {
        delete newCells[key];
      } else {
        newCells[key] = type;
      }
      return { cells: newCells, hasChanges: true };
    });
  },

  toggleCell: (x, y) => {
    const state = get();
    const key = posKey(x, y);
    const tool = state.selectedTool;

    // Don't place on robot or goal positions
    const isRobot =
      x === state.robotStart.x && y === state.robotStart.y;
    const isGoal =
      x === state.goalPosition.x && y === state.goalPosition.y;

    if (tool === "robot") {
      set({ robotStart: { x, y }, hasChanges: true });
      return;
    }

    if (tool === "star") {
      set({ goalPosition: { x, y }, hasChanges: true });
      return;
    }

    if (isRobot || isGoal) return;

    const currentType = state.cells[key];
    const newCells = { ...state.cells };

    if (tool === "empty") {
      delete newCells[key];
    } else if (currentType === tool) {
      // Toggle off if same tool
      delete newCells[key];
    } else {
      newCells[key] = tool as CellType;
    }

    set({ cells: newCells, hasChanges: true });
  },

  clearGrid: () => {
    set({
      cells: {},
      robotStart: { x: 0, y: 0 },
      goalPosition: { x: get().gridWidth - 1, y: get().gridHeight - 1 },
      hasChanges: true,
    });
  },

  // ─── Robot Actions ────────────────────────

  setRobotStart: (position) =>
    set({ robotStart: position, hasChanges: true }),

  setRobotDirection: (direction) =>
    set({ robotDirection: direction, hasChanges: true }),

  // ─── Goal Actions ─────────────────────────

  setGoalPosition: (position) =>
    set({ goalPosition: position, hasChanges: true }),

  // ─── Metadata Actions ─────────────────────

  setTitle: (title) => set({ title, hasChanges: true }),
  setDescription: (description) => set({ description, hasChanges: true }),

  // ─── Tool Actions ─────────────────────────

  setSelectedTool: (tool) => set({ selectedTool: tool }),

  // ─── Save/Load Actions ────────────────────

  saveLevel: () => {
    const state = get();

    if (!state.title.trim()) {
      return null;
    }

    const level: CustomLevel = {
      id: generateId(),
      title: state.title.trim(),
      description: state.description.trim(),
      gridWidth: state.gridWidth,
      gridHeight: state.gridHeight,
      cells: { ...state.cells },
      robotStart: { ...state.robotStart },
      robotDirection: state.robotDirection,
      goalPosition: { ...state.goalPosition },
      createdAt: new Date().toISOString(),
    };

    const updated = [level, ...state.savedLevels].slice(0, 20); // Max 20 levels
    writeStorage(CUSTOM_LEVELS_KEY as any, updated);
    set({ savedLevels: updated, hasChanges: false });

    return level;
  },

  loadLevel: (level) => {
    set({
      title: level.title,
      description: level.description,
      gridWidth: level.gridWidth,
      gridHeight: level.gridHeight,
      cells: { ...level.cells },
      robotStart: { ...level.robotStart },
      robotDirection: level.robotDirection,
      goalPosition: { ...level.goalPosition },
      hasChanges: false,
      isPlaying: false,
    });
  },

  deleteLevel: (id) => {
    const updated = get().savedLevels.filter((l) => l.id !== id);
    writeStorage(CUSTOM_LEVELS_KEY as any, updated);
    set({ savedLevels: updated });
  },

  hydrateFromStorage: () => {
    const saved = readStorage<CustomLevel[]>(CUSTOM_LEVELS_KEY as any, []);
    set({ savedLevels: saved });
  },

  // ─── Play Actions ─────────────────────────

  setIsPlaying: (isPlaying) => set({ isPlaying }),

  // ─── Reset Actions ────────────────────────

  resetEditor: () => {
    set({
      ...DEFAULT_STATE,
      savedLevels: get().savedLevels,
    });
  },
}));