import React, { forwardRef } from 'react';

/**
 * Componente Input reutilizable con validación visual
 */
const Input = forwardRef(({ 
  label,
  error,
  helperText,
  icon,
  className = '',
  fullWidth = false,
  ...props 
}, ref) => {
  
  const baseInputStyles = 'px-4 py-2.5 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2';
  
  const errorStyles = error 
    ? 'border-red-500 focus:ring-red-200 focus:border-red-500' 
    : 'border-secondary-300 focus:ring-primary-200 focus:border-primary-500';
  
  const widthClass = fullWidth ? 'w-full' : '';
  
  const inputClassName = `${baseInputStyles} ${errorStyles} ${widthClass} ${className}`;
  
  return (
    <div className={`flex flex-col gap-1 ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="text-sm font-medium text-secondary-700">
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-400">
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          className={`${inputClassName} ${icon ? 'pl-10' : ''}`}
          {...props}
        />
      </div>
      
      {error && (
        <span className="text-sm text-red-600 flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </span>
      )}
      
      {helperText && !error && (
        <span className="text-sm text-secondary-500">
          {helperText}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
