import React, { useState } from 'react';
import { BookOpen, Users, Clipboard, HelpCircle, ArrowUpDown } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

const Classes = () => {
  const { dashboardData, globalSearch } = useDashboard();
  const [sortBy, setSortBy] = useState('name');

  const filteredClasses = dashboardData.classes.filter(cls => {
    const searchVal = globalSearch.toLowerCase();
    return cls.name.toLowerCase().includes(searchVal);
  });

  const sortedClasses = [...filteredClasses].sort((a, b) => {
    if (sortBy === 'students') return b.students - a.students;
    if (sortBy === 'progress') return b.progress - a.progress;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in text-slate-800 dark:text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative">
        <div className="absolute top-[-24px] left-[-24px] w-80 h-36 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Active Classes
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            Monitor students enrollment, course progress, and active curriculum.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <option value="name">Course Name</option>
            <option value="students">Enrollment Count</option>
            <option value="progress">Course Progress</option>
          </select>
        </div>
      </div>

      {sortedClasses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
          {sortedClasses.map((cls) => (
            <div
              key={cls.id}
              className="premium-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 leading-tight">
                        {cls.name}
                      </h3>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-semibold dark:bg-slate-800 dark:text-slate-400 block mt-1 w-max">
                        {cls.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 my-6 py-4 border-y border-slate-100 dark:border-slate-800/80">
                  <div className="text-center">
                    <div className="flex justify-center text-slate-400 dark:text-slate-500 mb-1">
                      <Users className="h-4 w-4" />
                    </div>
                    <span className="block text-sm font-bold text-slate-800 dark:text-slate-250">
                      {cls.students}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      Students
                    </span>
                  </div>
                  <div className="text-center border-x border-slate-100 dark:border-slate-800">
                    <div className="flex justify-center text-slate-400 dark:text-slate-500 mb-1">
                      <Clipboard className="h-4 w-4" />
                    </div>
                    <span className="block text-sm font-bold text-slate-800 dark:text-slate-250">
                      {cls.assignmentsCount}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      Assigns
                    </span>
                  </div>
                  <div className="text-center">
                    <div className="flex justify-center text-slate-400 dark:text-slate-500 mb-1">
                      <HelpCircle className="h-4 w-4" />
                    </div>
                    <span className="block text-sm font-bold text-slate-800 dark:text-slate-250">
                      {cls.quizzesCount}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      Quizzes
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>Class Progress</span>
                  <span className="text-blue-600 dark:text-blue-400">{cls.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${cls.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-800/40 p-12 text-center flex flex-col items-center justify-center gap-3">
          <BookOpen className="h-12 w-12 text-slate-400 stroke-1" />
          <h3 className="font-bold text-base text-slate-850 dark:text-slate-150">No classes found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
            Try adjusting your search keywords to find your desired course card.
          </p>
        </div>
      )}
    </div>
  );
};

export default Classes;
