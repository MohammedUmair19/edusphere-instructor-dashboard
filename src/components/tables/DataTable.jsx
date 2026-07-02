import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import clsx from 'clsx';
import Button from '../ui/Button';

const DataTable = ({
  data = [],
  columns = [],
  itemsPerPage = 5,
  emptyMessage = "No entries found.",
  defaultSortField = "",
  defaultSortOrder = "asc"
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState(defaultSortField);
  const [sortOrder, setSortOrder] = useState(defaultSortOrder);

  useEffect(() => {
    setCurrentPage(1);
  }, [data.length]);

  const handleSort = (field) => {
    if (!field) return;
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortField) return 0;
    
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (typeof aVal === 'string') aVal = aVal.toLowerCase();
    if (typeof bVal === 'string') bVal = bVal.toLowerCase();

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const totalItems = sortedData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedData = sortedData.slice(startIndex, endIndex);

  return (
    <div className="flex flex-col h-full text-slate-800 dark:text-slate-100">
      <div className="overflow-x-auto w-full border border-slate-200 dark:border-slate-800 rounded-lg shadow-xs bg-white dark:bg-slate-800/40">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider text-xs">
            <tr>
              {columns.map((col, index) => {
                const isSortable = !!col.sortKey;
                const isSortingThis = sortField === col.sortKey;

                return (
                  <th
                    key={index}
                    onClick={() => isSortable && handleSort(col.sortKey)}
                    className={clsx(
                      "px-6 py-4.5",
                      isSortable ? "cursor-pointer select-none hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" : "",
                      col.headerClassName
                    )}
                  >
                    <div className="flex items-center gap-1">
                      {col.header}
                      {isSortable && (
                        <span className="text-slate-400 dark:text-slate-500">
                          {isSortingThis ? (
                            sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4 opacity-30 hover:opacity-100" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-transparent text-slate-800 dark:text-slate-300">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <tr
                  key={row.id || rowIndex}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors duration-150"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={colIndex}
                      className={clsx("px-6 py-4 whitespace-nowrap align-middle", col.cellClassName)}
                    >
                      {col.render
                        ? col.render(row, startIndex + rowIndex)
                        : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-2">
                    <Inbox className="h-10 w-10 stroke-1" />
                    <p className="text-sm font-medium">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 px-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{startIndex + 1}</span> to{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-200">{endIndex}</span> of{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-200">{totalItems}</span> entries
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="py-1 px-2.5 h-8 flex items-center justify-center"
              aria-label="Previous Page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
              .map((page, idx, arr) => {
                const showEllipsis = idx > 0 && page - arr[idx - 1] > 1;
                return (
                  <React.Fragment key={page}>
                    {showEllipsis && <span className="text-slate-400 dark:text-slate-600 px-1">...</span>}
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={clsx(
                        "h-8 w-8 text-xs font-semibold rounded-lg transition-all cursor-pointer border",
                        currentPage === page
                          ? "bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500"
                          : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                      )}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                );
              })}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="py-1 px-2.5 h-8 flex items-center justify-center"
              aria-label="Next Page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
