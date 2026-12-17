"use client";

/**
 * @fileoverview Simple resizable panel layout for the play page
 *
 * Custom implementation without external library.
 * Uses mouse events to resize panels via drag handles.
 * Sizes persist in localStorage.
 */

import { useRef, useState, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ResizableLayoutProps {
  palette: ReactNode;
  workspace: ReactNode;
  gamePanel: ReactNode;
  codeView: ReactNode;
}

const STORAGE_KEY = "paracode_panel_sizes";

interface PanelSizes {
  palette: number;
  workspace: number;
  game: number;
  code: number;
}

const DEFAULT_SIZES: PanelSizes = {
  palette: 15,
  workspace: 30,
  game: 35,
  code: 20,
};

const MIN_SIZE = 10;
const MAX_SIZE = 50;

/**
 * 4-panel resizable layout with drag handles between panels.
 */
export function ResizableLayout({
  palette,
  workspace,
  gamePanel,
  codeView,
}: ResizableLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sizes, setSizes] = useState<PanelSizes>(DEFAULT_SIZES);
  const [mounted, setMounted] = useState(false);

  // Load saved sizes on mount
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PanelSizes;
        if (
          typeof parsed.palette === "number" &&
          typeof parsed.workspace === "number" &&
          typeof parsed.game === "number" &&
          typeof parsed.code === "number"
        ) {
          setSizes(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Save sizes when they change
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sizes));
    } catch {
      // ignore
    }
  }, [sizes, mounted]);

  /**
   * Handles dragging a resize handle to redistribute space
   * between two adjacent panels.
   */
  function handleDrag(
    e: React.MouseEvent<HTMLDivElement>,
    panelA: keyof PanelSizes,
    panelB: keyof PanelSizes,
  ): void {
    e.preventDefault();
    const container = containerRef.current;
    if (!container) return;

    const startX = e.clientX;
    const containerWidth = container.getBoundingClientRect().width;
    const startSizes = { ...sizes };

    function onMouseMove(moveEvent: MouseEvent): void {
      const dx = moveEvent.clientX - startX;
      const dxPercent = (dx / containerWidth) * 100;

      const newSizeA = Math.max(
        MIN_SIZE,
        Math.min(MAX_SIZE, startSizes[panelA] + dxPercent),
      );
      const newSizeB = Math.max(
        MIN_SIZE,
        Math.min(MAX_SIZE, startSizes[panelB] - dxPercent),
      );

      if (newSizeA >= MIN_SIZE && newSizeB >= MIN_SIZE) {
        setSizes({
          ...startSizes,
          [panelA]: newSizeA,
          [panelB]: newSizeB,
        });
      }
    }

    function onMouseUp(): void {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }

  return (
    <div
      ref={containerRef}
      className="flex-1 h-full flex overflow-hidden"
    >
      {/* Palette */}
      <div
        style={{ width: `${sizes.palette}%` }}
        className="h-full overflow-hidden flex-shrink-0"
      >
        {palette}
      </div>

      <ResizeHandle
        onMouseDown={(e) => handleDrag(e, "palette", "workspace")}
        ariaLabel="Resize palette and workspace"
      />

      {/* Workspace */}
      <div
        style={{ width: `${sizes.workspace}%` }}
        className="h-full overflow-hidden flex-shrink-0"
      >
        {workspace}
      </div>

      <ResizeHandle
        onMouseDown={(e) => handleDrag(e, "workspace", "game")}
        ariaLabel="Resize workspace and canvas"
      />

      {/* Game canvas */}
      <div
        style={{ width: `${sizes.game}%` }}
        className="h-full overflow-hidden flex-shrink-0"
      >
        {gamePanel}
      </div>

      <ResizeHandle
        onMouseDown={(e) => handleDrag(e, "game", "code")}
        ariaLabel="Resize canvas and code view"
      />

      {/* Code view */}
      <div
        style={{ width: `${sizes.code}%` }}
        className="h-full overflow-hidden flex-shrink-0"
      >
        {codeView}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Resize Handle
// ─────────────────────────────────────────────

interface ResizeHandleProps {
  onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
  ariaLabel: string;
}

/**
 * Draggable divider between two panels.
 */
function ResizeHandle({ onMouseDown, ariaLabel }: ResizeHandleProps) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={ariaLabel}
      tabIndex={0}
      onMouseDown={onMouseDown}
      className={cn(
        "group relative flex w-1 items-center justify-center flex-shrink-0",
        "bg-slate-200 dark:bg-slate-800",
        "hover:bg-indigo-400 dark:hover:bg-indigo-500",
        "active:bg-indigo-500 dark:active:bg-indigo-400",
        "focus:bg-indigo-500 dark:focus:bg-indigo-400 focus:outline-none",
        "transition-colors cursor-col-resize",
      )}
    >
      {/* Grip dots visible on hover */}
      <div className="absolute z-10 flex flex-col gap-1 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity pointer-events-none">
        <span className="h-1 w-1 rounded-full bg-white" />
        <span className="h-1 w-1 rounded-full bg-white" />
        <span className="h-1 w-1 rounded-full bg-white" />
      </div>
    </div>
  );
}