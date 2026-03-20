import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { trackSelectItem } from '../../utils/analytics';
import { formatPrice } from '../../utils/whatsapp';
import Button from '../common/Button';

const ProductCard = ({ product, index = 0, listName = 'Catálogo' }) => {
  const { addToCart, isInCart } = useCart();
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };
  
  const handleClick = () => {
    trackSelectItem(product, listName, index);
  };
  
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;
  
  return (
    <Link
      to={`/producto/${product.slug}`}
      onClick={handleClick}
      className="group block"
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="bg-white border border-secondary-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col"
      >
        {/* Image Container */}
        <div className="relative aspect-square bg-secondary-100 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {hasDiscount && (
              <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-lg">
                -{discountPercentage}%
              </span>
            )}
            {product.featured && (
              <span className="bg-accent-500 text-secondary-900 text-xs font-bold px-2 py-1 rounded-lg">
                Destacado
              </span>
            )}
          </div>
          
          {/* Quick View Button (aparece en hover) */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button
              variant="primary"
              size="sm"
              icon={<Eye className="w-4 h-4" />}
            >
              Ver detalles
            </Button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Brand */}
          <p className="text-xs font-medium text-primary-600 mb-1">
            {product.brand}
          </p>
          
          {/* Name */}
          <h3 className="font-semibold text-secondary-900 text-sm mb-2 line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>
          
          {/* Category */}
          <p className="text-xs text-secondary-600 mb-3 capitalize">
            {product.category}
          </p>
          
          {/* Spacer */}
          <div className="flex-1" />
          
          {/* Price */}
          <div className="mb-3">
            {hasDiscount && (
              <p className="text-sm text-secondary-500 line-through mb-1">
                {formatPrice(product.originalPrice)}
              </p>
            )}
            <p className="text-2xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </p>
          </div>
          
          {/* Stock Status */}
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-green-500' : product.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`} />
            <span className={`text-xs font-medium ${product.stock > 5 ? 'text-green-700' : product.stock > 0 ? 'text-yellow-700' : 'text-red-700'}`}>
              {product.stock > 5 ? 'En stock' : product.stock > 0 ? 'Últimas unidades' : 'Sin stock'}
            </span>
          </div>
          
          {/* Add to Cart Button */}
          <Button
            variant={isInCart(product.id) ? "secondary" : "primary"}
            size="md"
            fullWidth
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            icon={<ShoppingCart className="w-4 h-4" />}
          >
            {isInCart(product.id) ? 'Agregar más' : 'Agregar al carrito'}
          </Button>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
