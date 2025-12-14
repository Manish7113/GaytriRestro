"use client";

import { useState, useMemo } from "react";
import { Download, FileSpreadsheet } from "lucide-react";
// import * as XLSX from "xlsx";

export default function DataTable({ rows, columns, onRowClick }: any) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(0);

  const [filters, setFilters] = useState<string[]>([]);

  // -------------------------- FILTER LOGIC --------------------------
  const filteredRows = useMemo(() => {
    if (filters.length === 0) return rows;
    return rows.filter((row: any) =>
      filters.every((f) =>
        JSON.stringify(row).toLowerCase().includes(f.toLowerCase())
      )
    );
  }, [rows, filters]);

  // Pagination slice
  const paginatedRows = useMemo(() => {
    const start = page * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, page, pageSize]);

  // -------------------------- EXPORT CSV --------------------------
  const exportCSV = () => {
    const csvRows = [
      columns.map((c: any) => c.headerName).join(","),
      ...rows.map((row: any) =>
        columns.map((c: any) => row[c.field]).join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "bills.csv";
    link.click();
  };

  // -------------------------- EXPORT EXCEL --------------------------
  // const exportExcel = () => {
  //   const sheetData = rows.map((row: any) =>
  //     Object.fromEntries(columns.map((c: any) => [c.headerName, row[c.field]]))
  //   );
  //   const sheet = XLSX.utils.json_to_sheet(sheetData);
  //   const book = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(book, sheet, "Bills");
  //   XLSX.writeFile(book, "bills.xlsx");
  // };

  return (
    <div className="w-full bg-white rounded-xl shadow p-4 space-y-4 border border-gray-200">
      {/* ------------------ TOP BAR ------------------ */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <div
              key={f}
              className="px-3 py-1 bg-gray-200 text-sm rounded-full flex items-center gap-2"
            >
              {f}
              <button
                onClick={() => setFilters(filters.filter((x) => x !== f))}
                className="text-red-500"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            <Download size={16} /> CSV
          </button>

          <button
            // onClick={exportExcel}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            <FileSpreadsheet size={16} /> Excel
          </button>
        </div>
      </div>

      {/* ------------------ TABLE ------------------ */}
      <div className="overflow-auto max-h-[500px]">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-gray-100 shadow">
            <tr>
              {columns.map((col: any) => (
                <th
                  key={col.field}
                  className="text-left p-3 font-semibold text-gray-700 border-b"
                >
                  {col.headerName}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {paginatedRows.map((row: any, idx: number) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(row)}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                {columns.map((col: any) => (
                  <td key={col.field} className="p-3">
                    {col.renderCell ? col.renderCell({ row }) : row[col.field]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ------------------ PAGINATION ------------------ */}
      <div className="flex justify-between items-center pt-3">
        <div className="flex items-center gap-2">
          <span className="text-sm">Rows per page:</span>
          <select
            className="border p-1 rounded"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(0);
            }}
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-sm">{page + 1}</span>
          <button
            disabled={(page + 1) * pageSize >= filteredRows.length}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
