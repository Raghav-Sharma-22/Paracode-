"use client";

/**
 * @fileoverview Server sync hook for ParaCode
 *
 * Automatically syncs local progress/badges to the server for logged-in users.
 * On login, hydrates local stores from server data.
 */

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useLevelStore } from "@/store/useLevelStore";
import { useBadgeStore } from "@/store/useBadgeStore";
import type { AllLevelProgress, EarnedBadge } from "@/types";

interface UseServerSync {
  syncProgress: (
    levelId: string,
    completed: boolean,
    stars: number,
    bestBlockCount: number | null,
  ) => Promise<void>;
  syncBadge: (badgeId: string) => Promise<void>;
  syncStats: (updates: {
    totalTime?: number;
    totalBlocks?: number;
    usedRepeat?: boolean;
    usedNote?: boolean;
    usedColor?: boolean;
    usedVoice?: boolean;
  }) => Promise<void>;
}

/**
 * Automatic server sync for authenticated users.
 *
 * Call this once in a top-level component (e.g. play page).
 * It hydrates on mount and returns imperative sync functions.
 */
export function useServerSync(): UseServerSync {
  const { data: session, status } = useSession();
  const hasHydratedRef = useRef(false);

  const setProgressFromServer = useLevelStore((s) => s.setProgressFromServer);
  const setBadgesFromServer = useBadgeStore((s) => s.setBadgesFromServer);

  const isAuthenticated = status === "authenticated" && !!session?.user?.id;

  // Hydrate stores from server on first load
  useEffect(() => {
    if (!isAuthenticated || hasHydratedRef.current) return;
    hasHydratedRef.current = true;

    (async () => {
      try {
        // Fetch progress
        const progressRes = await fetch("/api/progress");
        if (progressRes.ok) {
          const data = (await progressRes.json()) as {
            progress: AllLevelProgress;
          };
          setProgressFromServer(data.progress);
        }

        // Fetch badges
        const badgesRes = await fetch("/api/badges");
        if (badgesRes.ok) {
          const data = (await badgesRes.json()) as {
            badges: EarnedBadge[];
          };
          setBadgesFromServer(data.badges);
        }
      } catch (error) {
        console.warn("Server sync hydration failed:", error);
      }
    })();
  }, [isAuthenticated, setProgressFromServer, setBadgesFromServer]);

  /**
   * Save level progress to the server.
   */
  async function syncProgress(
    levelId: string,
    completed: boolean,
    stars: number,
    bestBlockCount: number | null,
  ): Promise<void> {
    if (!isAuthenticated) return;

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ levelId, completed, stars, bestBlockCount }),
      });

      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error ?? "Could not save progress");
      }
    } catch (error) {
      console.warn("syncProgress failed:", error);
    }
  }

  /**
   * Award a badge to the server.
   */
  async function syncBadge(badgeId: string): Promise<void> {
    if (!isAuthenticated) return;

    try {
      const res = await fetch("/api/badges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ badgeId }),
      });

      if (!res.ok) {
        console.warn("Badge sync failed");
      }
    } catch (error) {
      console.warn("syncBadge failed:", error);
    }
  }

  /**
   * Update stats on the server.
   */
  async function syncStats(updates: {
    totalTime?: number;
    totalBlocks?: number;
    usedRepeat?: boolean;
    usedNote?: boolean;
    usedColor?: boolean;
    usedVoice?: boolean;
  }): Promise<void> {
    if (!isAuthenticated) return;

    try {
      const res = await fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        console.warn("Stats sync failed");
      }
    } catch (error) {
      console.warn("syncStats failed:", error);
    }
  }

  return { syncProgress, syncBadge, syncStats };
}