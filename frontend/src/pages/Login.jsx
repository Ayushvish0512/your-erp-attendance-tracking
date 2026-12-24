import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginOperator } from '../services/authService';
import Button from '../components/Button';
import StatusPopup from '../components/StatusPopup';
import { LogIn, Key, User } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('your_erp_op');
  const [password, setPassword] = useState('yourerp123');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setErrorMessage('Please enter both username and password.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    
    try {
      await loginOperator(username, password);
      navigate('/dashboard');
    } catch (err) {
      setErrorMessage(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-screen" style={{ justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel" style={{
        padding: '32px 24px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '40px' }}>ðŸ¥¤</span>
          <h2 style={{ fontSize: '24px', color: '#fff', marginTop: '10px' }}>POS Sign In</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Enter your credentials to access terminal
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>
              Username
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <User size={16} style={{ position: 'absolute', left: '14px', color: 'var(--text-muted)' }} />
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="input-glass"
                style={{ paddingLeft: '40px', width: '100%' }}
                disabled={loading}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>
              Password
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Key size={16} style={{ position: 'absolute', left: '14px', color: 'var(--text-muted)' }} />
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="input-glass"
                style={{ paddingLeft: '40px', width: '100%' }}
                disabled={loading}
              />
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={loading}
            style={{ marginTop: '10px' }}
          >
            {loading ? 'Authenticating...' : (
              <>
                <LogIn size={18} /> Sign In
              </>
            )}
          </Button>
        </form>

        <div style={{
          padding: '12px',
          background: 'hsla(38, 92%, 50%, 0.05)',
          border: '1px solid hsla(38, 92%, 50%, 0.15)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '11px',
          color: 'var(--warning)',
          lineHeight: '1.4'
        }}>
          ðŸ’¡ <strong>Seeding Mode:</strong> Submitting will auto-register user if not present. Try default username: <code>your_erp_op</code> with password: <code>yourerp123</code>.
        </div>
      </div>

      <StatusPopup 
        type="error"
        message={errorMessage}
        onClose={() => setErrorMessage('')}
      />
    </div>
  );
};

export default Login;

