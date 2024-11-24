import React, { useState } from "react";
import productsData from "../../data/products";
import "./ShoppingCart.css";

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const handleOrderClick = () => {
    const phone = "+34695298247";
    const message = `Hola, estoy interesado en los siguientes productos: ${cart
      .map((item) => item.name)
      .join(", ")}.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section>
      <h1>Tu Cesta</h1>
      <div className="cart-items">
        {cart.length === 0 ? (
          <p>No tienes productos en la cesta.</p>
        ) : (
          cart.map((product) => (
            <div key={product.id} className="cart-item">
              <span>{product.name}</span>
              <button onClick={() => removeFromCart(product.id)}>X</button>
            </div>
          ))
        )}
      </div>
      <button
        className="order-button"
        disabled={cart.length === 0}
        onClick={handleOrderClick}
      >
        Hacer Pedido
      </button>

      <div className="products-list">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <button onClick={() => addToCart(product)}>
              Añadir a la Cesta
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShoppingCart;
