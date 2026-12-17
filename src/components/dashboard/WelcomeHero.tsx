"use client";

/**
 * @fileoverview Welcome hero card for the dashboard
 *
 * Displays user greeting, next level to play, and quick action button.
 */

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLevelStore } from "@/store/useLevelStore";
import type { Level } from "@/types";

interface WelcomeHeroProps {
  userName: string;
  nextLevel: Level | null;
  levelsCompleted: number;
}

/**
 * Hero section at the top of the dashboard.
 */
export function WelcomeHero({
  userName,
  nextLevel,
  levelsCompleted,
}: WelcomeHeroProps) {
  const setActiveLevelId = useLevelStore((s) => s.setActiveLevelId);
  const isAllComplete = !nextLevel;

  function handleContinue(): void {
    if (nextLevel) {
      setActiveLevelId(nextLevel.id);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 p-8 md:p-10 text-white shadow-xl"
    >
      {/* Decorative background */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            {levelsCompleted === 0 ? "Ready to start" : "Welcome back"}
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">
            Hello, {userName}! 👋
          </h1>

          {isAllComplete ? (
            <p className="text-indigo-100 text-lg">
              You've completed every campaign level — you're a coding champion! 🏆
            </p>
          ) : nextLevel ? (
            <p className="text-indigo-100 text-lg">
              Your next adventure awaits:{" "}
              <span className="font-semibold text-white">
                Level {nextLevel.number}: {nextLevel.title}
              </span>
            </p>
          ) : (
            <p className="text-indigo-100 text-lg">
              Time for your next coding adventure!
            </p>
          )}
        </div>

        <div className="flex-shrink-0">
          <Button
            asChild
            size="lg"
            onClick={handleContinue}
            className="bg-white hover:bg-slate-100 text-indigo-600 font-semibold shadow-lg"
          >
            <Link href="/play">
              {isAllComplete ? (
                <>
                  <Trophy className="mr-2 h-5 w-5" />
                  Play again
                </>
              ) : levelsCompleted === 0 ? (
                <>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Start your first level
                </>
              ) : (
                <>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Continue playing
                </>
              )}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}