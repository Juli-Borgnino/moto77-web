import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Columna 1: Info */}
          <div>
         
 <div className="flex items-center gap-3 mb-4">
               <img 
    src="/images/logo.png" 
    alt="MOTO77 DISTRIBUIDOR" 
    className="h-22 w-auto object-contain"
  />
              <div>
                <h3 className="font-display font-bold text-lg">MOTO77</h3>
                <p className="text-xs text-secondary-400">Mayorista de Repuestos & Accesorios</p>
              </div>
            </div>
            <p className="text-secondary-300 text-sm leading-relaxed">
              Tu tienda de confianza para repuestos y accesorios de motos. Calidad garantizada y atención personalizada.
            </p>
          </div>
          
          {/* Columna 2: Navegación */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/catalogo" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/legal/privacidad" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link to="/legal/cookies" className="text-secondary-300 hover:text-white transition-colors text-sm">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Columna 3: Contacto */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400" />
                <span className="text-secondary-300">
                  {import.meta.env.VITE_STORE_ADDRESS || 'Av. Rodriguez Peña, Córdoba, Argentina'}
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-primary-400" />
                <a 
                  href={`tel:${import.meta.env.VITE_STORE_PHONE || '+54 9 3541 68-6710'}`}
                  className="text-secondary-300 hover:text-white transition-colors"
                >
                  {import.meta.env.VITE_STORE_PHONE || '+54 9 3541 68-6710'}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 text-primary-400" />
                <a 
                  href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'moto77distribuidor@gmail.com'}`}
                  className="text-secondary-300 hover:text-white transition-colors"
                >
                  {import.meta.env.VITE_CONTACT_EMAIL || 'moto77distribuidor@gmail.com'}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-400" />
                <span className="text-secondary-300">
                  {import.meta.env.VITE_STORE_HOURS || 'Lun-Sáb Mañ 9-13hs | Tar 17-21:30hs'}
                </span>
              </li>
            </ul>
          </div>
          
          {/* Columna 4: Redes Sociales */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-secondary-400 text-xs mt-4 leading-relaxed">
              Enterate de las últimas novedades, promociones y productos nuevos siguiéndonos en redes sociales.
            </p>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-secondary-800 mt-8 pt-8 text-center text-sm text-secondary-400">
          <p>© {currentYear} Moto77. Todos los derechos reservados.</p>
          <p className="mt-1 text-xs">
            Desarrollado para pymes argentinas
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
