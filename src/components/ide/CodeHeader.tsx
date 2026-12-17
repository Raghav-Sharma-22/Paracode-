"use client";

/**
 * @fileoverview Code view header with language toggle and actions
 *
 * Lets users switch between Python and JavaScript,
 * copy code to clipboard, and trigger TTS code reading.
 */

import { useState } from "react";
import { Copy, Check, Volume2, Code2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { CodeLanguage } from "@/types";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { speak } from "@/lib/speech";
import { generateCodeNarration } from "@/lib/explain";
import { cn } from "@/lib/utils";

interface CodeHeaderProps {
  language: CodeLanguage;
  onLanguageChange: (lang: CodeLanguage) => void;
  rawText: string;
}

/**
 * Header bar for the code view panel.
 */
export function CodeHeader({
  language,
  onLanguageChange,
  rawText,
}: CodeHeaderProps) {
  const [copied, setCopied] = useState(false);
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);
  const blocks = useWorkspaceStore((s) => s.blocks);

  async function handleCopy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      toast.success("Code copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  }

  function handleReadAloud(): void {
    if (!ttsEnabled) {
      toast.info("Enable text-to-speech first using the 🔊 button in the header");
      return;
    }
    const narration = generateCodeNarration(blocks);
    speak(narration);
    toast.success("Reading code aloud...");
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-shrink-0">
      {/* Left — title */}
      <div className="flex items-center gap-2">
        <Code2 className="h-4 w-4 text-indigo-500" />
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Code
        </h2>
      </div>

      {/* Centre — language toggle */}
      <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <LanguageButton
          active={language === "python"}
          onClick={() => onLanguageChange("python")}
          label="Python"
          color="blue"
        />
        <LanguageButton
          active={language === "javascript"}
          onClick={() => onLanguageChange("javascript")}
          label="JS"
          color="yellow"
        />
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="ghost"
          onClick={handleReadAloud}
          title="Read code aloud"
          aria-label="Read code aloud with text to speech"
          className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          <Volume2 className="h-4 w-4" />
        </Button>

        <Button
          size="sm"
          variant="ghost"
          onClick={handleCopy}
          title="Copy code to clipboard"
          aria-label="Copy generated code to clipboard"
          className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          {copied ? (
            <Check className="h-4 w-4 text-emerald-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Language Toggle Button
// ─────────────────────────────────────────────

function LanguageButton({
  active,
  onClick,
  label,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color: "blue" | "yellow";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-3 py-1 text-xs font-semibold transition-colors",
        active && color === "blue" &&
          "bg-blue-500 text-white",
        active && color === "yellow" &&
          "bg-yellow-400 text-slate-900",
        !active &&
          "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
      )}
    >
      {label}
    </button>
  );
}