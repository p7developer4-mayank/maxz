import React from 'react';
import AddToCart from './AddToCart';
import { useCart } from '../contexts/CartContext';
import './CartTest.css';

const CartTest = () => {
  const { cartItems, cartCount, cartSubtotal } = useCart();

  const testProducts = [
    {
      id: 1,
      name: 'Test Product 1',
      price: 29.99,
      image: '📱',
      inStock: true
    },
    {
      id: 2,
      name: 'Test Product 2',
      price: 49.99,
      image: '💻',
      inStock: true
    },
    {
      id: 3,
      name: 'Out of Stock Product',
      price: 199.99,
      image: '🎮',
      inStock: false
    }
  ];

  return (
    <div className="cart-test">
      <h2>🛒 Cart Functionality Test</h2>
      
      <div className="cart-status">
        <div className="status-item">
          <span className="status-label">Cart Count:</span>
          <span className="status-value">{cartCount}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Cart Subtotal:</span>
          <span className="status-value">${cartSubtotal.toFixed(2)}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Cart Items:</span>
          <span className="status-value">{cartItems.length}</span>
        </div>
      </div>

      <div className="test-products">
        <h3>Test Products:</h3>
        {testProducts.map(product => (
          <div key={product.id} className="test-product">
            <div className="product-info">
              <span className="product-emoji">{product.image}</span>
              <div className="product-details">
                <h4>{product.name}</h4>
                <p>${product.price}</p>
                <p className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>
            </div>
            <AddToCart product={product} />
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <div className="cart-preview-debug">
          <h3>Current Cart Items:</h3>
          {cartItems.map(item => (
            <div key={item.id} className="cart-item-debug">
              <span>{item.image} {item.name}</span>
              <span>Qty: {item.quantity} × ${item.price} = ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="debug-instructions">
        <h3>How to Test:</h3>
        <ol>
          <li>Click "Add to Cart" on the test products above</li>
          <li>Check the cart count badge in the navbar</li>
          <li>Hover over the cart icon to see the dropdown</li>
          <li>Try the quantity selectors in the dropdown</li>
          <li>Remove items and see the real-time updates</li>
        </ol>
      </div>
    </div>
  );
};

export default CartTest;
