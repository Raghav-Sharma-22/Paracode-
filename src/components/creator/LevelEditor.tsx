"use client";

/**
 * @fileoverview Main level editor component
 *
 * Combines the editor canvas, toolbar, and settings into
 * a complete level creation interface.
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Import } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEditorStore, type CustomLevel } from "@/store/useEditorStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useLevelStore } from "@/store/useLevelStore";
import { EditorCanvas } from "./EditorCanvas";
import { EditorToolbar } from "./EditorToolbar";
import { EditorSettings } from "./EditorSettings";
import { SavedLevelsList } from "./SavedLevelsList";
import type { Level } from "@/types";

/**
 * The main level editor — combines canvas, tools, and settings.
 */
export function LevelEditor() {
  const router = useRouter();
  const [importCode, setImportCode] = useState("");
  const [showImport, setShowImport] = useState(false);

  const hydrateEditor = useEditorStore((state) => state.hydrateFromStorage);
  const loadLevel = useEditorStore((state) => state.loadLevel);
  const setActiveLevel = useWorkspaceStore((state) => state.setActiveLevel);
  const clearWorkspace = useWorkspaceStore((state) => state.clearWorkspace);
  const setActiveLevelId = useLevelStore((state) => state.setActiveLevelId);

  // Hydrate saved levels on mount
  useEffect(() => {
    hydrateEditor();
  }, [hydrateEditor]);

  // Keyboard shortcuts for tools
  useEffect(() => {
    function handleKey(e: KeyboardEvent): void {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const setTool = useEditorStore.getState().setSelectedTool;

      switch (e.key.toLowerCase()) {
        case "w":
          setTool("wall");
          break;
        case "e":
          setTool("empty");
          break;
        case "g":
          setTool("star");
          break;
        case "r":
          setTool("robot");
          break;
        case "a":
          setTool("water");
          break;
        case "i":
          setTool("ice");
          break;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  /**
   * Converts a custom level into a playable Level format and navigates to /play.
   */
  function handlePlayLevel(customLevel: CustomLevel): void {
    const playableLevel: Level = {
      id: customLevel.id,
      number: 0,
      title: customLevel.title,
      description: customLevel.description || "A custom level",
      story: [
        {
          speaker: "narrator",
          text: `Welcome to "${customLevel.title}" — a custom level!`,
        },
      ],
      gridSize: {
        width: customLevel.gridWidth,
        height: customLevel.gridHeight,
      },
      robotStart: {
        position: { ...customLevel.robotStart },
        direction: customLevel.robotDirection,
      },
      goalPosition: { ...customLevel.goalPosition },
      cells: Object.entries(customLevel.cells).map(([key, type]) => {
        const parts = key.split(",");
        return {
          position: {
            x: parseInt(parts[0] ?? "0", 10),
            y: parseInt(parts[1] ?? "0", 10),
          },
          type,
        };
      }),
      difficulty: "medium",
      conceptTaught: "Custom level — test your skills!",
      constraints: {},
      isLocked: false,
      unlocksAfter: null,
    };

    setActiveLevel(playableLevel);
    clearWorkspace();
    toast.success(`🎮 Playing: ${customLevel.title}`);
    router.push("/play");
  }

  /**
   * Imports a level from a share code.
   */
  function handleImport(): void {
    if (!importCode.trim()) {
      toast.error("Please paste a level code!");
      return;
    }

    try {
      const decoded = JSON.parse(atob(importCode.trim())) as CustomLevel;
      if (!decoded.title || !decoded.gridWidth || !decoded.goalPosition) {
        throw new Error("Invalid level data");
      }
      loadLevel(decoded);
      toast.success(`📥 Imported: ${decoded.title}`);
      setImportCode("");
      setShowImport(false);
    } catch {
      toast.error("Invalid level code. Please check and try again.");
    }
  }

  return (
    <div className="space-y-8">
      {/* Editor Section */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
        {/* Canvas */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-800 overflow-hidden min-h-[400px]">
          <EditorCanvas />
        </div>

        {/* Right sidebar — Tools + Settings */}
        <div className="space-y-6">
          <EditorToolbar />
          <EditorSettings />
        </div>
      </div>

      {/* Import Section */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowImport(!showImport)}
        >
          <Import className="h-4 w-4 mr-1" />
          {showImport ? "Hide Import" : "Import Level Code"}
        </Button>

        {showImport && (
          <div className="flex items-center gap-2 flex-1">
            <Input
              value={importCode}
              onChange={(e) => setImportCode(e.target.value)}
              placeholder="Paste level code from a friend..."
              className="flex-1"
            />
            <Button onClick={handleImport} size="sm">
              Import
            </Button>
          </div>
        )}
      </div>

      {/* Saved Levels Section */}
      <SavedLevelsList onPlayLevel={handlePlayLevel} />
    </div>
  );
}