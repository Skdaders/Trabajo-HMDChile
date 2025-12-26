import React, { useState, useEffect } from 'react';
import './index.css';

const ClientsCarousel = ({ clients, autoPlay = true, interval = 4000, itemsPerSlide = 3 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responsiveItemsPerSlide, setResponsiveItemsPerSlide] = useState(itemsPerSlide);

  // Detectar tamaño de pantalla y ajustar items por slide
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 480) {
        setResponsiveItemsPerSlide(1);
      } else if (window.innerWidth <= 768) {
        setResponsiveItemsPerSlide(2);
      } else {
        setResponsiveItemsPerSlide(itemsPerSlide);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [itemsPerSlide]);

  // Calcular el número total de slides
  const totalSlides = Math.ceil(clients.length / responsiveItemsPerSlide);

  // Resetear índice cuando cambie el número de slides
  useEffect(() => {
    if (currentIndex >= totalSlides) {
      setCurrentIndex(0);
    }
  }, [totalSlides, currentIndex]);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, totalSlides, responsiveItemsPerSlide]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? totalSlides - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === totalSlides - 1 ? 0 : currentIndex + 1);
  };

  // Obtener los clientes para el slide actual
  const getClientsForSlide = (slideIndex) => {
    const start = slideIndex * responsiveItemsPerSlide;
    const end = start + responsiveItemsPerSlide;
    return clients.slice(start, end);
  };

  return (
    <div className="clients-carousel-container">
      <div className="clients-carousel-wrapper">
        <div 
          className="clients-carousel-slides"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {Array.from({ length: totalSlides }).map((_, slideIndex) => (
            <div key={slideIndex} className="clients-carousel-slide">
              <div className="clients-grid-slide">
                {getClientsForSlide(slideIndex).map((client, clientIndex) => (
                  <div key={clientIndex} className="client-logo-card">
                    <div className="client-logo-container">
                      <img 
                        src={client.src} 
                        alt={client.alt || client.name}
                        className="client-logo-image"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation arrows */}
        <button 
          className="clients-carousel-arrow clients-carousel-arrow-left" 
          onClick={goToPrevious}
          aria-label="Slide anterior"
        >
          &#8249;
        </button>
        <button 
          className="clients-carousel-arrow clients-carousel-arrow-right" 
          onClick={goToNext}
          aria-label="Siguiente slide"
        >
          &#8250;
        </button>
      </div>
      
      {/* Dots indicator */}
      <div className="clients-carousel-dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`clients-carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ClientsCarousel;

