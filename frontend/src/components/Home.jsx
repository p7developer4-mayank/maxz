import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuredCategories = [
    { name: 'Laptops', icon: '💻', count: 120 },
    { name: 'Phones', icon: '📱', count: 85 },
    { name: 'Gaming', icon: '🎮', count: 42 },
    { name: 'Audio', icon: '🎧', count: 156 },
  ];

  const topDeals = [
    { name: 'MacBook Pro M3', price: 2499, discount: 15, emoji: '💻' },
    { name: 'Sony A7 IV', price: 1999, discount: 20, emoji: '📷' },
    { name: 'PS5 Pro', price: 499, discount: 10, emoji: '🎮' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">New Season Arrival</div>
          <h1 className="hero-title">
            The Future of <span className="gradient-text">Premium</span> Tech
          </h1>
          <p className="hero-subtitle">
            Experience the next generation of digital excellence. Curated collections for those who demand the absolute best.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn-primary-lg">Start Shopping</Link>
            <Link to="/deals" className="btn-secondary-lg">View Deals</Link>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">50k+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">12k+</span>
            <span className="stat-label">Product Reviews</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">24h</span>
            <span className="stat-label">Average Delivery</span>
          </div>
        </div>
      </section>

      {/* Featured Categories Teaser */}
      <section className="home-section featured-categories">
        <div className="section-header">
          <h2>Browse by Category</h2>
          <Link to="/categories" className="view-all">View All →</Link>
        </div>
        <div className="categories-grid-preview">
          {featuredCategories.map((cat, i) => (
            <Link to="/categories" key={i} className="category-preview-card">
              <span className="cat-icon">{cat.icon}</span>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <span>{cat.count} Products</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Deals Teaser */}
      <section className="home-section top-deals">
        <div className="deals-banner">
          <div className="banner-content">
            <span className="banner-tag">Flash Sale</span>
            <h2>Don't Miss Out</h2>
            <p>Up to 50% off on flagship devices. Ending soon.</p>
            <Link to="/deals" className="btn-banner">Shop the Sale</Link>
          </div>
          <div className="deals-preview-list">
            {topDeals.map((deal, i) => (
              <div key={i} className="deal-mini-card">
                <span className="deal-emoji-mini">{deal.emoji}</span>
                <div className="deal-discount-mini">-{deal.discount}%</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="features-bar">
        <div className="feature-item">
          <span className="feature-icon">🚀</span>
          <div className="feature-text">
            <h4>Global Shipping</h4>
            <p>Fast delivery worldwide</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🛡️</span>
          <div className="feature-text">
            <h4>Secure Payments</h4>
            <p>100% encrypted checkout</p>
          </div>
        </div>
        <div className="feature-item">
          <span className="feature-icon">💎</span>
          <div className="feature-text">
            <h4>Premium Support</h4>
            <p>24/7 dedicated assistance</p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-card">
          <div className="newsletter-content">
            <h2>Stay in the Loop</h2>
            <p>Get exclusive early access to drops and members-only deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div className="newsletter-visual">
            <span className="visual-emoji">📩</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
