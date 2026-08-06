import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

export const PROTECTED_PREFIXES = [
  "/dashboard",
  "/lessons",
  "/vocabulary",
  "/flashcards",
  "/stats",
  "/achievements",
  "/settings",
];

const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password"];

/**
 * Edge-safe part of the Auth.js configuration. It is shared with the middleware,
 * therefore it must not import Prisma, bcrypt or any other Node-only module.
 */
export const authConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
  providers: process.env.AUTH_GOOGLE_ID
    ? [
        Google({
          allowDangerousEmailAccountLinking: true,
        }),
      ]
    : [],
  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      const isLoggedIn = Boolean(auth?.user);
      const isProtected = PROTECTED_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      );

      if (isProtected) return isLoggedIn;

      if (isLoggedIn && AUTH_PAGES.includes(pathname)) {
        return Response.redirect(new URL("/dashboard", request.nextUrl));
      }

      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.picture = user.image ?? null;
      }
      return token;
    },
    session({ session, token }) {
      if (token.id && session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
