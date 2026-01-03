import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../hooks/useCart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
        setSelectedImage(0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Produto adicionado ao carrinho!');
  };

  if (loading) return <div className="page-container loading-container"><LoadingSpinner /></div>;
  if (error) return <div className="page-container"><ErrorMessage message={error} /></div>;
  if (!product) return <div className="page-container"><ErrorMessage message="Produto não encontrado" /></div>;

  return (
    <div className="page-container page-content">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-primary mb-6 hover:text-primary-dark transition-colors"
      >
        <ArrowLeft size={20} />
        Voltar
      </button>

      <div className="product-detail">
        <div className="product-gallery">
          <img
            src={product.images[selectedImage]}
            alt={product.title}
            className="product-main-image"
          />
          <div className="product-thumbnails">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} ${index + 1}`}
                className={`product-thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="product-info">
          <h1 className="product-title">{product.title}</h1>
          <p className="product-description">{product.description}</p>
          
          <div className="product-meta">
            <div className="product-meta-item">
              <span className="product-meta-label">Categoria</span>
              <span className="product-meta-value">{product.category}</span>
            </div>
            <div className="product-meta-item">
              <span className="product-meta-label">Avaliação</span>
              <span className="product-meta-value">⭐ {product.rating}</span>
            </div>
            <div className="product-meta-item">
              <span className="product-meta-label">Estoque</span>
              <span className="product-meta-value">{product.stock} un.</span>
            </div>
            <div className="product-meta-item">
              <span className="product-meta-label">SKU</span>
              <span className="product-meta-value">{product.sku}</span>
            </div>
          </div>

          <div className="product-price">${product.price}</div>
          
          <button
            onClick={handleAddToCart}
            className="add-to-cart-btn"
          >
            🛒 Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;