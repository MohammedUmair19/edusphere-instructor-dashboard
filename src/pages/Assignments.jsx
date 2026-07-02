import React, { useState } from 'react';
import { PlusCircle, Filter } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import AssignmentTable from '../components/tables/AssignmentTable';
import CreateAssignmentModal from '../components/modals/CreateAssignmentModal';
import Button from '../components/ui/Button';

const Assignments = () => {
  const { dashboardData, globalSearch } = useDashboard();
  const [courseFilter, setCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const uniqueCourses = ['All', ...new Set(dashboardData.assignments.map(a => a.course))];

  const filteredAssignments = dashboardData.assignments.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(globalSearch.toLowerCase()) || 
                          item.course.toLowerCase().includes(globalSearch.toLowerCase());
    const matchesCourse = courseFilter === 'All' || item.course === courseFilter;
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesSearch && matchesCourse && matchesStatus;
  });

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative">
        <div className="absolute top-[-24px] left-[-24px] w-80 h-36 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Manage Assignments
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            Review submissions, set deadlines, and post new coursework.
          </p>
        </div>
        
        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto py-2.5 px-4 flex items-center justify-center gap-2 rounded-xl cursor-pointer"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          <span>New Assignment</span>
        </Button>
      </div>

      <div className="premium-panel p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
          <Filter className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Filters</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 sm:justify-end">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label htmlFor="course-select-filter" className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
              Course:
            </label>
            <select
              id="course-select-filter"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {uniqueCourses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label htmlFor="status-select-filter" className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
              Status:
            </label>
            <select
              id="status-select-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Draft">Draft</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      <div className="premium-panel p-5">
        <AssignmentTable data={filteredAssignments} itemsPerPage={8} />
      </div>

      <CreateAssignmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Assignments;
