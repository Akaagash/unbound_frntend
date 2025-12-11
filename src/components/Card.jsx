import React from 'react';

export const Card = ({ children, title, className = '', headerAction, gradient = false, hover = true }) => {
  return (
    <div 
      className={`glass-card rounded-xl overflow-hidden transition-all border ${hover ? 'hover:shadow-lg' : ''} ${className}`}
      style={{ 
        background: gradient ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' : 'var(--bg-card)',
        borderColor: 'var(--border-color)'
      }}
    >
      {title && (
        <div 
          className="px-6 py-4 flex justify-between items-center"
          style={{ 
            borderBottom: '1px solid var(--border-color)',
            background: gradient ? 'transparent' : 'transparent'
          }}
        >
          <h3 
            className={`text-lg font-bold ${gradient ? 'text-white' : ''}`}
            style={!gradient ? { color: 'var(--text-primary)' } : {}}
          >
            {title}
          </h3>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;
