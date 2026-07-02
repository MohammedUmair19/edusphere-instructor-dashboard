import React from 'react';
import { Trash2, Calendar, FileText } from 'lucide-react';
import DataTable from './DataTable';
import StatusBadge from '../ui/StatusBadge';
import { useDashboard } from '../../context/DashboardContext';
import Button from '../ui/Button';

const AssignmentTable = ({ data, itemsPerPage = 5 }) => {
  const { deleteAssignment } = useDashboard();

  const columns = [
    {
      header: "Sr No",
      headerClassName: "w-16 text-center",
      cellClassName: "text-center font-medium text-slate-400 dark:text-slate-500",
      render: (row, idx) => idx + 1
    },
    {
      header: "Assignment Title",
      sortKey: "title",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">{row.title}</div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-semibold mt-0.5">ID: {row.id}</div>
          </div>
        </div>
      )
    },
    {
      header: "Course Name",
      sortKey: "course",
      render: (row) => (
        <span className="font-medium text-slate-600 dark:text-slate-300">{row.course}</span>
      )
    },
    {
      header: "Submissions",
      sortKey: "submissions",
      headerClassName: "text-center",
      cellClassName: "text-center",
      render: (row) => (
        <div className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {row.submissions}
        </div>
      )
    },
    {
      header: "Due Date",
      sortKey: "due",
      render: (row) => {
        const dateObj = new Date(row.due);
        const options = { day: 'numeric', month: 'short' };
        const formattedDate = isNaN(dateObj.getTime()) ? row.due : dateObj.toLocaleDateString('en-US', options);
        return (
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-medium">{formattedDate}</span>
          </div>
        );
      }
    },
    {
      header: "Status",
      sortKey: "status",
      render: (row) => <StatusBadge status={row.status} />
    },
    {
      header: "Actions",
      headerClassName: "text-right w-20",
      cellClassName: "text-right",
      render: (row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            if (window.confirm(`Are you sure you want to delete assignment "${row.title}"?`)) {
              deleteAssignment(row.id);
            }
          }}
          className="p-1.5 hover:text-rose-600 hover:border-rose-200 dark:hover:text-rose-400 dark:hover:border-rose-900 h-8 w-8 text-slate-400"
          title="Delete Assignment"
          aria-label={`Delete Assignment ${row.title}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )
    }
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      itemsPerPage={itemsPerPage}
      emptyMessage="No assignments match your criteria. Click 'Create Assignment' above to add one."
      defaultSortField="title"
    />
  );
};

export default AssignmentTable;
