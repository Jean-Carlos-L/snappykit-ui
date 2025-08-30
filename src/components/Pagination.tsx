// src/components/Pagination.tsx
import React from "react";
import { COLORS } from "../constants/colors";

type Variant = "classic" | "modern";

type PaginationProps = {
  page: number;
  totalPages: number;
  onChangePage: (page: number) => void;
  color?: keyof typeof COLORS;
  variant?: Variant;
};

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  onChangePage,
  color = "primary",
  variant = "classic",
}) => {
  const currentColor = COLORS[color];

  const generatePageRange = (): number[] => {
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  if (variant === "modern") {
    const pages = generatePageRange();

    return (
      <div
        style={{
          display: "inline-flex",
          width: "fit-content",
          border: `1px solid ${COLORS.light.outlineBg}`,
          borderRadius: "6px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <button
          onClick={() => onChangePage(page - 1)}
          disabled={page === 1}
          style={{
            padding: "0.5rem 0.75rem",
            fontSize: "0.875rem",
            color: page === 1 ? COLORS.light.text : currentColor.base,
            backgroundColor: "transparent",
            cursor: page === 1 ? "not-allowed" : "pointer",
            border: "none",
          }}
        >
          &lt;
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onChangePage(p)}
            style={{
              padding: "0.5rem 0.75rem",
              fontSize: "0.875rem",
              borderLeft: `1px solid ${COLORS.light.outlineBg}`,
              backgroundColor:
                p === page ? currentColor.base : COLORS.light.base,
              color: p === page ? currentColor.text : COLORS.dark.base,
              cursor: "pointer",
              border: "none",
            }}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onChangePage(page + 1)}
          disabled={page === totalPages}
          style={{
            padding: "0.5rem 0.75rem",
            fontSize: "0.875rem",
            color: page === totalPages ? COLORS.light.text : currentColor.base,
            backgroundColor: "transparent",
            borderLeft: `1px solid ${COLORS.light.outlineBg}`,
            cursor: page === totalPages ? "not-allowed" : "pointer",
            border: "none",
          }}
        >
          &gt;
        </button>
      </div>
    );
  }

  // Estilo clásico
  return (
    <nav
      style={{ marginTop: "1rem", display: "flex", justifyContent: "center" }}
    >
      <ul style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <li style={{ listStyle: "none" }}>
          <button
            onClick={() => onChangePage(page - 1)}
            disabled={page === 1 || totalPages === 0}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              backgroundColor:
                page === 1 || totalPages === 0
                  ? COLORS.light.base
                  : currentColor.base,
              color:
                page === 1 || totalPages === 0
                  ? COLORS.light.text
                  : currentColor.text,
              cursor:
                page === 1 || totalPages === 0 ? "not-allowed" : "pointer",
              border: "none",
            }}
          >
            Anterior
          </button>
        </li>

        <li style={{ listStyle: "none" }}>
          <span style={{ padding: "0.5rem 1rem", color: COLORS.dark.base }}>
            Página {totalPages > 0 ? page : 0} de {totalPages}
          </span>
        </li>

        <li style={{ listStyle: "none" }}>
          <button
            onClick={() => onChangePage(page + 1)}
            disabled={page === totalPages || totalPages === 0}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              backgroundColor:
                page === totalPages || totalPages === 0
                  ? COLORS.light.base
                  : currentColor.base,
              color:
                page === totalPages || totalPages === 0
                  ? COLORS.light.text
                  : currentColor.text,
              cursor:
                page === totalPages || totalPages === 0
                  ? "not-allowed"
                  : "pointer",
              border: "none",
            }}
          >
            Siguiente
          </button>
        </li>
      </ul>
    </nav>
  );
};

