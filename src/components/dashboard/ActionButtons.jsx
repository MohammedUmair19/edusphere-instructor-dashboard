import React from 'react';
import { FilePlus, HelpCircle } from 'lucide-react';
import Button from '../ui/Button';

const ActionButtons = ({ onCreateAssignment, onCreateQuiz }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full">
      <Button
        variant="primary"
        onClick={onCreateAssignment}
        className="w-full sm:w-auto py-3 px-5 text-sm flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer hover:shadow-lg"
      >
        <FilePlus className="h-4.5 w-4.5" />
        <span>Create Assignment</span>
      </Button>

      <Button
        variant="secondary"
        onClick={onCreateQuiz}
        className="w-full sm:w-auto py-3 px-5 text-sm flex items-center justify-center gap-2 rounded-xl shadow-sm border border-slate-200 hover:border-slate-350 dark:border-slate-800 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-750 dark:text-slate-250 cursor-pointer hover:shadow-md"
      >
        <HelpCircle className="h-4.5 w-4.5" />
        <span>Create Quiz</span>
      </Button>
    </div>
  );
};

export default ActionButtons;
