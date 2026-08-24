import React, { useId } from 'react';

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  isDark?: boolean;
}

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, icon, rightElement, isDark = false, className, ...props }, ref) => {
    const defaultId = useId();
    const inputId = props.id || defaultId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className={`block text-xs font-semibold uppercase tracking-wider ${
              isDark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {label}
          </label>
        )}
        <div className="relative rounded-lg shadow-sm">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`block w-full text-sm rounded-lg border px-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
              isDark 
                ? 'bg-white/5 border-white/15 text-white placeholder-slate-400 focus:ring-excellence-gold/50 focus:border-excellence-gold'
                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-excellence-gold/50 focus:border-excellence-gold'
            } ${icon ? 'pl-10' : ''} ${rightElement ? 'pr-10' : ''} ${
              error
                ? (isDark ? 'border-red-400 text-red-200 focus:ring-red-400/50' : 'border-red-300 text-red-900 focus:ring-red-500')
                : ''
            } ${className || ''}`}
            {...props}
          />
          {rightElement && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <p className={`text-xs font-medium ${isDark ? 'text-red-300' : 'text-red-600'}`}>
            {error}
          </p>
        )}
        {!error && helperText && <p className="text-xs text-slate-400">{helperText}</p>}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

