"use client";

import clsx from "clsx";
import React, { forwardRef, useId } from "react";
import styles from "./Input.module.scss";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || `input-${props.name || generatedId}`;
    const errorId = error ? `${inputId}-error` : undefined;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;

    const describedBy =
      [error ? errorId : undefined, helperText ? helperTextId : undefined].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className={clsx(styles.wrapper, className)}>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={clsx(styles.input, error && styles.inputError)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          {...props}
        />

        {error && (
          <span id={errorId} className={styles.error} role="alert" aria-live="polite">
            {error}
          </span>
        )}

        {helperText && !error && (
          <span id={helperTextId} className={styles.helperText}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
