"use client";

/**
 * @fileoverview Voice coding button component
 */

import { useEffect, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useVoiceCoding } from "@/hooks/useVoiceCoding";
import { VoiceIndicator } from "./VoiceIndicator";
import { VOICE_MESSAGES } from "@/constants/messages";
import { cn } from "@/lib/utils";

export function VoiceCodingButton() {
  const [mounted, setMounted] = useState(false);
  const { isSupported, isListening, transcript, toggleListening } =
    useVoiceCoding();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    function handleKeyDown(e: KeyboardEvent): void {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        if (isSupported) {
          toggleListening();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleListening, isSupported, mounted]);

  function handleClick(): void {
    if (!isSupported) {
      toast.error(VOICE_MESSAGES.NOT_SUPPORTED);
      return;
    }
    toggleListening();
  }

  if (!mounted) {
    return (
      <Button
        size="icon"
        variant="ghost"
        disabled
        aria-label="Loading voice input..."
        className="text-slate-400"
      >
        <MicOff className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={!isSupported}
        size="icon"
        variant="ghost"
        aria-label={
          isListening ? "Stop voice input" : "Start voice input (or press M)"
        }
        title={
          !isSupported
            ? "Voice input not supported in this browser"
            : isListening
            ? "Click to stop listening"
            : "Click to speak a command (or press M)"
        }
        className={cn(
          "relative transition-all",
          isListening
            ? "bg-red-500 hover:bg-red-600 text-white"
            : "text-slate-600 dark:text-slate-300",
          !isSupported && "opacity-40 cursor-not-allowed"
        )}
      >
        {isListening ? (
          <>
            <Mic className="h-5 w-5" />
            <span className="absolute inset-0 rounded-md bg-red-500 animate-ping opacity-40" />
          </>
        ) : (
          <MicOff className="h-5 w-5" />
        )}
      </Button>

      <VoiceIndicator isListening={isListening} transcript={transcript} />
    </>
  );
}