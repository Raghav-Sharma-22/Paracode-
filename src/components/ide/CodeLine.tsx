"use client";

/**
 * @fileoverview Single line component in the IDE code view
 *
 * Exports both CodeLine and CodeLineItem for compatibility.
 */

import React from "react";
import type { CodeLine as CodeLineType, CodeLanguage } from "@/types";
import { SYNTAX_COLORS } from "@/constants/colors";
import { cn } from "@/lib/utils";

interface CodeLineProps {
  line: CodeLineType;
  language: CodeLanguage;
}

export function CodeLine({ line }: CodeLineProps) {
  const tokens = Array.isArray(line.tokens) && line.tokens.length > 0 ? line.tokens : null;
  const lineText = (line as any).content ?? (line as any).text ?? "";
  const isHighlighted = (line as any).isHighlighted || (line as any).isActive;

  return (
    <div
      className={cn(
        "flex items-center px-4 py-1 font-mono text-sm leading-6 transition-colors duration-150 rounded-md",
        isHighlighted
          ? "bg-amber-100 dark:bg-amber-950/60 ring-1 ring-amber-400/80 font-bold"
          : "hover:bg-slate-100 dark:hover:bg-slate-800/50"
      )}
    >
      {/* Line Number */}
      <span className="w-8 select-none text-right pr-4 text-xs text-slate-400 dark:text-slate-600 font-mono">
        {line.lineNumber}
      </span>

      {/* Code Tokens OR Fallback Text */}
      <div className="flex-1 whitespace-pre">
        {tokens ? (
          tokens.map((token, idx) => {
            const colorClass =
              SYNTAX_COLORS[token.type] || "text-slate-800 dark:text-slate-200";
            return (
              <span key={idx} className={colorClass}>
                {token.text}
              </span>
            );
          })
        ) : (
          <span className="text-slate-800 dark:text-slate-200">
            {lineText}
          </span>
        )}
      </div>
    </div>
  );
}

// Re-export CodeLineItem as an alias to satisfy CodeView imports
export const CodeLineItem = CodeLine;