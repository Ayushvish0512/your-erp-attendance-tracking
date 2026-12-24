import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Button from '../components/Button';
import api from '../services/api';
import { PlusCircle, ShoppingBag, CreditCard, Sparkles } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState({
    sessionTotalSales: 0,
    transactionCount: 0,
    status: 'online'
  });

  useEffect(() => {
    // Quick device query to check connectivity
    const fetchConfig = async () => {
      try {
        const serial = localStorage.getItem('Your-ERP_device_serial') || 'SIM_SN_101';
        const response = await api.get(`/device/config?serial=${serial}`);
        if (response.data) {
          setMetrics(prev => ({
            ...prev,
            status: response.data.status || 'online'
          }));
        }
      } catch (err) {
        console.error("Failed to sync device status", err);
      }
    };
    fetchConfig();
  }, []);

  return (
    <div className="app-screen">
      <Header />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
        {/* Dynamic Marketing/Welcome Card */}
        <div className="glass-panel" style={{
          padding: '24px',
          background: 'linear-gradient(135deg, hsla(354, 90%, 46%, 0.15), rgba(20, 20, 20, 0.4))',
          border: '1px solid var(--border-active)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span style={{
              fontSize: '11px',
              background: 'var(--Your-ERP-red)',
              color: '#fff',
              padding: '4px 8px',
              borderRadius: '20px',
              fontWeight: '700',
              fontFamily: 'var(--font-display)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              marginBottom: '10px'
            }}>
              <Sparkles size={10} /> POc MVP v1.0
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#fff', lineHeight: '1.2' }}>
              Welcome back to Your-ERP POS
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Ready to process high-speed merchant payments.
            </p>
          </div>
          {/* Glass background glowing bubble */}
          <div style={{
            position: 'absolute',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'var(--Your-ERP-red)',
            filter: 'blur(40px)',
            opacity: 0.3,
            right: '-20px',
            top: '-20px'
          }} />
        </div>

        {/* Sales metrics grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CreditCard size={12} /> Total Volume
            </span>
            <p style={{ 
              fontSize: '20px', 
              fontWeight: '800', 
              color: '#fff', 
              marginTop: '6px',
              fontFamily: 'var(--font-display)' 
            }}>â‚¹0.00</p>
          </div>
          
          <div className="glass-panel" style={{ padding: '16px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShoppingBag size={12} /> Orders Count
            </span>
            <p style={{ 
              fontSize: '20px', 
              fontWeight: '800', 
              color: '#fff', 
              marginTop: '6px',
              fontFamily: 'var(--font-display)' 
            }}>0</p>
          </div>
        </div>

        {/* Primary Checkout POS Trigger Action */}
        <div style={{ marginTop: 'auto' }}>
          <Button 
            onClick={() => navigate('/order')}
            variant="primary"
            style={{ padding: '18px 24px' }}
          >
            <PlusCircle size={20} />
            <span>Start New Sale</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

