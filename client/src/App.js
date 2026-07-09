import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import AdminPage from './pages/AdminPage';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || '';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product === product._id);
      if (existing) {
        return prev.map((item) =>
          item.product === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product: product._id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateQty = (productId, qty) => {
    setCart((prev) => prev.map((item) => item.product === productId ? { ...item, qty } : item));
  };

  const removeItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.product !== productId));
  };

  const submitOrder = async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ orderItems: cart }),
    });
    if (response.ok) {
      setCart([]);
      return true;
    }
    return false;
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header>
          <Link to="/">Store</Link>
          <div>
            <Link to="/cart">Cart ({cart.reduce((sum, item) => sum + item.qty, 0)})</Link>
            {user && <Link to="/profile">Profile</Link>}
            <Link to="/orders">Orders</Link>
            {user ? (
              <>
                <span>{user.name}</span>
                {user.role === 'admin' && <Link to="/admin">Admin</Link>}
                <button onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </header>

        <Routes>
          <Route path="/" element={<ProductsPage addToCart={addToCart} apiUrl={API_URL} />} />
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/register" element={<RegisterPage setUser={setUser} />} />
          <Route path="/profile" element={<ProfilePage user={user} />} />
          <Route path="/cart" element={<CartPage cart={cart} updateQty={updateQty} removeItem={removeItem} />} />
          <Route path="/checkout" element={<CheckoutPage cart={cart} submitOrder={submitOrder} user={user} />} />
          <Route path="/orders" element={<OrdersPage user={user} apiUrl={API_URL} />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminPage apiUrl={API_URL} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
