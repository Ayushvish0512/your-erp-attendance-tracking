import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import QuantityCard from '../components/QuantityCard';
import TotalCard from '../components/TotalCard';
import Button from '../components/Button';
import StatusPopup from '../components/StatusPopup';
import { createOrder } from '../services/orderService';
import { initiatePayment } from '../services/paymentService';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

const Order = () => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const pricePerItem = 42.37; // Standard Your-ERP can base price so subtotal + GST fits total targets nicely

  const handleCheckout = async () => {
    setLoading(true);
    setErrorMessage('');
    
    // Calculate total including 18% GST (in paise)
    const subtotal = quantity * pricePerItem;
    const tax = subtotal * 0.18;
    const totalAmountPaise = Math.round((subtotal + tax) * 100);

    try {
      // 1. Submit order to FastAPI
      const order = await createOrder(totalAmountPaise);
      console.log("[Checkout] Order created:", order);

      // 2. Submit payment intent and invoke Javascript Bridge (Android WebView)
      const paymentResponse = await initiatePayment(order.id, totalAmountPaise);
      console.log("[Checkout] Payment initiated:", paymentResponse);

      // 3. Navigate to waiting screen, forwarding parameters
      navigate('/payment-waiting', {
        state: {
          orderId: order.id,
          phonepeTxnId: paymentResponse.phonepe_transaction_id,
          amountPaise: totalAmountPaise
        }
      });
    } catch (err) {
      setErrorMessage(err.message || "Failed to process checkout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-screen">
      <Header />

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <ArrowLeft size={18} />
          </button>
          <h2 style={{ fontSize: '18px', color: '#fff', fontWeight: '700' }}>Cart Checkout</h2>
        </div>

        {/* Product Card Selector */}
        <QuantityCard 
          quantity={quantity}
          setQuantity={setQuantity}
          pricePerItem={pricePerItem}
        />

        {/* Totals Summary */}
        <TotalCard 
          quantity={quantity}
          pricePerItem={pricePerItem}
        />

        {/* Receive Action */}
        <div style={{ marginTop: 'auto' }}>
          <Button 
            onClick={handleCheckout}
            disabled={loading}
            variant="primary"
          >
            <ShoppingCart size={18} />
            <span>{loading ? 'Registering Order...' : 'Receive Payment'}</span>
          </Button>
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

export default Order;

