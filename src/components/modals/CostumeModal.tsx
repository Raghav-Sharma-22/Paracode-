"use client";

/**
 * @fileoverview Costume picker modal
 *
 * Shows all robot costumes with unlock status and full descriptions without text clipping.
 */

import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Lock, Check, Sparkles } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { useCostumeStore } from "@/store/useCostumeStore";
import { useLevelStore } from "@/store/useLevelStore";
import { COSTUMES, isCostumeUnlocked, type Costume } from "@/data/costumes";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const RARITY_COLOURS = {
  common: "border-slate-300 dark:border-slate-700",
  rare: "border-blue-400 dark:border-blue-600",
  epic: "border-purple-400 dark:border-purple-600",
  legendary: "border-amber-400 dark:border-amber-600",
};

const RARITY_TEXT = {
  common: "text-slate-500 dark:text-slate-400",
  rare: "text-blue-500 dark:text-blue-400",
  epic: "text-purple-500 dark:text-purple-400",
  legendary: "text-amber-500 dark:text-amber-400",
};

export function CostumeModal() {
  const isOpen = useUIStore((s) => s.openModal === "costume");
  const closeModal = useUIStore((s) => s.closeModal);

  const selectedCostume = useCostumeStore((s) => s.selectedCostume);
  const setCostume = useCostumeStore((s) => s.setCostume);
  const getCompletedCount = useLevelStore((s) => s.getCompletedCount);
  const completedCount = getCompletedCount();

  function handleSelect(costume: Costume): void {
    if (!isCostumeUnlocked(costume, completedCount)) {
      toast.info(
        `🔒 Complete ${costume.unlockLevels} level${costume.unlockLevels === 1 ? "" : "s"} to unlock this costume!`,
      );
      return;
    }
    setCostume(costume.id);
    toast.success(`✨ Now wearing: ${costume.name}!`);
  }

  const unlockedCount = COSTUMES.filter((c) =>
    isCostumeUnlocked(c, completedCount),
  ).length;

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-4xl max-h-[85vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-7 w-7 text-purple-500 shrink-0" />
            Robot Costumes
          </DialogTitle>
          <DialogDescription>
            {unlockedCount} of {COSTUMES.length} costumes unlocked — complete more levels to unlock the rest!
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[68vh] px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-1 pb-8">
            {COSTUMES.map((costume, index) => {
              const unlocked = isCostumeUnlocked(costume, completedCount);
              const selected = selectedCostume === costume.id;

              return (
                <motion.button
                  key={costume.id}
                  type="button"
                  onClick={() => handleSelect(costume)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className={cn(
                    "relative p-4 rounded-xl border-2 text-center transition-all flex flex-col justify-between h-full min-h-[220px]",
                    "hover:shadow-md hover:-translate-y-0.5",
                    RARITY_COLOURS[costume.rarity],
                    selected &&
                      "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900",
                    !unlocked && "opacity-75 cursor-not-allowed",
                    unlocked
                      ? "bg-white dark:bg-slate-900"
                      : "bg-slate-50 dark:bg-slate-950",
                  )}
                >
                  {selected && (
                    <div className="absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-indigo-500 flex items-center justify-center z-10">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}

                  {!unlocked && !selected && (
                    <div className="absolute top-2.5 right-2.5 h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center z-10">
                      <Lock className="h-3.5 w-3.5 text-slate-500" />
                    </div>
                  )}

                  <div>
                    <div
                      className="text-4xl mb-3 flex items-center justify-center h-12"
                      style={{ filter: unlocked ? "none" : "grayscale(1)" }}
                    >
                      {costume.emoji}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1 leading-snug">
                      {costume.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
                      {costume.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <p
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider",
                        RARITY_TEXT[costume.rarity],
                      )}
                    >
                      {costume.rarity}
                    </p>
                    {!unlocked && (
                      <p className="text-[11px] text-slate-500 font-medium mt-1">
                        Complete {costume.unlockLevels} level
                        {costume.unlockLevels === 1 ? "" : "s"}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}