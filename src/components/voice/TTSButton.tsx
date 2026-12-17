"use client";

/**
 * @fileoverview TTS toggle button component
 *
 * Standalone button that can be placed on any page to toggle
 * text-to-speech narration. The header uses its own inline
 * version — this is for use elsewhere (e.g. inside modals).
 */

import { Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSettingsStore } from "@/store/useSettingsStore";
import { isTTSSupported } from "@/lib/speech";
import { TTS_MESSAGES } from "@/constants/messages";
import { cn } from "@/lib/utils";

interface TTSButtonProps {
  variant?: "ghost" | "outline";
  size?: "sm" | "default" | "icon";
  showLabel?: boolean;
}

/**
 * Toggle button for text-to-speech narration.
 */
export function TTSButton({
  variant = "ghost",
  size = "icon",
  showLabel = false,
}: TTSButtonProps) {
  const ttsEnabled = useSettingsStore((s) => s.ttsEnabled);
  const toggleTTSEnabled = useSettingsStore((s) => s.toggleTTSEnabled);

  const supported = isTTSSupported();

  function handleToggle(): void {
    if (!supported) {
      toast.error(TTS_MESSAGES.NOT_SUPPORTED);
      return;
    }
    toggleTTSEnabled();
    toast.success(ttsEnabled ? TTS_MESSAGES.TTS_OFF : TTS_MESSAGES.TTS_ON);
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleToggle}
      disabled={!supported}
      aria-label={ttsEnabled ? "Turn off text to speech" : "Turn on text to speech"}
      title={
        !supported
          ? "Text to speech not supported"
          : ttsEnabled
          ? "TTS is ON"
          : "TTS is OFF"
      }
      className={cn(
        "transition-colors",
        ttsEnabled &&
          "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950"
      )}
    >
      {ttsEnabled ? (
        <Volume2 className="h-4 w-4" />
      ) : (
        <VolumeX className="h-4 w-4" />
      )}
      {showLabel && (
        <span className="ml-2">{ttsEnabled ? "TTS On" : "TTS Off"}</span>
      )}
    </Button>
  );
}