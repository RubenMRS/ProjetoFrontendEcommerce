import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PropTypes from 'prop-types';
import useFavorites from '../hooks/useFavorites';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(product.id);

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    if (favorited) {
      removeFavorite(product.id);
      toast.success('Removido dos favoritos!');
    } else {
      addFavorite(product);
      toast.success('Adicionado aos favoritos!');
    }
  };

  return (
    <div className="product-card">
      <div className="product-card-image-wrapper">
        <img src={product.thumbnail} alt={product.title} className="product-card-image" />
        <button
          className={`product-card-favorite ${favorited ? 'active' : ''}`}
          onClick={handleToggleFavorite}
          title={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          <Heart size={20} fill={favorited ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-card-content">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-price">€{product.price}</p>
        <Link
          to={`/product/${product.id}`}
          className="product-card-link"
        >
          Ver Detalhes
        </Link>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    description: PropTypes.string,
    category: PropTypes.string,
    rating: PropTypes.number,
  }).isRequired,
};

export default React.memo(ProductCard);