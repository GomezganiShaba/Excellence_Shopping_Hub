import React from 'react';
import classNames from 'classnames';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  className?: string;
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rectangular',
  width,
  height,
  className,
  count = 1,
}) => {
  const getStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {};
    if (width !== undefined) style.width = width;
    if (height !== undefined) style.height = height;
    return style;
  };

  const variantClasses = {
    text: 'h-4 w-full rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const renderSingle = (key: number) => (
    <div
      key={key}
      style={getStyle()}
      className={classNames(
        'animate-pulse bg-slate-200/80',
        variantClasses[variant],
        className
      )}
      aria-busy="true"
    />
  );

  if (count > 1) {
    return (
      <div className="space-y-2 w-full">
        {Array.from({ length: count }).map((_, idx) => renderSingle(idx))}
      </div>
    );
  }

  return renderSingle(0);
};
