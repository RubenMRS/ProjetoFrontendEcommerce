import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import useFavorites from '../hooks/useFavorites';

const Navbar = () => {
  const { getItemCount } = useCart();
  const { favorites } = useFavorites();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span>🛍️</span>
          <span>ShopHub</span>
        </Link>
        <div className="navbar-actions">
          <Link to="/favorites" className="navbar-favorites" title="Ver Favoritos">
            <Heart size={24} strokeWidth={1.5} />
            {favorites.length > 0 && (
              <span className="favorites-badge">{favorites.length}</span>
            )}
          </Link>
          <Link to="/cart" className="navbar-cart" title="Ver Carrinho">
            <ShoppingCart size={28} strokeWidth={1.5} />
            {getItemCount() > 0 && (
              <span className="cart-badge">{getItemCount()}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;