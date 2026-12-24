import React from 'react';

const Loader = ({ size = 48, label = "Processing transaction..." }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '24px'
    }}>
      <div style={{
        position: 'relative',
        width: `${size}px`,
        height: `${size}px`
      }}>
        {/* Outer glowing pulsing ring */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: '50%',
          border: '3px solid transparent',
          borderTopColor: 'var(--Your-ERP-red)',
          animation: 'spin 1s cubic-bezier(0.55, 0.055, 0.675, 0.19) infinite',
          boxShadow: '0 0 15px var(--Your-ERP-red-glow)'
        }} />
        {/* Inner reverse spin ring */}
        <div style={{
          position: 'absolute',
          top: '4px',
          left: '4px',
          right: '4px',
          bottom: '4px',
          borderRadius: '50%',
          border: '2px solid transparent',
          borderBottomColor: 'var(--text-secondary)',
          opacity: 0.7,
          animation: 'spin 1.5s linear infinite reverse'
        }} />
      </div>
      
      {label && (
        <p style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          fontWeight: '500',
          letterSpacing: '0.02em',
          textAlign: 'center'
        }}>{label}</p>
      )}
    </div>
  );
};

export default Loader;

