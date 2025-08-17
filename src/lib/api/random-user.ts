import { ApiException, RandomUserApiResponse, RandomUserResult, User } from "@/lib/utils/types";

const RANDOM_USER_API_URL = "https://randomuser.me/api/";

/**
 * Fetch a random user from the RandomUser.me API
 * @param signal - AbortSignal for request cancellation
 * @returns Promise<User> - Mapped user object
 * @throws ApiException - When API request fails
 */
export async function fetchRandomUser(signal?: AbortSignal): Promise<User> {
  try {
    const response = await fetch(`${RANDOM_USER_API_URL}?results=1&nat=us`, {
      cache: "no-store",
      signal,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new ApiException(
        `Failed to fetch user data: ${response.status} ${response.statusText}`,
        response.status
      );
    }

    const data: RandomUserApiResponse = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new ApiException("No user data received from API");
    }

    const randomUser = data.results[0];
    return mapRandomUserToUser(randomUser);
  } catch (error) {
    if (error instanceof ApiException) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new ApiException("Request was cancelled");
      }

      if (error.message.includes("NetworkError") || error.message.includes("fetch")) {
        throw new ApiException("Network error - please check your connection");
      }

      throw new ApiException(`Unexpected error: ${error.message}`);
    }

    throw new ApiException("An unknown error occurred");
  }
}

/**
 * Map RandomUser API result to internal User type
 * @param randomUser - Raw API result
 * @returns User - Mapped user object
 */
function mapRandomUserToUser(randomUser: RandomUserResult): User {
  return {
    id: randomUser.login.uuid || generateId(),
    firstName: randomUser.name.first,
    lastName: randomUser.name.last,
    email: randomUser.email,
    avatar: randomUser.picture.large,
    phone: undefined, // Will be set separately from form input
  };
}

/**
 * Generate a fallback ID if none is provided
 * @returns string - Random ID
 */
function generateId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Create an AbortController for request cancellation
 * @returns AbortController
 */
export function createAbortController(): AbortController {
  return new AbortController();
}

/**
 * Helper function to check if an error is an API exception
 * @param error - Error to check
 * @returns boolean - True if error is ApiException
 */
export function isApiException(error: unknown): error is ApiException {
  return error instanceof ApiException;
}

/**
 * Get user-friendly error message from API error
 * @param error - Error object
 * @returns string - User-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  if (isApiException(error)) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred";
}
