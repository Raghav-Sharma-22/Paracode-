/**
 * @fileoverview User registration API route for ParaCode
 *
 * Handles POST /api/register — creates a new user account with
 * email/password credentials. Validates input with Zod, hashes
 * the password with bcrypt, and creates the user + initial stats
 * in a single transaction.
 */

import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

// ─────────────────────────────────────────────
// Validation Schema
// ─────────────────────────────────────────────

const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password must be at most 100 characters"),
});

// ─────────────────────────────────────────────
// POST Handler
// ─────────────────────────────────────────────

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json();

    // Validate input shape
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      const firstError = validation.error.issues[0]?.message ?? "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { name, email, password } = validation.data;

    // Check for existing user
    const existingUser = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "That email address is already registered." },
        { status: 409 },
      );
    }

    // Hash password with bcrypt (10 salt rounds)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user and initial stats in a transaction
    const newUser = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
        },
      });

      // Initialise user stats record — matches your Prisma schema
      await tx.userStats.create({
        data: {
          userId: user.id,
          totalTime: 0,
          totalBlocks: 0,
          usedRepeat: false,
          usedNote: false,
          usedColor: false,
          usedVoice: false,
        },
      });

      return user;
    });

    return NextResponse.json(
      {
        message: "Account created successfully!",
        user: newUser,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}