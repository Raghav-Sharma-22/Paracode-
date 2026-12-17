"use client";

/**
 * @fileoverview Theme provider for ParaCode
 *
 * Hydrates the dark mode setting from localStorage on mount
 * and applies the `dark` class to the document root.
 *
 * Wrapped around the app inside ClientProviders so dark mode
 * works globally across all pages.
 */

import { useEffect, type ReactNode } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Loads persisted theme preference and applies it to <html>.
 * Runs once on mount. Renders children unchanged.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const hydrateFromStorage = useSettingsStore((s) => s.hydrateFromStorage);
  const isHydrated = useSettingsStore((s) => s.isHydrated);

  useEffect(() => {
    if (!isHydrated) {
      hydrateFromStorage();
    }
  }, [isHydrated, hydrateFromStorage]);

  return <>{children}</>;
}