import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import Button from '../components/Button';
import StatusPopup from '../components/StatusPopup';
import { registerAndroidCallbacks, unregisterAndroidCallbacks } from '../bridge/callbackHandler';
import { simulateServerCallback } from '../services/paymentService';
import { getOrderDetails } from '../services/orderService';
import { ShieldAlert, RefreshCw } from 'lucide-react';

const PaymentWaiting = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, phonepeTxnId, amountPaise } = location.state || {};

  const [errorMessage, setErrorMessage] = useState('');
  const [pollingStatus, setPollingStatus] = useState('waiting_for_pos'); // waiting_for_pos, verifying_with_server, completed
  const [isBrowserMode, setIsBrowserMode] = useState(false);

  useEffect(() => {
    if (!orderId || !phonepeTxnId) {
      setErrorMessage("Missing transaction context. Returning to dashboard.");
      setTimeout(() => navigate('/dashboard'), 2000);
      return;
    }

    // Check if running in a normal browser instead of POS container
    setIsBrowserMode(!window.AndroidPOS);

    // 1. Register JavaScript bridge callbacks to receive notification from Android container
    registerAndroidCallbacks({
      onPaymentResult: async ({ status, phonepeTxnId: responseTxnId, errorMsg }) => {
        console.log(`[Waiting UI] Native callback received. Status: ${status}`);
        
        if (status === 'SUCCESS') {
          setPollingStatus('verifying_with_server');
          
          // Verify with FastAPI server that order status is indeed completed/processing
          await verifyOrderSuccess();
        } else {
          setErrorMessage(errorMsg || "Payment transaction was rejected or failed.");
        }
      },
      onPrintResult: (result) => {
        console.log("[Waiting UI] Native print callback result:", result);
      }
    });

    // 2. Setup standard polling interval as a backup sync mechanism (in case webhook is faster or JS callback is missed)
    const checkInterval = setInterval(async () => {
      try {
        const order = await getOrderDetails(orderId);
        if (order.status === 'completed') {
          clearInterval(checkInterval);
          handleSuccess(order);
        } else if (order.status === 'failed') {
          clearInterval(checkInterval);
          setErrorMessage("Payment transaction marked as failed by server.");
        }
      } catch (err) {
        console.warn("Polling order update failed:", err);
      }
    }, 3000);

    return () => {
      unregisterAndroidCallbacks();
      clearInterval(checkInterval);
    };
  }, [orderId, phonepeTxnId, navigate]);

  const verifyOrderSuccess = async () => {
    try {
      // Fetch status from API
      const order = await getOrderDetails(orderId);
      if (order.status === 'completed') {
        handleSuccess(order);
      } else {
        // Retry logic or wait for polling
        setPollingStatus('waiting_for_pos');
      }
    } catch (err) {
      setErrorMessage("Could not verify transaction status with server.");
    }
  };

  const handleSuccess = (order) => {
    navigate('/payment-success', {
      state: {
        orderId: order.id,
        amountPaise: order.total_amount,
        phonepeTxId: phonepeTxnId
      }
    });
  };

  // Direct mock webhook call (useful for browser/postman simulation)
  const triggerBrowserMockSimulation = async () => {
    try {
      setPollingStatus('verifying_with_server');
      await simulateServerCallback(phonepeTxnId, true);
      // Let the polling interval pick up the status change
    } catch (err) {
      setErrorMessage("Mock webhook trigger failed: " + err.message);
      setPollingStatus('waiting_for_pos');
    }
  };

  return (
    <div className="app-screen" style={{ justifyContent: 'center', minHeight: '100vh' }}>
      <div className="glass-panel" style={{
        padding: '32px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <div style={{
          fontSize: '14px',
          background: 'hsla(354, 90%, 46%, 0.1)',
          color: 'var(--Your-ERP-red)',
          padding: '6px 12px',
          borderRadius: '20px',
          fontWeight: '700',
          display: 'inline-flex',
          alignSelf: 'center',
          alignItems: 'center',
          gap: '6px'
        }}>
          <RefreshCw size={12} className="spin-icon" style={{ animation: 'spin 2s linear infinite' }} /> 
          TX: {phonepeTxnId?.slice(-8)}
        </div>

        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#fff' }}>Processing Payment</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Amount: <strong style={{ color: '#fff' }}>â‚¹{(amountPaise / 100).toFixed(2)}</strong>
          </p>
        </div>

        <Loader label={
          pollingStatus === 'verifying_with_server' 
            ? "Syncing order status with server..." 
            : "Waiting for PhonePe POS terminal response. Do not close..."
        } />

        <div style={{
          padding: '12px',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--border-glass)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '12px',
          color: 'var(--text-secondary)',
          lineHeight: '1.4'
        }}>
          âš ï¸ <strong>Crucial:</strong> Keep the device terminal powered and do not disconnect from internet while payment is processing.
        </div>

        {isBrowserMode && (
          <div style={{
            marginTop: '10px',
            borderTop: '1px dashed var(--border-glass)',
            paddingTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
              <ShieldAlert size={12} /> Running in Standard Web Browser
            </span>
            <Button 
              onClick={triggerBrowserMockSimulation} 
              variant="secondary"
              style={{ fontSize: '13px', padding: '10px' }}
            >
              Simulate Success Callback
            </Button>
          </div>
        )}
      </div>

      <StatusPopup 
        type="error"
        message={errorMessage}
        onClose={() => {
          setErrorMessage('');
          navigate('/order');
        }}
      />
    </div>
  );
};

export default PaymentWaiting;

