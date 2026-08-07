import React from 'react';
import classNames from 'classnames';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, ...props }) => {
  return (
    <div
      className={classNames(
        'backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-xl overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
