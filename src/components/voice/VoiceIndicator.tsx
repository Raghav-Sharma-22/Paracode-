"use client";

/**
 * @fileoverview Visual indicator shown while listening for voice
 *
 * Displays a pulsing indicator and shows the live transcript
 * as the user speaks their command.
 */

import { AnimatePresence, motion } from "framer-motion";
import { Mic } from "lucide-react";

interface VoiceIndicatorProps {
  isListening: boolean;
  transcript: string;
}

/**
 * Floating indicator that appears while voice recognition is active.
 */
export function VoiceIndicator({ isListening, transcript }: VoiceIndicatorProps) {
  return (
    <AnimatePresence>
      {isListening && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="bg-white dark:bg-slate-900 border-2 border-red-400 dark:border-red-500 rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-4 min-w-[300px]">
            {/* Pulsing mic icon */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-30" />
              <div className="relative flex items-center justify-center h-10 w-10 rounded-full bg-red-500 text-white">
                <Mic className="h-5 w-5" />
              </div>
            </div>

            {/* Transcript display */}
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wider font-semibold text-red-500 dark:text-red-400">
                Listening...
              </p>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {transcript || "Speak a command"}
              </p>
            </div>

            {/* Audio waves animation */}
            <div className="flex items-end gap-0.5 h-6">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-red-500 rounded-full"
                  animate={{
                    height: ["8px", "24px", "8px"],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}