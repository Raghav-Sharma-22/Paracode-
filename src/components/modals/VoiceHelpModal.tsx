"use client";

/**
 * @fileoverview Voice commands help modal
 *
 * Quick reference of all supported voice commands.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Mic } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";

// ─────────────────────────────────────────────
// Command Data
// ─────────────────────────────────────────────

interface VoiceCommand {
  phrase: string;
  alternatives?: string[];
}

interface VoiceCommandGroup {
  title: string;
  emoji: string;
  commands: VoiceCommand[];
}

const VOICE_COMMAND_GROUPS: VoiceCommandGroup[] = [
  {
    title: "Movement",
    emoji: "🏃",
    commands: [
      { phrase: "Move forward", alternatives: ["Move", "Forward"] },
      { phrase: "Move backward", alternatives: ["Back", "Reverse"] },
      { phrase: "Turn left", alternatives: ["Left"] },
      { phrase: "Turn right", alternatives: ["Right"] },
    ],
  },
  {
    title: "Control",
    emoji: "🔁",
    commands: [
      { phrase: "Repeat", alternatives: ["Loop"] },
      { phrase: "Repeat 5 times", alternatives: ["Repeat five times"] },
      { phrase: "Wait", alternatives: ["Pause"] },
    ],
  },
  {
    title: "Actions",
    emoji: "✨",
    commands: [
      { phrase: "Say hello world", alternatives: ["Speak hello world"] },
      { phrase: "Celebrate", alternatives: ["Dance", "Party"] },
    ],
  },
  {
    title: "Colours",
    emoji: "🎨",
    commands: [
      { phrase: "Colour red", alternatives: ["Change colour to red"] },
      { phrase: "Paint blue" },
      {
        phrase:
          "Colours: red, orange, yellow, green, blue, purple, pink, cyan, white, black",
      },
    ],
  },
  {
    title: "Music",
    emoji: "🎵",
    commands: [
      { phrase: "Play note C" },
      { phrase: "Play G" },
      { phrase: "Notes: C, D, E, F, G, A, B, C5" },
    ],
  },
  {
    title: "Program",
    emoji: "▶️",
    commands: [
      { phrase: "Run", alternatives: ["Run program"] },
      { phrase: "Stop", alternatives: ["Cancel"] },
      { phrase: "Clear", alternatives: ["Clear all"] },
      { phrase: "Undo", alternatives: ["Undo last"] },
    ],
  },
];

// ─────────────────────────────────────────────
// Main Modal Component
// ─────────────────────────────────────────────

/**
 * Voice commands reference modal.
 */
export function VoiceHelpModal() {
  const isOpen = useUIStore((s) => s.openModal === "voiceHelp");
  const closeModal = useUIStore((s) => s.closeModal);

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-2xl max-h-[80vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Mic className="h-7 w-7 text-red-500" />
            Voice Commands
          </DialogTitle>
          <DialogDescription>
            Press the mic button (or M key) and speak these commands
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="px-6 py-4 max-h-[60vh]">
          <div className="space-y-4">
            {VOICE_COMMAND_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                  <span className="text-lg">{group.emoji}</span>
                  {group.title}
                </h3>
                <div className="space-y-1.5 pl-2">
                  {group.commands.map((cmd, i) => (
                    <div
                      key={i}
                      className="flex flex-wrap items-center gap-2 text-sm py-1"
                    >
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium">
                        <Mic className="h-3 w-3 text-red-500" />
                        {cmd.phrase}
                      </span>
                      {cmd.alternatives?.map((alt, j) => (
                        <span
                          key={j}
                          className="text-xs text-slate-500 dark:text-slate-400"
                        >
                          or &quot;{alt}&quot;
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900">
            <p className="text-sm text-indigo-900 dark:text-indigo-200">
              💡 <strong>Tip:</strong> Press{" "}
              <kbd className="px-1.5 py-0.5 text-xs bg-white dark:bg-slate-800 rounded border">
                M
              </kbd>{" "}
              anywhere on the page to toggle the microphone.
            </p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}