"use client";

/**
 * @fileoverview Live HUD overlay for the Game Canvas
 *
 * Uses primitive store selectors to prevent re-render loops while displaying
 * steps, direction, goal coordinates, and live variables.
 */

import React from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { Footprints, Star, Box } from "lucide-react";

const DIRECTION_ARROWS: Record<string, string> = {
  east: "East ➡️",
  south: "South ⬇️",
  west: "West ⬅️",
  north: "North ⬆️",
};

export function CanvasHUD() {
  // Primitive selectors to prevent re-render loops
  const trailLength = useWorkspaceStore((s) => s.robotState?.trail?.length ?? 1);
  const direction = useWorkspaceStore((s) => s.robotState?.direction ?? "east");
  const goalX = useWorkspaceStore((s) => s.activeLevel?.goalPosition?.x);
  const goalY = useWorkspaceStore((s) => s.activeLevel?.goalPosition?.y);

  // Imperatively inspect live runtime variables from store state
  const wsState = useWorkspaceStore.getState();
  const variables = (wsState.robotState as any)?.variables || {};
  const variableEntries = Object.entries(variables);

  const stepsTaken = Math.max(0, trailLength - 1);
  const facingText =
    DIRECTION_ARROWS[direction.toLowerCase()] || `${direction} ➡️`;

  return (
    <div className="absolute top-3 left-3 right-3 pointer-events-none flex items-start justify-between gap-2 z-20 font-sans">
      {/* Left Group: Live Stats */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Steps Taken Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 dark:bg-slate-800/90 text-white border border-slate-700/60 shadow-md text-xs font-bold backdrop-blur-md">
          <Footprints className="w-3.5 h-3.5 text-amber-400" />
          <span>Steps:</span>
          <span className="text-amber-300 font-mono text-sm">{stepsTaken}</span>
        </div>

        {/* Facing Direction Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 dark:bg-slate-800/90 text-white border border-slate-700/60 shadow-md text-xs font-bold backdrop-blur-md">
          <span>Facing:</span>
          <span className="text-blue-300">{facingText}</span>
        </div>

        {/* Live Variable Badges */}
        {variableEntries.map(([name, val]) => (
          <div
            key={name}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-900/90 dark:bg-indigo-800/90 text-white border border-indigo-500/60 shadow-md text-xs font-bold backdrop-blur-md"
          >
            <Box className="w-3.5 h-3.5 text-indigo-300" />
            <span className="text-indigo-200">{name}:</span>
            <span className="text-amber-300 font-mono text-sm">
              {String(val)}
            </span>
          </div>
        ))}
      </div>

      {/* Right Group: Target Goal Coordinates */}
      {goalX !== undefined && goalY !== undefined && (
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-500/40 shadow-md text-xs font-bold backdrop-blur-md">
          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-pulse" />
          <span>Goal:</span>
          <span className="font-mono text-sm">
            ({goalX}, {goalY})
          </span>
        </div>
      )}
    </div>
  );
}