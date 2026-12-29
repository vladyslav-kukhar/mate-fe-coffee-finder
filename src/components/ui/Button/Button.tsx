import { Link, type To } from "react-router";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";

type ButtonVariant = "primary" | "outline" | "accent" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  width?: number | string;
  height?: number | string;
  to?: To;
  icon?: ReactNode;
}

export function Button({
  variant = "primary",
  width,
  height,
  to,
  icon,
  children,
  disabled,
  className = "",
  style,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;
  const size = { width, height, ...style };

  const content = (
    <>
      {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      {children}
    </>
  );

  if (to !== undefined) {
    return disabled ? (
      <span className={classes} style={size} role="link" aria-disabled="true">
        {content}
      </span>
    ) : (
      <Link to={to} className={classes} style={size}>
        {content}
      </Link>
    );
  }

  return (
    <button
      {...props}
      type={type}
      className={classes}
      style={size}
      disabled={disabled}
    >
      {content}
    </button>
  );
}