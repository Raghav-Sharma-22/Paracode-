/**
 * @fileoverview User stats API for ParaCode
 *
 * GET  /api/stats → Fetch user stats
 * POST /api/stats → Update stats (accumulates values)
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

const statsUpdateSchema = z.object({
  totalTime: z.number().int().min(0).optional(),
  totalBlocks: z.number().int().min(0).optional(),
  usedRepeat: z.boolean().optional(),
  usedNote: z.boolean().optional(),
  usedColor: z.boolean().optional(),
  usedVoice: z.boolean().optional(),
});

// ─────────────────────────────────────────────
// GET — Fetch Stats
// ─────────────────────────────────────────────

export async function GET(): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Create stats row if missing (shouldn't happen normally)
    const stats = await prisma.userStats.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        totalTime: 0,
        totalBlocks: 0,
        usedRepeat: false,
        usedNote: false,
        usedColor: false,
        usedVoice: false,
      },
      update: {},
    });

    return NextResponse.json(
      {
        stats: {
          totalTime: stats.totalTime,
          totalBlocks: stats.totalBlocks,
          usedRepeat: stats.usedRepeat,
          usedNote: stats.usedNote,
          usedColor: stats.usedColor,
          usedVoice: stats.usedVoice,
          createdAt: stats.createdAt.toISOString(),
          updatedAt: stats.updatedAt.toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 },
    );
  }
}

// ─────────────────────────────────────────────
// POST — Update Stats
// ─────────────────────────────────────────────

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = statsUpdateSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const updates = validation.data;
    const userId = session.user.id;

    // Get existing stats first for accumulation
    const existing = await prisma.userStats.upsert({
      where: { userId },
      create: {
        userId,
        totalTime: updates.totalTime ?? 0,
        totalBlocks: updates.totalBlocks ?? 0,
        usedRepeat: updates.usedRepeat ?? false,
        usedNote: updates.usedNote ?? false,
        usedColor: updates.usedColor ?? false,
        usedVoice: updates.usedVoice ?? false,
      },
      update: {
        // Accumulate numeric stats, OR boolean flags
        totalTime:
          updates.totalTime !== undefined
            ? { increment: updates.totalTime }
            : undefined,
        totalBlocks:
          updates.totalBlocks !== undefined
            ? { increment: updates.totalBlocks }
            : undefined,
        usedRepeat: updates.usedRepeat ? true : undefined,
        usedNote: updates.usedNote ? true : undefined,
        usedColor: updates.usedColor ? true : undefined,
        usedVoice: updates.usedVoice ? true : undefined,
      },
    });

    return NextResponse.json(
      {
        success: true,
        stats: {
          totalTime: existing.totalTime,
          totalBlocks: existing.totalBlocks,
          usedRepeat: existing.usedRepeat,
          usedNote: existing.usedNote,
          usedColor: existing.usedColor,
          usedVoice: existing.usedVoice,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/stats error:", error);
    return NextResponse.json(
      { error: "Failed to update stats" },
      { status: 500 },
    );
  }
}