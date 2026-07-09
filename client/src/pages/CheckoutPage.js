import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CheckoutPage({ cart, submitOrder, user }) {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    const success = await submitOrder();
    if (success) {
      setMessage('Order placed successfully!');
    } else {
      setMessage('Order failed. Please try again.');
    }
  };

  return (
    <main>
      <h2>Checkout</h2>
      <p>{cart.length} items, total ${(cart.reduce((sum, item) => sum + item.qty * item.price, 0)).toFixed(2)}</p>
      <button disabled={cart.length === 0} onClick={handleCheckout}>Confirm Order</button>
      {message && <p>{message}</p>}
    </main>
  );
}

export default CheckoutPage;
