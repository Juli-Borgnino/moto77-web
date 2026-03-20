import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Button from '../common/Button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getTotalItems, toggleCart } = useCart();
  const location = useLocation();
  
  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Catálogo', href: '/catalogo' },
    { name: 'Contacto', href: '/contacto' }
  ];
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  const totalItems = getTotalItems();
  
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-secondary-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo */}
     <Link to="/" className="flex items-center gap-3">
  <img 
    src="/images/logo.png" 
    alt="MOTO77 DISTRIBUIDOR" 
    className="h-16 lg:h-18 w-auto object-contain"
  />
  <div className="hidden sm:block">
    <h1 className="font-display font-bold text-xl lg:text-2xl text-secondary-900">
      MOTO77 DISTRIBUIDOR
    </h1>
    <p className="text-xs text-secondary-600 -mt-1">Mayorista Repuestos & Accesorios</p>
  </div>
</Link> 
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-base font-medium transition-colors relative group ${
                  isActive(item.href)
                    ? 'text-primary-600'
                    : 'text-secondary-700 hover:text-primary-600'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-6 left-0 right-0 h-0.5 bg-primary-600"
                  />
                )}
              </Link>
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Teléfono (desktop) */}
            <a
              href={`tel:${import.meta.env.VITE_STORE_PHONE || '+54 11 2345-6789'}`}
              className="hidden lg:flex items-center gap-2 text-sm text-secondary-700 hover:text-primary-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">{import.meta.env.VITE_STORE_PHONE || '+54 11 2345-6789'}</span>
            </a>
            
            {/* Cart Button */}
            <button
              onClick={toggleCart}
              className="relative p-2 lg:p-3 rounded-xl hover:bg-secondary-100 transition-colors"
              aria-label="Abrir carrito"
            >
              <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6 text-secondary-700" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </motion.span>
              )}
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-secondary-100 transition-colors"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-secondary-700" />
              ) : (
                <Menu className="w-6 h-6 text-secondary-700" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-secondary-200 py-4"
          >
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-secondary-700 hover:bg-secondary-100'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              <a
                href={`tel:${import.meta.env.VITE_STORE_PHONE || '+54 11 2345-6789'}`}
                className="flex items-center gap-2 px-4 py-3 rounded-lg text-secondary-700 hover:bg-secondary-100 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone className="w-4 h-4" />
                {import.meta.env.VITE_STORE_PHONE || '+54 11 2345-6789'}
              </a>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;
