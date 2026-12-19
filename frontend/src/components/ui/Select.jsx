import { forwardRef } from 'react';

export const Select = forwardRef(function Select({
  label,
  error,
  options = [],
  className = '',
  id,
  placeholder,
  ...props
}, ref) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-textPrimary mb-1.5">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={`
          w-full px-3 py-2 text-sm bg-card border rounded-lg appearance-none
          focus-ring
          ${error ? 'border-urgent focus-visible:ring-accent-500' : 'border-border hover:border-borderStrong'}
          ${className}
        `}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${selectId}-error` : undefined}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && (
        <p id={`${selectId}-error`} className="mt-1.5 text-sm text-urgent" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';