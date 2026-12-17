/**
 * @fileoverview Custom levels API for ParaCode
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/authOptions";
import prisma from "@/lib/prisma";

const customLevelSchema = z.object({
  name: z.string().min(1).max(100),
  storyText: z.string().min(1).max(500),
  gridSize: z.number().int().min(2).max(20),
  robotX: z.number().int().min(0),
  robotY: z.number().int().min(0),
  robotDir: z.enum(["up", "down", "left", "right"]).default("up"),
  starX: z.number().int().min(0).nullable().optional(),
  starY: z.number().int().min(0).nullable().optional(),
  walls: z.array(z.object({ x: z.number(), y: z.number() })).default([]),
  isPublic: z.boolean().default(false),
});

// ─────────────────────────────────────────────
// GET — Fetch User's Custom Levels
// ─────────────────────────────────────────────

export async function GET(): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const levels = await prisma.customLevel.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ levels }, { status: 200 });
  } catch (error) {
    console.error("GET /api/levels error:", error);
    return NextResponse.json(
      { error: "Failed to fetch levels" },
      { status: 500 },
    );
  }
}

// ─────────────────────────────────────────────
// POST — Create Custom Level
// ─────────────────────────────────────────────

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validation = customLevelSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const count = await prisma.customLevel.count({
      where: { userId: session.user.id },
    });

    if (count >= 20) {
      return NextResponse.json(
        { error: "You can save up to 20 custom levels" },
        { status: 400 },
      );
    }

    const level = await prisma.customLevel.create({
      data: {
        userId: session.user.id,
        name: validation.data.name,
        storyText: validation.data.storyText,
        gridSize: validation.data.gridSize,
        robotX: validation.data.robotX,
        robotY: validation.data.robotY,
        robotDir: validation.data.robotDir,
        starX: validation.data.starX ?? null,
        starY: validation.data.starY ?? null,
        walls: validation.data.walls,
        isPublic: validation.data.isPublic,
      },
    });

    return NextResponse.json({ success: true, level }, { status: 201 });
  } catch (error) {
    console.error("POST /api/levels error:", error);
    return NextResponse.json(
      { error: "Failed to create level" },
      { status: 500 },
    );
  }
}