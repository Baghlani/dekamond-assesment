"use client";

import { AuthContextType, ROUTES, User } from "@/lib/utils/types";
import { useRouter } from "next/navigation";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { clearUser, readUser, saveUser } from "./storage";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Hydrate user state from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = readUser();
      if (savedUser) {
        setUser(savedUser);
      }
    } catch (error) {
      console.error("Failed to hydrate user state:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(
    async (userData: User): Promise<void> => {
      try {
        setLoading(true);

        // Save user data
        saveUser(userData);
        setUser(userData);

        // Redirect to dashboard
        router.replace(ROUTES.DASHBOARD);
      } catch (error) {
        console.error("Login failed:", error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    try {
      setLoading(true);

      // Clear user data
      clearUser();
      setUser(null);

      // Redirect to auth page
      router.replace(ROUTES.AUTH);
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const contextValue: AuthContextType = {
    user,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

/**
 * Hook to use auth context
 * @returns AuthContextType - Auth context value
 * @throws Error - If used outside AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

/**
 * Hook to get current user
 * @returns User | null - Current user or null
 */
export function useUser(): User | null {
  const { user } = useAuth();
  return user;
}

/**
 * Hook to check if user is authenticated
 * @returns boolean - True if user is authenticated
 */
export function useIsAuthenticated(): boolean {
  const { user, loading } = useAuth();
  return !loading && user !== null;
}

/**
 * Hook to check if auth is loading
 * @returns boolean - True if auth is loading
 */
export function useAuthLoading(): boolean {
  const { loading } = useAuth();
  return loading;
}
