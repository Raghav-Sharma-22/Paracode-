"use client";

/**
 * @fileoverview Story dialogue display component
 *
 * Shows a single line of dialogue with character avatar,
 * animated text reveal, and speaker name.
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { DialogueLine } from "@/types/story";
import { getCharacter } from "@/data/storyData";
import { CharacterAvatar } from "./CharacterAvatar";
import { cn } from "@/lib/utils";

interface StoryDialogueProps {
  line: DialogueLine;
  onComplete?: () => void;
  autoAdvance?: boolean;
  autoAdvanceDelay?: number;
}

/**
 * Animated dialogue display with typewriter effect.
 */
export function StoryDialogue({
  line,
  onComplete,
  autoAdvance = false,
  autoAdvanceDelay = 3000,
}: StoryDialogueProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const character = getCharacter(line.speaker);
  const isNarrator = line.speaker === "narrator";

  // Typewriter effect
  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);

    let index = 0;
    const interval = setInterval(() => {
      if (index < line.text.length) {
        setDisplayedText(line.text.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 30); // Speed of typing

    return () => clearInterval(interval);
  }, [line.text]);

  // Auto-advance after typing completes
  useEffect(() => {
    if (!isTyping && autoAdvance && onComplete) {
      const timer = setTimeout(onComplete, autoAdvanceDelay);
      return () => clearTimeout(timer);
    }
  }, [isTyping, autoAdvance, autoAdvanceDelay, onComplete]);

  // Skip typing on click
  function handleSkipTyping() {
    if (isTyping) {
      setDisplayedText(line.text);
      setIsTyping(false);
    } else if (onComplete) {
      onComplete();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full"
      onClick={handleSkipTyping}
    >
      {/* Narrator style */}
      {isNarrator ? (
        <div className="text-center px-8 py-6 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
          <p className="text-lg italic text-slate-700 dark:text-slate-300 leading-relaxed">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="ml-1"
              >
                |
              </motion.span>
            )}
          </p>
        </div>
      ) : (
        /* Character dialogue */
        <div className="flex items-start gap-4">
          <CharacterAvatar
            characterId={line.speaker}
            emotion={line.emotion}
            size="lg"
            showName={true}
            isSpeaking={isTyping}
          />

          <div className="flex-1">
            {/* Speech bubble */}
            <div
              className={cn(
                "relative p-6 rounded-3xl border-2 shadow-xl",
                "bg-white dark:bg-slate-800",
                "border-slate-200 dark:border-slate-700",
              )}
              style={{
                borderColor: character.colour + "40",
              }}
            >
              {/* Bubble tail pointing to avatar */}
              <div
                className="absolute -left-3 top-8 w-6 h-6 rotate-45"
                style={{
                  background: "inherit",
                  borderLeft: `2px solid ${character.colour}40`,
                  borderBottom: `2px solid ${character.colour}40`,
                  backgroundColor: "white",
                }}
              />

              {/* Speaker name */}
              <p
                className="text-sm font-bold uppercase tracking-wider mb-2"
                style={{ color: character.colour }}
              >
                {character.name}
              </p>

              {/* Dialogue text */}
              <p className="text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
                {displayedText}
                {isTyping && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="ml-1 text-slate-400"
                  >
                    |
                  </motion.span>
                )}
              </p>

              {/* Continue hint */}
              {!isTyping && !autoAdvance && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-3 text-xs text-slate-400 italic text-right"
                >
                  Click to continue →
                </motion.p>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}