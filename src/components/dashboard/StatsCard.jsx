import React from 'react';
import clsx from 'clsx';

const colorThemes = {
  blue: {
    bg: 'bg-gradient-to-br from-blue-500/[0.06] to-white/90 border-blue-100/80 dark:from-blue-950/20 dark:to-slate-900/40 dark:border-blue-900/40',
    icon: 'bg-blue-100/80 text-blue-600 dark:bg-blue-900/45 dark:text-blue-400',
    hover: 'hover:border-blue-300/80 dark:hover:border-blue-800'
  },
  purple: {
    bg: 'bg-gradient-to-br from-purple-500/[0.06] to-white/90 border-purple-100/80 dark:from-purple-950/20 dark:to-slate-900/40 dark:border-purple-900/40',
    icon: 'bg-purple-100/80 text-purple-600 dark:bg-purple-900/45 dark:text-purple-400',
    hover: 'hover:border-purple-300/80 dark:hover:border-purple-800'
  },
  green: {
    bg: 'bg-gradient-to-br from-emerald-500/[0.06] to-white/90 border-emerald-100/80 dark:from-emerald-950/20 dark:to-slate-900/40 dark:border-emerald-900/40',
    icon: 'bg-emerald-100/80 text-emerald-600 dark:bg-emerald-900/45 dark:text-emerald-400',
    hover: 'hover:border-emerald-300/80 dark:hover:border-emerald-800'
  },
  amber: {
    bg: 'bg-gradient-to-br from-amber-500/[0.06] to-white/90 border-amber-100/80 dark:from-amber-950/20 dark:to-slate-900/40 dark:border-amber-900/40',
    icon: 'bg-amber-100/80 text-amber-600 dark:bg-amber-900/45 dark:text-amber-400',
    hover: 'hover:border-amber-300/80 dark:hover:border-amber-800'
  }
};

const StatsCard = ({
  icon: IconComponent,
  title,
  number,
  theme = 'blue'
}) => {
  const selectedTheme = colorThemes[theme] || colorThemes.blue;

  return (
    <div
      className={clsx(
        "premium-card flex items-center gap-4.5 p-6 border transition-all duration-300 cursor-pointer",
        selectedTheme.bg,
        selectedTheme.hover
      )}
    >
      <div className={clsx("p-3 rounded-xl transition-transform duration-300 shrink-0", selectedTheme.icon)}>
        <IconComponent className="h-6 w-6 stroke-[2]" />
      </div>

      <div>
        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          {title}
        </div>
        <div className="text-2xl font-bold text-slate-800 dark:text-white mt-1.5 tracking-tight">
          {number}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
