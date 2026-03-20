import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const COOKIE_CONSENT_KEY = 'motoshop_cookie_consent';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  
  useEffect(() => {
    // Verificar si ya se aceptaron las cookies
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      // Mostrar banner después de 1 segundo
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({
      accepted: true,
      analytics: true,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
  };
  
  const rejectCookies = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({
      accepted: false,
      analytics: false,
      timestamp: new Date().toISOString()
    }));
    setShowBanner(false);
  };
  
  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
        >
          <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl border border-secondary-200 overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                  <Cookie className="w-6 h-6 text-accent-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-secondary-900 mb-2">
                    🍪 Utilizamos cookies
                  </h3>
                  <p className="text-sm text-secondary-600 leading-relaxed mb-4">
                    Usamos cookies propias y de terceros para mejorar tu experiencia de navegación y 
                    analizar el tráfico del sitio. Al hacer clic en "Aceptar", aceptas el uso de cookies 
                    analíticas (Google Analytics). Puedes rechazarlas y solo se guardarán las cookies 
                    esenciales del carrito de compras.
                    {' '}
                    <Link 
                      to="/legal/cookies" 
                      className="text-primary-600 hover:text-primary-700 font-medium underline"
                      onClick={() => setShowBanner(false)}
                    >
                      Más información
                    </Link>
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={acceptCookies}
                    >
                      Aceptar cookies
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={rejectCookies}
                    >
                      Solo esenciales
                    </Button>
                  </div>
                </div>
                
                <button
                  onClick={rejectCookies}
                  className="flex-shrink-0 p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                  aria-label="Cerrar banner"
                >
                  <X className="w-5 h-5 text-secondary-600" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
