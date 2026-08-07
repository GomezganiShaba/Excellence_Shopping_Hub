import React from 'react';
import classNames from 'classnames';

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const GradientButton: React.FC<GradientButtonProps> = ({
  isLoading = false,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={classNames(
        'relative overflow-hidden font-semibold rounded-lg text-sm text-white px-5 py-3 transition-all duration-300 transform active:scale-98 shadow-md border-0',
        'bg-gradient-to-r from-excellence-gold to-[#B3973E] hover:from-[#D4B65A] hover:to-excellence-gold hover:shadow-lg hover:shadow-excellence-gold/20 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:ring-offset-2',
        fullWidth && 'w-full',
        (disabled || isLoading) && 'opacity-60 cursor-not-allowed pointer-events-none',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center gap-2">
        {isLoading && (
          <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        <span>{children}</span>
      </div>
    </button>
  );
};
