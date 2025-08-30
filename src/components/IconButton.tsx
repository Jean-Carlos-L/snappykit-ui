// src/components/IconButton.tsx
import React from "react";
import { COLORS } from "../constants/colors";

type ColorVariant = keyof typeof COLORS;

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  color?: ColorVariant;
  ariaLabel?: string;
}

export function IconButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  color = "primary",
  ariaLabel = "Icon Button",
}: IconButtonProps) {
  const colorSet = COLORS[color];

  const baseStyles: React.CSSProperties = {
    padding: 8,
    borderRadius: "9999px",
    border: "none",
    backgroundColor: "transparent",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    cursor: disabled || loading ? "not-allowed" : "pointer",
    transition: "background-color 0.3s",
    color: colorSet.base,
  };

  const hoverStyles: React.CSSProperties =
    disabled || loading
      ? {}
      : {
          backgroundColor: colorSet.outlineBg,
        };

  const spinner = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      style={{ width: 20, height: 20 }}
      xmlns="http://www.w3.org/2000/svg"
      className="spinner"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={colorSet.base}
        strokeWidth="4"
        strokeDasharray="60"
        strokeDashoffset="20"
        strokeLinecap="round"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          repeatCount="indefinite"
          dur="1s"
          from="0 12 12"
          to="360 12 12"
        />
      </circle>
    </svg>
  );

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      style={{ ...baseStyles, ...(hoverStyles as React.CSSProperties) }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.backgroundColor = colorSet.outlineBg;
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.backgroundColor = "transparent";
        }
      }}
    >
      {loading ? spinner : children}
    </button>
  );
}
