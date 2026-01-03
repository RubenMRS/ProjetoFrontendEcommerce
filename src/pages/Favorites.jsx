import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import useFavorites from '../hooks/useFavorites';
import ProductCard from '../components/ProductCard';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="page-container page-content">
      <div className="page-header">
        <Link to="/" className="back-button">
          <ArrowLeft size={20} />
          Voltar
        </Link>
        <h1>Meus Favoritos</h1>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>Você não tem nenhum favorito ainda.</p>
          <Link to="/" className="back-link">
            Continuar Comprando
          </Link>
        </div>
      ) : (
        <>
          <div className="favorites-count">
            <p>Você tem {favorites.length} produto(s) favorito(s)</p>
          </div>
          <div className="products-grid">
            {favorites.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
