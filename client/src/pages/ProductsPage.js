import React, { useState, useEffect } from 'react';

function ProductsPage({ addToCart, apiUrl }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${apiUrl}/api/products`).then((res) => res.json()).then(setProducts).catch(console.error);
  }, [apiUrl]);

  return (
    <main>
      <h2>Products</h2>
      <div className="product-list">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to cart</button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ProductsPage;
