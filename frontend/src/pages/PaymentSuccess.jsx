import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import StatusPopup from '../components/StatusPopup';
import { startAndroidPrint } from '../bridge/androidBridge';
import { Check, Printer, Home, CheckCircle2 } from 'lucide-react';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, amountPaise, phonepeTxId } = location.state || {};

  const [printing, setPrinting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successPopup, setSuccessPopup] = useState('');

  const handlePrint = () => {
    setPrinting(true);
    setErrorMessage('');
    
    // Prepare transaction receipt format
    const receiptData = {
      orderId: orderId || 'ORD_UNKNOWN',
      txnId: phonepeTxId || 'TXN_UNKNOWN',
      amount: `â‚¹${((amountPaise || 0) / 100).toFixed(2)}`,
      timestamp: new Date().toLocaleString(),
      merchantName: "Coca-Cola Refreshment Hub",
      terminalId: localStorage.getItem('Your-ERP_device_serial') || 'SIM_POS_101',
      items: [
        { name: "Coca-Cola Original Can", qty: Math.round((amountPaise || 5000) / 5000), price: "â‚¹42.37" }
      ],
      gst: "18%",
      footer: "Thank you for refreshing with Your-ERP!"
    };

    // Trigger WebView bridge printing
    const success = startAndroidPrint(receiptData);
    
    // Listen to simulated browser/mock completion
    if (!success) {
      setTimeout(() => {
        setPrinting(false);
        setSuccessPopup("Mock receipt print request sent to printer successfully!");
      }, 1000);
    } else {
      // WebView triggers callback which we register locally
      window.onPrintComplete = (status, errorMsg) => {
        setPrinting(false);
        if (status === 'SUCCESS') {
          setSuccessPopup("Receipt printed successfully!");
        } else {
          setErrorMessage(errorMsg || "Thermal printer out of paper or disconnected.");
        }
        delete window.onPrintComplete;
      };
    }
  };

  return (
    <div className="app-screen" style={{ justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel" style={{
        padding: '32px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        border: '1px solid var(--success-glow)'
      }}>
        {/* Animated Green Checkmark Ring */}
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--success-glow)',
          border: '2px solid var(--success)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: 'center',
          animation: 'successScale 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
          boxShadow: '0 0 20px var(--success-glow)'
        }}>
          <Check size={36} color="var(--success)" strokeWidth={3} />
        </div>

        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#fff' }}>Payment Success!</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            Transaction has been captured successfully
          </p>
        </div>

        <div style={{
          background: 'hsla(0, 0%, 100%, 0.02)',
          border: '1px solid var(--border-glass)',
          borderRadius: 'var(--radius-sm)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Order ID</span>
            <span style={{ color: '#fff', fontWeight: '500' }}>{orderId}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Txn ID</span>
            <span style={{ color: '#fff', fontWeight: '500' }}>{phonepeTxId?.slice(0, 16)}</span>
          </div>
          <div style={{
            height: '1px',
            background: 'var(--border-glass)',
            margin: '4px 0'
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', alignItems: 'center' }}>
            <span style={{ color: '#fff', fontWeight: '600' }}>Amount Paid</span>
            <span style={{ color: 'var(--success)', fontWeight: '700', fontSize: '18px' }}>
              â‚¹{((amountPaise || 0) / 100).toFixed(2)}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
          <Button 
            onClick={handlePrint}
            disabled={printing}
            variant="secondary"
          >
            <Printer size={18} />
            <span>{printing ? 'Printing receipt...' : 'Print Receipt'}</span>
          </Button>

          <Button 
            onClick={() => navigate('/dashboard')}
            variant="primary"
          >
            <Home size={18} />
            <span>Go to Dashboard</span>
          </Button>
        </div>
      </div>

      <StatusPopup 
        type="error"
        message={errorMessage}
        onClose={() => setErrorMessage('')}
      />

      {successPopup && (
        <StatusPopup 
          type="success"
          message={successPopup}
          onClose={() => setSuccessPopup('')}
        />
      )}
    </div>
  );
};

export default PaymentSuccess;

