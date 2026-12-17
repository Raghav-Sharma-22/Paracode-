"use client";

/**
 * @fileoverview Chapter introduction screen
 *
 * Big fancy screen shown at the start of each chapter.
 * Displays chapter number, title, subtitle with animations.
 */

import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import type { StoryChapter } from "@/types/story";
import { Button } from "@/components/ui/button";

interface ChapterIntroProps {
  chapter: StoryChapter;
  onContinue: () => void;
}

/**
 * Cinematic chapter introduction screen.
 */
export function ChapterIntro({ chapter, onContinue }: ChapterIntroProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center z-50"
      style={{ background: chapter.theme.background }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto px-8"
      >
        {/* Book icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${chapter.theme.primary}, ${chapter.theme.secondary})`,
          }}
        >
          <BookOpen className="h-12 w-12 text-white" />
        </motion.div>

        {/* Chapter number */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-sm font-bold uppercase tracking-widest mb-2"
          style={{ color: chapter.theme.primary }}
        >
          Chapter {chapter.number}
        </motion.p>

        {/* Chapter title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-6xl md:text-7xl font-extrabold mb-4 tracking-tight"
          style={{ color: chapter.theme.primary }}
        >
          {chapter.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 italic mb-8 max-w-2xl mx-auto"
        >
          {chapter.subtitle}
        </motion.p>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="h-1 w-32 mx-auto mb-8 rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${chapter.theme.primary}, transparent)`,
          }}
        />

        {/* Continue button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Button
            size="lg"
            onClick={onContinue}
            className="text-lg px-8 py-6 shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${chapter.theme.primary}, ${chapter.theme.secondary})`,
              color: "white",
            }}
          >
            Begin Chapter
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        {/* Chapter levels count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 text-sm text-slate-500 dark:text-slate-400"
        >
          {chapter.levelIds.length} levels in this chapter
        </motion.p>
      </motion.div>
    </div>
  );
}