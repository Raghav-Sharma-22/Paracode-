"use client";

/**
 * @fileoverview Levels selection modal for ParaCode
 *
 * Shows all campaign levels with progress indicators, star ratings,
 * full concept descriptions, and lock states.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Lock, Star, CheckCircle2 } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useLevelStore } from "@/store/useLevelStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { LEVELS, getUnlockedLevels } from "@/data/levels";
import type { Level, LevelDifficulty } from "@/types";
import { cn } from "@/lib/utils";

export function LevelsModal() {
  const isOpen = useUIStore((s) => s.openModal === "levels");
  const closeModal = useUIStore((s) => s.closeModal);
  const setActiveLevelId = useLevelStore((s) => s.setActiveLevelId);
  const getLevelProgress = useLevelStore((s) => s.getLevelProgress);
  const getCompletedLevelIds = useLevelStore((s) => s.getCompletedLevelIds);
  const setActiveLevel = useWorkspaceStore((s) => s.setActiveLevel);

  const completedIds = getCompletedLevelIds();
  const unlockedLevels = getUnlockedLevels(completedIds);
  const unlockedIds = new Set(unlockedLevels.map((l) => l.id));

  function handleSelectLevel(level: Level): void {
    if (!unlockedIds.has(level.id)) return;
    setActiveLevelId(level.id);
    setActiveLevel(level);
    closeModal();
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[85vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl shrink-0">🎯</span>
            Choose Your Adventure
          </DialogTitle>
          <DialogDescription>
            {completedIds.size} of {LEVELS.length} levels completed
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[68vh] px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 pb-8">
            {LEVELS.map((level) => {
              const progress = getLevelProgress(level.id);
              const isUnlocked = unlockedIds.has(level.id);
              const isCompleted = progress?.completed ?? false;
              const stars = progress?.stars ?? 0;

              return (
                <LevelCard
                  key={level.id}
                  level={level}
                  isUnlocked={isUnlocked}
                  isCompleted={isCompleted}
                  stars={stars}
                  onSelect={() => handleSelectLevel(level)}
                />
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

interface LevelCardProps {
  level: Level;
  isUnlocked: boolean;
  isCompleted: boolean;
  stars: number;
  onSelect: () => void;
}

function LevelCard({ level, isUnlocked, isCompleted, stars, onSelect }: LevelCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!isUnlocked}
      className={cn(
        "relative p-5 rounded-xl text-left transition-all flex flex-col justify-between h-full min-h-[190px]",
        "border-2",
        isUnlocked
          ? "border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-400 hover:shadow-md bg-white dark:bg-slate-900 cursor-pointer"
          : "border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 cursor-not-allowed opacity-70",
      )}
    >
      <div>
        {!isUnlocked && (
          <div className="absolute top-3.5 right-3.5 flex items-center justify-center h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-800 z-10">
            <Lock className="h-3.5 w-3.5 text-slate-500" />
          </div>
        )}
        {isCompleted && (
          <div className="absolute top-3.5 right-3.5 flex items-center justify-center h-7 w-7 rounded-full bg-emerald-100 dark:bg-emerald-900/80 z-10">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
        )}
        <div className="flex items-center gap-2 mb-2 pr-8">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Level {level.number}
          </span>
          <DifficultyBadge difficulty={level.difficulty} />
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 leading-snug pr-6">
          {level.title}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
          {level.description}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={cn(
                  "h-4 w-4",
                  n <= stars
                    ? "fill-amber-400 text-amber-400"
                    : "fill-none text-slate-300 dark:text-slate-700",
                )}
              />
            ))}
          </div>
          {isCompleted && (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {stars}/3 Stars
            </span>
          )}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 italic leading-normal">
          💡 {level.conceptTaught}
        </div>
      </div>
    </button>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: LevelDifficulty }) {
  const styles: Record<LevelDifficulty, string> = {
    beginner: "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300",
    easy: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
    medium: "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
    hard: "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300",
  };

  return (
    <span
      className={cn(
        "text-[11px] px-2 py-0.5 rounded-full font-semibold capitalize tracking-wide",
        styles[difficulty],
      )}
    >
      {difficulty}
    </span>
  );
}