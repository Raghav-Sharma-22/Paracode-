"use client";

/**
 * @fileoverview Dashboard data hook for ParaCode
 *
 * Fetches and aggregates data from the workspace, level, and badge stores.
 * Also pulls the user's total stats from the API.
 */

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useLevelStore } from "@/store/useLevelStore";
import { useBadgeStore } from "@/store/useBadgeStore";
import { LEVELS, TOTAL_LEVELS } from "@/data/levels";
import { TOTAL_BADGES } from "@/data/badges";

interface UserStatsFromAPI {
  totalTime: number;
  totalBlocks: number;
  usedRepeat: boolean;
  usedNote: boolean;
  usedColor: boolean;
  usedVoice: boolean;
}

interface UserProfile {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  joinedAt: string;
  stats: UserStatsFromAPI | null;
  counts: {
    levelsCompleted: number;
    totalStars: number;
    badgesEarned: number;
    customLevels: number;
  };
}

interface DashboardData {
  // User profile
  profile: UserProfile | null;
  isLoading: boolean;

  // Aggregated stats
  levelsCompleted: number;
  totalLevels: number;
  completionPercent: number;
  totalStars: number;
  maxStars: number;
  badgesEarned: number;
  totalBadges: number;

  // Progress details
  nextLevel: (typeof LEVELS)[number] | null;
  recentlyCompletedLevels: Array<{
    levelId: string;
    stars: number;
    completedAt: string | null;
    title: string;
  }>;
}

/**
 * Fetches and aggregates all dashboard data.
 */
export function useDashboardData(): DashboardData {
  const { data: session, status } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const progress = useLevelStore((s) => s.progress);
  const getCompletedCount = useLevelStore((s) => s.getCompletedCount);
  const getTotalStars = useLevelStore((s) => s.getTotalStars);
  const getEarnedCount = useBadgeStore((s) => s.getEarnedCount);

  // Fetch user profile from server
  useEffect(() => {
    if (status !== "authenticated" || !session?.user?.id) {
      setIsLoading(false);
      return;
    }

    let mounted = true;

    (async () => {
      try {
        const res = await fetch("/api/user");
        if (!res.ok) {
          setIsLoading(false);
          return;
        }
        const data = (await res.json()) as { user: UserProfile };
        if (mounted) {
          setProfile(data.user);
        }
      } catch (error) {
        console.warn("Failed to fetch profile:", error);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [status, session?.user?.id]);

  // Compute aggregates from local store (fastest source of truth)
  const levelsCompleted = getCompletedCount();
  const totalStars = getTotalStars();
  const badgesEarned = getEarnedCount();

  const completionPercent =
    TOTAL_LEVELS > 0 ? Math.round((levelsCompleted / TOTAL_LEVELS) * 100) : 0;

  // Find next uncompleted level
  const nextLevel =
    LEVELS.find((level) => {
      const p = progress[level.id];
      return !p?.completed;
    }) ?? null;

  // Recent completions (last 5, sorted by completedAt desc)
  const recentlyCompletedLevels = Object.values(progress)
    .filter((p) => p.completed && p.completedAt)
    .sort((a, b) => {
      const timeA = a.completedAt ? new Date(a.completedAt).getTime() : 0;
      const timeB = b.completedAt ? new Date(b.completedAt).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, 5)
    .map((p) => {
      const level = LEVELS.find((l) => l.id === p.levelId);
      return {
        levelId: p.levelId,
        stars: p.stars,
        completedAt: p.completedAt,
        title: level?.title ?? "Unknown Level",
      };
    });

  return {
    profile,
    isLoading,
    levelsCompleted,
    totalLevels: TOTAL_LEVELS,
    completionPercent,
    totalStars,
    maxStars: TOTAL_LEVELS * 3,
    badgesEarned,
    totalBadges: TOTAL_BADGES,
    nextLevel,
    recentlyCompletedLevels,
  };
}