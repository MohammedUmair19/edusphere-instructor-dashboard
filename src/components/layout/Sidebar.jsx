import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  ClipboardList,
  HelpCircle,
  FolderOpen,
  LogOut,
  X,
  Sparkles
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Classes', path: '/classes', icon: GraduationCap },
    { name: 'Assignments', path: '/assignments', icon: ClipboardList },
    { name: 'Quizzes', path: '/quizzes', icon: HelpCircle },
    { name: 'Materials', path: '/materials', icon: FolderOpen },
  ];

  const sidebarContent = (isMobileView = false) => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800/80">
      <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-blue-600 text-white shadow-sm dark:bg-blue-500">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className={clsx(
            "font-bold text-lg text-slate-800 dark:text-white tracking-tight",
            !isMobileView && "hidden lg:inline"
          )}>
            Edusphere
          </span>
        </div>
        {isMobileView && (
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={isMobileView ? onClose : undefined}
            className={({ isActive }) =>
              clsx(
                "relative flex items-center gap-3 px-3.5 py-3 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer group overflow-hidden",
                isActive
                  ? "bg-blue-50/70 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 font-bold"
                  : "text-slate-600 hover:bg-slate-50/50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-100"
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-[25%] bottom-[25%] w-1 rounded-r-md bg-blue-600 dark:bg-blue-500 animate-fade-in" />
                )}
                <item.icon className={clsx(
                  "h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                  isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                )} />
                <span className={clsx(
                  "transition-opacity duration-200",
                  !isMobileView && "hidden lg:inline"
                )}>
                  {item.name}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800/80">
        <NavLink
          to="/logout"
          onClick={isMobileView ? onClose : undefined}
          className={({ isActive }) =>
            clsx(
              "relative flex items-center gap-3 px-3.5 py-3 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer group overflow-hidden",
              isActive
                ? "bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 font-bold"
                : "text-slate-600 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/20 dark:hover:text-rose-400"
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-[25%] bottom-[25%] w-1 rounded-r-md bg-rose-500 animate-fade-in" />
              )}
              <LogOut className={clsx(
                "h-5 w-5 shrink-0 transition-transform duration-250 group-hover:translate-x-0.5",
                isActive ? "text-rose-600" : "text-slate-400 group-hover:text-rose-500"
              )} />
              <span className={clsx(
                "transition-opacity duration-200",
                !isMobileView && "hidden lg:inline"
              )}>
                Logout
              </span>
            </>
          )}
        </NavLink>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block md:w-20 lg:w-64 h-full shrink-0 transition-all duration-300 z-30">
        {sidebarContent(false)}
      </aside>

      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs md:hidden transition-opacity"
        />
      )}

      <aside className={clsx(
        "fixed inset-y-0 left-0 z-50 w-64 h-full transition-transform duration-300 md:hidden",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {sidebarContent(true)}
      </aside>
    </>
  );
};

export default Sidebar;
