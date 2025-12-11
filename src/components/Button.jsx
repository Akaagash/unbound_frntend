import React from 'react';

export const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary',
  className = '',
  disabled = false,
  loading = false
}) => {
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'text-white hover:opacity-90 shadow-md',
    secondary: 'text-white hover:opacity-90 shadow-md',
    danger: 'text-white hover:opacity-90 shadow-md',
    success: 'text-white hover:opacity-90 shadow-md',
    outline: 'border-2 hover:shadow-md transition-all'
  };

  const getBackgroundStyle = () => {
    switch(variant) {
      case 'primary':
        return { background: 'var(--accent-primary)' };
      case 'secondary':
        return { background: 'var(--accent-secondary)' };
      case 'danger':
        return { background: 'var(--error)' };
      case 'success':
        return { background: 'var(--success)' };
      case 'outline':
        return { 
          border: '2px solid var(--accent-primary)', 
          color: 'var(--accent-primary)',
          background: 'transparent'
        };
      default:
        return { background: 'var(--accent-primary)' };
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      style={getBackgroundStyle()}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : (
        <span className="flex items-center justify-center">
          {children}
        </span>
      )}
    </button>
  );
};

export default Button;
