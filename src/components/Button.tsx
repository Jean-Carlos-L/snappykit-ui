import { COLORS } from "../constants/colors";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  outline?: boolean;
  color?: keyof typeof COLORS;
  type?: "button" | "submit" | "reset";
  reference?: React.Ref<HTMLButtonElement> | null;
};

export function Button({
  children,
  onClick,
  disabled = false,
  loading = false,
  outline = false,
  color = "primary",
  type = "button",
  reference = null,
}: ButtonProps) {
  const colorStyles = COLORS[color];

  const baseStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    fontSize: "0.875rem",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    transition: "background-color 0.2s ease",
    cursor: disabled || loading ? "not-allowed" : "pointer",
    opacity: disabled || loading ? 0.7 : 1,
    border: "1px solid transparent",
    backgroundColor: outline ? "transparent" : colorStyles.base,
    color: outline ? colorStyles.base : colorStyles.text,
  };

  if (outline) {
    baseStyle.border = `1px solid ${colorStyles.base}`;
    baseStyle.backgroundColor = colorStyles.outlineBg;
  }

  const spinner = (
    <svg
      style={{ width: "1rem", height: "1rem" }}
      className="spinner"
      viewBox="0 0 50 50"
    >
      <circle
        style={{ fill: "none", stroke: "currentColor", strokeWidth: 4 }}
        cx="25"
        cy="25"
        r="20"
        strokeDasharray="90 150"
        strokeLinecap="round"
      />
      <style>
        {`
          .spinner {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </svg>
  );

  return (
    <button
      ref={reference}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{ ...baseStyle, fontWeight: "semibold" }}
    >
      {loading && spinner}
      {loading ? "Loading..." : children}
    </button>
  );
}
