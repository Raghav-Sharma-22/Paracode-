/**
 * @fileoverview Level progress API routes for ParaCode
 *
 * GET  /api/progress → Fetch all level progress for current user
 * POST /api/progress → Save/update level progress (upserts)
 *
 * All routes require authentication. Returns 401 if not signed in.
 */

import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

// ─────────────────────────────────────────────
// Validation Schema
// ─────────────────────────────────────────────

const progressSchema = z.object({
  levelId: z.string().min(1).max(50),
  completed: z.boolean(),
  stars: z.number().int().min(0).max(3),
  bestBlockCount: z.number().int().min(0).nullable(),
});

// ─────────────────────────────────────────────
// Level ID Conversion Helpers
// ─────────────────────────────────────────────

/**
 * Converts string level ID like "level-3" to numeric ID for DB storage.
 *
 * @param id - Level ID string e.g. "level-5"
 * @returns Numeric level ID e.g. 5
 */
function levelIdToInt(id: string): number {
  const match = id.match(/(\d+)/);
  return match ? parseInt(match[1] ?? "0", 10) : 0;
}

/**
 * Converts numeric DB ID back to string like "level-3".
 *
 * @param id - Numeric level ID e.g. 5
 * @returns Level ID string e.g. "level-5"
 */
function intToLevelId(id: number): string {
  return `level-${id}`;
}

// ─────────────────────────────────────────────
// GET — Fetch All Progress
// ─────────────────────────────────────────────

/**
 * GET /api/progress
 * Returns all level progress records for the current user as a map keyed by levelId.
 */
export async function GET(): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const progress = await prisma.userProgress.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
    });

    // Transform to client shape (map keyed by string levelId)
    const progressMap: Record<
      string,
      {
        levelId: string;
        completed: boolean;
        stars: number;
        bestBlockCount: number | null;
        completedAt: string | null;
      }
    > = {};

    for (const record of progress) {
      const stringId = intToLevelId(record.levelId);
      progressMap[stringId] = {
        levelId: stringId,
        completed: record.done,
        stars: record.stars,
        bestBlockCount: record.bestBlocks,
        completedAt: record.done ? record.updatedAt.toISOString() : null,
      };
    }

    return NextResponse.json({ progress: progressMap }, { status: 200 });
  } catch (error) {
    console.error("GET /api/progress error:", error);
    return NextResponse.json(
      { error: "Failed to fetch progress" },
      { status: 500 },
    );
  }
}

// ─────────────────────────────────────────────
// POST — Save/Update Progress
// ─────────────────────────────────────────────

/**
 * POST /api/progress
 * Upserts a level progress record. Merges best stars and lowest block count.
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = progressSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { levelId, completed, stars, bestBlockCount } = validation.data;
    const userId = session.user.id;
    const numericLevelId = levelIdToInt(levelId);

    // Find existing record to merge with
    const existing = await prisma.userProgress.findUnique({
      where: { userId_levelId: { userId, levelId: numericLevelId } },
    });

    // Keep best stars and lowest block count
    const finalStars = existing ? Math.max(existing.stars, stars) : stars;
    const finalBestBlocks =
      existing?.bestBlocks !== null && existing?.bestBlocks !== undefined
        ? bestBlockCount !== null
          ? Math.min(existing.bestBlocks, bestBlockCount)
          : existing.bestBlocks
        : bestBlockCount;

    const upserted = await prisma.userProgress.upsert({
      where: { userId_levelId: { userId, levelId: numericLevelId } },
      create: {
        userId,
        levelId: numericLevelId,
        done: completed,
        stars: finalStars,
        bestBlocks: finalBestBlocks,
        unlocked: true,
        attempts: 1,
      },
      update: {
        done: completed || existing?.done || false,
        stars: finalStars,
        bestBlocks: finalBestBlocks,
        attempts: (existing?.attempts ?? 0) + 1,
      },
    });

    return NextResponse.json(
      {
        success: true,
        progress: {
          levelId: intToLevelId(upserted.levelId),
          completed: upserted.done,
          stars: upserted.stars,
          bestBlockCount: upserted.bestBlocks,
          completedAt: upserted.done ? upserted.updatedAt.toISOString() : null,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/progress error:", error);
    return NextResponse.json(
      { error: "Failed to save progress" },
      { status: 500 },
    );
  }
}