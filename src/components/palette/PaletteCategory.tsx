"use client";

/**
 * @fileoverview Collapsible Category group in the palette panel
 *
 * Click any category header to toggle expand/collapse state with clean vertical alignment.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { PaletteBlockDefinition, BlockCategory } from "@/types";
import { PaletteBlock } from "./PaletteBlock";
import { CATEGORY_TEXT_CLASSES } from "@/constants/colors";
import { cn } from "@/lib/utils";

interface PaletteCategoryProps {
  categoryId: BlockCategory;
  label: string;
  emoji: string;
  description: string;
  blocks: PaletteBlockDefinition[];
}

export function PaletteCategory({
  categoryId,
  label,
  emoji,
  description,
  blocks,
}: PaletteCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (blocks.length === 0) return null;

  const textColorClass =
    CATEGORY_TEXT_CLASSES[categoryId] || "text-slate-900 dark:text-slate-100";

  return (
    <div className="space-y-1.5 select-none">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between py-2.5 px-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer text-left group"
        aria-expanded={isExpanded}
        aria-label={`${label} category, ${blocks.length} blocks. Click to ${isExpanded ? "collapse" : "expand"}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <ChevronDown
            className={cn(
              "w-4 h-4 shrink-0 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-transform duration-200",
              !isExpanded && "-rotate-90"
            )}
          />
          <span className="text-base shrink-0 leading-none" aria-hidden="true">
            {emoji}
          </span>
          <span
            className={cn(
              "text-xs font-black tracking-wider uppercase truncate leading-normal",
              textColorClass
            )}
          >
            {label}
          </span>
        </div>

        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 shrink-0 ml-2">
          {blocks.length}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden space-y-2 px-1 py-0.5"
          >
            {blocks.map((block) => (
              <PaletteBlock key={block.kind} block={block} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}