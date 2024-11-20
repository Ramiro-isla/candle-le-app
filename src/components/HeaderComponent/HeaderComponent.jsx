import React from "react";
import { Link } from "react-router-dom";
import CandleLeLogo from "../../assets/img/Candle-le - 1.JPG";
import "./HeaderComponent.css";

const HeaderComponent = () => {
  return (
    <header className="header-container">
      <nav>
        <ul>
          <li>
            <Link to="/">
              <img
                className="logo-header"
                src={CandleLeLogo}
                alt="Candle-le logo"
              />
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/about">
              Nuestras Velas
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/products">
              Productos
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/contact">
              Contacto
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default HeaderComponent;
