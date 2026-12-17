"use client";

/**
 * @fileoverview Code view panel for ParaCode
 *
 * Shows the live generated code from the workspace block tree.
 * Updates in real time as blocks are added, removed, or edited.
 * Highlights the currently executing line during program runs.
 */

import { useEffect, useCallback, useMemo } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import type { CodeLanguage } from "@/types";
import { CodeHeader } from "./CodeHeader";
import { CodeLineItem } from "./CodeLine";
import { CodeStatus } from "./CodeStatus";
import { FileCode2 } from "lucide-react";
import { generateCode, setActiveCodeLine } from "@/lib/codegen";

/**
 * The live code view panel — shows blocks as real code.
 */
export function CodeView() {
  const regenerateCode = useWorkspaceStore((s) => s.regenerateCode);
  const blocks = useWorkspaceStore((s) => s.blocks);
  const activeBlockId = useWorkspaceStore((s) => s.activeBlockId);

  const codeLanguage = useSettingsStore((s) => s.codeLanguage);
  const setCodeLanguage = useSettingsStore((s) => s.setCodeLanguage);

  // Regenerate code whenever blocks or language change
  useEffect(() => {
    regenerateCode(codeLanguage);
  }, [blocks, codeLanguage, regenerateCode]);

  // Generate code with active line highlight applied
  const displayCode = useMemo(() => {
    const baseCode = generateCode(blocks, codeLanguage);
    return setActiveCodeLine(baseCode, activeBlockId);
  }, [blocks, codeLanguage, activeBlockId]);

  const handleLanguageChange = useCallback(
    (lang: CodeLanguage) => {
      setCodeLanguage(lang);
      regenerateCode(lang);
    },
    [setCodeLanguage, regenerateCode],
  );

  const hasBlocks = blocks.length > 0;

  return (
    <section className="flex flex-col h-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Header */}
      <CodeHeader
        language={codeLanguage}
        onLanguageChange={handleLanguageChange}
        rawText={displayCode.rawText}
      />

      {/* Code lines */}
      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950">
        {!hasBlocks ? (
          <EmptyCodeState />
        ) : (
          <div className="py-2">
            {displayCode.lines.map((line) => (
              <CodeLineItem
                key={line.id}
                line={line}
                language={codeLanguage}
              />
            ))}
          </div>
        )}
      </div>

      {/* Status bar */}
      <CodeStatus
        language={codeLanguage}
        lineCount={displayCode.lineCount}
      />
    </section>
  );
}

// ─────────────────────────────────────────────
// Empty State
// ─────────────────────────────────────────────

function EmptyCodeState() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6 py-12 text-slate-400 dark:text-slate-500">
      <div className="relative mb-4">
        <div className="absolute inset-0 animate-pulse bg-indigo-100 dark:bg-indigo-950 rounded-full blur-xl" />
        <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-400">
          <FileCode2 className="h-8 w-8" />
        </div>
      </div>
      <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
        No code yet
      </h3>
      <p className="text-xs max-w-[160px] leading-relaxed">
        Add blocks to the workspace to see real Python or JavaScript code appear here
      </p>
    </div>
  );
}