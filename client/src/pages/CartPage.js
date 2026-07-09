import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CartPage({ cart, updateQty, removeItem }) {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <main>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Browse products</Link>.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr><th>Product</th><th>Qty</th><th>Price</th><th></th></tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.product}>
                  <td>{item.name}</td>
                  <td><input type="number" min="1" value={item.qty} onChange={(e) => updateQty(item.product, Number(e.target.value))} /></td>
                  <td>${(item.price * item.qty).toFixed(2)}</td>
                  <td><button onClick={() => removeItem(item.product)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </>
      )}
    </main>
  );
}

export default CartPage;
