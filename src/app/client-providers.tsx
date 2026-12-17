"use client";

/**
 * @fileoverview Client-side providers wrapper for ParaCode
 *
 * Wraps the app in the NextAuth SessionProvider, ThemeProvider,
 * and the global Sonner toaster with improved styling.
 */

import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ModalRoot } from "@/components/modals/ModalRoot";

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        {children}
        <ModalRoot />
        <Toaster
          position="bottom-right"
          richColors
          closeButton
          toastOptions={{
            duration: 3000,
            className: "font-medium",
            style: {
              fontSize: "14px",
            },
          }}
        />
      </ThemeProvider>
    </SessionProvider>
  );
}