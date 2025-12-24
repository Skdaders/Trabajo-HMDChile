import React from 'react';
import './index.css';

export default function Nosotros() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">HMD</div>
          <span>Service Chile</span>
        </div>
        <nav className="nav">
          <a href="#/">Inicio</a>
          <a href="#/nosotros">Nosotros</a>
          <a href="#/contacto" className="btn">Contacto</a>
        </nav>
      </header>

      <section className="who">
        <h2 className="section-title">Quienes somos:</h2>
        <div className="who-intro">
          <p>
            HMD Automatización Chile fue creada el año 2007 por el ingeniero Humberto Monsardes Díaz
            para satisfacer las necesidades de planificación, implementación y mantención de
            infraestructura operacional en un mercado en crecimiento, como es el de oficinas y residenciales.
          </p>
          <p>
            Asumimos todos los proyectos con compromiso de calidad y foco en la satisfacción de nuestros clientes.
            Hemos obtenido reconocimiento por nuestro servicio técnico interprofesional.
          </p>
        </div>

        <h3 className="section-subtitle">Certificaciones de nuestros empleados por la marca</h3>
        <div className="cert-grid">
          <div className="cert-card"><div className="cert-brand">RATIONAL</div><div className="cert-body">iCombi & iVario Certificado</div></div>
          <div className="cert-card"><div className="cert-brand">RATIONAL</div><div className="cert-body">iCombi & iVario Certificado</div></div>
          <div className="cert-card"><div className="cert-brand">RATIONAL</div><div className="cert-body">iCombi & iVario Certificado</div></div>
        </div>

        <div className="founder-note">Fundador junto a un representante de Rational</div>
        <div className="photo-grid">
          <div className="photo" />
          <div className="photo" />
        </div>

        <div className="collaborators">
          <h3 className="collaborators-title">Mis colaboradores</h3>
          <div className="collaborators-logos">
            <img src="/images/Rational_AG-Logo.wine.png" alt="Rational Logo" className="collaborator-logo" />
            <div className="collaborator-group">
              <img src="/images/truee_logo1.jpg" alt="True Logo" className="collaborator-logo collaborator-logo-top" />
              <img src="/images/natural-refrigerant.png" alt="Natural Refrigerant Logo" className="collaborator-logo collaborator-logo-bottom" />
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="contacto">
        <div className="footer-title">HMD Service Chile</div>
        <p className="footer-text">
          Contacto: +569 30531100 | 
          Correo: contacto@hmdchile.cl | 
          Ubicación: Av. Providencia 1208
        </p>
        <div className="footer-logos">
          <img src="/images/Rational_AG-Logo.wine.png" alt="Rational Logo" className="footer-logo-rational" />
          <img src="/images/True-Logo-Silver_embossed.png" alt="True Logo" className="True-Logo-Silver_embossed" />
          <img src="/images/True-Logo-Silver_embossed.webp" alt="True Logo" className="footer-logo-true" />

        </div>
      </footer>
    </div>
  );
}


