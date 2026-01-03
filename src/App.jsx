import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Breadcrumbs from './components/Breadcrumbs';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import Footer from './components/Footer';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <CartProvider>
          <FavoritesProvider>
            <div className="app-wrapper">
              <Navbar />
              <main className="main-content">
                <Breadcrumbs />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                </Routes>
              </main>
              <Footer />
              <ScrollToTop />
              <Toaster position="top-right" />
            </div>
          </FavoritesProvider>
        </CartProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;

