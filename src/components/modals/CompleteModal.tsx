"use client";

/**
 * @fileoverview Level complete celebration modal
 *
 * Enhanced with bigger celebration, better animations,
 * and more satisfying feedback for children.
 */

import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight, RotateCcw, Trophy, Sparkles } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useLevelStore } from "@/store/useLevelStore";
import { getNextLevel } from "@/data/levels";
import { LEVEL_MESSAGES } from "@/constants/messages";
import { cn } from "@/lib/utils";

/**
 * Enhanced celebration modal shown on level completion.
 */
export function CompleteModal() {
  const isOpen = useUIStore((s) => s.openModal === "complete");
  const closeModal = useUIStore((s) => s.closeModal);
  const openModalById = useUIStore((s) => s.openModalById);
  const stars = useUIStore((s) => s.completeStars);
  const isNewBest = useUIStore((s) => s.completeIsNewBest);

  const activeLevel = useWorkspaceStore((s) => s.activeLevel);
  const resetRobot = useWorkspaceStore((s) => s.resetRobot);
  const setActiveLevel = useWorkspaceStore((s) => s.setActiveLevel);
  const clearWorkspace = useWorkspaceStore((s) => s.clearWorkspace);
  const setActiveLevelId = useLevelStore((s) => s.setActiveLevelId);

  const nextLevel = getNextLevel(activeLevel.id);
  const isPerfect = stars === 3;

  function handleReplay(): void {
    resetRobot();
    closeModal();
  }

  function handleNextLevel(): void {
    if (!nextLevel) {
      closeModal();
      openModalById("levels");
      return;
    }
    setActiveLevelId(nextLevel.id);
    setActiveLevel(nextLevel);
    clearWorkspace();
    closeModal();
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-0">
        <DialogTitle className="sr-only">Level Complete</DialogTitle>

        {/* Celebration header with enhanced gradient */}
        <div className="relative bg-gradient-to-br from-amber-400 via-orange-500 to-pink-600 dark:from-amber-500 dark:via-orange-600 dark:to-pink-700 p-8 text-center overflow-hidden">
          {/* Enhanced confetti effect */}
          <ConfettiEffect isPerfect={isPerfect} />

          {/* Sparkles background */}
          <SparklesBackground />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                duration: 0.8,
                bounce: 0.5,
              }}
              className="inline-block mb-3"
            >
              <div className="relative">
                <Trophy className="h-20 w-20 text-white drop-shadow-2xl" />
                {isPerfect && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Sparkles className="h-24 w-24 text-yellow-200 opacity-50" />
                  </motion.div>
                )}
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="text-4xl font-extrabold text-white drop-shadow-lg tracking-tight"
            >
              {isPerfect ? "PERFECT! 🎉" : "LEVEL COMPLETE!"}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/95 mt-2 font-semibold text-lg"
            >
              {activeLevel.title}
            </motion.p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 bg-white dark:bg-slate-900">
          {/* Big animated stars */}
          <div className="flex justify-center gap-4">
            {[1, 2, 3].map((n) => (
              <motion.div
                key={n}
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{
                  scale: 1,
                  rotate: 0,
                  opacity: 1,
                }}
                transition={{
                  delay: 0.6 + n * 0.25,
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                }}
              >
                <div className="relative">
                  <Star
                    className={cn(
                      "h-16 w-16 transition-colors drop-shadow-lg",
                      n <= stars
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-200 dark:fill-slate-800 text-slate-300 dark:text-slate-700",
                    )}
                  />
                  {n <= stars && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 0] }}
                      transition={{
                        delay: 0.6 + n * 0.25 + 0.3,
                        duration: 0.8,
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="h-16 w-16 rounded-full bg-yellow-300 opacity-40 blur-md" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message */}
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              {LEVEL_MESSAGES.STARS_EARNED(stars)}
            </motion.p>
            {isNewBest && (
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7, type: "spring" }}
                className="text-sm text-emerald-600 dark:text-emerald-400 mt-2 font-bold"
              >
                🏆 {LEVEL_MESSAGES.NEW_BEST}
              </motion.p>
            )}
          </div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="flex flex-col gap-3 pt-2"
          >
            {nextLevel ? (
              <Button
                onClick={handleNextLevel}
                size="lg"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-base font-semibold shadow-lg"
              >
                Next Level: {nextLevel.title}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleNextLevel}
                size="lg"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-base font-semibold shadow-lg"
              >
                <Trophy className="h-4 w-4 mr-2" />
                View All Levels
              </Button>
            )}
            <Button
              onClick={handleReplay}
              variant="outline"
              className="w-full"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Replay Level
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────
// Enhanced Confetti Animation
// ─────────────────────────────────────────────

function ConfettiEffect({ isPerfect }: { isPerfect: boolean }) {
  const colors = isPerfect
    ? [
        "#ef4444",
        "#f97316",
        "#eab308",
        "#22c55e",
        "#3b82f6",
        "#a855f7",
        "#ec4899",
        "#fbbf24",
      ]
    : ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6"];
  const pieces = Array.from({ length: isPerfect ? 30 : 20 }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map((i) => {
        const color = colors[i % colors.length];
        const left = Math.random() * 100;
        const delay = Math.random() * 0.8;
        const duration = 1.8 + Math.random() * 1.2;
        const size = Math.random() * 4 + 4;
        return (
          <motion.div
            key={i}
            className="absolute rounded"
            style={{
              backgroundColor: color,
              left: `${left}%`,
              top: "-20px",
              width: `${size}px`,
              height: `${size}px`,
            }}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{
              y: 320,
              opacity: 0,
              rotate: Math.random() > 0.5 ? 720 : -720,
              x: (Math.random() - 0.5) * 200,
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          />
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// Sparkles Background
// ─────────────────────────────────────────────

function SparklesBackground() {
  const sparkles = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((i) => (
        <motion.div
          key={i}
          className="absolute text-white/40 text-2xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2 + Math.random(),
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
}