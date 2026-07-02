import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative flex h-screen w-screen bg-[#F8FAFC] text-slate-800 dark:bg-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Background Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-300">
        <div className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-[#DBEAFE] opacity-[0.20] blur-[160px] dark:opacity-0 transition-all duration-300" />
        <div className="absolute top-[25%] left-[25%] w-[50%] h-[50%] rounded-full bg-[#EFF6FF] opacity-[0.12] blur-[160px] dark:opacity-0 transition-all duration-300" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-[#E0F2FE] opacity-[0.18] blur-[160px] dark:opacity-0 transition-all duration-300" />
      </div>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden z-10">
        <Header
          onToggleSidebar={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-transparent">
          <div className="max-w-[1600px] mx-auto w-full h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
