"use client";

/**
 * @fileoverview Hidden ARIA live region for screen readers (Sprint C4)
 *
 * Speaks program execution updates, level completions, and error messages
 * in real-time for visually impaired children.
 */

import { useUIStore } from "@/store/useUIStore";

export function ScreenReaderAnnouncer() {
  const announcement = useUIStore((s) => s.screenReaderAnnouncement);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      aria-relevant="additions text"
      className="sr-only absolute w-px h-px p-0 -m-px overflow-hidden clip-rect-0 border-0"
    >
      {announcement ?? ""}
    </div>
  );
}