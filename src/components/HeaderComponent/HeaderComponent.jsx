import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
      <nav>
            <Link to="/">
              <img
                className="logo-header"
                src={CandleLeLogo}
                alt="Candle-le logo"
              />
            </Link>
        <ul>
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
        {/* <nav className="hamburgerNav">
        <Link to="/">
              <img
                className="logo-header"
                src={CandleLeLogo}
                alt="Candle-le logo"
              />
            </Link>
          <div className="hamburgerMenu">
            <div
              className={`hamburgerIcon ${menuOpen ? "open" : ""}`}
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

            <ul className={`menuLinks ${menuOpen ? "open" : ""}`}>
              <li>
                <Link
                  to="/About"
                  className={getLinkClass("/About")}
                  onClick={toggleMenu}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/Experience"
                  className={getLinkClass("/Experience")}
                  onClick={toggleMenu}
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  to="/Projects"
                  className={getLinkClass("/Projects")}
                  onClick={toggleMenu}
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/Contact"
                  className={getLinkClass("/Contact")}
                  onClick={toggleMenu}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav> */}
      </nav>
    </header>
  );
};

export default HeaderComponent;
