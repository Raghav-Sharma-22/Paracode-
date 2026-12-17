/**
 * @fileoverview NextAuth.js configuration for ParaCode
 *
 * Uses JWT session strategy with CredentialsProvider.
 * NO Prisma adapter — required for credentials + JWT to work correctly.
 * User accounts are still stored in the User table (managed manually).
 */

import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";

// ─────────────────────────────────────────────
// Login Validation Schema
// ─────────────────────────────────────────────

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// ─────────────────────────────────────────────
// NextAuth Configuration
// ─────────────────────────────────────────────

export const authOptions: NextAuthOptions = {
  // ─────────────────────────────────────────
  // Session Strategy — JWT (required for CredentialsProvider)
  // ─────────────────────────────────────────

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // ─────────────────────────────────────────
  // Providers
  // ─────────────────────────────────────────

  providers: [
    CredentialsProvider({
      name: "Email and Password",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "you@example.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        // Validate input shape
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        // Look up the user
        const user = await prisma.user.findUnique({
          where: { email },
          select: {
            id: true,
            name: true,
            email: true,
            password: true,
            image: true,
          },
        });

        if (!user || !user.password) return null;

        // Verify password hash
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) return null;

        // Return the user shape expected by NextAuth
        return {
          id: user.id,
          name: user.name ?? "Learner",
          email: user.email ?? "",
          image: user.image ?? null,
        };
      },
    }),
  ],

  // ─────────────────────────────────────────
  // Callbacks — Populate JWT and Session with user.id
  // ─────────────────────────────────────────

  callbacks: {
    /**
     * jwt callback — writes user ID into the JWT token.
     */
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name ?? "Learner";
      }
      return token;
    },

    /**
     * session callback — reads user ID from token into session.
     */
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.name = (token.name as string) ?? "Learner";
      }
      return session;
    },
  },

  // ─────────────────────────────────────────
  // Pages
  // ─────────────────────────────────────────

  pages: {
    signIn: "/login",
    error: "/login",
  },

  // ─────────────────────────────────────────
  // Security
  // ─────────────────────────────────────────

  secret: process.env.NEXTAUTH_SECRET,

  debug: process.env.NODE_ENV === "development",
};