/**
 * @fileoverview Badge definitions for ParaCode
 *
 * All earnable badges are defined here with their trigger conditions.
 * The badge checking logic in src/lib/execution.ts imports these
 * and evaluates them after each level completion.
 *
 * Badge design principles:
 * - Every player earns at least one badge on their first session
 * - Badges reward different play styles — speed, creativity, exploration
 * - Secret badges create surprise and delight moments
 * - Legendary badges are genuinely hard to get
 */

import type { Badge } from "@/types";

// ─────────────────────────────────────────────
// Badge Definitions
// ─────────────────────────────────────────────

export const BADGES: Badge[] = [
  // ─────────────────────────────────────────
  // Milestone Badges
  // ─────────────────────────────────────────

  {
    id: "first-steps",
    title: "First Steps",
    description: "Complete your very first level",
    emoji: "👣",
    category: "milestone",
    rarity: "common",
    trigger: { type: "level_complete", levelId: "level-1" },
    isSecret: false,
    colorClass: "bg-blue-50 dark:bg-blue-950",
  },
  {
    id: "halfway-there",
    title: "Halfway There",
    description: "Complete 5 levels in the campaign",
    emoji: "🌟",
    category: "milestone",
    rarity: "uncommon",
    trigger: { type: "levels_complete_count", count: 5 },
    isSecret: false,
    colorClass: "bg-amber-50 dark:bg-amber-950",
  },
  {
    id: "grand-finale",
    title: "Grand Finale",
    description: "Complete all 10 campaign levels",
    emoji: "🏆",
    category: "milestone",
    rarity: "legendary",
    trigger: { type: "level_complete", levelId: "level-10" },
    isSecret: false,
    colorClass: "bg-amber-50 dark:bg-amber-950",
  },
  {
    id: "three-star-champion",
    title: "Three Star Champion",
    description: "Earn three stars on any single level",
    emoji: "⭐",
    category: "milestone",
    rarity: "uncommon",
    trigger: { type: "all_stars", levelId: "level-1" },
    isSecret: false,
    colorClass: "bg-yellow-50 dark:bg-yellow-950",
  },

  // ─────────────────────────────────────────
  // Skill Badges
  // ─────────────────────────────────────────

  {
    id: "chatterbox",
    title: "Chatterbox",
    description: "Use the Say block for the first time",
    emoji: "💬",
    category: "skill",
    rarity: "common",
    trigger: { type: "block_used", blockKind: "say" },
    isSecret: false,
    colorClass: "bg-emerald-50 dark:bg-emerald-950",
  },
  {
    id: "loop-master",
    title: "Loop Master",
    description: "Complete a level using a Repeat block",
    emoji: "🔄",
    category: "skill",
    rarity: "uncommon",
    trigger: { type: "level_complete", levelId: "level-6" },
    isSecret: false,
    colorClass: "bg-purple-50 dark:bg-purple-950",
  },
  {
    id: "corner-taker",
    title: "Corner Taker",
    description: "Complete a level that requires turning",
    emoji: "↩️",
    category: "skill",
    rarity: "common",
    trigger: { type: "level_complete", levelId: "level-4" },
    isSecret: false,
    colorClass: "bg-cyan-50 dark:bg-cyan-950",
  },
  {
    id: "musician",
    title: "Musician",
    description: "Use the Play Note block in a successful run",
    emoji: "🎵",
    category: "skill",
    rarity: "uncommon",
    trigger: { type: "block_used", blockKind: "play_note" },
    isSecret: false,
    colorClass: "bg-violet-50 dark:bg-violet-950",
  },
  {
    id: "colour-artist",
    title: "Colour Artist",
    description: "Change the robot colour three times in one run",
    emoji: "🎨",
    category: "skill",
    rarity: "uncommon",
    trigger: { type: "block_used", blockKind: "change_color" },
    isSecret: false,
    colorClass: "bg-pink-50 dark:bg-pink-950",
  },
  {
    id: "party-starter",
    title: "Party Starter",
    description: "Use the Celebrate block for the first time",
    emoji: "🎉",
    category: "skill",
    rarity: "common",
    trigger: { type: "block_used", blockKind: "celebrate" },
    isSecret: false,
    colorClass: "bg-rose-50 dark:bg-rose-950",
  },

  // ─────────────────────────────────────────
  // Efficiency Badges
  // ─────────────────────────────────────────

  {
    id: "minimalist",
    title: "Minimalist",
    description: "Complete any level using 3 blocks or fewer",
    emoji: "✂️",
    category: "efficiency",
    rarity: "rare",
    trigger: { type: "block_count_under", maxBlocks: 3 },
    isSecret: false,
    colorClass: "bg-slate-50 dark:bg-slate-950",
  },
  {
    id: "speed-coder",
    title: "Speed Coder",
    description: "Complete a level using fewer blocks than the maximum allowed",
    emoji: "⚡",
    category: "efficiency",
    rarity: "uncommon",
    trigger: { type: "block_count_under", maxBlocks: 5 },
    isSecret: false,
    colorClass: "bg-yellow-50 dark:bg-yellow-950",
  },
  {
    id: "flawless",
    title: "Flawless",
    description: "Complete Level 5 without any wrong moves",
    emoji: "💎",
    category: "efficiency",
    rarity: "rare",
    trigger: { type: "no_mistakes", levelId: "level-5" },
    isSecret: false,
    colorClass: "bg-blue-50 dark:bg-blue-950",
  },

  // ─────────────────────────────────────────
  // Explorer Badges
  // ─────────────────────────────────────────

  {
    id: "welcome",
    title: "Welcome to ParaCode",
    description: "Log in to ParaCode for the first time",
    emoji: "🚀",
    category: "explorer",
    rarity: "common",
    trigger: { type: "first_login" },
    isSecret: false,
    colorClass: "bg-indigo-50 dark:bg-indigo-950",
  },
  {
    id: "creator",
    title: "Level Creator",
    description: "Build and save your very own custom level",
    emoji: "🏗️",
    category: "explorer",
    rarity: "uncommon",
    trigger: { type: "custom_level_created" },
    isSecret: false,
    colorClass: "bg-orange-50 dark:bg-orange-950",
  },
  {
    id: "voice-coder",
    title: "Voice Coder",
    description: "Add a block using a voice command",
    emoji: "🎤",
    category: "explorer",
    rarity: "uncommon",
    trigger: { type: "voice_command_used" },
    isSecret: false,
    colorClass: "bg-teal-50 dark:bg-teal-950",
  },

  // ─────────────────────────────────────────
  // Secret Badges
  // ─────────────────────────────────────────

  {
    id: "patient-coder",
    title: "Patient Coder",
    description: "Use the Wait block 5 times in a single program",
    emoji: "⏳",
    category: "special",
    rarity: "rare",
    trigger: { type: "block_used", blockKind: "wait" },
    isSecret: true,
    colorClass: "bg-stone-50 dark:bg-stone-950",
  },
  {
    id: "perfectionist",
    title: "Perfectionist",
    description: "Earn three stars on all 10 campaign levels",
    emoji: "👑",
    category: "special",
    rarity: "legendary",
    trigger: { type: "levels_complete_count", count: 10 },
    isSecret: true,
    colorClass: "bg-amber-50 dark:bg-amber-950",
  },
  {
    id: "night-owl",
    title: "Night Owl",
    description: "A secret badge for those who explore everything",
    emoji: "🦉",
    category: "special",
    rarity: "legendary",
    trigger: { type: "voice_command_used" },
    isSecret: true,
    colorClass: "bg-indigo-50 dark:bg-indigo-950",
  },
];

// ─────────────────────────────────────────────
// Badge Lookup Helpers
// ─────────────────────────────────────────────

/**
 * Returns a badge definition by its unique ID.
 *
 * @param id - Badge ID e.g. "first-steps"
 * @returns The matching Badge or undefined if not found
 */
export function getBadgeById(id: string): Badge | undefined {
  return BADGES.find((badge) => badge.id === id);
}

/**
 * Returns all badges in a given category.
 *
 * @param category - The badge category to filter by
 * @returns Array of badges in that category
 */
export function getBadgesByCategory(
  category: Badge["category"],
): Badge[] {
  return BADGES.filter((badge) => badge.category === category);
}

/**
 * Returns all non-secret badges.
 * Used in the badges modal to show the full collection.
 *
 * @returns Array of visible badge definitions
 */
export function getVisibleBadges(): Badge[] {
  return BADGES.filter((badge) => !badge.isSecret);
}

/**
 * Returns the total badge count broken down by secret and visible.
 */
export function getBadgeCounts(): {
  total: number;
  visible: number;
  secret: number;
} {
  const secret = BADGES.filter((b) => b.isSecret).length;
  return {
    total: BADGES.length,
    visible: BADGES.length - secret,
    secret,
  };
}

/**
 * Total number of badges defined in the system.
 */
export const TOTAL_BADGES = BADGES.length;