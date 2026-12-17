"use client";

/**
 * @fileoverview Progress overview card for the dashboard
 *
 * Shows completion percentage with animated progress bar
 * and a breakdown of star ratings across all levels.
 */

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressOverviewProps {
  levelsCompleted: number;
  totalLevels: number;
  completionPercent: number;
  totalStars: number;
  maxStars: number;
}

/**
 * Card showing overall campaign progress.
 */
export function ProgressOverview({
  levelsCompleted,
  totalLevels,
  completionPercent,
  totalStars,
  maxStars,
}: ProgressOverviewProps) {
  const starPercent = maxStars > 0 ? Math.round((totalStars / maxStars) * 100) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="text-2xl">📈</span>
          Your Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Level completion */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Levels completed
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {levelsCompleted} / {totalLevels}
            </span>
          </div>
          <Progress value={completionPercent} className="h-3" />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {completionPercent === 100
              ? "🎉 Campaign complete! Amazing work!"
              : completionPercent === 0
              ? "Start your first level to make progress"
              : `${completionPercent}% of the campaign complete`}
          </p>
        </div>

        {/* Star breakdown */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              Stars earned
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {totalStars} / {maxStars}
            </span>
          </div>

          {/* Star cluster visual */}
          <div className="flex items-center gap-1 flex-wrap">
            {Array.from({ length: totalLevels }).map((_, levelIdx) => (
              <div key={levelIdx} className="flex items-center gap-0.5">
                {[1, 2, 3].map((n) => {
                  const starIndex = levelIdx * 3 + n;
                  const isFilled = starIndex <= totalStars;
                  return (
                    <motion.div
                      key={n}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        duration: 0.2,
                        delay: starIndex * 0.02,
                      }}
                    >
                      <Star
                        className={cn(
                          "h-3 w-3",
                          isFilled
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 dark:fill-slate-800 text-slate-200 dark:text-slate-800",
                        )}
                      />
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {starPercent}% of all possible stars
          </p>
        </div>
      </CardContent>
    </Card>
  );
}