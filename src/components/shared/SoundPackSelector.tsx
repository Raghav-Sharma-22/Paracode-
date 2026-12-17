"use client";

/**
 * @fileoverview Sound pack selection component
 *
 * Lets users choose between different sound themes.
 * Plays a preview sound when selecting a pack.
 */

import { useSettingsStore, type SoundPackId } from "@/store/useSettingsStore";
import { playNote } from "@/lib/audio";
import { cn } from "@/lib/utils";

interface SoundPack {
  id: SoundPackId;
  name: string;
  emoji: string;
  description: string;
  colour: string;
}

const SOUND_PACKS: SoundPack[] = [
  {
    id: "classic",
    name: "Classic",
    emoji: "🎹",
    description: "Warm and friendly",
    colour: "from-blue-500 to-cyan-500",
  },
  {
    id: "chip",
    name: "Chiptune",
    emoji: "👾",
    description: "Retro 8-bit style",
    colour: "from-purple-500 to-pink-500",
  },
  {
    id: "cute",
    name: "Cute",
    emoji: "🌸",
    description: "Soft and gentle",
    colour: "from-pink-400 to-rose-400",
  },
  {
    id: "space",
    name: "Space",
    emoji: "🚀",
    description: "Futuristic vibes",
    colour: "from-indigo-500 to-purple-500",
  },
];

/**
 * Grid of sound pack options with preview on selection.
 */
export function SoundPackSelector() {
  const currentPack = useSettingsStore((s) => s.soundPack);
  const setSoundPack = useSettingsStore((s) => s.setSoundPack);

  function handleSelect(packId: SoundPackId): void {
    setSoundPack(packId);
    // Preview: play a quick note after switching
    setTimeout(() => playNote("G4", 300), 100);
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {SOUND_PACKS.map((pack) => (
        <button
          key={pack.id}
          type="button"
          onClick={() => handleSelect(pack.id)}
          className={cn(
            "relative p-4 rounded-xl border-2 text-left transition-all",
            "hover:shadow-lg hover:-translate-y-0.5",
            currentPack === pack.id
              ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950 shadow-md"
              : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900",
          )}
        >
          <div
            className={cn(
              "inline-flex items-center justify-center h-10 w-10 rounded-lg",
              "text-white text-xl mb-2",
              `bg-gradient-to-br ${pack.colour}`,
            )}
          >
            {pack.emoji}
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {pack.name}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {pack.description}
          </p>
          {currentPack === pack.id && (
            <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-indigo-500" />
          )}
        </button>
      ))}
    </div>
  );
}