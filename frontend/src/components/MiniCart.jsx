import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './MiniCart.css';

const FREE_SHIPPING_THRESHOLD = 50;

const MiniCart = () => {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const panelRef = useRef(null);

  // Lock body scroll when open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  // ESC key closes cart
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) setIsCartOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const handleClose = () => setIsCartOpen(false);

  const handleQuantityDecrement = (item) => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleQuantityIncrement = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const shippingProgress = Math.min((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountLeft = Math.max(FREE_SHIPPING_THRESHOLD - cartSubtotal, 0);
  const estimatedShipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.99;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`minicart-backdrop ${isCartOpen ? 'show' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Side Panel */}
      <aside
        ref={panelRef}
        className={`minicart-panel ${isCartOpen ? 'open' : ''}`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="minicart-header">
          <div className="minicart-title">
            <span className="minicart-icon">🛒</span>
            <h2>Your Cart</h2>
            {cartCount > 0 && (
              <span className="minicart-count">{cartCount}</span>
            )}
          </div>
          <div className="minicart-header-actions">
            {cartItems.length > 0 && (
              <button className="minicart-clear-btn" onClick={clearCart} aria-label="Clear all items">
                Clear All
              </button>
            )}
            <button className="minicart-close-btn" onClick={handleClose} aria-label="Close cart">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Free Shipping Bar */}
        {cartItems.length > 0 && (
          <div className="minicart-shipping-bar">
            <div className="shipping-bar-text">
              {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
                <span className="shipping-achieved">🎉 You've unlocked <strong>free shipping!</strong></span>
              ) : (
                <span>Add <strong>${amountLeft.toFixed(2)}</strong> more for free shipping</span>
              )}
            </div>
            <div className="shipping-bar-track">
              <div
                className={`shipping-bar-fill ${cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'complete' : ''}`}
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="minicart-body">
          {cartItems.length === 0 ? (
            /* Empty State */
            <div className="minicart-empty">
              <div className="minicart-empty-icon">
                <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
                  <circle cx="40" cy="40" r="38" stroke="#e5e7eb" strokeWidth="2" />
                  <path
                    d="M22 28h4l6 24h16l4-16H30"
                    stroke="#d1d5db"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="34" cy="56" r="2.5" fill="#d1d5db" />
                  <circle cx="46" cy="56" r="2.5" fill="#d1d5db" />
                </svg>
              </div>
              <h3>Your cart is empty</h3>
              <p>Add some products and they'll appear here.</p>
              <Link to="/shop" className="minicart-shop-btn" onClick={handleClose}>
                Start Shopping
              </Link>
            </div>
          ) : (
            /* Item List */
            <ul className="minicart-items">
              {cartItems.map((item, index) => (
                <li
                  key={item.id}
                  className="minicart-item"
                  style={{ animationDelay: `${index * 0.06}s` }}
                >
                  {/* Product Image */}
                  <div className="minicart-item-image">
                    <img
                      src={item.image || `https://picsum.photos/seed/${item.id}/90/90`}
                      alt={item.name}
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = `https://picsum.photos/seed/fallback-${item.id}/90/90`;
                      }}
                    />
                  </div>

                  {/* Item Info */}
                  <div className="minicart-item-info">
                    <h4 className="minicart-item-name">{item.name}</h4>
                    <span className="minicart-item-unit-price">${item.price.toFixed(2)} each</span>

                    <div className="minicart-item-controls">
                      {/* Quantity Stepper */}
                      <div className="minicart-qty">
                        <button
                          className="minicart-qty-btn"
                          onClick={() => handleQuantityDecrement(item)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          {item.quantity === 1 ? (
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14H6L5 6" />
                              <path d="M10 11v6M14 11v6" />
                            </svg>
                          ) : '−'}
                        </button>
                        <span className="minicart-qty-value">{item.quantity}</span>
                        <button
                          className="minicart-qty-btn"
                          onClick={() => handleQuantityIncrement(item)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      {/* Line Total */}
                      <span className="minicart-item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="minicart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="minicart-footer">
            <div className="minicart-totals">
              <div className="minicart-total-row">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="minicart-total-row">
                <span>Shipping</span>
                <span className={estimatedShipping === 0 ? 'free-shipping-label' : ''}>
                  {estimatedShipping === 0 ? 'FREE' : `$${estimatedShipping.toFixed(2)}`}
                </span>
              </div>
              <div className="minicart-total-row total-row-final">
                <span>Total</span>
                <span>${(cartSubtotal + estimatedShipping).toFixed(2)}</span>
              </div>
            </div>

            <div className="minicart-cta">
              <Link
                to="/cart"
                className="minicart-btn minicart-btn-secondary"
                onClick={handleClose}
              >
                View Full Cart
              </Link>
              <Link
                to="/checkout"
                className="minicart-btn minicart-btn-primary"
                onClick={handleClose}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                Checkout
              </Link>
            </div>

            <p className="minicart-secure-note">
              🔒 Secure & encrypted checkout
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

export default MiniCart;
