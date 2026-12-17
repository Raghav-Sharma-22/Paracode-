/**
 * @fileoverview Prisma client singleton for ParaCode
 *
 * Exports a single PrismaClient instance shared across the app.
 * In development, the instance is attached to the global object
 * to prevent creating a new connection on every hot reload.
 *
 * @see https://www.prisma.io/docs/guides/other/troubleshooting-orm/help-articles/nextjs-prisma-client-dev-practices
 */

import { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────
// Global Type Extension
// ─────────────────────────────────────────────

/**
 * Extends the Node.js global type to hold the cached Prisma instance.
 * This prevents TypeScript errors when reading globalThis.prisma.
 */
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// ─────────────────────────────────────────────
// Prisma Singleton
// ─────────────────────────────────────────────

/**
 * Shared Prisma client instance.
 *
 * In production: a new PrismaClient is created once per process.
 * In development: the instance is stored on globalThis to survive
 * hot module replacement without exhausting database connections.
 */
const prisma: PrismaClient =
  globalThis.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

export default prisma;