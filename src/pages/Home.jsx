import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SkeletonLoading from '../components/SkeletonLoading';
import { getProducts, getCategories } from '../services/api';
import { SORT_OPTIONS, PRICE_RANGES, ITEMS_PER_PAGE } from '../constants';
import { usePagination } from '../hooks/usePagination';
import { useSort } from '../hooks/useSort';
import { usePriceFilter } from '../hooks/usePriceFilter';
import { useDebounce } from '../hooks/useDebounce';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Otimização: Calcular produtos filtrados sem useEffect (Derived State)
  const filteredProducts = useMemo(() => {
    let filtered = products;
    
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    return filtered;
  }, [products, selectedCategory, searchTerm]);

  // Custom hooks para paginação, ordenação e filtro de preço
  const { currentPage, totalPages, currentItems, goToPage, nextPage, prevPage } = usePagination(filteredProducts);
  const { sortBy, setSortBy, sortedItems, sortOptions } = useSort(filteredProducts);
  const { filteredItems: priceFilteredItems, updatePriceRange, resetPrice } = usePriceFilter(filteredProducts);
  
  // Debounce search term
  const debouncedSearch = useDebounce((value) => {
    // Lógica de filtro é executada através do useEffect abaixo
  }, 300);

  // Fetch inicial
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([getProducts(), getCategories()]);
        setProducts(productsData || []);
        setCategories(categoriesData || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Reset para página 1 quando filtros mudam
  useEffect(() => {
    goToPage(1); // Reset para página 1 quando filtros mudam
  }, [selectedCategory, searchTerm]);

  // Aplicar filtro de preço aos produtos filtrados
  const displayProducts = priceFilteredItems;

  // Aplicar ordenação aos produtos
  const finalProducts = sortBy ? displayProducts.sort((a, b) => {
    switch(sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name-asc':
        return a.title.localeCompare(b.title);
      case 'name-desc':
        return b.title.localeCompare(a.title);
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  }) : displayProducts;

  // Aplicar paginação
  const paginatedProducts = finalProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePriceFilter = (minPrice, maxPrice) => {
    updatePriceRange(minPrice, maxPrice);
  };

  if (error) return <div className="page-container"><ErrorMessage message={error} /></div>;

  return (
    <div className="page-container page-content">
      {/* Hero Section - Landing Page */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">O Seu Universo <br/> de Compras ✨</h1>
          <p className="hero-subtitle">Encontre os produtos mais incríveis com preços que você vai amar. Tudo selecionado com carinho para você.</p>
          <button className="hero-btn" onClick={() => document.getElementById('shop-area').scrollIntoView({behavior: 'smooth'})}>
            Começar as Compras 🛍️
          </button>
        </div>
        <div className="hero-image" style={{fontSize: '8rem', textAlign: 'center', animation: 'float 3s ease-in-out infinite'}}>
           🚀
        </div>
      </section>
      
      <div id="shop-area">
        <div className="home-header">
          <h2>Nossa Coleção</h2>
          <p className="subtitle">Explore as novidades</p>
        </div>

        {/* Filtros e Controles */}
        <div className="filters-container">
        <div className="filter-group">
          <label>Categoria</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">Todas as categorias</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Pesquisar</label>
          <input
            type="text"
            placeholder="🔍 Pesquisar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label>Ordenar por</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="">Padrão</option>
            {SORT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Intervalo de Preço (€{PRICE_RANGES[0]?.min || 0} - €{PRICE_RANGES[PRICE_RANGES.length - 1]?.max || 1000})</label>
          <div className="price-range-buttons">
            {PRICE_RANGES.map(range => (
              <button
                key={`${range.min}-${range.max}`}
                onClick={() => handlePriceFilter(range.min, range.max)}
                className="price-range-btn"
              >
                €{range.min} - €{range.max}
              </button>
            ))}
            <button
              onClick={resetPrice}
              className="price-range-btn reset"
            >
              Limpar
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Resultados */}
      {loading ? (
        <SkeletonLoading />
      ) : paginatedProducts.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum produto encontrado com os filtros selecionados.</p>
        </div>
      ) : (
        <>
          <div className="products-count">
            <p>Mostrando {paginatedProducts.length} de {finalProducts.length} produtos</p>
          </div>
          
          <div className="products-grid">
            {paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Paginação */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                <ChevronLeft size={20} />
                Anterior
              </button>

              <div className="pagination-info">
                <span>Página {currentPage} de {totalPages}</span>
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Próxima
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;