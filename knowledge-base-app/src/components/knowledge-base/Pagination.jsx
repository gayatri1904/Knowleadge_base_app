import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronDown } from "lucide-react";

const Pagination = ({
  totalRows,
  rowsPerPage,
  currentPage,
  totalPages,
  onRowsPerPageChange,
  onPageChange,
}) => {
  return (
    <div className="flex items-center justify-between px-1 py-3 text-sm text-gray-600">
      {/* Row count */}
      <span className="font-medium">{totalRows} rows</span>

      {/* Controls */}
      <div className="flex items-center gap-4">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Rows per page</span>
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="appearance-none border border-gray-200 rounded-md pl-3 pr-7 py-1 text-sm text-gray-700 bg-white focus:outline-none focus:border-[#4F46E5] cursor-pointer"
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Page info */}
        <span>
          page {currentPage} of {totalPages}
        </span>

        {/* Nav buttons */}
        <div className="flex items-center gap-1">
          {[
            { icon: ChevronsLeft, action: () => onPageChange(1), disabled: currentPage === 1 },
            { icon: ChevronLeft, action: () => onPageChange(currentPage - 1), disabled: currentPage === 1 },
            { icon: ChevronRight, action: () => onPageChange(currentPage + 1), disabled: currentPage === totalPages },
            { icon: ChevronsRight, action: () => onPageChange(totalPages), disabled: currentPage === totalPages },
          ].map(({ icon: Icon, action, disabled }, i) => (
            <button
              key={i}
              onClick={action}
              disabled={disabled}
              className="w-7 h-7 flex items-center justify-center rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Icon size={13} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pagination;
