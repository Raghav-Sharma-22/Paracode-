/**
 * @fileoverview Badge state store for ParaCode
 *
 * Tracks which badges the player has earned, when they earned them,
 * and whether the "earned" celebration has been shown yet.
 *
 * Badges are checked after each level completion in the execution engine.
 */

import { create } from "zustand";
import type { EarnedBadge } from "@/types";

// ─────────────────────────────────────────────
// Store State Shape
// ─────────────────────────────────────────────

interface BadgeState {
  /** Map of badge ID → EarnedBadge record */
  earned: Record<string, EarnedBadge>;

  /** Badges earned in the current session, awaiting celebration animation */
  pendingBadges: EarnedBadge[];

  /** Whether badges have been hydrated from server/storage yet */
  isHydrated: boolean;

  // Actions
  awardBadge: (badge: EarnedBadge) => void;
  awardBadges: (badges: EarnedBadge[]) => void;
  markBadgeSeen: (badgeId: string) => void;
  clearPendingBadges: () => void;
  resetBadges: () => void;
  setBadgesFromServer: (badges: EarnedBadge[]) => void;

  // Getters
  hasBadge: (badgeId: string) => boolean;
  getEarnedCount: () => number;
  getEarnedBadgeIds: () => Set<string>;
  hasPendingBadges: () => boolean;
}

// ─────────────────────────────────────────────
// Zustand Store
// ─────────────────────────────────────────────

/**
 * Badge state store — tracks earned badges and pending celebrations.
 */
export const useBadgeStore = create<BadgeState>((set, get) => ({
  // ─── Initial State ────────────────────────
  earned: {},
  pendingBadges: [],
  isHydrated: false,

  // ─── Actions ──────────────────────────────

  /**
   * Awards a single badge. Adds it to pending for celebration animation.
   * Ignores duplicates — already-earned badges are not re-awarded.
   */
  awardBadge: (badge) => {
    if (get().earned[badge.badgeId]) return;

    set((state) => ({
      earned: { ...state.earned, [badge.badgeId]: badge },
      pendingBadges: [...state.pendingBadges, badge],
    }));
  },

  /**
   * Awards multiple badges at once. Used after level completion
   * when several badge conditions may be met simultaneously.
   */
  awardBadges: (badges) => {
    const currentEarned = get().earned;
    const newBadges = badges.filter((b) => !currentEarned[b.badgeId]);

    if (newBadges.length === 0) return;

    const newEarnedMap = { ...currentEarned };
    for (const badge of newBadges) {
      newEarnedMap[badge.badgeId] = badge;
    }

    set((state) => ({
      earned: newEarnedMap,
      pendingBadges: [...state.pendingBadges, ...newBadges],
    }));
  },

  /**
   * Marks a badge as seen — removes the pending flag.
   * Called after the celebration animation completes.
   */
  markBadgeSeen: (badgeId) => {
    set((state) => {
      const existing = state.earned[badgeId];
      if (!existing) return state;

      return {
        earned: {
          ...state.earned,
          [badgeId]: { ...existing, seen: true },
        },
      };
    });
  },

  /**
   * Clears all pending badges — called after the queue has been shown.
   */
  clearPendingBadges: () => set({ pendingBadges: [] }),

  /**
   * Clears all earned badges. Used in settings "reset" option.
   */
  resetBadges: () => set({ earned: {}, pendingBadges: [] }),

  /**
   * Replaces local badges with server data.
   * Called after successful login.
   */
  setBadgesFromServer: (badges) => {
    const earnedMap: Record<string, EarnedBadge> = {};
    for (const badge of badges) {
      earnedMap[badge.badgeId] = badge;
    }
    set({ earned: earnedMap, pendingBadges: [], isHydrated: true });
  },

  // ─── Getters ──────────────────────────────

  hasBadge: (badgeId) => badgeId in get().earned,

  getEarnedCount: () => Object.keys(get().earned).length,

  getEarnedBadgeIds: () => new Set(Object.keys(get().earned)),

  hasPendingBadges: () => get().pendingBadges.length > 0,
}));