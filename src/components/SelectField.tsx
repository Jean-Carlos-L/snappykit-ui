import { COLORS } from "../constants/colors";
import React, { useState } from "react";

type Option = {
  label: string;
  value: string;
};

type SelectFieldProps = {
  label: string;
  value: string;
  options: Option[];
  onChange: (data: { name: string; value: string }) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  name?: string;
  color?: keyof typeof COLORS;
  floatingLabel?: boolean;
};

export function SelectField({
  label,
  value,
  options,
  onChange,
  placeholder = "",
  disabled = false,
  readOnly = false,
  error = "",
  name = "",
  color = "primary",
  floatingLabel = false,
}: SelectFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value !== "";
  const colorStyles = COLORS[color];

  const wrapperStyle: React.CSSProperties = {
    marginBottom: "1rem",
    position: "relative",
    width: "100%",
  };

  const selectStyle: React.CSSProperties = {
    width: "100%",
    padding: floatingLabel ? "1.25rem 0.75rem 0.5rem" : "0.5rem 0.75rem",
    fontSize: "0.875rem",
    borderRadius: "0.375rem",
    border: `1px solid ${error ? COLORS.danger.base : colorStyles.base}`,
    backgroundColor: readOnly || disabled ? "#f3f3f3" : "#ffffff",
    color: readOnly ? "#777" : "#000",
    outline: "none",
    opacity: disabled ? 0.7 : 1,
    cursor: disabled || readOnly ? "not-allowed" : "pointer",
    transition: "border-color 0.2s ease",
  };

  const labelStyle: React.CSSProperties = floatingLabel
    ? {
        position: "absolute",
        left: "0.75rem",
        top: isFocused || hasValue ? "0.25rem" : "0.75rem",
        fontSize: isFocused || hasValue ? "0.75rem" : "0.875rem",
        color: error
          ? COLORS.danger.base
          : isFocused
          ? colorStyles.base
          : "#666",
        backgroundColor: "#fff",
        padding: "0 0.25rem",
        transition: "all 0.2s ease",
        pointerEvents: "none",
      }
    : {
        display: "block",
        fontSize: "0.875rem",
        fontWeight: 500,
        color: "#333",
        marginBottom: "0.25rem",
      };

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (readOnly || disabled) return;
    onChange({ name: event.target.name, value: event.target.value });
  };

  return (
    <div style={wrapperStyle}>
      <label style={labelStyle}>{label}</label>
      <select
        name={name}
        value={value}
        disabled={disabled}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={selectStyle}
        onChange={handleChange}
      >
        {!floatingLabel && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span
          style={{
            fontSize: "0.75rem",
            color: COLORS.danger.base,
            marginTop: "0.25rem",
            display: "block",
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};
