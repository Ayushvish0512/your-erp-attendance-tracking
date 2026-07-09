import React from 'react';
import { Plus, Minus } from 'lucide-react';

const QuantityCard = ({ quantity, setQuantity, pricePerItem = 100 }) => {
  const increment = () => setQuantity(prev => Math.min(prev + 1, 99));
  const decrement = () => setQuantity(prev => Math.max(prev - 1, 1));

  return (
    <div className="glass-panel" style={{
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '10px 0 20px 0',
      gap: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: 'var(--radius-sm)',
          background: 'linear-gradient(135deg, hsla(354, 90%, 46%, 0.1), hsla(0, 0%, 100%, 0.05))',
          border: '1px solid var(--border-glass)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px'
        }}>
          🥤
        </div>
        <div>
          <h4 style={{ fontSize: '16px', color: '#fff', marginBottom: '4px' }}>Coca-Cola Original</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>₹{pricePerItem.toFixed(2)} / can</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button 
          onClick={decrement}
          disabled={quantity <= 1}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: quantity <= 1 ? 'hsla(240, 5%, 15%, 0.3)' : 'hsla(240, 5%, 20%, 0.8)',
            border: '1px solid var(--border-glass)',
            color: quantity <= 1 ? 'var(--text-muted)' : '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: quantity <= 1 ? 'not-allowed' : 'pointer',
            transition: 'var(--transition-smooth)'
          }}
        >
          <Minus size={16} />
        </button>

        <span style={{
          fontSize: '20px',
          fontWeight: '700',
          fontFamily: 'var(--font-display)',
          width: '28px',
          textAlign: 'center',
          color: '#fff'
        }}>{quantity}</span>

        <button 
          onClick={increment}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'hsla(240, 5%, 20%, 0.8)',
            border: '1px solid var(--border-glass)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};

export default QuantityCard;
