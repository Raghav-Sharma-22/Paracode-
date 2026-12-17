/**
 * @fileoverview General utility functions for ParaCode
 *
 * Shared helpers used across components, stores, and other lib files.
 * All functions are pure — no side effects, no imports from stores.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Block, GridPosition } from "@/types";

// ─────────────────────────────────────────────
// Tailwind Class Merging
// ─────────────────────────────────────────────

/**
 * Merges Tailwind CSS class names safely, resolving conflicts.
 * Combines clsx for conditional classes with tailwind-merge
 * to eliminate duplicate or conflicting utility classes.
 *
 * @param inputs - Any number of class values, objects, or arrays
 * @returns A single merged class string
 *
 * @example
 * ```ts
 * cn("px-4 py-2", isActive && "bg-blue-500", "bg-red-500")
 * // → "px-4 py-2 bg-red-500" (bg-red-500 wins via tailwind-merge)
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─────────────────────────────────────────────
// ID Generation
// ─────────────────────────────────────────────

/**
 * Generates a unique block ID using the Web Crypto API.
 * Prefixed with "block-" for readability in debugging.
 *
 * @returns A unique string ID e.g. "block-a3f2c1d4-..."
 */
export function generateBlockId(): string {
  return `block-${crypto.randomUUID()}`;
}

/**
 * Generates a unique ID with a custom prefix.
 *
 * @param prefix - String prepended to the UUID
 * @returns A prefixed unique string ID
 */
export function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

// ─────────────────────────────────────────────
// Block Tree Utilities
// ─────────────────────────────────────────────

/**
 * Recursively counts the total number of blocks in a block tree.
 * Counts both top-level blocks and all nested children.
 *
 * @param blocks - Array of blocks to count
 * @returns Total block count including all descendants
 *
 * @example
 * ```ts
 * // A repeat block with 3 children counts as 4 total
 * countBlocks([repeatBlock]) // → 4
 * ```
 */
/**
 * Recursively counts the total number of blocks in a block tree.
 */
export function countBlocks(blocks: Block[]): number {
  return blocks.reduce((total, block) => {
    return (
      total +
      1 +
      countBlocks(block.children) +
      countBlocks(block.elseChildren ?? [])
    );
  }, 0);
}

/**
 * Recursively finds a block by ID anywhere in the block tree.
 *
 * @param blocks - Root block array to search
 * @param id - The block ID to find
 * @returns The matching Block or null if not found
 */
/**
 * Recursively finds a block by ID anywhere in the block tree.
 * Searches both children and elseChildren.
 */
export function findBlockById(blocks: Block[], id: string): Block | null {
  for (const block of blocks) {
    if (block.id === id) return block;
    const foundInChildren = findBlockById(block.children, id);
    if (foundInChildren) return foundInChildren;
    if (block.elseChildren) {
      const foundInElse = findBlockById(block.elseChildren, id);
      if (foundInElse) return foundInElse;
    }
  }
  return null;
}

/**
 * Recursively removes a block by ID from a block tree.
 * Returns a new array without the target block.
 * Does not mutate the original array.
 *
 * @param blocks - Root block array to remove from
 * @param id - The block ID to remove
 * @returns New block array with the target block removed
 */
/**
 * Recursively removes a block by ID from a block tree.
 * Searches both children and elseChildren arrays.
 */
export function removeBlockById(blocks: Block[], id: string): Block[] {
  return blocks
    .filter((block) => block.id !== id)
    .map((block) => ({
      ...block,
      children: removeBlockById(block.children, id),
      elseChildren: block.elseChildren
        ? removeBlockById(block.elseChildren, id)
        : undefined,
    }));
}

/**
 * Recursively updates a block's properties by ID in a block tree.
 * Returns a new tree with the updated block. Does not mutate.
 *
 * @param blocks - Root block array to update
 * @param id - The block ID to update
 * @param updates - Partial block properties to apply
 * @returns New block array with the target block updated
 */
/**
 * Recursively updates a block's properties by ID in a block tree.
 * Searches both children and elseChildren.
 */
export function updateBlockById(
  blocks: Block[],
  id: string,
  updates: Partial<Block>,
): Block[] {
  return blocks.map((block) => {
    if (block.id === id) {
      return { ...block, ...updates };
    }
    return {
      ...block,
      children: updateBlockById(block.children, id, updates),
      elseChildren: block.elseChildren
        ? updateBlockById(block.elseChildren, id, updates)
        : undefined,
    };
  });
}
/**
 * Recursively clears all isActive flags in a block tree.
 * Called when execution stops or resets.
 *
 * @param blocks - Block array to clear active states on
 * @returns New block array with all isActive set to false
 */
/**
 * Recursively clears all isActive flags in a block tree.
 */
export function clearActiveBlocks(blocks: Block[]): Block[] {
  return blocks.map((block) => ({
    ...block,
    isActive: false,
    children: clearActiveBlocks(block.children),
    elseChildren: block.elseChildren
      ? clearActiveBlocks(block.elseChildren)
      : undefined,
  }));
}
/**
 * Recursively sets isActive on a specific block by ID
 * and clears it on all others.
 *
 * @param blocks - Root block array
 * @param activeId - Block ID to mark as active
 * @returns New block array with only the target block active
 */
/**
 * Recursively sets isActive on a specific block by ID
 * and clears it on all others.
 */
export function setActiveBlock(blocks: Block[], activeId: string): Block[] {
  return blocks.map((block) => ({
    ...block,
    isActive: block.id === activeId,
    children: setActiveBlock(block.children, activeId),
    elseChildren: block.elseChildren
      ? setActiveBlock(block.elseChildren, activeId)
      : undefined,
  }));
}

// ─────────────────────────────────────────────
// Grid Position Utilities
// ─────────────────────────────────────────────

/**
 * Returns true if two grid positions are the same cell.
 *
 * @param a - First position
 * @param b - Second position
 * @returns True if x and y match
 */
export function positionsEqual(a: GridPosition, b: GridPosition): boolean {
  return a.x === b.x && a.y === b.y;
}

/**
 * Converts a GridPosition to a string key for use in Maps or Sets.
 *
 * @param position - The grid position to serialise
 * @returns A string key e.g. "3,2"
 */
export function positionToKey(position: GridPosition): string {
  return `${position.x},${position.y}`;
}

/**
 * Parses a position key back into a GridPosition.
 *
 * @param key - String key in "x,y" format
 * @returns The parsed GridPosition
 */
export function keyToPosition(key: string): GridPosition {
  const [x, y] = key.split(",").map(Number);
  return { x, y };
}

// ─────────────────────────────────────────────
// Number Utilities
// ─────────────────────────────────────────────

/**
 * Clamps a number between a minimum and maximum value.
 *
 * @param value - The number to clamp
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns The clamped value
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Returns a random integer between min and max inclusive.
 *
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns A random integer in the range [min, max]
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ─────────────────────────────────────────────
// String Utilities
// ─────────────────────────────────────────────

/**
 * Truncates a string to a maximum length, adding ellipsis if cut.
 *
 * @param text - The string to truncate
 * @param maxLength - Maximum character count before truncation
 * @returns The original string or a truncated version with "..."
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * Capitalises the first letter of a string.
 *
 * @param text - The string to capitalise
 * @returns String with first letter uppercased
 */
export function capitalise(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ─────────────────────────────────────────────
// Time Utilities
// ─────────────────────────────────────────────

/**
 * Returns a promise that resolves after a given number of milliseconds.
 * Used to create delays between execution steps.
 *
 * @param ms - Milliseconds to wait
 * @returns Promise that resolves after the delay
 *
 * @example
 * ```ts
 * await sleep(700); // wait 700ms between steps
 * ```
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Formats a duration in milliseconds to a human-readable string.
 *
 * @param ms - Duration in milliseconds
 * @returns Formatted string e.g. "1m 30s" or "45s"
 */
export function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) return `${remainingSeconds}s`;
  return `${minutes}m ${remainingSeconds}s`;
}

/**
 * Formats an ISO timestamp string to a readable date.
 *
 * @param isoString - ISO 8601 date string
 * @returns Formatted date e.g. "12 Jan 2025"
 */
export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}