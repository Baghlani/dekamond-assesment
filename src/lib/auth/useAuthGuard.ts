"use client";

import { ROUTES, User } from "@/lib/utils/types";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./AuthContext";

export interface AuthGuardOptions {
  /**
   * Redirect URL for unauthenticated users
   * @default '/auth'
   */
  redirectTo?: string;

  /**
   * Whether to redirect immediately or wait for auth to finish loading
   * @default false
   */
  immediate?: boolean;

  /**
   * Custom condition function to determine if redirect is needed
   * @param user - Current user object or null
   * @param loading - Whether auth is loading
   * @param pathname - Current pathname
   * @returns boolean - True if redirect is needed
   */
  condition?: (user: User | null, loading: boolean, pathname: string) => boolean;
}

/**
 * Hook to protect routes that require authentication
 * Redirects unauthenticated users to the auth page
 *
 * @param options - Configuration options
 */
export function useAuthGuard(options: AuthGuardOptions = {}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const { redirectTo = ROUTES.AUTH, immediate = false, condition } = options;

  useEffect(() => {
    // Wait for auth to finish loading unless immediate is true
    if (loading && !immediate) {
      return;
    }

    let shouldRedirect: boolean;

    if (condition) {
      // Use custom condition
      shouldRedirect = condition(user, loading, pathname);
    } else {
      // Default condition: redirect if not authenticated and not on auth page
      shouldRedirect = !user && pathname !== ROUTES.AUTH;
    }

    if (shouldRedirect) {
      router.replace(redirectTo);
    }
  }, [user, loading, router, pathname, redirectTo, immediate, condition]);

  return {
    user,
    loading,
    isAuthenticated: !!user,
  };
}

/**
 * Hook to protect routes that require authentication
 * Simple version that redirects to /auth if not authenticated
 */
export function useRequireAuth() {
  return useAuthGuard();
}

/**
 * Hook to redirect authenticated users away from auth pages
 * Useful for login/register pages
 *
 * @param redirectTo - Where to redirect authenticated users (default: '/dashboard')
 */
export function useRedirectIfAuthenticated(redirectTo: string = ROUTES.DASHBOARD) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    // If user is authenticated and on auth page, redirect to dashboard
    if (user && pathname === ROUTES.AUTH) {
      router.replace(redirectTo);
    }
  }, [user, loading, router, pathname, redirectTo]);

  return {
    user,
    loading,
    isAuthenticated: !!user,
  };
}

/**
 * Hook for dashboard pages that require authentication
 * Shows loading state while checking auth
 */
export function useDashboardGuard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Don't redirect while still loading
    if (loading) return;

    // Redirect to auth if not authenticated
    if (!user) {
      router.replace(ROUTES.AUTH);
    }
  }, [user, loading, router, pathname]);

  return {
    user,
    loading,
    isAuthenticated: !!user,
    // Show loading if still loading or if not authenticated (about to redirect)
    showLoading: loading || !user,
  };
}

/**
 * Hook for conditional rendering based on auth state
 * Useful for showing different content for authenticated vs unauthenticated users
 */
export function useAuthState() {
  const { user, loading } = useAuth();

  return {
    user,
    loading,
    isAuthenticated: !!user,
    isGuest: !loading && !user,
  };
}
