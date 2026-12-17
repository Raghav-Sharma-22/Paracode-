"use client";

/**
 * @fileoverview Full-screen Story Cutscene Modal for ParaCode
 *
 * Clean, polished story presentation with no text clipping.
 * Click ANYWHERE on screen, or press Space/Enter/ArrowRight to advance.
 */

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CharacterAvatar } from "./CharacterAvatar";
import { X, FastForward, ChevronRight, MessageCircle } from "lucide-react";
import type { StoryDialogue } from "@/types";

interface StoryModalProps {
  isOpen: boolean;
  cutscene?: any;
  dialogue?: StoryDialogue[];
  currentIndex?: number;
  onNext?: () => void;
  onSkip?: () => void;
  onClose?: () => void;
  onComplete?: () => void;
}

export function StoryModal({
  isOpen,
  cutscene,
  dialogue,
  currentIndex: externalIndex,
  onNext,
  onSkip,
  onClose,
  onComplete,
}: StoryModalProps) {
  const [internalIndex, setInternalIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setInternalIndex(0);
    }
  }, [isOpen, cutscene]);

  const rawList = dialogue || cutscene?.dialogues || cutscene?.dialogue || [];
  const safeDialogue: StoryDialogue[] = Array.isArray(rawList) ? rawList : [];

  const activeIndex = externalIndex ?? internalIndex;
  const currentItem = safeDialogue[activeIndex] ?? safeDialogue[0];

  const handleClose = useCallback(() => {
    if (typeof onClose === "function") onClose();
    if (typeof onComplete === "function") onComplete();
  }, [onClose, onComplete]);

  const handleSkip = useCallback(() => {
    if (typeof onSkip === "function") onSkip();
    handleClose();
  }, [onSkip, handleClose]);

  const handleAdvance = useCallback(() => {
    const total = safeDialogue.length;
    if (activeIndex >= total - 1) {
      handleClose();
    } else {
      setInternalIndex((prev) => prev + 1);
      if (typeof onNext === "function") onNext();
    }
  }, [activeIndex, safeDialogue.length, handleClose, onNext]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleSkip();
      } else if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        handleAdvance();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleAdvance, handleSkip]);

  if (!isOpen || !currentItem || safeDialogue.length === 0) return null;

  const isLast = activeIndex >= safeDialogue.length - 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Story Dialogue"
          onClick={handleAdvance}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/70 backdrop-blur-md cursor-pointer select-none"
        >
          {/* Top Control Bar (Skip & Close) */}
          <div
            className="absolute top-6 right-6 flex items-center gap-3 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleSkip}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm backdrop-blur-md transition-all border border-slate-700 shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Skip story cutscene"
            >
              <FastForward className="w-4 h-4 text-amber-400" />
              <span>Skip</span>
            </button>

            <button
              type="button"
              onClick={handleClose}
              className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white backdrop-blur-md transition-all border border-slate-700 shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Close story modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Top Progress Bar Container */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-800 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 max-w-xs w-full">
            {safeDialogue.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "bg-amber-400 w-8 shadow-sm shadow-amber-400/50"
                    : idx < activeIndex
                    ? "bg-amber-500/50"
                    : "bg-slate-800"
                }`}
              />
            ))}
          </div>

          {/* Main Content Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
            className="relative flex flex-col md:flex-row items-center gap-6 max-w-2xl w-full mx-4 p-4"
          >
            {/* Clean Avatar Circle (No overlapping text) */}
            <div className="flex flex-col items-center flex-shrink-0">
              <CharacterAvatar
                characterId={currentItem.speaker}
                className="w-24 h-24 md:w-28 md:h-28 ring-4 ring-amber-400 shadow-2xl"
              />
            </div>

            {/* Speech Card */}
            <div className="relative flex-1 bg-white dark:bg-slate-900 border-2 border-amber-300/80 dark:border-amber-500/50 rounded-3xl p-6 shadow-2xl">
              {/* Pointer Triangle */}
              <div className="hidden md:block absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-[12px] border-r-white dark:border-r-slate-900" />

              {/* Speaker Name Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-300 font-black text-xs uppercase tracking-wider mb-3">
                <MessageCircle className="w-3.5 h-3.5 text-amber-500" />
                <span>{currentItem.speaker}</span>
              </div>

              {/* Dialogue Text */}
              <p className="text-slate-800 dark:text-slate-100 font-medium text-base md:text-lg leading-relaxed">
                {currentItem.text}
              </p>

              {/* Action Hint */}
              <div className="mt-4 flex items-center justify-end text-xs font-bold text-amber-600 dark:text-amber-400 gap-1">
                <span>{isLast ? "Click to start level" : "Click to continue"}</span>
                <ChevronRight className="w-4 h-4 animate-pulse" />
              </div>
            </div>
          </motion.div>

          {/* Prompt at bottom */}
          <div className="absolute bottom-8 text-center text-slate-300 text-xs font-semibold tracking-wide bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-800 shadow-lg">
            Click anywhere on screen or press <kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-amber-300">Space</kbd> or <kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-amber-300">Enter</kbd> to continue
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}