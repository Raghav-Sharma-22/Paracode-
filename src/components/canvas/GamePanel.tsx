"use client";

/**
 * @fileoverview Main Canvas Panel wrapper with white background theme
 */

import React from "react";
import { GameCanvas } from "./GameCanvas";
import { CanvasHUD } from "./CanvasHUD";

export function GamePanel() {
  return (
    <section className="flex flex-col h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 relative rounded-lg overflow-hidden">
      <div className="relative flex-1 w-full h-full min-h-[300px] bg-white dark:bg-slate-900 flex items-center justify-center p-4">
        {/* Live HUD Overlay */}
        <CanvasHUD />

        {/* 2D Game Renderer Canvas */}
        <GameCanvas />
      </div>
    </section>
  );
}