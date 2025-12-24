import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Nosotros from './Nosotros';
import Contacto from './Contacto';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

function renderByHash() {
  const hash = window.location.hash.replace('#', '');
  const isNosotros = hash === '/nosotros';
  const isContacto = hash === '/contacto';
  root.render(
    <React.StrictMode>
      {isContacto ? <Contacto /> : isNosotros ? <Nosotros /> : <App />}
    </React.StrictMode>
  );
}

window.addEventListener('hashchange', renderByHash);
renderByHash();

reportWebVitals();
