import React from 'react';
import classNames from 'classnames';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default' | 'brand';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
}) => {
  const baseStyles = 'inline-flex items-center font-semibold rounded-full tracking-wide';

  const variants = {
    brand: 'bg-amber-50 text-amber-800 border border-amber-200/50',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200/50',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200/50',
    error: 'bg-rose-50 text-rose-800 border border-rose-200/50',
    info: 'bg-blue-50 text-blue-800 border border-blue-200/50',
    default: 'bg-slate-50 text-slate-700 border border-slate-200/50',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px] uppercase',
    md: 'px-2.5 py-1 text-xs',
  };

  return (
    <span className={classNames(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
};
