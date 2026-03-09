import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartSubtotal, setCartSubtotal] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState(null);

  const normalizeProduct = (product) => {
    const parsedPrice = Number.parseFloat(product.price);

    return {
      ...product,
      price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
      image: product.image || product.imageUrl || '',
    };
  };

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));

    const count = cartItems.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    setCartCount(count);
    setCartSubtotal(subtotal);
  }, [cartItems]);

  // Add item to cart
  const addToCart = (product, quantity = 1, sourceRect = null) => {
    const normalizedProduct = normalizeProduct(product);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === normalizedProduct.id);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...normalizedProduct, quantity }];
      }
    });

    setLastAddedProduct(normalizedProduct);
    triggerFlyAnimation(sourceRect);
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Fly-to-cart animation using quadratic bezier curve
  const triggerFlyAnimation = (sourceRect) => {
    const cartBtn = document.querySelector('.cart-btn');
    const cartRect = cartBtn?.getBoundingClientRect();

    // Create flying particle
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: fixed;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2ecc71, #27ae60);
      box-shadow: 0 0 12px rgba(46, 204, 113, 0.8), 0 0 6px rgba(46, 204, 113, 0.5);
      z-index: 99999;
      pointer-events: none;
      will-change: transform, opacity, left, top;
    `;
    document.body.appendChild(particle);

    const startX = sourceRect
      ? sourceRect.left + sourceRect.width / 2 - 8
      : window.innerWidth / 2;
    const startY = sourceRect
      ? sourceRect.top + sourceRect.height / 2 - 8
      : window.innerHeight / 2;
    const endX = cartRect ? cartRect.left + cartRect.width / 2 - 8 : startX - 200;
    const endY = cartRect ? cartRect.top + cartRect.height / 2 - 8 : 30;

    // Arc control point — curve upward between the two points
    const ctrlX = (startX + endX) / 2 + (endY < startY ? 60 : -60);
    const ctrlY = Math.min(startY, endY) - Math.abs(startX - endX) * 0.4;

    const duration = 750;
    const startTime = performance.now();

    const animateParticle = (currentTime) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);

      // Ease-in-out cubic
      const eased = t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

      // Quadratic bezier
      const x = (1 - eased) * (1 - eased) * startX
        + 2 * (1 - eased) * eased * ctrlX
        + eased * eased * endX;
      const y = (1 - eased) * (1 - eased) * startY
        + 2 * (1 - eased) * eased * ctrlY
        + eased * eased * endY;

      // Scale down as it approaches cart, fade near end
      const scale = 1 - eased * 0.85;
      const opacity = t < 0.75 ? 1 : 1 - ((t - 0.75) / 0.25);

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.transform = `scale(${scale})`;
      particle.style.opacity = opacity;

      if (t < 1) {
        requestAnimationFrame(animateParticle);
      } else {
        particle.remove();
        // Trigger badge pop
        const badge = document.querySelector('.cart-badge');
        if (badge) {
          badge.classList.remove('cart-added');
          void badge.offsetWidth; // reflow to restart animation
          badge.classList.add('cart-added');
          setTimeout(() => badge.classList.remove('cart-added'), 700);
        }
        // Shake cart icon
        if (cartBtn) {
          cartBtn.classList.add('cart-shake');
          setTimeout(() => cartBtn.classList.remove('cart-shake'), 600);
        }
      }
    };

    requestAnimationFrame(animateParticle);
  };

  const value = {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    lastAddedProduct,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
