"use client";

/**
 * @fileoverview Character Avatar Component for ParaCode Story Cutscenes
 *
 * Clean avatar rendering with no text clipping or overlapping labels.
 */

import React from "react";
import { cn } from "@/lib/utils";

interface CharacterAvatarProps {
  characterId?: string;
  speaker?: string;
  character?: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const CHARACTER_ICONS: Record<string, { emoji: string; bg: string; border: string }> = {
  robot: {
    emoji: "🤖",
    bg: "bg-gradient-to-br from-indigo-500 to-blue-600",
    border: "border-indigo-300",
  },
  sparkle: {
    emoji: "⭐",
    bg: "bg-gradient-to-br from-amber-400 to-yellow-500",
    border: "border-amber-300",
  },
  "professor bit": {
    emoji: "👨‍🏫",
    bg: "bg-gradient-to-br from-purple-500 to-indigo-600",
    border: "border-purple-300",
  },
  professor: {
    emoji: "👨‍🏫",
    bg: "bg-gradient-to-br from-purple-500 to-indigo-600",
    border: "border-purple-300",
  },
  bugsy: {
    emoji: "🐛",
    bg: "bg-gradient-to-br from-emerald-400 to-teal-600",
    border: "border-emerald-300",
  },
  "queen luna": {
    emoji: "👑",
    bg: "bg-gradient-to-br from-pink-400 to-purple-600",
    border: "border-pink-300",
  },
  narrator: {
    emoji: "📜",
    bg: "bg-gradient-to-br from-slate-600 to-slate-800",
    border: "border-slate-400",
  },
  guide: {
    emoji: "💡",
    bg: "bg-gradient-to-br from-amber-400 to-orange-500",
    border: "border-amber-300",
  },
};

export function CharacterAvatar({
  characterId,
  speaker,
  character,
  className,
}: CharacterAvatarProps) {
  const nameKey = (characterId || speaker || character || "robot").toLowerCase().trim();
  const config = CHARACTER_ICONS[nameKey] || CHARACTER_ICONS.robot;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full shadow-2xl overflow-hidden select-none border-4",
        config.bg,
        config.border,
        className || "w-24 h-24 md:w-28 md:h-28"
      )}
    >
      <span className="text-4xl md:text-5xl transform hover:scale-110 transition-transform duration-200 drop-shadow-md">
        {config.emoji}
      </span>
    </div>
  );
}