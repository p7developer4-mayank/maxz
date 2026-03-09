import React, { useState, useEffect } from 'react';
import api from '../api';
import { useCart } from '../contexts/CartContext';
import '../App.css'; // Adjust path if necessary
import './Shop.css';

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  const handleAddToCart = (product, event) => {
    const sourceRect = event.currentTarget.getBoundingClientRect();
    addToCart(product, 1, sourceRect);
  };

  useEffect(() => {
    // Note: I updated this to the standard Laravel serve URL for stability
    api.get('api/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Connection Error:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1 className="shop-title">Digital Storefront</h1>
        <p className="shop-subtitle">Premium Gadgets & Tech</p>
      </header>

      {loading ? (
        <div className="shop-loader">Loading amazing products...</div>
      ) : (
        <div className="shop-grid">
          {products.length > 0 ? (
            products.map(product => (
              <div key={product.id} className="shop-card">
                <div className="shop-image-container">
                 <img 
                  src={product.image ? `/react+laravel/backend/storage/${product.image}` : 'https://via.placeholder.com/300'} 
                  alt={product.name} 
                  className="shop-image"
                />
                </div>
                <div className="shop-card-body">
                  <h3 className="shop-product-name">{product.name}</h3>
                  <div className="shop-info-row">
                    <span className="shop-price">${product.price}</span>
                    <span className="shop-stock">{product.stock} in stock</span>
                  </div>
                  <button
                    className="shop-button"
                    onClick={(event) => handleAddToCart(product, event)}
                    disabled={product.stock <= 0}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No products found in the warehouse.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Shop;
