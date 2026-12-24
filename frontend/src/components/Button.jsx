import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  disabled = false, 
  variant = 'primary', // primary, secondary, danger, ghost
  style = {} 
}) => {
  const getStyles = () => {
    const base = {
      fontFamily: 'var(--font-display)',
      fontWeight: '600',
      padding: '14px 24px',
      borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'var(--transition-bounce)',
      fontSize: '15px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      border: 'none',
      width: '100%',
      ...style
    };

    if (disabled) {
      return {
        ...base,
        background: 'hsl(240, 5%, 15%)',
        color: 'var(--text-muted)',
        boxShadow: 'none'
      };
    }

    switch (variant) {
      case 'secondary':
        return {
          ...base,
          background: 'hsla(240, 5%, 20%, 0.8)',
          color: '#fff',
          border: '1px solid var(--border-glass)'
        };
      case 'danger':
        return {
          ...base,
          background: 'linear-gradient(135deg, var(--error), #ff4d4d)',
          color: '#fff',
          boxShadow: '0 4px 12px rgba(220, 20, 20, 0.2)'
        };
      case 'ghost':
        return {
          ...base,
          background: 'transparent',
          color: 'var(--text-secondary)',
          border: '1px dashed var(--border-glass)'
        };
      case 'primary':
      default:
        return {
          ...base,
          background: 'linear-gradient(135deg, var(--Your-ERP-red), hsl(340, 85%, 40%))',
          color: '#fff',
          boxShadow: '0 4px 15px var(--Your-ERP-red-glow)'
        };
    }
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled}
      style={getStyles()}
      onMouseEnter={(e) => {
        if (!disabled && variant === 'primary') {
          e.currentTarget.style.boxShadow = '0 0 20px hsla(354, 90%, 46%, 0.55)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && variant === 'primary') {
          e.currentTarget.style.boxShadow = '0 4px 15px var(--Your-ERP-red-glow)';
        }
      }}
    >
      {children}
    </button>
  );
};

export default Button;

