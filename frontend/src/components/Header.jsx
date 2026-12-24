import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutOperator, getCurrentUser } from '../services/authService';
import { LogOut, Monitor, Wifi } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const serial = localStorage.getItem('Your-ERP_device_serial') || 'SIM_SN_101';

  const handleLogout = () => {
    logoutOperator();
    navigate('/login');
  };

  return (
    <header className="glass-panel" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 20px',
      borderRadius: 'var(--radius-sm)',
      marginBottom: '20px',
      borderWidth: '0 0 1px 0'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--Your-ERP-red), #ff4d4d)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '800',
          fontSize: '14px',
          color: '#fff',
          fontFamily: 'var(--font-display)'
        }}>C</div>
        <div>
          <h3 style={{ fontSize: '15px', color: '#fff', margin: 0 }}>SoftPOS</h3>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Monitor size={10} /> {serial.slice(0, 12)}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--success)' }}>
          <Wifi size={12} /> Connected
        </div>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', fontWeight: '500', color: '#fff', margin: 0 }}>{user.username}</p>
              <p style={{ fontSize: '10px', color: 'var(--text-muted)', margin: 0 }}>{user.role}</p>
            </div>
            <button 
              onClick={handleLogout}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--Your-ERP-red)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

