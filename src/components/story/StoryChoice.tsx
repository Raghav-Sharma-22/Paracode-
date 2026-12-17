"use client";

/**
 * @fileoverview Story choice component for player decisions
 *
 * Displays a set of choices the player can make that affect
 * the story dialogue outcome.
 */

import { motion } from "framer-motion";
import type { StoryChoice as StoryChoiceType } from "@/types/story";
import { Button } from "@/components/ui/button";

interface StoryChoiceProps {
  prompt: string;
  options: StoryChoiceType[];
  onChoose: (choice: StoryChoiceType) => void;
}

/**
 * Displays choice buttons for player decisions.
 */
export function StoryChoice({ prompt, options, onChoose }: StoryChoiceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-4"
    >
      {/* Prompt */}
      <div className="text-center py-4">
        <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">
          {prompt}
        </p>
      </div>

      {/* Choice buttons */}
      <div className="grid grid-cols-1 gap-3">
        {options.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Button
              onClick={() => onChoose(option)}
              variant="outline"
              className="w-full justify-start text-left h-auto py-4 px-6 hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all group"
            >
              <div className="flex items-center gap-3 w-full">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  {index + 1}
                </div>
                <span className="text-base flex-1">{option.text}</span>
                <span className="text-indigo-500 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}