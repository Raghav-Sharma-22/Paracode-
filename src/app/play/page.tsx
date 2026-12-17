"use client";

/**
 * @fileoverview The main play page for ParaCode
 *
 * Proper level completion flow:
 * 1. Robot reaches star → execution engine opens Complete modal
 * 2. After 2 seconds → Close modal, play story outro ONCE
 * 3. After outro → Reopen Complete modal (Next/Replay)
 */

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { PlayHeader } from "@/components/layout/PlayHeader";
import { Palette } from "@/components/palette/Palette";
import { Workspace } from "@/components/workspace/Workspace";
import { GamePanel } from "@/components/canvas/GamePanel";
import { CodeView } from "@/components/ide/CodeView";
import { DndProvider } from "@/components/dnd/DndProvider";
import { MobileWarning } from "@/components/shared/MobileWarning";
import { ResizableLayout } from "@/components/shared/ResizableLayout";
import { StoryModal } from "@/components/story/StoryModal";
import { ChapterIntro } from "@/components/story/ChapterIntro";
import { TryAgainModal } from "@/components/modals/TryAgainModal";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useLevelStore } from "@/store/useLevelStore";
import { useUIStore } from "@/store/useUIStore";
import { useStreakStore } from "@/store/useStreakStore";
import { getLevelById } from "@/data/levels";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useServerSync } from "@/hooks/useServerSync";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { useStoryMode } from "@/hooks/useStoryMode";

export default function PlayPage() {
  const setActiveLevel = useWorkspaceStore((s) => s.setActiveLevel);
  const hydrateWorkspace = useWorkspaceStore((s) => s.hydrateFromStorage);
  const hydrateLevels = useLevelStore((s) => s.hydrateFromStorage);
  const activeLevelId = useLevelStore((s) => s.activeLevelId);

  const openModal = useUIStore((s) => s.openModal);
  const closeModal = useUIStore((s) => s.closeModal);
  const openModalById = useUIStore((s) => s.openModalById);

  const isDesktop = useIsDesktop();
  const story = useStoryMode();

  const hydrateStreak = useStreakStore((s) => s.hydrateFromStorage);
  const recordPlaySession = useStreakStore((s) => s.recordPlaySession);

  // Tracking refs
  const previousLevelId = useRef<string | null>(null);
  const previousPhase = useRef<string>("none");
  const hasInitialized = useRef(false);

  // Completion tracking
  const outroShownForCompletion = useRef(false);
  const isPostOutroComplete = useRef(false);

  useKeyboardShortcuts();
  useServerSync();

  // ─── Hydrate + streak ─────
  useEffect(() => {
    hydrateWorkspace();
    hydrateLevels();
    hydrateStreak();

    const timer = setTimeout(() => {
      const result = recordPlaySession();
      if (result.streakIncreased) {
        const streakCount = useStreakStore.getState().currentStreak;
        toast.success(
          `🔥 ${streakCount} day streak! Keep coming back daily!`,
          { duration: 4000 }
        );
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [hydrateWorkspace, hydrateLevels, hydrateStreak, recordPlaySession]);

  // ─── Sync active level ─────
  useEffect(() => {
    const level = getLevelById(activeLevelId);
    if (level) {
      setActiveLevel(level);
      outroShownForCompletion.current = false;
      isPostOutroComplete.current = false;
    }
  }, [activeLevelId, setActiveLevel]);

  // ─── Show story intro on first load or level change ─────
  useEffect(() => {
    if (!activeLevelId) return;

    if (!hasInitialized.current) {
      hasInitialized.current = true;
      previousLevelId.current = activeLevelId;
      const timer = setTimeout(() => {
        story.showLevelIntro(activeLevelId);
      }, 800);
      return () => clearTimeout(timer);
    }

    if (previousLevelId.current !== activeLevelId) {
      previousLevelId.current = activeLevelId;
      const timer = setTimeout(() => {
        story.showLevelIntro(activeLevelId);
      }, 400);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLevelId]);

  // ─── When complete modal opens FIRST TIME → show outro after delay ─────
  useEffect(() => {
    if (
      openModal === "complete" &&
      !outroShownForCompletion.current &&
      !isPostOutroComplete.current
    ) {
      outroShownForCompletion.current = true;

      const timer = setTimeout(() => {
        closeModal();
        story.showLevelOutro(activeLevelId);
      }, 2000);

      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openModal]);

  // ─── When story outro finishes → reopen complete modal ─────
  useEffect(() => {
    const currentPhase = story.phase;
    const wasOutro =
      previousPhase.current === "level-outro" ||
      previousPhase.current === "chapter-outro";
    const isNowNone = currentPhase === "none";

    if (wasOutro && isNowNone && outroShownForCompletion.current) {
      isPostOutroComplete.current = true;

      const timer = setTimeout(() => {
        openModalById("complete");
      }, 300);

      previousPhase.current = currentPhase;
      return () => clearTimeout(timer);
    }

    previousPhase.current = currentPhase;
  }, [story.phase, openModalById]);

  return (
    <DndProvider>
      <div className="flex flex-col h-screen overflow-hidden">
        <PlayHeader />
        <main
          id="main-content"
          className="flex-1 overflow-hidden min-h-0 flex flex-col"
        >
          {isDesktop ? (
            <ResizableLayout
              palette={<Palette />}
              workspace={<Workspace />}
              gamePanel={<GamePanel />}
              codeView={<CodeView />}
            />
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden min-h-0">
              <div className="flex-1 min-h-0 overflow-hidden">
                <Workspace />
              </div>
              <div className="flex-1 min-h-0 overflow-hidden min-h-[300px]">
                <GamePanel />
              </div>
            </div>
          )}
        </main>
        <MobileWarning />

        {/* Chapter Intro Screen */}
        {story.isChapterIntroOpen && story.currentChapter && (
          <ChapterIntro
            chapter={story.currentChapter}
            onContinue={story.closeStory}
          />
        )}

        {/* Story Dialogue Modal */}
        <StoryModal
          cutscene={story.currentCutscene}
          isOpen={story.isModalOpen}
          onClose={story.skipStory}
          onComplete={story.closeStory}
        />

        {/* 🤖 Friendly "Oops! Try Again" Modal on Error */}
        <TryAgainModal />
      </div>
    </DndProvider>
  );
}