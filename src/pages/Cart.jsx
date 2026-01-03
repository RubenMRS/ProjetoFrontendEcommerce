import React from 'react';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { ShoppingCart } from 'lucide-react';

const Cart = () => {
  const { cart, getTotal } = useCart();

  return (
    <div className="page-container page-content">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart size={32} className="text-primary" />
        <h1 style={{ margin: 0 }}>Carrinho de Compras</h1>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p style={{ fontSize: '1.125rem' }}>Seu carrinho está vazio.</p>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total">
              <span className="cart-total-label">Total:</span>
              <span className="cart-total-value">${getTotal().toFixed(2)}</span>
            </div>
            <button className="checkout-btn">
              ✓ Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;