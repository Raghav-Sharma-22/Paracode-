/**
 * @fileoverview Badge type definitions for ParaCode
 *
 * Badges are awards given to players for reaching milestones,
 * completing levels, or demonstrating specific skills.
 * They appear in the badges modal and on the dashboard.
 */

// ─────────────────────────────────────────────
// Badge Category
// ─────────────────────────────────────────────

/**
 * Categories organise badges in the badges modal.
 */
export type BadgeCategory =
  | "milestone" // Completing a number of levels
  | "skill" // Demonstrating a specific coding skill
  | "efficiency" // Completing levels with few blocks
  | "explorer" // Finding hidden features or secrets
  | "streak" // Consistency rewards
  | "special"; // Event or Easter egg badges

// ─────────────────────────────────────────────
// Badge Trigger Conditions
// ─────────────────────────────────────────────

/**
 * The condition that must be met for a badge to be awarded.
 *
 * @remarks
 * Conditions are evaluated after each level completion
 * in the badge checking logic in src/lib/execution.ts.
 */
export type BadgeTrigger =
  | { type: "level_complete"; levelId: string }
  | { type: "levels_complete_count"; count: number }
  | { type: "all_stars"; levelId: string }
  | { type: "block_used"; blockKind: string }
  | { type: "block_count_under"; maxBlocks: number }
  | { type: "no_mistakes"; levelId: string }
  | { type: "first_login" }
  | { type: "custom_level_created" }
  | { type: "voice_command_used" };

// ─────────────────────────────────────────────
// Badge Rarity
// ─────────────────────────────────────────────

/**
 * Visual rarity tier shown as a coloured border on the badge card.
 */
export type BadgeRarity = "common" | "uncommon" | "rare" | "legendary";

// ─────────────────────────────────────────────
// Main Badge Definition
// ─────────────────────────────────────────────

/**
 * A badge definition as declared in src/data/badges.ts.
 *
 * @example
 * ```ts
 * const badge: Badge = {
 *   id: "first-steps",
 *   title: "First Steps",
 *   description: "Complete your very first level",
 *   emoji: "👣",
 *   category: "milestone",
 *   rarity: "common",
 *   trigger: { type: "level_complete", levelId: "level-1" },
 *   isSecret: false,
 * };
 * ```
 */
export interface Badge {
  /** Unique badge identifier e.g. "first-steps" */
  id: string;

  /** Display title shown on the badge card */
  title: string;

  /** What the player did to earn this badge */
  description: string;

  /** Emoji representing the badge visually */
  emoji: string;

  /** Grouping category for modal organisation */
  category: BadgeCategory;

  /** Rarity tier affecting border colour */
  rarity: BadgeRarity;

  /** The condition that triggers this badge being awarded */
  trigger: BadgeTrigger;

  /**
   * Whether the badge is hidden until earned.
   * Secret badges show as "???" in the modal until unlocked.
   */
  isSecret: boolean;

  /**
   * Optional colour override for the badge background.
   * Defaults to the category colour if not set.
   */
  colorClass?: string;
}

// ─────────────────────────────────────────────
// Earned Badge State
// ─────────────────────────────────────────────

/**
 * A badge that has been earned by the player.
 * Stored in the UserBadge database table.
 */
export interface EarnedBadge {
  /** The badge definition ID */
  badgeId: string;

  /** ISO timestamp of when the badge was earned */
  earnedAt: string;

  /**
   * Whether the "badge earned" toast and animation
   * have been shown to the player yet.
   */
  seen: boolean;
}

/**
 * Full badge state combining the definition with earned status.
 * Used in the BadgesModal to render each badge card.
 */
export interface BadgeWithStatus extends Badge {
  earned: boolean;
  earnedAt: string | null;
  seen: boolean;
}