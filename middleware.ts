/**
 * Next.js Edge Middleware — RRAI
 *
 * Protects /dashboard/* routes (except /dashboard/login).
 * Redirects unauthenticated requests to /dashboard/login.
 *
 * Session validation: checks for the HttpOnly `rrai_session` cookie set by
 * POST /api/auth/login. The cookie value is a Supabase JWT — we validate it
 * is structurally a non-expired JWT (3-part base64url, exp claim in future).
 * Full signature verification happens server-side in requireAuth() on each
 * API route. Middleware provides lightweight navigation protection only.
 *
 * Architecture v1.7 §7.1, §7.3
 */

import { NextRequest, NextResponse } from "next/server";

// Routes under /dashboard that do NOT require authentication
const PUBLIC_DASHBOARD_PATHS = ["/dashboard/login"];

/** Decode JWT payload from base64url without verifying signature */
function getJwtExpiry(token: string): number | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const padded = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(
      Buffer.from(padded, "base64").toString("utf8")
    ) as { exp?: number };
    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only apply to /dashboard/* routes
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  // Allow public paths
  if (PUBLIC_DASHBOARD_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Validate the rrai_session cookie set by POST /api/auth/login
  const sessionCookie = request.cookies.get("rrai_session");

  const redirectToLogin = () => {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/dashboard/login";
    return NextResponse.redirect(loginUrl);
  };

  if (!sessionCookie?.value) {
    return redirectToLogin();
  }

  // Validate token structure and expiry
  const exp = getJwtExpiry(sessionCookie.value);
  if (exp === null) {
    return redirectToLogin();
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (exp < nowSeconds) {
    // Token expired — redirect to login
    return redirectToLogin();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
