/**
 * @fileoverview Robot costume definitions
 *
 * All unlockable robot skins/costumes. Each has an unlock condition
 * based on levels completed. Rarer costumes require more progress.
 */

export type CostumeId =
  | "default"
  | "explorer"
  | "wizard"
  | "astronaut"
  | "pirate"
  | "superhero"
  | "ninja"
  | "chef"
  | "king";

export type CostumeRarity = "common" | "rare" | "epic" | "legendary";

export interface Costume {
  id: CostumeId;
  name: string;
  emoji: string;
  description: string;
  colour: string;
  unlockLevels: number;
  rarity: CostumeRarity;
}

/**
 * All available costumes in order of unlock progression.
 */
export const COSTUMES: Costume[] = [
  {
    id: "default",
    name: "Classic Robo",
    emoji: "🤖",
    description: "The original friendly robot",
    colour: "#6366f1",
    unlockLevels: 0,
    rarity: "common",
  },
  {
    id: "explorer",
    name: "Explorer Robo",
    emoji: "🧭",
    description: "Ready for any adventure",
    colour: "#10b981",
    unlockLevels: 1,
    rarity: "common",
  },
  {
    id: "wizard",
    name: "Wizard Robo",
    emoji: "🧙",
    description: "Master of magical code",
    colour: "#8b5cf6",
    unlockLevels: 3,
    rarity: "rare",
  },
  {
    id: "astronaut",
    name: "Astro Robo",
    emoji: "👨‍🚀",
    description: "From the stars, for the stars",
    colour: "#3b82f6",
    unlockLevels: 5,
    rarity: "rare",
  },
  {
    id: "pirate",
    name: "Pirate Robo",
    emoji: "🏴‍☠️",
    description: "Yarr! Code the seven seas!",
    colour: "#78350f",
    unlockLevels: 7,
    rarity: "epic",
  },
  {
    id: "superhero",
    name: "Super Robo",
    emoji: "🦸",
    description: "Saves kingdoms with code",
    colour: "#ef4444",
    unlockLevels: 8,
    rarity: "epic",
  },
  {
    id: "ninja",
    name: "Ninja Robo",
    emoji: "🥷",
    description: "Silent and efficient coder",
    colour: "#1e293b",
    unlockLevels: 9,
    rarity: "epic",
  },
  {
    id: "chef",
    name: "Chef Robo",
    emoji: "👨‍🍳",
    description: "Cooking up delicious code",
    colour: "#f59e0b",
    unlockLevels: 10,
    rarity: "legendary",
  },
  {
    id: "king",
    name: "King Robo",
    emoji: "👑",
    description: "Ruler of the Star Kingdom",
    colour: "#fbbf24",
    unlockLevels: 10,
    rarity: "legendary",
  },
];

/**
 * Get costume by ID.
 */
export function getCostume(id: CostumeId): Costume | undefined {
  return COSTUMES.find((c) => c.id === id);
}

/**
 * Check if costume is unlocked based on level count.
 */
export function isCostumeUnlocked(
  costume: Costume,
  levelsCompleted: number,
): boolean {
  return levelsCompleted >= costume.unlockLevels;
}