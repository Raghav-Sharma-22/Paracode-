/**
 * @fileoverview Badge API routes for ParaCode
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";
import { getBadgeById } from "@/data/badges";

const badgeSchema = z.object({
  badgeId: z.string().min(1).max(100),
});

// ─────────────────────────────────────────────
// GET — Fetch Earned Badges
// ─────────────────────────────────────────────

export async function GET(): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const badges = await prisma.userBadge.findMany({
      where: { userId: session.user.id },
      orderBy: { earnedAt: "desc" },
    });

    const earnedBadges = badges.map((b) => ({
      badgeId: b.badgeKey,
      earnedAt: b.earnedAt.toISOString(),
      seen: true,
    }));

    return NextResponse.json({ badges: earnedBadges }, { status: 200 });
  } catch (error) {
    console.error("GET /api/badges error:", error);
    return NextResponse.json(
      { error: "Failed to fetch badges" },
      { status: 500 },
    );
  }
}

// ─────────────────────────────────────────────
// POST — Award Badge
// ─────────────────────────────────────────────

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = badgeSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { badgeId } = validation.data;
    const userId = session.user.id;

    const badgeDefinition = getBadgeById(badgeId);
    if (!badgeDefinition) {
      return NextResponse.json(
        { error: "Badge does not exist" },
        { status: 400 },
      );
    }

    const badge = await prisma.userBadge.upsert({
      where: {
        userId_badgeKey: {
          userId,
          badgeKey: badgeId,
        },
      },
      create: {
        userId,
        badgeKey: badgeId,
      },
      update: {},
    });

    return NextResponse.json(
      {
        success: true,
        badge: {
          badgeId: badge.badgeKey,
          earnedAt: badge.earnedAt.toISOString(),
          seen: true,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/badges error:", error);
    return NextResponse.json(
      { error: "Failed to award badge" },
      { status: 500 },
    );
  }
}