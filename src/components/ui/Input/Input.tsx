import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import styles from "./Input.module.scss";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "width"> {
  label?: string;
  icon?: ReactNode;
  width?: number | string;
  error?: string;
}

export function Input({
  label,
  icon,
  width = "100%",
  error,
  id,
  type = "text",
  disabled,
  className = "",
  style,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div
      className={`${styles.field} ${className}`}
      style={{ width, ...style }}
    >
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}

      <div
        className={[
          styles.control,
          error && !disabled ? styles.invalid : "",
          disabled ? styles.disabled : "",
        ].filter(Boolean).join(" ")}
      >
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}

        <input
          {...props}
          id={inputId}
          type={type}
          disabled={disabled}
          className={styles.input}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : props["aria-describedby"]}
        />
      </div>

      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}