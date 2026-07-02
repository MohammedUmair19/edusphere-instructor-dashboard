import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Sun, Moon, X, Check } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import SearchBar from '../ui/SearchBar';

const Header = ({ onToggleSidebar }) => {
  const { globalSearch, setGlobalSearch, darkMode, toggleDarkMode, notifications } = useDashboard();
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getSearchPlaceholder = () => {
    const path = location.pathname;
    if (path === '/assignments') return 'Search assignments...';
    if (path === '/quizzes') return 'Search quizzes...';
    if (path === '/classes') return 'Search classes...';
    return 'Search assignments, quizzes, classes...';
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 md:px-6 bg-white/80 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/80 shadow-xs shadow-slate-100/40 dark:shadow-none animate-fade-in transition-all duration-300">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 md:hidden cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:block flex-1 max-w-md">
          <SearchBar
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder={getSearchPlaceholder()}
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4.5">
        <div className="sm:hidden relative">
          <SearchBar
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search..."
            className="!max-w-[150px] md:!max-w-xs"
          />
        </div>

        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="h-5 w-5 text-amber-500" /> : <Moon className="h-5 w-5" />}
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-900 transition-colors relative cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 shadow-xl overflow-hidden animate-fade-in z-50">
              <div className="px-4.5 py-3 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <span className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  Notifications
                  <span className="text-xs bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full font-medium">
                    {notifications.length}
                  </span>
                </span>
              </div>
              
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div key={notif.id} className="p-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors flex gap-3">
                      <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 shrink-0 h-8 w-8 flex items-center justify-center">
                        <Check className="h-4.5 w-4.5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                          {notif.text}
                        </p>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium block mt-1">
                          {notif.time}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-10 px-4 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-2">
                    <Bell className="h-8 w-8 stroke-1" />
                    <p className="text-xs font-medium">All caught up! No notifications.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <span className="h-5 w-px bg-slate-200 dark:bg-slate-800" />

        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold text-xs flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm shrink-0">
            INS
          </div>
          <div className="hidden md:flex flex-col text-left leading-none">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Instructor
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
              INS-847291
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
