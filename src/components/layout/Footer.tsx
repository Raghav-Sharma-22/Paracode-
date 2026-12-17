/**
 * @fileoverview Simple, minimal footer for ParaCode
 *
 * Displays a clean single-line bar with copyright and "Made with ❤️" attribution.
 */

import { Heart } from "lucide-react";

/**
 * Site-wide footer displayed at the bottom of pages.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-4 px-4 sm:px-6 lg:px-8 select-none">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        <p>© {currentYear} ParaCode. All rights reserved.</p>
        <p className="flex items-center gap-1.5 font-medium">
          Made with
          <Heart className="h-4 w-4 fill-red-500 text-red-500 shrink-0" />
          for every child, everywhere.
        </p>
      </div>
    </footer>
  );
}