"use client";

/**
 * @fileoverview Story mode hook for ParaCode
 *
 * Manages when to show chapter intros, level intros, and outros
 * based on the current level and player progress.
 *
 * Flow after level completion:
 * 1. Robot reaches star → Level Complete modal shows
 * 2. After 2 seconds → Level outro story plays
 * 3. After outro finishes → Level Complete modal shows again
 * 4. Player clicks "Next Level" or "Replay"
 */

import { useState, useCallback } from "react";
import type { Cutscene, StoryChapter } from "@/types/story";
import {
  STORY_DATA,
  getChapterForLevel,
  isFirstLevelInChapter,
  isLastLevelInChapter,
} from "@/data/storyData";

/**
 * What type of story content should be shown right now.
 */
type StoryPhase =
  | "none"
  | "chapter-intro"
  | "level-intro"
  | "level-outro"
  | "chapter-outro";

interface UseStoryMode {
  phase: StoryPhase;
  currentCutscene: Cutscene | null;
  currentChapter: StoryChapter | null;
  isModalOpen: boolean;
  isChapterIntroOpen: boolean;
  showLevelIntro: (levelId: string) => void;
  showLevelOutro: (levelId: string) => void;
  closeStory: () => void;
  skipStory: () => void;
  /** True if the outro just finished and we should show complete modal */
  shouldShowCompleteAfterOutro: boolean;
  /** Acknowledge that complete modal was shown */
  clearCompleteFlag: () => void;
}

/**
 * Manages story mode presentation logic.
 */
export function useStoryMode(): UseStoryMode {
  const [phase, setPhase] = useState<StoryPhase>("none");
  const [currentCutscene, setCurrentCutscene] = useState<Cutscene | null>(null);
  const [currentChapter, setCurrentChapter] = useState<StoryChapter | null>(null);
  const [pendingLevelId, setPendingLevelId] = useState<string | null>(null);
  const [shouldShowCompleteAfterOutro, setShouldShowCompleteAfterOutro] =
    useState(false);

  const isModalOpen = phase === "level-intro" || phase === "level-outro";
  const isChapterIntroOpen =
    phase === "chapter-intro" || phase === "chapter-outro";

  /**
   * Shows appropriate story content when starting a level.
   */
  const showLevelIntro = useCallback((levelId: string) => {
    const chapter = getChapterForLevel(levelId);
    if (!chapter) {
      setPhase("none");
      return;
    }

    setPendingLevelId(levelId);
    setCurrentChapter(chapter);
    setShouldShowCompleteAfterOutro(false);

    if (isFirstLevelInChapter(levelId)) {
      setCurrentCutscene(chapter.intro);
      setPhase("chapter-intro");
    } else {
      const levelIntro = STORY_DATA.levelCutscenes[levelId]?.intro;
      if (levelIntro) {
        setCurrentCutscene(levelIntro);
        setPhase("level-intro");
      } else {
        setPhase("none");
      }
    }
  }, []);

  /**
   * Shows appropriate story content when completing a level.
   */
  const showLevelOutro = useCallback((levelId: string) => {
    const chapter = getChapterForLevel(levelId);
    if (!chapter) {
      setPhase("none");
      return;
    }

    setPendingLevelId(levelId);
    setCurrentChapter(chapter);

    const levelOutro = STORY_DATA.levelCutscenes[levelId]?.outro;
    if (levelOutro) {
      setCurrentCutscene(levelOutro);
      setPhase("level-outro");
    } else if (isLastLevelInChapter(levelId)) {
      setCurrentCutscene(chapter.outro);
      setPhase("chapter-outro");
    } else {
      setPhase("none");
      // No outro exists — show complete modal immediately
      setShouldShowCompleteAfterOutro(true);
    }
  }, []);

  /**
   * Progresses to the next story phase or shows complete modal.
   */
  const closeStory = useCallback(() => {
    if (!pendingLevelId) {
      setPhase("none");
      setCurrentCutscene(null);
      return;
    }

    const chapter = getChapterForLevel(pendingLevelId);
    if (!chapter) {
      setPhase("none");
      setCurrentCutscene(null);
      return;
    }

    if (phase === "chapter-intro") {
      // After chapter intro → show level intro
      const levelIntro = STORY_DATA.levelCutscenes[pendingLevelId]?.intro;
      if (levelIntro) {
        setCurrentCutscene(levelIntro);
        setPhase("level-intro");
        return;
      }
      setPhase("none");
      setCurrentCutscene(null);
      setPendingLevelId(null);
    } else if (phase === "level-intro") {
      // After level intro → let player play
      setPhase("none");
      setCurrentCutscene(null);
      setPendingLevelId(null);
    } else if (phase === "level-outro") {
      // After level outro → check for chapter outro OR show complete modal
      if (isLastLevelInChapter(pendingLevelId)) {
        setCurrentCutscene(chapter.outro);
        setPhase("chapter-outro");
      } else {
        // Level outro done → trigger complete modal
        setPhase("none");
        setCurrentCutscene(null);
        setShouldShowCompleteAfterOutro(true);
        setPendingLevelId(null);
      }
    } else if (phase === "chapter-outro") {
      // Chapter fully complete → show complete modal
      setPhase("none");
      setCurrentCutscene(null);
      setShouldShowCompleteAfterOutro(true);
      setPendingLevelId(null);
    }
  }, [phase, pendingLevelId]);

  /**
   * Skip all story and show complete modal.
   */
  const skipStory = useCallback(() => {
    const wasOutro = phase === "level-outro" || phase === "chapter-outro";
    setPhase("none");
    setCurrentCutscene(null);
    setPendingLevelId(null);

    // If skipping an outro, still show complete modal
    if (wasOutro) {
      setShouldShowCompleteAfterOutro(true);
    }
  }, [phase]);

  /**
   * Clear the flag after complete modal is shown.
   */
  const clearCompleteFlag = useCallback(() => {
    setShouldShowCompleteAfterOutro(false);
  }, []);

  return {
    phase,
    currentCutscene,
    currentChapter,
    isModalOpen,
    isChapterIntroOpen,
    showLevelIntro,
    showLevelOutro,
    closeStory,
    skipStory,
    shouldShowCompleteAfterOutro,
    clearCompleteFlag,
  };
}