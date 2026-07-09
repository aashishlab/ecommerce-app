import React, { useState, useEffect } from 'react';

function AdminPage({ apiUrl }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '', countInStock: '' });

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`${apiUrl}/api/products`).then((res) => res.json()).then(setProducts).catch(console.error);
    fetch(`${apiUrl}/api/orders/all`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then(setOrders)
      .catch(console.error);
  }, [apiUrl, token]);

  const handleAdd = async () => {
    const response = await fetch(`${apiUrl}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...form, price: Number(form.price), countInStock: Number(form.countInStock) }),
    });
    if (response.ok) {
      setForm({ name: '', description: '', price: '', image: '', countInStock: '' });
      const newProduct = await response.json();
      setProducts((prev) => [...prev, newProduct]);
    }
  };

  return (
    <main>
      <h2>Admin Dashboard</h2>
      <section>
        <h3>Add Product</h3>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Stock" type="number" value={form.countInStock} onChange={(e) => setForm({ ...form, countInStock: e.target.value })} />
        <button onClick={handleAdd}>Add Product</button>
      </section>
      <section>
        <h3>Products</h3>
        <table>
          <thead><tr><th>Name</th><th>Price</th><th>Stock</th></tr></thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}><td>{product.name}</td><td>${product.price.toFixed(2)}</td><td>{product.countInStock}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h3>Orders</h3>
        <table>
          <thead><tr><th>ID</th><th>User</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.user?.name || 'N/A'}</td>
                <td>${order.totalPrice.toFixed(2)}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default AdminPage;
