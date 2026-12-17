/**
 * @fileoverview NextAuth.js API route handler for ParaCode
 *
 * This is the catch-all route that handles all NextAuth endpoints:
 * - POST /api/auth/signin
 * - POST /api/auth/signout
 * - GET  /api/auth/session
 * - GET  /api/auth/csrf
 * - GET  /api/auth/providers
 *
 * The [...nextauth] dynamic segment catches all NextAuth paths.
 * Configuration lives in src/lib/authOptions.ts to keep this route thin.
 */

import NextAuth from "next-auth";
import { authOptions } from "@/lib/authOptions";

/**
 * NextAuth handler for both GET and POST requests.
 * App Router requires exporting HTTP method functions by name.
 */
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };