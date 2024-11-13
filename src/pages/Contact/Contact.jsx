// src/components/Contact/Contact.jsx
import React from "react";
import HeaderComponent from "../../components/HeaderComponent/HeaderComponent";
import "./Contact.css";

const Contact = () => {
  const instagramHandle = "@candleleshop"; // Reemplaza con tu handle de Instagram
  const phoneNumber = "+1234567890"; // Reemplaza con tu número de teléfono

  return (
    <section className="contact-section">
      <HeaderComponent />
      <div className="contact-container">
        <h1 className="contact-title">Contáctanos</h1>
        <p className="contact-description">
          ¿Tienes alguna duda o deseas hacer un pedido? ¡Estamos aquí para
          ayudarte!
        </p>

        <div className="contact-methods">
          <div className="contact-method">
            <h3>Instagram 📸</h3>
            <p>
              Síguenos y envíanos un mensaje directo en{" "}
              <a
                href={`https://www.instagram.com/${instagramHandle}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {instagramHandle}
              </a>
              .
            </p>
          </div>
          <div className="contact-method">
            <h3>Teléfono 📞</h3>
            <p>
              Llámanos al <a href={`tel:${phoneNumber}`}>{phoneNumber}</a> para
              cualquier consulta o pedido.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
