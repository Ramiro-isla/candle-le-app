import React from "react";
import HeaderComponent from "../../components/HeaderComponent/HeaderComponent";
import ProductImage from "../../assets/img/Candle-le - 1.JPG";
import "./Product.css";

const Products = () => {
  const productList = [
    {
      id: 1,
      name: "Vela Aromática de Lavanda",
      dimensions: "10 cm x 8 cm",
      price: "$15.00",
      image: ProductImage,
    },
    {
      id: 2,
      name: "Vela de Cítricos y Menta",
      dimensions: "12 cm x 9 cm",
      price: "$18.00",
      image: ProductImage,
    },
    {
      id: 3,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 4,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 5,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 6,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 7,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 8,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 9,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
    {
      id: 10,
      name: "Vela de Vainilla y Coco",
      dimensions: "15 cm x 10 cm",
      price: "$20.00",
      image: ProductImage,
    },
  ];

  return (
    <section className="products-section">
      <HeaderComponent />
      <h1 className="products-title">Nuestros Productos</h1>
      <p className="products-description">
        Explora nuestra colección de velas artesanales, cuidadosamente
        elaboradas para brindar calidez y fragancia a tu hogar.
      </p>

      <div className="products-container">
        {productList.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-dimensions">
                Medidas: {product.dimensions}
              </p>
              <p className="product-price">Precio: {product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
