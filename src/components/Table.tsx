import React, { useEffect, useState } from "react";

function areObjectsEqual(
  a: Record<string, any>,
  b: Record<string, any>
): boolean {
  if (a === b) return true;
  if (
    typeof a !== "object" ||
    typeof b !== "object" ||
    a === null ||
    b === null
  )
    return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;

    const valA = a[key];
    const valB = b[key];

    const bothAreObjects =
      typeof valA === "object" &&
      valA !== null &&
      typeof valB === "object" &&
      valB !== null;

    if (bothAreObjects) {
      if (!areObjectsEqual(valA, valB)) return false;
    } else {
      if (valA !== valB) return false;
    }
  }

  return true;
}

export interface Column<T> {
  header: string;
  accessor: string;
  render?: (value: any, row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  showIndex?: boolean;
  showCheckbox?: boolean;
  selected?: T[];
  onSelect?: (selected: T[]) => void;
  loading?: boolean;
}

export function Table<T extends Record<string, any>>({
  columns = [],
  data = [],
  showIndex = false,
  showCheckbox = false,
  onSelect = () => {},
  loading = false,
  selected = [],
}: TableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const toggleRow = (row: T) => {
    const exists = selectedRows.includes(row);
    const updated = exists
      ? selectedRows.filter((r) => r !== row)
      : [...selectedRows, row];
    setSelectedRows(updated);
    onSelect?.(updated);
  };

  const renderCell = (item: T, column: Column<T>) => {
    if (typeof column.render === "function") {
      return column.render(item[column.accessor], item);
    }
    return item[column.accessor];
  };

  useEffect(() => {
    if (selected.length > 0 && selectedRows.length === 0) {
      setSelectedRows(selected);
    }
  }, [selected]);

  const isChecked = (row: T) => {
    if (selectedRows.includes(row)) {
      return true;
    }
    return selected.some((selectedRow) => areObjectsEqual(selectedRow, row));
  };

  return (
    <div className="tabla-container">
      <table className="tabla">
        <thead>
          <tr>
            {showCheckbox && <th></th>}
            {showIndex && <th>#</th>}
            {columns.map((col) => (
              <th key={String(col.accessor)}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={
                  columns.length + (showCheckbox ? 1 : 0) + (showIndex ? 1 : 0)
                }
                className="loading-cell"
              >
                Cargando datos...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={
                  columns.length + (showCheckbox ? 1 : 0) + (showIndex ? 1 : 0)
                }
                className="empty-cell"
              >
                No hay datos para mostrar.
              </td>
            </tr>
          ) : (
            data.map((item, idx) => (
              <tr key={idx}>
                {showCheckbox && (
                  <td>
                    <input
                      type="checkbox"
                      checked={isChecked(item)}
                      onChange={() => toggleRow(item)}
                    />
                  </td>
                )}
                {showIndex && <td>{idx + 1}</td>}
                {columns.map((col) => (
                  <td key={String(col.accessor)}>{renderCell(item, col)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <style>{`
        .tabla-container {
          overflow-x: auto;
          font-family: Arial, sans-serif;
          background-color: transparent;
        }
        .tabla {
          width: 100%;
          border-collapse: collapse;
          background-color: transparent;
        }
        .tabla thead {
          background-color: transparent;
        }
        .tabla th {
          padding: 12px 10px;
          text-align: left;
          font-weight: normal;
          font-size: 15px;
          color: #6b7280;
          border-bottom: 1px solid #e5e7eb;
          border-right: 1px solid #e5e7eb;
          min-width: 130px;
        }
        .tabla thead th:last-child {
          border-right: none;
        }
        .tabla td {
          padding: 12px 10px;
          font-size: 15px;
          color: #111827;
          background-color: transparent;
          border-bottom: 1px solid #e5e7eb;
          border-right: 1px solid #e5e7eb;
        }
        .tabla tr td:last-child {
          border-right: none;
        }
        .tabla tr:hover {
          background-color: #f9fafb;
        }
        .tabla input[type="checkbox"] {
          cursor: pointer;
        }
        .loading-cell,
        .empty-cell {
          text-align: center;
          padding: 20px;
          color: #6b7280;
          font-style: italic;
        }
      `}</style>
    </div>
  );
}
