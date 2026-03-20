import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { trackPageView } from './utils/analytics';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CookieBanner from './components/layout/CookieBanner';
import CartDrawer from './components/cart/CartDrawer';

// Lazy loading de páginas
const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Legal = lazy(() => import('./pages/Legal'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-secondary-600">Cargando...</p>
    </div>
  </div>
);

function App() {
  const location = useLocation();
  
  // Track page views en cambio de ruta
  useEffect(() => {
    trackPageView(location.pathname, document.title);
    
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location]);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/producto/:slug" element={<ProductDetail />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/legal/:page" element={<Legal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      
      <Footer />
      <CartDrawer />
      <CookieBanner />
    </div>
  );
}

// 404 Page
const NotFound = () => (
  <div className="container-custom py-20 text-center">
    <h1 className="text-6xl font-bold text-primary-600 mb-4">404</h1>
    <h2 className="text-3xl font-bold text-secondary-900 mb-4">Página no encontrada</h2>
    <p className="text-secondary-600 mb-8">La página que buscás no existe.</p>
    <a href="/" className="btn-primary inline-block">
      Volver al inicio
    </a>
  </div>
);

export default App;
