import React, { useState } from "react";
import { Link } from "react-scroll";
import { useLocation } from "react-router-dom";
import CandleLeLogo from "../../assets/img/Candle-le - 1.JPG";
import "./HeaderComponent.css";

const HeaderComponent = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const getLinkClass = (path) => {
    return location.pathname === path ? "navLink active" : "navLink";
  };

  return (
    <header className="header-container">
      <nav className="desktop-nav">
        <Link
          to="HomePage-section"
          smooth={true}
          duration={500}
          spy={true}
          offset={-120}
          activeClass="active-link"
        >
          <img
            className="logo-header"
            src={CandleLeLogo}
            alt="Candle-le logo"
          />
        </Link>
        <ul>
          <li>
            <Link
              className="header-link"
              to="about-section"
              smooth={true}
              duration={500}
              spy={true}
              offset={-100}
              activeClass="active-link"
            >
              Nuestras Velas
            </Link>
          </li>
          <li>
            <Link
              className="header-link"
              to="products-section"
              smooth={true}
              duration={500}
              spy={true}
              offset={-120}
              activeClass="active-link"
            >
              Productos
            </Link>
          </li>
          <li>
            <Link
              className="header-link"
              to="contact-section"
              smooth={true}
              duration={500}
              spy={true}
              offset={-100}
              activeClass="active-link"
            >
              Contacto
            </Link>
          </li>
        </ul>
      </nav>

      {/* Menú hamburguesa para móvil */}
      <nav className="hamburger-nav">
        <Link
          to="HomePage-section"
          smooth={true}
          duration={500}
          spy={true}
          offset={-120}
          activeClass="active-link"
        >
          <img
            className="logo-header"
            src={CandleLeLogo}
            alt="Candle-le logo"
          />
        </Link>
        <div className="hamburger-menu">
          <div
            className={`hamburger-icon ${menuOpen ? "open" : ""}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`menu-links ${menuOpen ? "open" : ""}`}>
            <li>
              <Link
                to="#about-section"
                className={getLinkClass("#about-section")}
                onClick={toggleMenu}
              >
                Nuestras Velas
              </Link>
            </li>
            <li>
              <Link
                to="#products-section"
                className={getLinkClass("#products-section")}
                onClick={toggleMenu}
              >
                Productos
              </Link>
            </li>
            <li>
              <Link
                to="#contact-section"
                className={getLinkClass("#contact-section")}
                onClick={toggleMenu}
              >
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default HeaderComponent;
