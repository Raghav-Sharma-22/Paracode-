"use client";

/**
 * @fileoverview Recent badges showcase for the dashboard
 *
 * Displays the most recently earned badges as animated cards.
 */

import { motion } from "framer-motion";
import Link from "next/link";
import { Trophy, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBadgeStore } from "@/store/useBadgeStore";
import { useUIStore } from "@/store/useUIStore";
import { BADGES, getBadgeById } from "@/data/badges";
import { BADGE_RARITY_BORDER, BADGE_RARITY_TEXT } from "@/constants/colors";
import { cn, formatDate } from "@/lib/utils";

/**
 * Recent badges card for the dashboard.
 */
export function RecentBadges() {
  const earned = useBadgeStore((s) => s.earned);
  const openModalById = useUIStore((s) => s.openModalById);

  // Get earned badges sorted by earnedAt desc, take top 4
  const recentBadges = Object.values(earned)
    .sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime())
    .slice(0, 4)
    .map((e) => {
      const definition = getBadgeById(e.badgeId);
      return definition
        ? { ...definition, earnedAt: e.earnedAt }
        : null;
    })
    .filter((b): b is NonNullable<typeof b> => b !== null);

  const earnedCount = Object.keys(earned).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Trophy className="h-5 w-5 text-amber-500" />
          Recent Badges
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => openModalById("badges")}
          className="text-xs"
        >
          View all
          <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </CardHeader>
      <CardContent>
        {recentBadges.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-500 dark:text-slate-400">
            <Trophy className="h-10 w-10 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
            <p>Complete levels to earn your first badge!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {recentBadges.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={cn(
                  "p-3 rounded-xl border-2 text-center bg-white dark:bg-slate-900",
                  BADGE_RARITY_BORDER[badge.rarity],
                )}
              >
                <div className="text-3xl mb-1">{badge.emoji}</div>
                <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 min-h-[2rem]">
                  {badge.title}
                </h4>
                <p
                  className={cn(
                    "text-[10px] font-medium uppercase tracking-wider mt-1",
                    BADGE_RARITY_TEXT[badge.rarity],
                  )}
                >
                  {badge.rarity}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {earnedCount > 0 && (
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-4">
            {earnedCount} of {BADGES.length} badges earned
          </p>
        )}
      </CardContent>
    </Card>
  );
}