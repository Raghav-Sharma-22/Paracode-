/**
 * @fileoverview NextAuth.js type augmentation for ParaCode
 *
 * Extends the default NextAuth Session and JWT types to include
 * the user's database ID and display name.
 *
 * This file is picked up automatically by TypeScript via the
 * types field in tsconfig.json — no import needed.
 *
 * @see https://next-auth.js.org/getting-started/typescript
 */

import type { DefaultSession, DefaultUser } from "next-auth";
import type { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  /**
   * Extends the built-in Session.user shape.
   * Available in components via useSession() and getServerSession().
   */
  interface Session {
    user: {
      /** The user's database UUID from the Prisma User table */
      id: string;

      /** The user's chosen display name */
      name: string;

      /** The user's email address */
      email: string;

      /** URL to the user's avatar image if set */
      image: string | null;
    } & DefaultSession["user"];
  }

  /**
   * Extends the built-in User shape returned from the authorize callback.
   * Used in the credentials provider in authOptions.ts.
   */
  interface User extends DefaultUser {
    /** Database UUID included in the JWT after login */
    id: string;

    /** Display name from the User table */
    name: string;
  }
}

declare module "next-auth/jwt" {
  /**
   * Extends the JWT token shape.
   * The user ID is written here in the jwt callback
   * then read in the session callback.
   */
  interface JWT extends DefaultJWT {
    /** Persisted from User.id into the encoded token */
    id: string;

    /** Persisted display name — avoids an extra DB lookup on every request */
    name: string;
  }
}