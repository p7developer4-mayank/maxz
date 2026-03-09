import React, { useState, useMemo } from 'react';
import './Categories.css';

const Categories = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [isLoading, setIsLoading] = useState(false);
  
  const categoryData = [
    { id: 1, name: 'Laptops & Computers', icon: '💻', count: 120, featured: true },
    { id: 2, name: 'Smartphones & Tablets', icon: '📱', count: 85, featured: true },
    { id: 3, name: 'Gaming Consoles', icon: '🎮', count: 42, featured: false },
    { id: 4, name: 'Audio & Headphones', icon: '🎧', count: 156, featured: true },
    { id: 5, name: 'Cameras & Photography', icon: '📷', count: 34, featured: false },
    { id: 6, name: 'Smart Watches', icon: '⌚', count: 67, featured: true },
    { id: 7, name: 'Home Appliances', icon: '🏠', count: 21, featured: false },
    { id: 8, name: 'Accessories', icon: '🔌', count: 340, featured: false }
  ];

  const filteredAndSortedCategories = useMemo(() => {
    let filtered = categoryData.filter(category =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'count':
          return b.count - a.count;
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        default:
          return 0;
      }
    });

    return sorted;
  }, [searchTerm, sortBy]);

  const handleCategoryClick = (category) => {
    console.log(`Navigating to category: ${category.name}`);
  };

  return (
    <div className="categories-page">
      <div className="bg-decorations">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="categories-header">
        <span className="header-badge">Collection</span>
        <h1>Shop by Category</h1>
        <p>Explore our curated selection of high-end digital products and premium hardware.</p>
      </div>
      
      <div className="categories-controls">
        <div className="sort-container">
          <label htmlFor="sort-select" className="sort-label">Sort by</label>
          <div className="select-wrapper">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
              aria-label="Sort categories"
            >
              <option value="name">Name</option>
              <option value="count">Product Count</option>
              <option value="featured">Featured First</option>
            </select>
          </div>
        </div>

        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            aria-label="Search categories"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="loading-container" aria-live="polite">
          <div className="loading-spinner"></div>
          <p>Loading categories...</p>
        </div>
      ) : filteredAndSortedCategories.length === 0 ? (
        <div className="no-results" aria-live="polite">
          <div className="no-results-icon">📂</div>
          <h2>No categories found</h2>
          <p>We couldn't find anything matching your search. Try different keywords.</p>
          <button onClick={() => setSearchTerm('')} className="reset-btn">Reset Search</button>
        </div>
      ) : (
        <div className="categories-grid">
          {filteredAndSortedCategories.map((category, index) => (
            <div 
              key={category.id} 
              className={`category-card-premium ${category.featured ? 'featured' : ''}`}
              onClick={() => handleCategoryClick(category)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCategoryClick(category);
                }
              }}
              style={{ '--index': index }}
              aria-label={`Category: ${category.name}, ${category.count} products${category.featured ? ', featured' : ''}`}
            >
              <div className="card-glass"></div>
              {category.featured && (
                <div className="premium-badge">
                  <span className="badge-icon">⭐</span>
                  Featured
                </div>
              )}
              <div className="card-content">
                <div className="icon-wrapper">
                  <span className="category-icon-main" aria-hidden="true">{category.icon}</span>
                </div>
                <div className="category-info-premium">
                  <h3 className="category-name-premium">{category.name}</h3>
                  <div className="category-footer">
                    <span className="category-count-premium">{category.count} Products</span>
                    <div className="explore-link">
                      <span>Explore</span>
                      <span className="arrow">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
