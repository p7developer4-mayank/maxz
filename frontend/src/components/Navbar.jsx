import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import CartPreview from './CartPreview';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);
  const [badgeAnimated, setBadgeAnimated] = useState(false);
  const prevCartCount = useRef(0);

  const { user, logout } = useAuth();
  const { cartCount, isCartOpen, setIsCartOpen } = useCart();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Badge pop animation when cart count increases
  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      setBadgeAnimated(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setBadgeAnimated(true));
      });
      const timer = setTimeout(() => setBadgeAnimated(false), 700);
      prevCartCount.current = cartCount;
      return () => clearTimeout(timer);
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownOpen && !event.target.closest('.user-menu')) {
        setDropdownOpen(false);
      }
      if (cartDropdownOpen && !event.target.closest('.cart-container')) {
        setCartDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen, cartDropdownOpen]);

  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setDropdownOpen(false);
    }
  };

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleCartHover = (isHovering) => setCartDropdownOpen(isHovering);

  // Click cart icon → open mini cart side panel
  const handleCartClick = (e) => {
    e.stopPropagation();
    setIsCartOpen(!isCartOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <span className="logo-icon">✦</span>
          MaxZ
        </Link>

        {/* Hamburger Menu Button */}
        <button
          className="hamburger-menu"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        <ul className={`nav-menu ${mobileMenuOpen ? 'mobile-open active' : ''}`}>
          <div className="mobile-menu-header">
            <span className="mobile-logo">✦ MaxZ</span>
            <button className="mobile-close" onClick={closeMobileMenu}>✕</button>
          </div>
          <li className="nav-item">
            <Link to="/" className={`nav-links ${location.pathname === '/' ? 'active' : ''}`} onClick={closeMobileMenu}>
              <span className="nav-icon">🏠</span> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/shop" className={`nav-links ${location.pathname === '/shop' ? 'active' : ''}`} onClick={closeMobileMenu}>
              <span className="nav-icon">🛍️</span> Shop
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/categories" className={`nav-links ${location.pathname === '/categories' ? 'active' : ''}`} onClick={closeMobileMenu}>
              <span className="nav-icon">📂</span> Categories
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/deals" className={`nav-links ${location.pathname === '/deals' ? 'active' : ''}`} onClick={closeMobileMenu}>
              <span className="nav-icon">🔥</span> Deals
            </Link>
          </li>
          {!user && (
            <div className="mobile-auth-wrapper">
              <Link to="/login" className="mobile-auth-btn mobile-login" onClick={closeMobileMenu}>Sign In</Link>
              <Link to="/register" className="mobile-auth-btn mobile-register" onClick={closeMobileMenu}>Sign Up</Link>
            </div>
          )}
        </ul>

        <div className="navbar-actions">
          {user && (
            <div className="user-menu">
              <button
                className="user-avatar-btn"
                aria-label="User Menu"
                onClick={toggleDropdown}
              >
                <span className="user-avatar">{user.name.charAt(0).toUpperCase()}</span>
              </button>
              <div className={`user-dropdown ${dropdownOpen ? 'show' : ''}`}>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-email">{user.email}</span>
                </div>
                <div className="dropdown-divider"></div>
                <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span className="dropdown-icon">👤</span> Profile
                </Link>
                <Link to="/settings" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span className="dropdown-icon">⚙️</span> Settings
                </Link>
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <span className="dropdown-icon">🚪</span> Sign Out
                </button>
              </div>
            </div>
          )}
          {!user && (
            <div className="desktop-auth-wrapper">
              <Link to="/login" className="auth-btn login-btn">Sign In</Link>
              <Link to="/register" className="auth-btn register-btn">Sign Up</Link>
            </div>
          )}

          <button className="icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>

          {/* Cart Button + Hover Dropdown */}
          <div
            className="cart-container"
            onMouseEnter={() => handleCartHover(true)}
            onMouseLeave={() => handleCartHover(false)}
          >
            <button
              className={`cart-btn ${isCartOpen ? 'cart-open' : ''}`}
              aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
              onClick={handleCartClick}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && (
                <span className={`cart-badge ${badgeAnimated ? 'cart-added' : ''}`}>
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* Hover Dropdown Preview */}
            <div className={`cart-dropdown ${cartDropdownOpen ? 'show' : ''}`}>
              <CartPreview />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
