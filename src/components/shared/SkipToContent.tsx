"use client";

/**
 * @fileoverview Skip-to-content link for keyboard accessibility
 *
 * Hidden by default, appears when focused via Tab key.
 * Lets keyboard users skip past the header to the main content.
 */

/**
 * Accessible skip link — hidden until focused.
 * Place at the very top of the body element.
 */
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
    >
      Skip to main content
    </a>
  );
}