import { User } from "@/lib/utils/types";

const USER_STORAGE_KEY = "app_user";
const AUTH_COOKIE_NAME = "auth";
const AUTH_COOKIE_VALUE = "1";
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60; // 30 days in seconds

/**
 * Check if we're running in the browser
 * @returns boolean - True if in browser environment
 */
function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Save user data to localStorage and set auth cookie
 * @param user - User object to save
 */
export function saveUser(user: User): void {
  if (!isBrowser()) return;

  try {
    // Save user to localStorage
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));

    // Set auth cookie
    setAuthCookie();
  } catch (error) {
    console.error("Failed to save user data:", error);
  }
}

/**
 * Read user data from localStorage
 * @returns User | null - User object or null if not found/invalid
 */
export function readUser(): User | null {
  if (!isBrowser()) return null;

  try {
    const userData = localStorage.getItem(USER_STORAGE_KEY);
    if (!userData) return null;

    const user = JSON.parse(userData) as User;

    // Validate user object structure
    if (isValidUser(user)) {
      return user;
    }

    // Clear invalid data
    clearUser();
    return null;
  } catch (error) {
    console.error("Failed to read user data:", error);
    clearUser();
    return null;
  }
}

/**
 * Clear user data from localStorage and remove auth cookie
 */
export function clearUser(): void {
  if (!isBrowser()) return;

  try {
    localStorage.removeItem(USER_STORAGE_KEY);
    removeAuthCookie();
  } catch (error) {
    console.error("Failed to clear user data:", error);
  }
}

/**
 * Set the auth cookie
 */
function setAuthCookie(): void {
  if (!isBrowser()) return;

  const cookieString = `${AUTH_COOKIE_NAME}=${AUTH_COOKIE_VALUE}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  document.cookie = cookieString;
}

/**
 * Remove the auth cookie
 */
function removeAuthCookie(): void {
  if (!isBrowser()) return;

  const cookieString = `${AUTH_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  document.cookie = cookieString;
}

/**
 * Check if auth cookie exists
 * @returns boolean - True if auth cookie exists
 */
export function hasAuthCookie(): boolean {
  if (!isBrowser()) return false;

  return document.cookie
    .split(";")
    .some(cookie => cookie.trim().startsWith(`${AUTH_COOKIE_NAME}=${AUTH_COOKIE_VALUE}`));
}

/**
 * Get auth cookie value from request cookies (for middleware)
 * @param cookies - Cookie string from request
 * @returns boolean - True if auth cookie exists
 */
export function hasAuthCookieFromString(cookies: string): boolean {
  if (!cookies) return false;

  return cookies
    .split(";")
    .some(cookie => cookie.trim().startsWith(`${AUTH_COOKIE_NAME}=${AUTH_COOKIE_VALUE}`));
}

/**
 * Validate user object structure
 * @param user - Object to validate
 * @returns boolean - True if valid user object
 */
function isValidUser(user: unknown): user is User {
  if (!user || typeof user !== "object" || user === null) {
    return false;
  }

  const obj = user as Record<string, unknown>;

  return (
    typeof obj.id === "string" &&
    typeof obj.firstName === "string" &&
    typeof obj.lastName === "string" &&
    typeof obj.email === "string" &&
    typeof obj.avatar === "string" &&
    obj.id.length > 0 &&
    obj.firstName.length > 0 &&
    obj.lastName.length > 0 &&
    obj.email.includes("@")
  );
}

/**
 * Generic storage utilities for other data
 */
export const storage = {
  /**
   * Save data to localStorage
   * @param key - Storage key
   * @param value - Value to save
   */
  set<T>(key: string, value: T): void {
    if (!isBrowser()) return;

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to save data for key "${key}":`, error);
    }
  },

  /**
   * Read data from localStorage
   * @param key - Storage key
   * @param defaultValue - Default value if not found
   * @returns T - Stored value or default
   */
  get<T>(key: string, defaultValue: T): T {
    if (!isBrowser()) return defaultValue;

    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue;

      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Failed to read data for key "${key}":`, error);
      return defaultValue;
    }
  },

  /**
   * Remove data from localStorage
   * @param key - Storage key
   */
  remove(key: string): void {
    if (!isBrowser()) return;

    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove data for key "${key}":`, error);
    }
  },

  /**
   * Check if key exists in localStorage
   * @param key - Storage key
   * @returns boolean - True if key exists
   */
  has(key: string): boolean {
    if (!isBrowser()) return false;

    return localStorage.getItem(key) !== null;
  },
};
