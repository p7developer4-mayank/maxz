import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './CartPreview.css';

const FREE_SHIPPING_THRESHOLD = 50;

const CartPreview = () => {
  const { cartItems, cartSubtotal, removeFromCart, updateQuantity, setIsCartOpen, clearCart } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, parseInt(newQuantity));
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const shippingProgress = Math.min((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountLeft = Math.max(FREE_SHIPPING_THRESHOLD - cartSubtotal, 0);

  return (
    <div className="cart-preview">
      {/* Header */}
      <div className="cart-header">
        <div className="cart-header-left">
          <h3>Shopping Cart</h3>
          {cartItems.length > 0 && (
            <span className="cart-item-count">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</span>
          )}
        </div>
        <div className="cart-header-right">
          {cartItems.length > 0 && (
            <button className="clear-all-btn" onClick={clearCart} aria-label="Clear all">
              Clear All
            </button>
          )}
          <button className="close-cart" onClick={handleCloseCart} aria-label="Close cart">
            ×
          </button>
        </div>
      </div>

      {/* Free Shipping Progress Bar */}
      {cartItems.length > 0 && (
        <div className="preview-shipping-bar">
          {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
            <span className="shipping-complete-text">🎉 You've unlocked free shipping!</span>
          ) : (
            <span className="shipping-progress-text">
              Add <strong>${amountLeft.toFixed(2)}</strong> more for free shipping
            </span>
          )}
          <div className="shipping-track">
            <div
              className={`shipping-fill ${cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 'complete' : ''}`}
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>
      )}

      {cartItems.length === 0 ? (
        /* Empty State */
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <span className="empty-cart-emoji">🛒</span>
          </div>
          <p className="empty-cart-title">Cart is empty</p>
          <p className="empty-cart-message">Add some products to get started!</p>
          <Link to="/shop" className="empty-shop-link" onClick={handleCloseCart}>
            Browse Products →
          </Link>
        </div>
      ) : (
        <>
          {/* Items */}
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div
                key={item.id}
                className="cart-item"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="item-image">
                  <img
                    src={item.image || `https://picsum.photos/seed/${item.id}/80/80`}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/seed/fallback-${item.id}/80/80`;
                    }}
                  />
                </div>

                <div className="item-details">
                  <h4 className="item-name">{item.name}</h4>
                  <p className="item-price">${item.price.toFixed(2)}</p>

                  <div className="item-quantity">
                    <div className="quantity-selector">
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                        className="quantity-input"
                        min="1"
                        max="99"
                      />
                      <button
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label="Remove item"
                    >
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span className="subtotal-amount">${cartSubtotal.toFixed(2)}</span>
            </div>

            <div className="cart-actions">
              <Link
                to="/cart"
                className="btn btn-secondary view-cart-btn"
                onClick={handleCloseCart}
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                className="btn btn-primary checkout-btn"
                onClick={handleCloseCart}
              >
                Checkout →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPreview;
