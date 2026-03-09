import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import MiniCart from './components/MiniCart';
import Home from './components/Home';
import Shop from './components/Shop';
import Categories from './components/Categories';
import Deals from './components/Deals';
import Register from './components/Register';
import Login from './components/Login';
import CartTest from './components/CartTest';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';

function App() {
  return (
    <Router basename="/react+laravel/backend/public">
      <AuthProvider>
        <CartProvider>
          <div className="app-wrapper">
            <Navbar />
            {/* MiniCart sits at root level so it overlays everything */}
            <MiniCart />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/deals" element={<Deals />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cart-test" element={<CartTest />} />
              </Routes>
            </main>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
