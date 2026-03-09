import React, { useState } from 'react';
import AddToCart from './AddToCart';
import './Deals.css';

const Deals = () => {
  const [activeTab, setActiveTab] = useState('all');

  const dealsData = [
    {
      id: 1,
      title: 'MacBook Pro M3 Max',
      category: 'laptops',
      image: '💻',
      originalPrice: 3499,
      discountedPrice: 2999,
      discountPercentage: 14,
      endTime: '2 Days',
      stock: 4,
      isFlashDeal: true
    },
    {
      id: 2,
      title: 'Sony Alpha a7 IV',
      category: 'cameras',
      image: '📷',
      originalPrice: 2499,
      discountedPrice: 1999,
      discountPercentage: 20,
      endTime: '5 Hours',
      stock: 12,
      isFlashDeal: true
    },
    {
      id: 3,
      title: 'Samsung Galaxy S24 Ultra',
      category: 'smartphones',
      image: '📱',
      originalPrice: 1299,
      discountedPrice: 1099,
      discountPercentage: 15,
      endTime: '1 Week',
      stock: 45,
      isFlashDeal: false
    },
    {
      id: 4,
      title: 'PlayStation 5 Pro',
      category: 'gaming',
      image: '🎮',
      originalPrice: 599,
      discountedPrice: 499,
      discountPercentage: 16,
      endTime: '12 Hours',
      stock: 2,
      isFlashDeal: true
    },
    {
      id: 5,
      title: 'Bose QuietComfort Ultra',
      category: 'audio',
      image: '🎧',
      originalPrice: 429,
      discountedPrice: 299,
      discountPercentage: 30,
      endTime: '3 Days',
      stock: 28,
      isFlashDeal: false
    },
    {
      id: 6,
      title: 'Apple Watch Ultra 2',
      category: 'wearables',
      image: '⌚',
      originalPrice: 799,
      discountedPrice: 649,
      discountPercentage: 19,
      endTime: '4 Days',
      stock: 15,
      isFlashDeal: false
    }
  ];

  const filteredDeals = activeTab === 'all' 
    ? dealsData 
    : dealsData.filter(deal => 
        activeTab === 'flash' ? deal.isFlashDeal : deal.category === activeTab
      );

  return (
    <div className="deals-page">
      <div className="deals-header">
        <div className="deals-badge">Hot Offers</div>
        <h1>Exclusive Deals 🔥</h1>
        <p>Grab premium tech at unbeatable prices. Limited time only.</p>
      </div>

      <div className="deals-tabs">
        <button 
          className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Deals
        </button>
        <button 
          className={`tab-btn flash-tab ${activeTab === 'flash' ? 'active' : ''}`}
          onClick={() => setActiveTab('flash')}
        >
          ⚡ Flash Deals
        </button>
        <button 
          className={`tab-btn ${activeTab === 'laptops' ? 'active' : ''}`}
          onClick={() => setActiveTab('laptops')}
        >
          Laptops
        </button>
        <button 
          className={`tab-btn ${activeTab === 'smartphones' ? 'active' : ''}`}
          onClick={() => setActiveTab('smartphones')}
        >
          Smartphones
        </button>
      </div>

      <div className="deals-grid">
        {filteredDeals.map((deal, index) => (
          <div 
            key={deal.id} 
            className={`deal-card ${deal.isFlashDeal ? 'flash-card' : ''}`}
          >
            <div className="deal-discount-badge">-{deal.discountPercentage}%</div>
            
            <div className="deal-image-container">
              <span className="deal-emoji">{deal.image}</span>
              {deal.isFlashDeal && (
                <div className="flash-timer">
                  <span>Ends in: {deal.endTime}</span>
                </div>
              )}
            </div>

            <div className="deal-info">
              <h3 className="deal-title">{deal.title}</h3>
              
              <div className="deal-pricing">
                <span className="discounted-price">${deal.discountedPrice}</span>
                <span className="original-price">${deal.originalPrice}</span>
              </div>
              
              <div className="deal-stock-container">
                <div className="stock-info">
                  <span>Available: {deal.stock}</span>
                  <span className={deal.stock < 10 ? 'low-stock' : 'in-stock'}>
                    {deal.stock < 10 ? 'Almost Gone!' : 'In Stock'}
                  </span>
                </div>
                <div className="stock-bar">
                  <div 
                    className="stock-fill" 
                    style={{ 
                      width: `${Math.min(100, Math.max(10, (deal.stock / 50) * 100))}%`,
                      backgroundColor: deal.stock < 10 ? '#ff4d4f' : '#52c41a'
                    }}
                  ></div>
                </div>
              </div>

              <AddToCart 
                product={{
                  id: deal.id,
                  name: deal.title,
                  price: deal.discountedPrice,
                  image: deal.image,
                  inStock: deal.stock > 0
                }}
                size="small"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Deals;
