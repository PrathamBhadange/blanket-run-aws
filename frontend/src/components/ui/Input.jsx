import { forwardRef } from 'react';

export const Input = forwardRef(function Input({
  label,
  error,
  className = '',
  id,
  ...props
}, ref) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-textPrimary mb-1.5">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={`
          w-full px-3 py-2 text-sm bg-card border rounded-lg
          placeholder:text-textMuted
          focus-ring
          ${error ? 'border-urgent focus-visible:ring-accent-500' : 'border-border hover:border-borderStrong'}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-sm text-urgent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';