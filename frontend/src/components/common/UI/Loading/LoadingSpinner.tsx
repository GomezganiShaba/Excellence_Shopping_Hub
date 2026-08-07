import React from 'react';
import classNames from 'classnames';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', className }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className={classNames('flex items-center justify-center', className)}>
      <div
        className={classNames(
          'animate-spin rounded-full border-t-excellence-gold border-r-transparent border-b-transparent border-l-transparent border-slate-200',
          sizes[size]
        )}
      />
    </div>
  );
};
