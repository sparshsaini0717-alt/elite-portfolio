import React from 'react';

export const Badge = ({ children, variant = 'indigo', className = '' }) => {
  const variantStyles = {
    indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    neutral: 'bg-slate-800/60 text-slate-300 border-slate-700/50 dark:bg-slate-800/80 dark:text-slate-200',
  };

  const selectedVariant = variantStyles[variant] || variantStyles.indigo;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border backdrop-blur-md transition-colors ${selectedVariant} ${className}`}
    >
      {children}
    </span>
  );
};
