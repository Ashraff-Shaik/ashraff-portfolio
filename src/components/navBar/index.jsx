import React from 'react';
import { Link } from 'react-router-dom';
import './styles.scss';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          My Portfolio
        </Link>
        <ul className="navbar__menu">
          <li className="navbar__item">
            <Link to="/" className="navbar__link">
              Home
            </Link>
          </li>
          <li className="navbar__item">
            <Link to="/about" className="navbar__link">
              About
            </Link>
          </li>
          <li className="navbar__item">
            <Link to="/portfolio" className="navbar__link">
              Portfolio
            </Link>
          </li>
          <li className="navbar__item">
            <Link to="/resume" className="navbar__link">
              Resume
            </Link>
          </li>
          <li className="navbar__item">
            <Link to="/skills" className="navbar__link">
              Skills
            </Link>
          </li>
          <li className="navbar__item">
            <Link to="/contact" className="navbar__link">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
