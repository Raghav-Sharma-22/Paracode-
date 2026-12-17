/**
 * @fileoverview User profile API for ParaCode
 */

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

export async function GET(): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        stats: true,
        progress: {
          where: { done: true },
        },
        badges: true,
        customLevels: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const completedCount = user.progress.length;
    const totalStars = user.progress.reduce((sum, p) => sum + p.stars, 0);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          joinedAt: user.createdAt.toISOString(),
          stats: user.stats
            ? {
                totalTime: user.stats.totalTime,
                totalBlocks: user.stats.totalBlocks,
                usedRepeat: user.stats.usedRepeat,
                usedNote: user.stats.usedNote,
                usedColor: user.stats.usedColor,
                usedVoice: user.stats.usedVoice,
              }
            : null,
          counts: {
            levelsCompleted: completedCount,
            totalStars,
            badgesEarned: user.badges.length,
            customLevels: user.customLevels.length,
          },
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/user error:", error);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 },
    );
  }
}