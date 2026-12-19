import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import logoImg from "../../images/logo.png";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "book", label: "Home" },
  { to: "about", label: "about" },
];

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const handleNavbar = () => setToggleMenu(!toggleMenu);
  const closeMenu = () => setToggleMenu(false);

  return (
    <nav className="navbar" id="navbar">
      <div className="container navbar-content flex">
        <div className="brand-and-toggler flex flex-sb">
          <Link to="/" className="navbar-brand flex" onClick={closeMenu}>
            <img src={logoImg} alt="site logo" />
            <span className="text-uppercase fw-7 fs-24 ls-1">BookHive</span>
          </Link>
          <button
            type="button"
            className="navbar-toggler-btn"
            onClick={handleNavbar}
            aria-label={toggleMenu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={toggleMenu}
            aria-controls="primary-navigation"
          >
            <HiOutlineMenuAlt3
              size={35}
              style={{ color: `${toggleMenu ? "#fff" : "#010101"}` }}
            />
          </button>
        </div>

        <div
          id="primary-navigation"
          className={toggleMenu ? "navbar-collapse show-navbar-collapse" : "navbar-collapse"}
        >
          <ul className="navbar-nav">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.to}>
                <Link
                  to={link.to}
                  className="nav-link text-uppercase fs-22 fw-6 ls-1"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
