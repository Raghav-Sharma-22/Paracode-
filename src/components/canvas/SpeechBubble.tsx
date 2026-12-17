"use client";

/**
 * @fileoverview Speech bubble overlay for the robot
 *
 * Displays the current say message above the robot's canvas position.
 * Positioned absolutely over the canvas.
 */

import { AnimatePresence, motion } from "framer-motion";

interface SpeechBubbleProps {
  text: string;
  visible: boolean;
  x: number;
  y: number;
}

/**
 * Rendered above the robot when a `say` block runs.
 */
export function SpeechBubble({ text, visible, x, y }: SpeechBubbleProps) {
  return (
    <AnimatePresence>
      {visible && text && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: -5 }}
          transition={{ duration: 0.2 }}
          className="absolute z-10 pointer-events-none"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="relative bg-white dark:bg-slate-100 text-slate-900 px-4 py-2 rounded-2xl shadow-lg border-2 border-slate-200 dark:border-slate-300 max-w-[200px]">
            <p className="text-sm font-medium leading-tight break-words">
              {text}
            </p>
            {/* Speech tail */}
            <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-px">
              <div className="w-3 h-3 bg-white dark:bg-slate-100 border-r-2 border-b-2 border-slate-200 dark:border-slate-300 rotate-45" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}