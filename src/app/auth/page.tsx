"use client";

import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { createAbortController, fetchRandomUser, getErrorMessage } from "@/lib/api/random-user";
import { useAuth } from "@/lib/auth/AuthContext";
import { useRedirectIfAuthenticated } from "@/lib/auth/useAuthGuard";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./auth.module.scss";
import { AuthFormData, authSchema, cleanPhoneNumber } from "./auth.schema";

export default function AuthPage() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if already authenticated
  useRedirectIfAuthenticated();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setFocus,
    setValue,
    watch,
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    mode: "onBlur",
  });

  const phoneValue = watch("phone", "");

  const onSubmit = async (data: AuthFormData) => {
    const abortController = createAbortController();

    try {
      setIsLoading(true);
      setError(null);

      // Clean the phone number
      const cleanPhone = cleanPhoneNumber(data.phone);

      // Fetch random user from API
      const user = await fetchRandomUser(abortController.signal);

      // Add phone number to user object
      const userWithPhone = {
        ...user,
        phone: cleanPhone,
      };

      // Login user
      await login(userWithPhone);
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);

      // Focus the phone input on error
      setTimeout(() => {
        setFocus("phone");
      }, 100);
    } finally {
      setIsLoading(false);
    }

    // Cleanup
    return () => {
      abortController.abort();
    };
  };

  // Handle phone input formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const cleaned = cleanPhoneNumber(value);

    // Limit to 11 digits
    if (cleaned.length <= 11) {
      setValue("phone", cleaned, { shouldValidate: true });
    }
  };

  const isFormLoading = isLoading || isSubmitting;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Enter your Iranian phone number to continue</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
          <div className={styles.inputGroup}>
            <Input
              {...register("phone")}
              type="tel"
              inputMode="numeric"
              placeholder="09123456789"
              label="Phone Number"
              error={errors.phone?.message}
              disabled={isFormLoading}
              autoComplete="tel"
              dir="ltr"
              onChange={handlePhoneChange}
              value={phoneValue}
              helperText="Enter your 11-digit Iranian phone number starting with 09"
            />
          </div>

          {error && (
            <div className={styles.errorMessage} role="alert" aria-live="polite">
              <span className={styles.errorIcon} aria-hidden="true">
                ⚠️
              </span>
              <span>{error}</span>
            </div>
          )}

          <Button
            type="submit"
            loading={isFormLoading}
            disabled={isFormLoading}
            fullWidth
            size="lg"
            className={styles.submitButton}
          >
            {isFormLoading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className={styles.footer}>
          <p className={styles.footerText}>
            We&apos;ll fetch your profile information automatically after verification
          </p>
        </div>
      </div>
    </div>
  );
}
