"use client";

/**
 * @fileoverview Level progress list for the dashboard
 *
 * Compact list showing recent level completions with stars.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/useUIStore";
import { useLevelStore } from "@/store/useLevelStore";
import { cn, formatDate } from "@/lib/utils";

interface LevelProgressListProps {
  recentlyCompletedLevels: Array<{
    levelId: string;
    stars: number;
    completedAt: string | null;
    title: string;
  }>;
}

/**
 * Card showing recently completed levels.
 */
export function LevelProgressList({
  recentlyCompletedLevels,
}: LevelProgressListProps) {
  const openModalById = useUIStore((s) => s.openModalById);
  const setActiveLevelId = useLevelStore((s) => s.setActiveLevelId);

  function handleReplayLevel(levelId: string): void {
    setActiveLevelId(levelId);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2 text-lg">
          <MapPin className="h-5 w-5 text-emerald-500" />
          Recent Adventures
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => openModalById("levels")}
          className="text-xs"
        >
          All levels
          <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </CardHeader>
      <CardContent>
        {recentlyCompletedLevels.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-10 w-10 mx-auto text-slate-300 dark:text-slate-700 mb-2" />
            <p>Complete your first level to see your progress here!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recentlyCompletedLevels.map((level, i) => (
              <motion.div
                key={level.levelId}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: i * 0.05 }}
              >
                <Link
                  href="/play"
                  onClick={() => handleReplayLevel(level.levelId)}
                  className="block p-3 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {level.title}
                        </span>
                      </div>
                      {level.completedAt && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Completed {formatDate(level.completedAt)}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-0.5 flex-shrink-0">
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={cn(
                            "h-4 w-4",
                            n <= level.stars
                              ? "fill-amber-400 text-amber-400"
                              : "fill-slate-200 dark:fill-slate-800 text-slate-200 dark:text-slate-800",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}