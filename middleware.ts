import { hasAuthCookieFromString } from "@/lib/auth/storage";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Middleware for route protection based on auth cookie
 * This provides routing sugar for better UX (not security)
 *
 * Routes:
 * - /dashboard/* requires auth cookie, redirects to /auth if missing
 * - /auth redirects to /dashboard if auth cookie exists
 * - / redirects to /auth or /dashboard based on auth state
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookies = request.headers.get("cookie") || "";
  const hasAuth = hasAuthCookieFromString(cookies);

  // Dashboard routes - require authentication
  if (pathname.startsWith("/dashboard")) {
    if (!hasAuth) {
      const authUrl = new URL("/auth", request.url);
      return NextResponse.redirect(authUrl);
    }
    return NextResponse.next();
  }

  // Auth route - redirect if already authenticated
  if (pathname === "/auth") {
    if (hasAuth) {
      const dashboardUrl = new URL("/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    }
    return NextResponse.next();
  }

  // Root route - redirect based on auth state
  if (pathname === "/") {
    if (hasAuth) {
      const dashboardUrl = new URL("/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    } else {
      const authUrl = new URL("/auth", request.url);
      return NextResponse.redirect(authUrl);
    }
  }

  return NextResponse.next();
}

/**
 * Configure which routes the middleware should run on
 * Only run on auth, dashboard, and root routes
 */
export const config = {
  matcher: ["/", "/auth", "/dashboard/:path*"],
};
