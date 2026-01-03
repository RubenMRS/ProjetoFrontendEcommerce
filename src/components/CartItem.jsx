import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { Minus, Plus, Trash2 } from 'lucide-react';
import PropTypes from 'prop-types';
import Modal from './Modal';
import toast from 'react-hot-toast';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  const handleRemoveClick = () => {
    setShowRemoveModal(true);
  };

  const handleConfirmRemove = () => {
    removeFromCart(item.id);
    setShowRemoveModal(false);
    toast.success('Produto removido do carrinho!');
  };

  return (
    <>
      <div className="cart-item">
        <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
        <div className="cart-item-details">
          <h4 className="cart-item-title">{item.title}</h4>
          <p className="cart-item-price">€{item.price}</p>
        </div>
        <div className="cart-item-controls">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="quantity-btn"
            title="Diminuir quantidade"
          >
            <Minus size={16} />
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="quantity-btn"
            title="Aumentar quantidade"
          >
            <Plus size={16} />
          </button>
        </div>
        <button
          onClick={handleRemoveClick}
          className="remove-btn"
          title="Remover do carrinho"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <Modal
        isOpen={showRemoveModal}
        title="Remover Produto"
        message={`Tem certeza que deseja remover "${item.title}" do carrinho?`}
        onConfirm={handleConfirmRemove}
        onCancel={() => setShowRemoveModal(false)}
        confirmText="Remover"
        cancelText="Cancelar"
        isDangerous={true}
      />
    </>
  );
};

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default CartItem;