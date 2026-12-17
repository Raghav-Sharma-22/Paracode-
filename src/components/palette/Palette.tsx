"use client";

/**
 * @fileoverview Palette panel for ParaCode
 *
 * Left sidebar containing all available blocks organized by category with
 * unclipped margins, clean spacing, and custom scrollbar padding.
 */

import React from "react";
import { PaletteCategory } from "./PaletteCategory";
import {
  ALL_PALETTE_BLOCKS,
  PALETTE_CATEGORIES,
} from "@/data/demoLevel";
import type { BlockCategory } from "@/types";

export function Palette() {
  return (
    <aside
      className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-hidden select-none"
      aria-label="Block palette"
    >
      <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex-shrink-0 bg-slate-50/50 dark:bg-slate-900/50">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 leading-snug">
          <span aria-hidden="true" className="text-xl shrink-0">🧩</span>
          <span>Blocks Palette</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-normal">
          Click or drag a block to add it to your program
        </p>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar">
        <div className="p-3 space-y-3 pb-10">
          {PALETTE_CATEGORIES.map((category) => {
            const categoryBlocks = ALL_PALETTE_BLOCKS.filter(
              (b) => b.category === category.id
            );

            return (
              <PaletteCategory
                key={category.id}
                categoryId={category.id as BlockCategory}
                label={category.label}
                emoji={category.emoji}
                description={category.description}
                blocks={categoryBlocks}
              />
            );
          })}
        </div>
      </div>
    </aside>
  );
}