import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { useDashboard } from '../../context/DashboardContext';

const submissionData = [
  { week: 'Wk 1', submissions: 140 },
  { week: 'Wk 2', submissions: 195 },
  { week: 'Wk 3', submissions: 170 },
  { week: 'Wk 4', submissions: 260 },
  { week: 'Wk 5', submissions: 210 },
  { week: 'Wk 6', submissions: 320 },
  { week: 'Wk 7', submissions: 290 },
  { week: 'Wk 8', submissions: 380 }
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg">
        <p className="text-xs font-bold text-slate-400 mb-1">{label}</p>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 mr-2" />
          {payload[0].name}: <span className="font-bold">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

const ChartSection = () => {
  const { dashboardData, darkMode } = useDashboard();
  const classesData = dashboardData.classes.map(cls => ({
    name: cls.name.split(' ')[0],
    Students: cls.students
  }));

  const axisStyle = {
    fontSize: 11,
    fontFamily: 'Poppins, sans-serif',
    fill: darkMode ? '#64748b' : '#94a3b8'
  };

  const gridColor = darkMode ? '#334155' : '#f1f5f9';

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full animate-fade-in">
      <div className="premium-panel p-5 flex flex-col">
        <div className="mb-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">Submission Trend</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Weekly student assignments submitted</p>
        </div>
        <div className="h-72 w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={submissionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis dataKey="week" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                name="Submissions"
                type="monotone"
                dataKey="submissions"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0, fill: '#2563eb' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="premium-panel p-5 flex flex-col">
        <div className="mb-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">Course Enrollments</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Number of active students per class</p>
        </div>
        <div className="h-72 w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
              <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                name="Students"
                dataKey="Students"
                fill="#8b5cf6"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartSection;
