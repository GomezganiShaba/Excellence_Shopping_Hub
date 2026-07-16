import React from 'react';
import classNames from 'classnames';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export function Loading({ size = 'md', text = 'Loading...', className }: LoadingProps) {
  const spinnerSizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm font-medium',
    lg: 'text-base font-semibold',
  };

  return (
    <div className={classNames('flex flex-col items-center justify-center space-y-3 p-6 text-slate-500', className)} role="status">
      <div
        className={classNames(
          'animate-spin rounded-full border-solid border-slate-200 border-t-excellence-gold',
          spinnerSizes[size]
        )}
      />
      {text && <p className={classNames('animate-pulse', textSizes[size])}>{text}</p>}
    </div>
  );
}
