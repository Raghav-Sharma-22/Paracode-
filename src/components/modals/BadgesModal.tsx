"use client";

/**
 * @fileoverview Badges showcase modal for ParaCode
 *
 * Displays all 20 badges with earned status, rarity, and full description text.
 * Secret badges show as "???" until earned.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Lock, Trophy } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useBadgeStore } from "@/store/useBadgeStore";
import { BADGES } from "@/data/badges";
import {
  BADGE_RARITY_BORDER,
  BADGE_RARITY_TEXT,
  BADGE_RARITY_GLOW,
} from "@/constants/colors";
import { BADGE_MESSAGES } from "@/constants/messages";
import type { Badge } from "@/types";
import { cn, formatDate } from "@/lib/utils";

export function BadgesModal() {
  const isOpen = useUIStore((s) => s.openModal === "badges");
  const closeModal = useUIStore((s) => s.closeModal);
  const earned = useBadgeStore((s) => s.earned);
  const getEarnedCount = useBadgeStore((s) => s.getEarnedCount);

  const earnedCount = getEarnedCount();
  const totalBadges = BADGES.length;

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[85vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Trophy className="h-7 w-7 text-amber-500 shrink-0" />
            Your Badge Collection
          </DialogTitle>
          <DialogDescription>
            {earnedCount} of {totalBadges} badges earned
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[68vh] px-6 py-6">
          {earnedCount === 0 && (
            <div className="text-center py-8 text-sm text-slate-500 dark:text-slate-400">
              {BADGE_MESSAGES.NO_BADGES_YET}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-1 pb-8">
            {BADGES.map((badge) => {
              const earnedRecord = earned[badge.id];
              const isEarned = !!earnedRecord;

              return (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  isEarned={isEarned}
                  earnedAt={earnedRecord?.earnedAt ?? null}
                />
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

interface BadgeCardProps {
  badge: Badge;
  isEarned: boolean;
  earnedAt: string | null;
}

function BadgeCard({ badge, isEarned, earnedAt }: BadgeCardProps) {
  const showSecret = badge.isSecret && !isEarned;

  return (
    <div
      className={cn(
        "p-4 rounded-xl border-2 text-center transition-all flex flex-col justify-between h-full min-h-[200px]",
        isEarned
          ? `${BADGE_RARITY_BORDER[badge.rarity]} ${BADGE_RARITY_GLOW[badge.rarity]} bg-white dark:bg-slate-900`
          : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 opacity-70",
      )}
    >
      <div>
        <div
          className="text-4xl mb-3 flex items-center justify-center h-12"
          style={{ filter: isEarned ? "none" : "grayscale(1)" }}
        >
          {showSecret ? "❓" : badge.emoji}
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5 leading-snug">
          {showSecret ? BADGE_MESSAGES.SECRET_BADGE : badge.title}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
          {showSecret
            ? BADGE_MESSAGES.SECRET_BADGE_DESCRIPTION
            : badge.description}
        </p>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
        <span
          className={cn(
            "font-semibold uppercase tracking-wider",
            BADGE_RARITY_TEXT[badge.rarity],
          )}
        >
          {badge.rarity}
        </span>
        {isEarned ? (
          earnedAt && (
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {formatDate(earnedAt)}
            </span>
          )
        ) : (
          <span className="flex items-center gap-1 text-slate-400 font-medium">
            <Lock className="h-3 w-3 shrink-0 text-slate-400" />
            Locked
          </span>
        )}
      </div>
    </div>
  );
}