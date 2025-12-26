import React from 'react';
import './index.css';

export default function Nosotros() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <a href="#/" className="brand-link">
            <img src="/images/HMD1080.png" alt="HMD Service Chile" className="brand-logo-image" />
          </a>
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
        <div className="cert-container">
          <div className="cert-left">
            <div className="cert-main">
              <img src="/images/certificados/Certificado-principal_1.png" alt="Certificado Principal" className="cert-main-image" />
            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-humberto-hijo.png" alt="Certificado Humberto Hijo" className="cert-image cert-image-humberto-hijo" />
              <div className="cert-name">Humberto Hijo</div>
            </div>
          </div>
          <div className="cert-employees">
            <div className="cert-card">
              <img src="/images/certificados/certificado-tomas_1.png" alt="Certificado Tomás" className="cert-image" />
              <div className="cert-name">Tomás</div>
            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-humberto.png" alt="Certificado Humberto" className="cert-image" />
              <div className="cert-name">Humberto</div>
            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-henry.png" alt="Certificado Henry" className="cert-image" />
              <div className="cert-name">Henry</div>
            </div>
          </div>
        </div>

        <div className="founder-note">Fundador de HMD junto a Reprecentantes de Rational y True</div>
        <div className="photo-grid">
          <div className="photo">
            <img src="/images/reprecentante de rational y true/reprecentante-rational.png" alt="Representante de Rational" className="photo-image" />
          </div>
          <div className="photo" />
        </div>

        <div className="collaborators">
          <h3 className="collaborators-title">Mis colaboradores</h3>
          <div className="collaborators-logos">
            <div className="collaborator-box">
              <a href="https://www.rational-online.com/es_xx/home/" target="_blank" rel="noopener noreferrer">
                <img src="/images/Rational_AG-Logo.wine.png" alt="Rational Logo" className="collaborator-logo" />
              </a>
            </div>
            <div className="collaborator-group">
              <a href="https://www.truemfg.com/es/" target="_blank" rel="noopener noreferrer">
                <img src="/images/True-Logo-Silver_embossed.png" alt="True Logo" className="collaborator-logo-top" />
              </a>
              <img src="/images/natural-refrigerant.png" alt="" className="collaborator-logo-bottom" />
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
          <a href="https://www.rational-online.com/es_xx/home/" target="_blank" rel="noopener noreferrer">
            <img src="/images/Rational_AG-Logo.wine.png" alt="Rational Logo" className="footer-logo-rational" />
          </a>
          <a href="https://www.truemfg.com/es/" target="_blank" rel="noopener noreferrer">
            <img src="/images/True-Logo-Silver_embossed.png" alt="True Logo" className="footer-logo-true" />
          </a>
        </div>
      </footer>
    </div>
  );
}


