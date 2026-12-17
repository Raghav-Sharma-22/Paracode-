/**
 * @fileoverview Direction definitions, deltas, rotations, labels, arrows, and turning functions
 */

import type { Direction, GridPosition } from "@/types";

export const DIRECTION_DELTAS: Record<Direction, GridPosition> = {
  north: { x: 0, y: -1 },
  east: { x: 1, y: 0 },
  south: { x: 0, y: 1 },
  west: { x: -1, y: 0 },
};

/**
 * Human-readable direction names
 */
export const DIRECTION_LABELS: Record<Direction, string> = {
  north: "North",
  east: "East",
  south: "South",
  west: "West",
};

/**
 * Directional arrow emojis
 */
export const DIRECTION_ARROWS: Record<Direction, string> = {
  north: "⬆️",
  east: "➡️",
  south: "⬇️",
  west: "⬅️",
};

/**
 * Rotation degrees relative to base sprite (drawn pointing North/Up):
 * - North = 0°   (Points UP ⬆️)
 * - East  = 90°  (Points RIGHT ➡️)
 * - South = 180° (Points DOWN ⬇️)
 * - West  = 270° (Points LEFT ⬅️)
 */
export const DIRECTION_ROTATION_DEGREES: Record<Direction, number> = {
  north: 0,
  east: 90,
  south: 180,
  west: 270,
};

export function turnLeft(dir: Direction): Direction {
  switch (dir) {
    case "north":
      return "west";
    case "west":
      return "south";
    case "south":
      return "east";
    case "east":
      return "north";
  }
}

export function turnRight(dir: Direction): Direction {
  switch (dir) {
    case "north":
      return "east";
    case "east":
      return "south";
    case "south":
      return "west";
    case "west":
      return "north";
  }
}

export function isWithinBounds(
  pos: GridPosition,
  width: number,
  height: number,
): boolean {
  return pos.x >= 0 && pos.x < width && pos.y >= 0 && pos.y < height;
}