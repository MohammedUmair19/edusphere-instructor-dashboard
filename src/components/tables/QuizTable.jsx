import React from 'react';
import { Trash2, HelpCircle, UserCheck } from 'lucide-react';
import DataTable from './DataTable';
import StatusBadge from '../ui/StatusBadge';
import { useDashboard } from '../../context/DashboardContext';
import Button from '../ui/Button';

const QuizTable = ({ data, itemsPerPage = 5 }) => {
  const { deleteQuiz } = useDashboard();

  const columns = [
    {
      header: "Sr No",
      headerClassName: "w-16 text-center",
      cellClassName: "text-center font-medium text-slate-400 dark:text-slate-500",
      render: (row, idx) => idx + 1
    },
    {
      header: "Quiz Title",
      sortKey: "title",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
            <HelpCircle className="h-4.5 w-4.5" />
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
      header: "Questions",
      sortKey: "questions",
      headerClassName: "text-center",
      cellClassName: "text-center",
      render: (row) => (
        <span className="font-semibold text-slate-700 dark:text-slate-300">{row.questions}</span>
      )
    },
    {
      header: "Attempts",
      sortKey: "attempts",
      headerClassName: "text-center",
      cellClassName: "text-center",
      render: (row) => (
        <div className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 text-xs font-semibold">
          <UserCheck className="h-3.5 w-3.5 text-slate-400" />
          <span>{row.attempts}</span>
        </div>
      )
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
            if (window.confirm(`Are you sure you want to delete quiz "${row.title}"?`)) {
              deleteQuiz(row.id);
            }
          }}
          className="p-1.5 hover:text-rose-600 hover:border-rose-200 dark:hover:text-rose-400 dark:hover:border-rose-900 h-8 w-8 text-slate-400"
          title="Delete Quiz"
          aria-label={`Delete Quiz ${row.title}`}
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
      emptyMessage="No quizzes match your criteria. Click 'Create Quiz' above to add one."
      defaultSortField="title"
    />
  );
};

export default QuizTable;
