import React from 'react';
import { XCircle, CheckCircle, AlertTriangle } from 'lucide-react';

const StatusPopup = ({ type = 'error', message, onClose }) => {
  if (!message) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={32} color="var(--success)" />;
      case 'warning':
        return <AlertTriangle size={32} color="var(--warning)" />;
      case 'error':
      default:
        return <XCircle size={32} color="var(--error)" />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 1000,
      backdropFilter: 'blur(4px)'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '360px',
        width: '100%',
        padding: '24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        transform: 'scale(1)',
        animation: 'successScale 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }}>
        {getIcon()}
        
        <h4 style={{ 
          fontSize: '18px', 
          fontWeight: '700', 
          color: '#fff',
          textTransform: 'capitalize'
        }}>
          {type}
        </h4>

        <p style={{ 
          fontSize: '14px', 
          color: 'var(--text-secondary)',
          lineHeight: '1.5',
          margin: 0
        }}>
          {message}
        </p>

        <button 
          onClick={onClose}
          className="btn-primary"
          style={{
            padding: '10px 24px',
            fontSize: '14px',
            borderRadius: 'var(--radius-sm)',
            width: '100%',
            marginTop: '8px'
          }}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default StatusPopup;
