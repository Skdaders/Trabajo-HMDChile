import React, { useState } from 'react';
import './index.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      <header className="topbar">
        <div className="brand">
          <a href="#/" className="brand-link" onClick={closeMenu}>
            <img src="/images/HMD1080.png" alt="HMD Service Chile" className="brand-logo-image" />
          </a>
        </div>
        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#/" onClick={closeMenu}>Inicio</a>
          <a href="#/nosotros" onClick={closeMenu}>Nosotros</a>
          <a href="#/contacto" className="btn" onClick={closeMenu}>Contacto</a>
        </nav>
      </header>
    </>
  );
}

