import React from 'react';

const TotalCard = ({ quantity, pricePerItem = 100 }) => {
  const subtotal = quantity * pricePerItem;
  const tax = subtotal * 0.18; // 18% GST standard
  const total = subtotal + tax;

  return (
    <div className="glass-panel" style={{
      padding: '20px',
      margin: '0 0 24px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
        <span>Subtotal ({quantity} items)</span>
        <span>â‚¹{subtotal.toFixed(2)}</span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
        <span>GST (18%)</span>
        <span>â‚¹{tax.toFixed(2)}</span>
      </div>

      <div style={{
        height: '1px',
        background: 'var(--border-glass)',
        margin: '4px 0'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '16px', fontWeight: '600', color: '#fff' }}>Total Amount</span>
        <span style={{ 
          fontSize: '24px', 
          fontWeight: '800', 
          color: 'var(--Your-ERP-red)',
          fontFamily: 'var(--font-display)',
          textShadow: '0 0 10px var(--Your-ERP-red-glow)'
        }}>
          â‚¹{total.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default TotalCard;

