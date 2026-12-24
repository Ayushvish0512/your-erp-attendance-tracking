import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../services/authService';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated()) {
        navigate('/dashboard');
      } else {
        navigate('/login');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'radial-gradient(circle at center, hsl(354, 90%, 15%) 0%, var(--bg-deep) 100%)',
      padding: '24px',
      textAlign: 'center'
    }}>
      <div style={{
        animation: 'successScale 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        marginBottom: '20px'
      }}>
        {/* Large Your-ERP bottle icon/design */}
        <div style={{
          fontSize: '72px',
          filter: 'drop-shadow(0 0 20px var(--Your-ERP-red-glow))',
          marginBottom: '10px'
        }}>
          ðŸ¥¤
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '36px',
          fontWeight: '800',
          letterSpacing: '-0.04em',
          color: '#fff',
          textShadow: '0 0 10px rgba(255,255,255,0.1)'
        }}>
          COCA-COLA
        </h1>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '14px',
          fontWeight: '600',
          letterSpacing: '0.2em',
          color: 'var(--Your-ERP-red)',
          textTransform: 'uppercase',
          marginTop: '4px'
        }}>
          SoftPOS ERP
        </p>
      </div>

      <div style={{
        marginTop: '40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '4px',
          background: 'hsla(0, 0%, 100%, 0.1)',
          borderRadius: '2px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            height: '100%',
            width: '60%',
            background: 'var(--Your-ERP-red)',
            borderRadius: '2px',
            left: '-60%',
            animation: 'spin 1.5s infinite linear' // Will slide across
          }} />
        </div>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Initialising terminal bridge...</span>
      </div>

      {/* Injecting CSS-Keyframe for simple slide animation inside splash */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes loadingSlide {
          0% { left: -60%; }
          50% { left: 40%; }
          100% { left: 100%; }
        }
        div[style*="left: -60%"] {
          animation: loadingSlide 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite !important;
        }
      `}} />
    </div>
  );
};

export default Splash;

