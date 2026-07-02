import React from 'react';
import { Search } from 'lucide-react';
import clsx from 'clsx';

const SearchBar = ({
  value = '',
  onChange,
  placeholder = 'Search...',
  className = '',
  id = 'global-search-input',
  ...props
}) => {
  return (
    <div className={clsx("relative w-full max-w-md", className)}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
      </div>
      <input
        type="text"
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all duration-200 dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-800 focus:shadow-sm"
        {...props}
      />
    </div>
  );
};

export default SearchBar;
