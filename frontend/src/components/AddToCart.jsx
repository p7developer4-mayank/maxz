import React, { useState, useRef } from 'react';
import { useCart } from '../contexts/CartContext';
import './AddToCart.css';

const AddToCart = ({ product, className = '', size = 'medium' }) => {
  const { addToCart, cartItems } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const btnRef = useRef(null);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdding) return;

    setIsAdding(true);

    // Capture button position for fly animation
    const sourceRect = btnRef.current?.getBoundingClientRect() ?? null;

    // Add to cart with source position for fly animation
    addToCart(product, quantity, sourceRect);

    // Show success toast
    setShowSuccess(true);

    setTimeout(() => {
      setIsAdding(false);
      setShowSuccess(false);
    }, 1400);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= 99) {
      setQuantity(value);
    }
  };

  const isInCart = cartItems.some(item => item.id === product.id);
  const cartItem = cartItems.find(item => item.id === product.id);
  const currentQuantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className={`add-to-cart-wrapper ${className}`}>
      {/* Quantity Selector (large size only) */}
      {size === 'large' && (
        <div className="quantity-selector-wrapper">
          <label htmlFor={`quantity-${product.id}`}>Quantity:</label>
          <div className="quantity-selector">
            <button
              className="quantity-btn"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <input
              id={`quantity-${product.id}`}
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
              className="quantity-input"
              min="1"
              max="99"
            />
            <button
              className="quantity-btn"
              onClick={() => setQuantity(Math.min(99, quantity + 1))}
              disabled={quantity >= 99}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        ref={btnRef}
        className={`add-to-cart-btn ${size} ${isAdding ? 'adding' : ''} ${isInCart ? 'in-cart' : ''}`}
        onClick={handleAddToCart}
        disabled={isAdding || !product.inStock}
        aria-label={isInCart ? `Add more ${product.name} to cart` : `Add ${product.name} to cart`}
      >
        {isAdding ? (
          <>
            <span className="loading-spinner" />
            <span className="btn-text">Adding...</span>
          </>
        ) : !product.inStock ? (
          <>
            <span className="btn-icon">🚫</span>
            <span className="btn-text">Out of Stock</span>
          </>
        ) : isInCart ? (
          <>
            <span className="btn-icon">✓</span>
            <span className="btn-text">
              {size === 'small' ? `${currentQuantity} in Cart` : `${currentQuantity} in Cart · Add More`}
            </span>
          </>
        ) : (
          <>
            <span className="btn-icon">🛒</span>
            <span className="btn-text">
              {size === 'small' ? 'Add' : 'Add to Cart'}
            </span>
          </>
        )}
      </button>

      {/* Success Toast */}
      {showSuccess && (
        <div className="add-to-cart-success" role="status" aria-live="polite">
          <span className="success-icon">✓</span>
          <span className="success-text">Added to cart!</span>
        </div>
      )}
    </div>
  );
};

export default AddToCart;
