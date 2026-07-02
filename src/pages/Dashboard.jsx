import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ClipboardList, 
  HelpCircle, 
  GraduationCap, 
  Users, 
  Calendar, 
  Clock, 
  Plus, 
  Megaphone, 
  Upload, 
  BookOpen, 
  ArrowRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import StatsCard from '../components/dashboard/StatsCard';
import ChartSection from '../components/dashboard/ChartSection';
import AssignmentTable from '../components/tables/AssignmentTable';
import QuizTable from '../components/tables/QuizTable';
import CreateAssignmentModal from '../components/modals/CreateAssignmentModal';
import CreateQuizModal from '../components/modals/CreateQuizModal';

const Dashboard = () => {
  const { dashboardData, globalSearch, notifications, addNotification } = useDashboard();
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const navigate = useNavigate();

  const filteredAssignments = dashboardData.assignments.filter(item => {
    const searchVal = globalSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchVal) ||
      item.course.toLowerCase().includes(searchVal)
    );
  });

  const filteredQuizzes = dashboardData.quizzes.filter(item => {
    const searchVal = globalSearch.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchVal) ||
      item.course.toLowerCase().includes(searchVal)
    );
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const pendingReviewCount = dashboardData.assignments.filter(a => a.status === 'Active' && a.submissions > 0).length;
  const upcomingDeadlinesCount = dashboardData.assignments.filter(a => new Date(a.due) >= new Date()).length;

  const totalSubmissions = dashboardData.assignments.reduce((sum, a) => sum + a.submissions, 0);
  const avgSubmissions = (totalSubmissions / (dashboardData.assignments.length || 1)).toFixed(1);

  const totalQuizAttempts = dashboardData.quizzes.reduce((sum, q) => sum + q.attempts, 0);
  const totalStudents = dashboardData.classes.reduce((sum, c) => sum + c.students, 0);
  const quizParticipationRate = ((totalQuizAttempts / (totalStudents || 1)) * 100).toFixed(0);

  const avgClassProgress = (dashboardData.classes.reduce((sum, c) => sum + c.progress, 0) / (dashboardData.classes.length || 1)).toFixed(0);

  const upcomingAssignments = [...dashboardData.assignments]
    .filter(a => a.status === 'Active')
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .slice(0, 3);

  const handleUploadShortcut = () => {
    const fileName = prompt("Enter learning resource name to upload:");
    if (fileName && fileName.trim()) {
      addNotification(`Uploaded resource: "${fileName.trim()}"`);
    }
  };

  const handleSendAnnouncement = () => {
    const msg = prompt("Enter announcement content:");
    if (msg && msg.trim()) {
      addNotification(`Announcement: "${msg.trim()}"`);
    }
  };

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in text-slate-800 dark:text-slate-100">
      
      {/* Personalized Hero Section */}
      <div className="premium-panel p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-[-30px] left-[-30px] w-96 h-36 rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none dark:hidden" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">
              {getGreeting()}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              Welcome back, Instructor
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Instructor ID: <span className="font-semibold text-slate-700 dark:text-slate-350">INS-847291</span> • Here is your dashboard overview for today.
            </p>
            
            <div className="flex flex-wrap gap-y-2 gap-x-4 pt-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                {dashboardData.classes.length} Active Classes
              </span>
              <span className="h-3 w-px bg-slate-200 dark:bg-slate-700 hidden sm:inline" />
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                {pendingReviewCount} Awaiting Review
              </span>
              <span className="h-3 w-px bg-slate-200 dark:bg-slate-700 hidden sm:inline" />
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                {upcomingDeadlinesCount} Upcoming Deadlines
              </span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setIsAssignmentModalOpen(true)}
              className="w-full sm:w-auto py-2.5 px-4.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>Create Assignment</span>
            </button>
            <button
              onClick={() => setIsQuizModalOpen(true)}
              className="w-full sm:w-auto py-2.5 px-4.5 text-xs font-bold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>Create Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        
        {/* Left Column: Core Activities */}
        <div className="lg:col-span-2 xl:col-span-3 space-y-8 md:space-y-10">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5 w-full">
            <StatsCard
              icon={ClipboardList}
              title="Total Assignments"
              number={dashboardData.assignments.length}
              theme="blue"
            />
            <StatsCard
              icon={HelpCircle}
              title="Total Quizzes"
              number={dashboardData.quizzes.length}
              theme="purple"
            />
            <StatsCard
              icon={GraduationCap}
              title="Active Classes"
              number={dashboardData.classes.length}
              theme="green"
            />
            <StatsCard
              icon={Users}
              title="Total Students"
              number={dashboardData.students}
              theme="amber"
            />
          </div>

          <ChartSection />

          <div className="premium-panel p-5 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Assignments</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Overview of assignment statuses and submissions</p>
            </div>
            <AssignmentTable data={filteredAssignments} itemsPerPage={5} />
          </div>

          <div className="premium-panel p-5 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Quizzes</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Track quiz attempts and active questionnaires</p>
            </div>
            <QuizTable data={filteredQuizzes} itemsPerPage={5} />
          </div>

        </div>

        {/* Right Column: Widgets */}
        <div className="space-y-6 md:space-y-8">
          
          {/* Insights Widget */}
          <div className="premium-panel p-5 space-y-4 text-left">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              Weekly Insights
            </h3>
            
            <div className="space-y-4.5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">Avg. Submissions / Assignment</span>
                  <span className="text-slate-800 dark:text-slate-200">{avgSubmissions}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-600 dark:bg-blue-500 h-full rounded-full" style={{ width: `${Math.min(parseFloat(avgSubmissions) * 2, 100)}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">Quiz Participation Rate</span>
                  <span className="text-slate-800 dark:text-slate-200">{quizParticipationRate}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-600 dark:bg-purple-500 h-full rounded-full" style={{ width: `${quizParticipationRate}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">Average Class Progress</span>
                  <span className="text-slate-800 dark:text-slate-200">{avgClassProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 dark:bg-emerald-500 h-full rounded-full" style={{ width: `${avgClassProgress}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="premium-panel p-5 space-y-4 text-left">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              Quick Actions
            </h3>
            
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <button
                onClick={() => setIsAssignmentModalOpen(true)}
                className="flex flex-col items-center justify-center p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 hover:bg-blue-50/40 dark:bg-slate-900/40 dark:hover:bg-blue-950/20 text-slate-700 dark:text-slate-350 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 cursor-pointer"
              >
                <Plus className="h-4 w-4 mb-1" />
                <span>Add Assign</span>
              </button>
              
              <button
                onClick={() => setIsQuizModalOpen(true)}
                className="flex flex-col items-center justify-center p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 hover:bg-purple-50/40 dark:bg-slate-900/40 dark:hover:bg-purple-950/20 text-slate-700 dark:text-slate-350 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 cursor-pointer"
              >
                <Plus className="h-4 w-4 mb-1" />
                <span>Add Quiz</span>
              </button>
              
              <button
                onClick={handleUploadShortcut}
                className="flex flex-col items-center justify-center p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 hover:bg-emerald-50/40 dark:bg-slate-900/40 dark:hover:bg-emerald-950/20 text-slate-700 dark:text-slate-350 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-200 cursor-pointer"
              >
                <Upload className="h-4 w-4 mb-1" />
                <span>Upload File</span>
              </button>
              
              <button
                onClick={handleSendAnnouncement}
                className="flex flex-col items-center justify-center p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 hover:bg-amber-50/40 dark:bg-slate-900/40 dark:hover:bg-amber-950/20 text-slate-700 dark:text-slate-350 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-200 cursor-pointer"
              >
                <Megaphone className="h-4 w-4 mb-1" />
                <span>Announce</span>
              </button>
            </div>

            <button
              onClick={() => navigate('/classes')}
              className="w-full py-2.5 px-4 text-xs font-bold border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Manage Active Classes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Upcoming Deadlines Widget */}
          <div className="premium-panel p-5 space-y-4 text-left">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              Upcoming Deadlines
            </h3>
            
            <div className="space-y-3">
              {upcomingAssignments.map((a) => {
                const dateObj = new Date(a.due);
                const options = { day: 'numeric', month: 'short' };
                const formattedDate = isNaN(dateObj.getTime()) ? a.due : dateObj.toLocaleDateString('en-US', options);
                
                return (
                  <div key={a.id} className="flex items-start justify-between gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/30 dark:bg-slate-900/20">
                    <div className="space-y-1">
                      <span className="block text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                        {a.title}
                      </span>
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                        {a.course}
                      </span>
                    </div>
                    <div className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      <Clock className="h-3 w-3 text-slate-400" />
                      <span>{formattedDate}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity Panel */}
          <div className="premium-panel p-5 space-y-4 text-left">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              Recent Activity
            </h3>
            
            <div className="relative pl-4 space-y-4 border-l border-slate-100 dark:border-slate-800">
              {notifications.slice(0, 4).map((notif, index) => (
                <div key={notif.id || index} className="relative space-y-0.5">
                  <span className="absolute left-[-21px] top-1.5 w-2 h-2 rounded-full border border-white dark:border-slate-900 bg-blue-600 dark:bg-blue-500" />
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                    {notif.text}
                  </p>
                  <span className="block text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    {notif.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <CreateAssignmentModal
        isOpen={isAssignmentModalOpen}
        onClose={() => setIsAssignmentModalOpen(false)}
      />
      <CreateQuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
