"use client";

/**
 * @fileoverview Streak badge component
 *
 * Displays the user's current daily play streak with a flame emoji.
 * Shows in the header for users with an active streak.
 */

import { motion } from "framer-motion";
import { useEffect } from "react";
import { useStreakStore } from "@/store/useStreakStore";
import { cn } from "@/lib/utils";

interface StreakBadgeProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Compact streak counter with flame animation.
 */
export function StreakBadge({ className, showLabel = false }: StreakBadgeProps) {
  const currentStreak = useStreakStore((s) => s.currentStreak);
  const isHydrated = useStreakStore((s) => s.isHydrated);
  const hydrateFromStorage = useStreakStore((s) => s.hydrateFromStorage);

  useEffect(() => {
    if (!isHydrated) hydrateFromStorage();
  }, [isHydrated, hydrateFromStorage]);

  // Don't render if no streak
  if (currentStreak === 0) return null;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full",
        "bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950",
        "border border-orange-300 dark:border-orange-800",
        "text-orange-700 dark:text-orange-300 font-bold text-sm",
        className,
      )}
      title={`${currentStreak} day streak! Keep it up!`}
    >
      <motion.span
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatDelay: 2,
        }}
        className="text-base"
      >
        🔥
      </motion.span>
      <span>{currentStreak}</span>
      {showLabel && (
        <span className="text-xs font-medium opacity-80">day streak</span>
      )}
    </motion.div>
  );
}