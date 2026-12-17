"use client";

/**
 * @fileoverview Mobile warning banner for the play page
 *
 * Shown on small screens where the 4-panel layout doesn't work well.
 * Encourages user to switch to a bigger device.
 */

import { useState, useEffect } from "react";
import { X, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/useMediaQuery";

/**
 * Warning banner shown on mobile devices.
 */
export function MobileWarning() {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setMounted(true);
    // Persist dismissal across page reloads
    const wasDismissed = localStorage.getItem("paracode_mobile_warning_dismissed");
    if (wasDismissed === "true") setDismissed(true);
  }, []);

  function handleDismiss(): void {
    setDismissed(true);
    localStorage.setItem("paracode_mobile_warning_dismissed", "true");
  }

  if (!mounted || !isMobile || dismissed) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 bg-indigo-600 text-white rounded-2xl shadow-2xl p-4">
      <div className="flex items-start gap-3">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white/20 flex-shrink-0">
          <Monitor className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold mb-1">Better on bigger screens!</h3>
          <p className="text-xs text-indigo-100">
            ParaCode works best on a tablet or computer. Some features may be
            hard to use on mobile.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDismiss}
          className="flex-shrink-0 h-8 w-8 text-white hover:bg-white/20"
          aria-label="Dismiss warning"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}