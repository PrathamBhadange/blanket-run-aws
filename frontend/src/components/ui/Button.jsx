import { forwardRef } from 'react';

export const Button = forwardRef(function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  className = '',
  ...props
}, ref) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg focus-ring transition-fast disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-600',
    secondary: 'bg-stone-100 text-textPrimary hover:bg-stone-200 active:bg-stone-200 border border-border',
    outline: 'bg-transparent border border-border text-textPrimary hover:bg-stone-50 active:bg-stone-100',
    ghost: 'bg-transparent text-textSecondary hover:bg-stone-100 active:bg-stone-100',
    danger: 'bg-urgent text-white hover:bg-urgent/90 active:bg-urgent',
    success: 'bg-available text-white hover:bg-available/90 active:bg-available',
    accent: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-500',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5 h-9',
    md: 'px-4 py-2 text-sm gap-2 h-10',
    lg: 'px-5 py-2.5 text-base gap-2 h-11',
    icon: 'p-2 h-9 w-9',
  };
  return (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';