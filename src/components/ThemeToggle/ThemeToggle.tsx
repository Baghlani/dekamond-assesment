"use client";

import { Button } from "@/components/ui/Button/Button";
import { storage } from "@/lib/auth/storage";
import { Theme } from "@/lib/utils/types";
import React, { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "app_theme";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Get the user's preferred color scheme from system settings
 * @returns Theme - 'light' or 'dark'
 */
function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * Get the stored theme or fallback to system preference
 * @returns Theme - 'light' or 'dark'
 */
function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const storedTheme = storage.get<Theme | null>(THEME_STORAGE_KEY, null);
  return storedTheme || getSystemTheme();
}

/**
 * Apply theme to the document
 * @param theme - Theme to apply
 */
function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") return;

  const html = document.documentElement;

  if (theme === "dark") {
    html.setAttribute("data-theme", "dark");
  } else {
    html.removeAttribute("data-theme");
  }
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const initialTheme = getInitialTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);
    setMounted(true);
  }, []);

  // Listen for system theme changes
  useEffect(() => {
    if (!mounted) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if no theme is stored (user hasn't set preference)
      const storedTheme = storage.get<Theme | null>(THEME_STORAGE_KEY, null);
      if (!storedTheme) {
        const newTheme = e.matches ? "dark" : "light";
        setTheme(newTheme);
        applyTheme(newTheme);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [mounted]);

  const toggleTheme = () => {
    const newTheme: Theme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    applyTheme(newTheme);
    storage.set(THEME_STORAGE_KEY, newTheme);
  };

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className={className} disabled aria-label="Toggle theme">
        <span aria-hidden="true">🌙</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className={className}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <span aria-hidden="true">{theme === "light" ? "🌙" : "☀️"}</span>
    </Button>
  );
}

/**
 * Hook to use theme state and controls
 * @returns Object with theme state and controls
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initialTheme = getInitialTheme();
    setTheme(initialTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    applyTheme(newTheme);
    storage.set(THEME_STORAGE_KEY, newTheme);
  };

  const setThemePreference = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    storage.set(THEME_STORAGE_KEY, newTheme);
  };

  return {
    theme,
    mounted,
    toggleTheme,
    setTheme: setThemePreference,
    isDark: theme === "dark",
    isLight: theme === "light",
  };
}

/**
 * Provider component for theme context (optional)
 * Can be used if we need theme state in multiple components
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize theme on app start
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);
  }, []);

  return <>{children}</>;
}
