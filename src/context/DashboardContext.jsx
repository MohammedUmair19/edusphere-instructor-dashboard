import React, { createContext, useContext, useState, useEffect } from 'react';
import initialAssignments from '../data/assignments';
import initialQuizzes from '../data/quizzes';
import initialClasses from '../data/classes';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [dashboardData, setDashboardData] = useState({
    assignments: initialAssignments,
    quizzes: initialQuizzes,
    classes: initialClasses,
    students: 240,
  });

  const [notifications, setNotifications] = useState([
    { id: 1, text: "Welcome back! Instructor session active for ID: INS-847291.", time: "Just now" },
    { id: 2, text: "Course 'React.js Framework' has 5 new student enrollments.", time: "1 hour ago" },
    { id: 3, text: "New attempts registered on 'HTML Basics Quiz'.", time: "3 hours ago" }
  ]);

  const [globalSearch, setGlobalSearch] = useState('');
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      return saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const addNotification = (text) => {
    setNotifications((prev) => {
      const newNotif = {
        id: Date.now(),
        text,
        time: "Just now"
      };
      return [newNotif, ...prev].slice(0, 10);
    });
  };

  const addAssignment = (assignment) => {
    const newAssignment = {
      ...assignment,
      id: Date.now(),
      submissions: 0,
      status: assignment.status || "Active"
    };
    setDashboardData((prev) => ({
      ...prev,
      assignments: [newAssignment, ...prev.assignments]
    }));
    addNotification(`Assignment "${newAssignment.title}" was created successfully.`);
  };

  const deleteAssignment = (id) => {
    setDashboardData((prev) => {
      const target = prev.assignments.find(a => a.id === id);
      const title = target ? target.title : "Unknown";
      addNotification(`Assignment "${title}" was deleted.`);
      return {
        ...prev,
        assignments: prev.assignments.filter(a => a.id !== id)
      };
    });
  };

  const addQuiz = (quiz) => {
    const newQuiz = {
      ...quiz,
      id: Date.now(),
      attempts: 0,
      status: quiz.status || "Active"
    };
    setDashboardData((prev) => ({
      ...prev,
      quizzes: [newQuiz, ...prev.quizzes]
    }));
    addNotification(`Quiz "${newQuiz.title}" was created successfully.`);
  };

  const deleteQuiz = (id) => {
    setDashboardData((prev) => {
      const target = prev.quizzes.find(q => q.id === id);
      const title = target ? target.title : "Unknown";
      addNotification(`Quiz "${title}" was deleted.`);
      return {
        ...prev,
        quizzes: prev.quizzes.filter(q => q.id !== id)
      };
    });
  };

  const triggerDarkModeNotification = (isDark) => {
    addNotification(`Theme switched to ${isDark ? 'Dark' : 'Light'} mode.`);
  };

  return (
    <DashboardContext.Provider value={{
      dashboardData,
      notifications,
      globalSearch,
      setGlobalSearch,
      darkMode,
      toggleDarkMode: () => {
        setDarkMode(prev => {
          const next = !prev;
          triggerDarkModeNotification(next);
          return next;
        });
      },
      addAssignment,
      deleteAssignment,
      addQuiz,
      deleteQuiz,
      addNotification
    }}>
      {children}
    </DashboardContext.Provider>
  );
};
