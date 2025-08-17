import { z } from "zod";

/**
 * Zod schema for Iranian phone number validation
 * Must be 11 digits starting with '09'
 */
export const authSchema = z.object({
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^09\d{9}$/, "Please enter a valid Iranian phone number (11 digits starting with 09)")
    .length(11, "Phone number must be exactly 11 digits"),
});

export type AuthFormData = z.infer<typeof authSchema>;

/**
 * Helper function to format phone number for display
 * @param phone - Phone number string
 * @returns Formatted phone number
 */
export function formatPhoneNumber(phone: string): string {
  // Remove any non-digit characters
  const digits = phone.replace(/\D/g, "");

  // Format as: 09XX XXX XXXX
  if (digits.length >= 4) {
    if (digits.length <= 7) {
      return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    } else {
      return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 11)}`;
    }
  }

  return digits;
}

/**
 * Helper function to validate phone number format
 * @param phone - Phone number to validate
 * @returns boolean - True if valid Iranian phone number
 */
export function isValidIranianPhone(phone: string): boolean {
  return /^09\d{9}$/.test(phone);
}

/**
 * Helper function to clean phone number input
 * @param phone - Raw phone input
 * @returns Cleaned phone number
 */
export function cleanPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  return phone.replace(/\D/g, "");
}
