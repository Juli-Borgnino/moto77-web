import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, MessageCircle, Check } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import Button from '../components/common/Button';
import productsData from '../data/products.json';
import { trackViewItem } from '../utils/analytics';
import { formatPrice, generateProductInquiryURL } from '../utils/whatsapp';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  const product = productsData.products.find(p => p.slug === slug);
  
  useEffect(() => {
    if (product) {
      trackViewItem(product);
    } else {
      navigate('/catalogo');
    }
  }, [product, navigate]);
  
  if (!product) return null;
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  
  return (
    <>
      <Helmet>
        <title>{product.name} - MotoShop</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.images[0]} />
      </Helmet>
      
      <div className="bg-secondary-50 min-h-screen py-8">
        <div className="container-custom">
          
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link 
              to="/catalogo" 
              className="inline-flex items-center gap-2 text-secondary-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al catálogo
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Gallery */}
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl p-6 mb-4 border border-secondary-200"
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full aspect-square object-cover rounded-xl"
                />
              </motion.div>
              
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === i 
                          ? 'border-primary-600 scale-105' 
                          : 'border-secondary-200 hover:border-primary-300'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Product Info */}
            <div>
              <div className="bg-white rounded-2xl p-8 border border-secondary-200">
                
                <p className="text-primary-600 font-medium mb-2">{product.brand}</p>
                <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                  {product.name}
                </h1>
                
                <div className="mb-6">
                  {hasDiscount && (
                    <p className="text-xl text-secondary-500 line-through mb-1">
                      {formatPrice(product.originalPrice)}
                    </p>
                  )}
                  <p className="text-4xl font-bold text-primary-600">
                    {formatPrice(product.price)}
                  </p>
                </div>
                
                {/* Stock */}
                <div className="flex items-center gap-2 mb-6">
                  <div className={`w-3 h-3 rounded-full ${product.stock > 5 ? 'bg-green-500' : product.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                  <span className="font-medium text-secondary-900">
                    {product.stock > 5 ? 'En stock' : product.stock > 0 ? `Últimas ${product.stock} unidades` : 'Sin stock'}
                  </span>
                </div>
                
                {/* Description */}
                <div className="mb-6">
                  <h2 className="font-semibold text-lg text-secondary-900 mb-2">Descripción</h2>
                  <p className="text-secondary-700 leading-relaxed">{product.description}</p>
                </div>
                
                {/* Specifications */}
                {product.specifications && (
                  <div className="mb-6">
                    <h2 className="font-semibold text-lg text-secondary-900 mb-3">Especificaciones</h2>
                    <div className="bg-secondary-50 rounded-xl p-4 space-y-2">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-secondary-600">{key}:</span>
                          <span className="font-medium text-secondary-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Quantity */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    Cantidad
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg bg-secondary-100 hover:bg-secondary-200 transition-colors"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 text-center border border-secondary-300 rounded-lg py-2"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-10 h-10 rounded-lg bg-secondary-100 hover:bg-secondary-200 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    icon={isInCart(product.id) ? <Check /> : <ShoppingCart />}
                  >
                    {isInCart(product.id) ? 'Agregar más' : 'Agregar al carrito'}
                  </Button>
                  
                  <a
                    href={generateProductInquiryURL(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      icon={<MessageCircle />}
                    >
                      Consultar por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
