import React from 'react';
import './index.css';
import Carousel from './Carousel';
import Header from './Header';
import ClientsCarousel from './ClientsCarousel';

function App() {
  // Imágenes locales para el carrusel
  const carouselImages = [
    {
      src: '/images/equipo2.jpg',
      alt: 'Equipos de cocina profesional',
      caption: {
        title: 'Servicio Técnico Especializado',
        description: 'Mantenimiento y reparación de equipos RATIONAL con técnicos certificados'
      }
    },
    {
      src: '/images/cocina.jpg',
      alt: 'Hornos mixtos profesionales',
      caption: {
        title: 'Hornos Mixtos RATIONAL',
        description: 'Servicio especializado en VarioCookingCenter y equipos de cocina industrial'
      }
    },
    {
      src: '/images/mantenimiento 24.jpg',
      alt: 'Mantenimiento preventivo',
      caption: {
        title: 'Mantenimiento Preventivo 24/7',
        description: 'Servicio técnico disponible las 24 horas para garantizar la continuidad de su negocio'
      }
    },
    {
      src: '/images/maritimo.jpg',
      alt: 'Servicios Maritimos',
      caption: {
        title: 'Servicios Maritimos',
        description: 'Servicio técnico especializado en equipos de cocina industrial para la marina'
      }
    }
  ];

  const services = [
    { title: 'Mantenimiento preventivo', icon: '/images/iconos/iconos-6.png', description: 'Planes diseñados a la medida de cada cliente. Aseguran máxima confiabilidad, menor riesgo de fallas y mayor durabilidad de los equipos.' },
    { title: 'Servicio en hornos mixtos', icon: '/images/iconos/iconos-8.png', description: 'Usamos repuestos originales y herramientas certificadas para garantizar calidad y confianza.' },
    { title: 'VarioCookingCenter', icon: '/images/iconos/iconos-7.png', description: 'Reparación y mantenimiento con técnicos capacitados en todas las funciones del equipo. Aseguramos rapidez, precisión y disponibilidad continua de su unidad.' },
    { title: 'Servicio marino', icon: '/images/iconos/iconos-2.png', description: 'Soluciones adaptadas a cocinas y equipos en entornos marítimos. Nuestro servicio considera piezas específicas y condiciones únicas de operación en barcos.' },
    { title: 'Instalación certificada', icon: '/images/iconos/iconos-4.png', description: 'Montaje profesional bajo normas RATIONAL. Optimizamos la vida útil de los equipos con una instalación segura y eficiente desde el primer día.' },
    { title: 'Soporte 24/7', icon: '/images/iconos/iconos-1.png', description: 'Asistencia técnica disponible las 24 horas del día. Brindamos tranquilidad y respuesta inmediata en cualquier momento que lo necesite. ' },
    { title: 'Expertos en equipos de gas', icon: '/images/iconos/iconos-5.png', description: 'Servicio técnico oficial especializado en sistemas a gas. Contamos con stock de repuestos originales y herramientas específicas para su mantenimiento.' },
    { title: 'Servicio remoto', icon: '/images/iconos/iconos-3.png', description: 'Diagnóstico y soporte en línea mediante ConnectedCooking. Ofrecemos asistencia más rápida, integración tecnológica y mayor control de su cocina.' }
  ];

  const clients = [
    { 
      src: '/images/clientes/solvtrans.jpg', 
      alt: 'SÖLVTRANS',
      name: 'SÖLVTRANS'
    },
    { 
      src: '/images/clientes/Total_market.jpg', 
      alt: 'Nestlé',
      name: 'Nestlé'
    },
    { 
      src: '/images/clientes/cerro tololo logo.jpg', 
      alt: 'Cerro Tololo',
      name: 'Cerro Tololo'
    },
    { 
      src: '/images/clientes/Rivas_food.png', 
      alt: 'Rivas Food',
      name: 'Rivas Food'
    },
    { 
      src: '/images/clientes/nomades_foods_logo.jpg', 
      alt: 'Nomades Foods',
      name: 'Nomades Foods'
    }
  ];

  return (
    <div className="page">
      <Header />

      <section className="hero" id="inicio">
        <Carousel 
          images={carouselImages}
          autoPlay={true}
          interval={4000}
        />
      </section>

      <section className="services">
        {services.map((s) => (
          <div key={s.title} className="service-card">
            <div className="service-icon" aria-hidden>
              {s.icon && s.icon.startsWith('/') ? (
                <img src={s.icon} alt={s.title} className="service-icon-img" />
              ) : (
                s.icon
              )}
            </div>
            <div className="service-title">{s.title}</div>
            <div className="service-tooltip">{s.description}</div>
          </div>
        ))}
      </section>

      <section className="about" id="nosotros">
        <div className="about-media">
          <img 
            src="/images/BELLE_RIVE.jpeg" 
            className="about-image"
          />
        </div>
      </section>


      {/* Bloque informativo con imagen y texto */}
      <section className="info">
        <div className="info-card">
          <div className="info-image-container">
            <img 
              src="/images/maestro de cocina.png" 
              alt="Maestro de cocina" 
              className="info-image"
            />
          </div>
          <div className="info-content">
            <h2 className="info-title">HMD Service Chile</h2>
            <p className="info-text">
              Contamos con personal certificado para brindar servicios 24/7. La mayoría de los
              encargos se resuelven el mismo día y ofrecemos servicios adicionales como soporte
              remoto, instalación certificada y servicio especial para la marina. Comprobamos y
              evaluamos la satisfacción de nuestros clientes en cada visita.
            </p>
          </div>
        </div>
      </section>

      {/* Clientes */}
      <section className="clients">
        <h3 className="section-heading">Algunos de nuestros clientes</h3>
        <ClientsCarousel 
          clients={clients}
          autoPlay={true}
          interval={4000}
          itemsPerSlide={3}
        />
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

export default App;
