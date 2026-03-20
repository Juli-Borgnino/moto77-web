import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Truck, Headphones, Star } from 'lucide-react';
import ProductCard from '../components/catalog/ProductCard';
import Button from '../components/common/Button';
import productsData from '../data/products.json';
import { trackViewItemList } from '../utils/analytics';

const Home = () => {
  const featuredProducts = productsData.products.filter(p => p.featured).slice(0, 4);
  const categories = productsData.categories;
  
  useEffect(() => {
    // Track featured products view
    trackViewItemList(featuredProducts, 'Productos Destacados - Home');
  }, []);
  
  return (
    <>
      <Helmet>
        <title>MotoShop - Repuestos y Accesorios para Motos</title>
        <meta name="description" content="Tu tienda de confianza para repuestos y accesorios de motos. Calidad garantizada y atención personalizada." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJ2LTJoMnYyem0wIDEwaC0ydi0yaDJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] bg-repeat"></div>
        </div>
        
        <div className="container-custom relative z-10 py-20 lg:py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Repuestos de
                <span className="text-primary-400"> calidad </span>
                para tu moto
              </h1>
              <p className="text-xl text-secondary-300 mb-8 leading-relaxed">
                Encontrá todo lo que necesitás para mantener tu moto en perfectas condiciones. 
                Stock permanente y asesoramiento técnico profesional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/catalogo">
                  <Button variant="accent" size="lg" icon={<ArrowRight />}>
                    Ver catálogo completo
                  </Button>
                </Link>
                <Link to="/contacto">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                    Contactanos
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-secondary-50 to-transparent"></div>
      </section>
      
      {/* Features */}
      <section className="py-12 bg-white border-b border-secondary-200">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Garantía', desc: 'En todos los productos' },
              { icon: Truck, title: 'Envíos', desc: 'A todo el país' },
              { icon: Headphones, title: 'Asesoramiento', desc: 'Técnico profesional' },
              { icon: Star, title: 'Calidad', desc: 'Productos originales' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-lg text-secondary-900 mb-1">{feature.title}</h3>
                <p className="text-secondary-600 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Categories */}
      <section className="py-16 bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Explorá por categoría</h2>
            <p className="section-subtitle mx-auto">
              Navegá nuestro catálogo organizado por tipo de repuesto
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, i) => (
              <Link
                key={category.id}
                to={`/catalogo?categoria=${category.slug}`}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl border border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all text-center"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-600 transition-colors">
                    <span className="text-2xl group-hover:text-white transition-colors">🔧</span>
                  </div>
                  <h3 className="font-semibold text-sm text-secondary-900 group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="section-title">Productos destacados</h2>
              <p className="section-subtitle">Los más vendidos de la semana</p>
            </div>
            <Link to="/catalogo" className="hidden md:block">
              <Button variant="outline">
                Ver todos
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={index}
                listName="Productos Destacados - Home"
              />
            ))}
          </div>
          
          <div className="text-center mt-8 md:hidden">
            <Link to="/catalogo">
              <Button variant="primary">Ver todos los productos</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              ¿No encontrás lo que buscás?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Contactanos por WhatsApp y te ayudamos a encontrar el repuesto ideal para tu moto
            </p>
            <Link to="/contacto">
              <Button variant="accent" size="lg">
                Contactar ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
