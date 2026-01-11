import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, getTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simular processo de pagamento
    setTimeout(() => {
      toast.success("Pagamento aprovado! 🎉");
      setTimeout(() => {
        try {
          if (typeof clearCart === 'function') {
            clearCart();
          } else {
            // Fallback: Limpa localStorage e recarrega se clearCart não existir
            localStorage.setItem('cart', JSON.stringify([]));
            window.location.href = '/';
            return;
          }
        } catch (error) {
          console.error("Erro ao limpar carrinho", error);
        }
        setIsCheckingOut(false);
        toast.success("Pedido enviado com sucesso! 📦");
        navigate('/');
      }, 1500);
    }, 2000);
  };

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
            <button 
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? 'Processando...' : '✓ Finalizar Compra'}
            </button>
          </div>
        </div>
      )}

      {isCheckingOut && (
        <div className="modal-overlay">
          <div className="modal-content" style={{textAlign: 'center'}}>
            <div className="spinner" style={{margin: '0 auto 20px'}}></div>
            <h2>Processando Pagamento...</h2>
            <p>Por favor, aguarde enquanto confirmamos seu pedido.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;