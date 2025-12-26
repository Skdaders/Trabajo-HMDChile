import React from 'react';
import './index.css';
import Header from './Header';

export default function Nosotros() {
  return (
    <div className="page">
      <Header />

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
          <div className="cert-main-wrapper">
            <div className="cert-main">
              <img src="/images/certificados/Certificado-principal_1.png" alt="Certificado Principal RATIONAL" className="cert-main-image" />
            </div>
          </div>
          <div className="cert-employees-grid">
            <div className="cert-card">
              <img src="/images/certificados/certificado-tomas_1.png" alt="Certificado Tomás" className="cert-image" />
            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-humberto.png" alt="Certificado Humberto" className="cert-image" />
            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-humberto-hijo.png" alt="Certificado Humberto Hijo" className="cert-image" />

            </div>
            <div className="cert-card">
              <img src="/images/certificados/certificado-henry.png" alt="Certificado Henry" className="cert-image" />

            </div>
          </div>
        </div>

        <div className="founder-section">
          <h3 className="founder-title">Fundador de HMD junto a Representantes de Rational y True</h3>
          <div className="photo-grid">
            <div className="photo">
              <img src="/images/reprecentante de rational y true/reprecentante-rational.png" alt="Representante de Rational" className="photo-image" />
            </div>
            <div className="photo">
              <img src="/images/reprecentante de rational y true/IMG-20251014-WA0068.jpg" alt="Fundador de HMD con Representantes" className="photo-image" />
            </div>
          </div>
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


