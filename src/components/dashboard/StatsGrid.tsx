"use client";

/**
 * @fileoverview Stats grid for the dashboard
 *
 * Four stat cards showing key user metrics with icons and colours.
 */

import { motion } from "framer-motion";
import {
  BookOpen,
  Star,
  Trophy,
  Blocks,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsGridProps {
  levelsCompleted: number;
  totalLevels: number;
  totalStars: number;
  maxStars: number;
  badgesEarned: number;
  totalBadges: number;
  totalBlocks: number;
}

/**
 * Grid of key stat cards.
 */
export function StatsGrid({
  levelsCompleted,
  totalLevels,
  totalStars,
  maxStars,
  badgesEarned,
  totalBadges,
  totalBlocks,
}: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        icon={BookOpen}
        label="Levels"
        value={levelsCompleted}
        max={totalLevels}
        colour="blue"
        delay={0}
      />
      <StatCard
        icon={Star}
        label="Stars"
        value={totalStars}
        max={maxStars}
        colour="amber"
        delay={0.1}
      />
      <StatCard
        icon={Trophy}
        label="Badges"
        value={badgesEarned}
        max={totalBadges}
        colour="purple"
        delay={0.2}
      />
      <StatCard
        icon={Blocks}
        label="Blocks used"
        value={totalBlocks}
        colour="emerald"
        delay={0.3}
      />
    </div>
  );
}

// ─────────────────────────────────────────────
// Stat Card
// ─────────────────────────────────────────────

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  max?: number;
  colour: "blue" | "amber" | "purple" | "emerald";
  delay: number;
}

function StatCard({ icon: Icon, label, value, max, colour, delay }: StatCardProps) {
  const colourClasses = {
    blue: {
      bg: "bg-blue-100 dark:bg-blue-950",
      text: "text-blue-600 dark:text-blue-400",
      ring: "ring-blue-200 dark:ring-blue-900",
    },
    amber: {
      bg: "bg-amber-100 dark:bg-amber-950",
      text: "text-amber-600 dark:text-amber-400",
      ring: "ring-amber-200 dark:ring-amber-900",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-950",
      text: "text-purple-600 dark:text-purple-400",
      ring: "ring-purple-200 dark:ring-purple-900",
    },
    emerald: {
      bg: "bg-emerald-100 dark:bg-emerald-950",
      text: "text-emerald-600 dark:text-emerald-400",
      ring: "ring-emerald-200 dark:ring-emerald-900",
    },
  };

  const c = colourClasses[colour];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="border-slate-200 dark:border-slate-800 hover:shadow-md transition-shadow">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div
              className={cn(
                "flex items-center justify-center h-10 w-10 rounded-xl ring-1",
                c.bg,
                c.ring,
              )}
            >
              <Icon className={cn("h-5 w-5", c.text)} />
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {label}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {value}
            </span>
            {max !== undefined && (
              <span className="text-sm text-slate-500 dark:text-slate-400">
                / {max}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}