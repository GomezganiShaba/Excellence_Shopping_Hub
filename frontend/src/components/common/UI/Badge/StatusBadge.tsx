import React from 'react';
import classNames from 'classnames';

interface StatusBadgeProps {
  type: 'role' | 'status';
  value: string | boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, value, className }) => {
  if (type === 'role') {
    const roleStr = String(value).toLowerCase();
    return (
      <span
        className={classNames(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider',
          roleStr === 'admin' && 'bg-purple-100 text-purple-800 border border-purple-200',
          roleStr === 'manager' && 'bg-blue-100 text-blue-800 border border-blue-200',
          roleStr === 'staff' && 'bg-slate-100 text-slate-800 border border-slate-200',
          className
        )}
      >
        {roleStr}
      </span>
    );
  }

  const isActive = typeof value === 'boolean' ? value : String(value) === 'true' || value === '1';
  return (
    <span
      className={classNames(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider',
        isActive 
          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
          : 'bg-rose-100 text-rose-800 border border-rose-200',
        className
      )}
    >
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
};
