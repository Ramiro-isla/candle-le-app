import React from "react";
import HeaderComponent from "../../components/HeaderComponent/HeaderComponent";
import productsData from "../../data/products";
import "./Product.css";

const Products = () => {
  const handleWhatsAppClick = (product) => {
    const phone = "+34695298247";
    const message = `Hola, estoy interesado en el producto: ${product.name}.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="products-section">
      <h1 className="products-title">Nuestros Productos</h1>
      <p className="products-description">
        Explora nuestra colección de velas artesanales, cuidadosamente
        elaboradas para brindar calidez y fragancia a tu hogar.
      </p>

      <div className="products-container">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              {product.dimensions && (
                <p className="product-dimensions">
                  Medidas: {product.dimensions}
                </p>
              )}
              <p className="product-price">Precio: {product.price}</p>
              {/* <button
                className="whatsapp-button"
                onClick={() => handleWhatsAppClick(product)}
              >
                Contactar por WhatsApp
              </button> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
