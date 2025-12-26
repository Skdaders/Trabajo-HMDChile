import React, { useState } from 'react';
import './index.css';
import Header from './Header';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    archivo: null,
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateDomain = (email) => {
    const allowedDomains = [
      'gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 
      'live.com', 'icloud.com', 'aol.com', 'protonmail.com',
      'empresas.cl', 'gmail.cl', 'hotmail.cl', 'yahoo.cl'
    ];
    
    const domain = email.split('@')[1]?.toLowerCase();
    return allowedDomains.includes(domain);
  };

  const validateContent = (text) => {
    const spamKeywords = [
      'viagra', 'casino', 'lottery', 'winner', 'congratulations',
      'click here', 'free money', 'make money', 'work from home',
      'bitcoin', 'cryptocurrency', 'investment opportunity'
    ];
    
    const lowerText = text.toLowerCase();
    return !spamKeywords.some(keyword => lowerText.includes(keyword));
  };

  const validateFileSize = (file) => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    return file ? file.size <= maxSize : true;
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      if (!validateEmail(formData.email)) {
        setSubmitStatus('error');
        alert('Por favor, ingresa un correo electrónico válido.');
        setIsSubmitting(false);
        return;
      }

      if (!validateDomain(formData.email)) {
        setSubmitStatus('error');
        alert('El dominio del correo electrónico no está permitido. Por favor, usa un correo de un proveedor confiable.');
        setIsSubmitting(false);
        return;
      }

      if (!validateContent(formData.mensaje) || !validateContent(formData.asunto)) {
        setSubmitStatus('error');
        alert('El contenido del mensaje contiene palabras no permitidas. Por favor, revisa tu mensaje.');
        setIsSubmitting(false);
        return;
      }

      if (formData.archivo && !validateFileSize(formData.archivo)) {
        setSubmitStatus('error');
        alert('El archivo es demasiado grande. El tamaño máximo permitido es 5MB.');
        setIsSubmitting(false);
        return;
      }

      const messageWords = formData.mensaje.toLowerCase().split(' ');
      const uniqueWords = new Set(messageWords);
      if (messageWords.length > 50 && uniqueWords.size < messageWords.length * 0.3) {
        setSubmitStatus('error');
        alert('El mensaje parece contener contenido repetitivo. Por favor, escribe un mensaje más específico.');
        setIsSubmitting(false);
        return;
      }

      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        archivo: null,
        mensaje: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page">
      <Header />

      <section className="gps-section">
        <div className="gps-container">
          <h3>Nuestra Ubicación</h3>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.123456789!2d-70.6200000!3d-33.4200000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662cf6b8b8b8b8b%3A0x1234567890abcdef!2sAv.%20Providencia%201208%2C%20Providencia%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses!2scl!4v1234567890123!5m2!1ses!2scl"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación HMD Service Chile"
            ></iframe>
          </div>
          <div className="location-info">
            <p><strong>Dirección:</strong> Av. Providencia 1208, Providencia, Santiago</p>
            <p><strong>Teléfono:</strong> +569 30531100</p>
            <p><strong>Email:</strong> contacto@hmdchile.cl</p>
          </div>
        </div>
      </section>

      <section className="contact">
          <h2 className="section-title">Contáctanos</h2>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Nombre y apellido del solicitante</label>
            <input 
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              placeholder="Ingresar texto..." 
              required
            />
            <label>Correo Electrónico</label>
            <input 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Ingresar correo..." 
              type="email" 
              required
            />
            <label>Teléfono</label>
            <input 
              name="telefono"
              value={formData.telefono}
              onChange={handleInputChange}
              placeholder="+56..." 
              required
            />
            <label>Asunto</label>
            <input 
              name="asunto"
              value={formData.asunto}
              onChange={handleInputChange}
              placeholder="Ingresar asunto..."
              required
            />
            <label>PDF o Imagen (máximo 5MB)</label>
            <input 
              name="archivo"
              type="file" 
              accept=".pdf,.jpg,.jpeg,.png,.gif"
              onChange={handleInputChange}
            />
            <label>Mensaje</label>
            <textarea 
              name="mensaje"
              value={formData.mensaje}
              onChange={handleInputChange}
              rows="6" 
              placeholder="Formular un requerimiento..." 
              required
            />
            
            {submitStatus === 'success' && (
              <div className="success-message">
                ¡Mensaje enviado correctamente! Te contactaremos pronto.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="error-message">
                Error al enviar el mensaje. Por favor, inténtalo de nuevo.
              </div>
            )}
            
            <div className="contact-actions">
              <button 
                className="btn primary" 
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar'}
              </button>
            </div>
          </form>
          <div className="contact-side">
            <div className="contact-image-container">
              <img 
                src="/images/contacto/contacto 1.jpg" 
                alt="Contacto HMD Service Chile" 
                className="contact-image"
              />
            </div>
            <div className="contact-image-container">
              <img 
                src="/images/contacto/contacto 2.jpg" 
                alt="Equipos y servicios HMD" 
                className="contact-image"
              />
            </div>
            <div className="instagram-container">
              <a 
                href="https://www.instagram.com/hmd.chile.spa?igsh=YWhxbDNvMDM0Zmxj" 
                target="_blank" 
                rel="noopener noreferrer"
                className="instagram-link"
                title="Síguenos en Instagram"
              >
                <svg 
                  className="instagram-icon" 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                  width="24" 
                  height="24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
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


