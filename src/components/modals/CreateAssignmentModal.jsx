import React, { useState, useEffect, useRef } from 'react';
import { X, Clipboard } from 'lucide-react';
import { useDashboard } from '../../context/DashboardContext';
import Button from '../ui/Button';

const CreateAssignmentModal = ({ isOpen, onClose }) => {
  const { dashboardData, addAssignment } = useDashboard();
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState('');
  const [due, setDue] = useState('');
  const [status, setStatus] = useState('Active');
  
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen && dashboardData.classes.length > 0) {
      setCourse(dashboardData.classes[0].name);
      setTitle('');
      setDue('');
      setStatus('Active');
    }
  }, [isOpen, dashboardData.classes]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !course || !due) {
      alert("Please fill in all required fields.");
      return;
    }
    addAssignment({
      title: title.trim(),
      course,
      due,
      status
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-200 animate-fade-in"
        onClick={onClose}
      />

      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          ref={modalRef}
          className="relative w-full max-w-md transform rounded-2xl bg-white p-6 shadow-xl transition-all duration-300 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-slide-in text-slate-800 dark:text-slate-100"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Clipboard className="h-5 w-5 text-blue-600" />
              Create New Assignment
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="assign-title" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Assignment Title *
              </label>
              <input
                type="text"
                id="assign-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flexbox Navigation Grid"
                className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white dark:bg-slate-800 dark:border-slate-800 dark:text-slate-100 dark:focus:bg-slate-900 transition-all duration-150"
              />
            </div>

            <div>
              <label htmlFor="assign-course" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Course / Class *
              </label>
              <select
                id="assign-course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white dark:bg-slate-800 dark:border-slate-800 dark:text-slate-100 dark:focus:bg-slate-900 transition-all duration-150 cursor-pointer"
              >
                {dashboardData.classes.map((cls) => (
                  <option key={cls.id} value={cls.name}>
                    {cls.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="assign-due" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Due Date *
              </label>
              <div className="relative">
                <input
                  type="date"
                  id="assign-due"
                  required
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white dark:bg-slate-800 dark:border-slate-800 dark:text-slate-100 dark:focus:bg-slate-900 transition-all duration-150 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label htmlFor="assign-status" className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Initial Status
              </label>
              <select
                id="assign-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white dark:bg-slate-800 dark:border-slate-800 dark:text-slate-100 dark:focus:bg-slate-900 transition-all duration-150 cursor-pointer"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Draft">Draft</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <Button variant="outline" onClick={onClose} className="px-4.5 rounded-xl cursor-pointer">
                Cancel
              </Button>
              <Button type="submit" variant="primary" className="px-4.5 rounded-xl cursor-pointer">
                Create
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAssignmentModal;
