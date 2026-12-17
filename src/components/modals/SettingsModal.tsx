"use client";

/**
 * @fileoverview Settings modal for ParaCode
 *
 * Allows users to customize sound pack, volume, TTS speed, Dyslexia-friendly font,
 * High Contrast mode, and canvas preferences.
 * Uses native flexbox scrolling (overflow-y-auto) to prevent scroll lock inside Radix Dialogs.
 */

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Settings, RotateCcw, Eye, BookOpen, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useUIStore } from "@/store/useUIStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { SoundPackSelector } from "@/components/shared/SoundPackSelector";

export function SettingsModal() {
  const isOpen = useUIStore((s) => s.openModal === "settings");
  const closeModal = useUIStore((s) => s.closeModal);

  const ttsRate = useSettingsStore((s) => s.ttsRate);
  const setTTSRate = useSettingsStore((s) => s.setTTSRate);
  const soundVolume = useSettingsStore((s) => s.soundVolume);
  const setSoundVolume = useSettingsStore((s) => s.setSoundVolume);
  const showGrid = useSettingsStore((s) => s.showGrid);
  const toggleShowGrid = useSettingsStore((s) => s.toggleShowGrid);
  const showTrail = useSettingsStore((s) => s.showTrail);
  const toggleShowTrail = useSettingsStore((s) => s.toggleShowTrail);

  const dyslexicFont = useSettingsStore((s) => s.dyslexicFont);
  const toggleDyslexicFont = useSettingsStore((s) => s.toggleDyslexicFont);
  const highContrast = useSettingsStore((s) => s.highContrast);
  const toggleHighContrast = useSettingsStore((s) => s.toggleHighContrast);

  const resetSettings = useSettingsStore((s) => s.resetSettings);

  function handleReset(): void {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to defaults?",
    );
    if (confirmed) {
      resetSettings();
      toast.success("Settings reset to defaults!");
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-lg h-[85vh] max-h-[720px] p-0 flex flex-col overflow-hidden">
        {/* Fixed Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Settings className="h-7 w-7 text-indigo-500 shrink-0" />
            Settings
          </DialogTitle>
          <DialogDescription>
            Customise accessibility, sound, and display options
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable Settings Container */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 space-y-8 focus:outline-none custom-scrollbar">
          {/* ♿ Accessibility Section */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider flex items-center gap-2">
              <Eye className="h-4 w-4 text-indigo-500" />
              Accessibility & Visuals
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 cursor-pointer min-h-[44px]">
                <div className="pr-3">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-amber-500 shrink-0" />
                    Dyslexia-Friendly Font
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                    Uses extra-legible font spacing designed for easier reading
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={dyslexicFont}
                  onChange={toggleDyslexicFont}
                  className="h-6 w-6 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500 shrink-0 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 cursor-pointer min-h-[44px]">
                <div className="pr-3">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Eye className="h-4 w-4 text-emerald-500 shrink-0" />
                    High-Contrast Mode
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
                    Sharpens borders and boosts text contrast for better visibility
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={highContrast}
                  onChange={toggleHighContrast}
                  className="h-6 w-6 rounded border-slate-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500 shrink-0 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Sound Pack */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 uppercase tracking-wider flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-pink-500" />
              Sound Pack
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Choose how your coding sounds! Each pack has a different feel.
            </p>
            <SoundPackSelector />
          </div>

          {/* Sound Volume */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-bold uppercase tracking-wider">
                🔊 Sound Volume
              </Label>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {Math.round(soundVolume * 100)}%
              </span>
            </div>
            <Slider
              value={[soundVolume]}
              min={0}
              max={1}
              step={0.1}
              onValueChange={([value]) => {
                if (typeof value === "number") setSoundVolume(value);
              }}
            />
          </div>

          {/* Speech Speed */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm font-bold uppercase tracking-wider">
                🗣️ Speech Speed
              </Label>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {ttsRate}x
              </span>
            </div>
            <Slider
              value={[ttsRate]}
              min={0.5}
              max={2}
              step={0.1}
              onValueChange={([value]) => {
                if (typeof value === "number") setTTSRate(value);
              }}
            />
          </div>

          {/* Canvas Options */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
              🎮 Canvas Options
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 cursor-pointer min-h-[44px]">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Show Grid Lines
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Display grid lines on the white game canvas
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={toggleShowGrid}
                  className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 cursor-pointer min-h-[44px]">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Show Robot Trail
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Show the path the robot has traveled
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={showTrail}
                  onChange={toggleShowTrail}
                  className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Reset Button */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 pb-6">
            <Button
              variant="outline"
              onClick={handleReset}
              className="w-full min-h-[44px] text-red-600 dark:text-red-400 border-red-300 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-950 font-bold"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset All Settings to Defaults
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}