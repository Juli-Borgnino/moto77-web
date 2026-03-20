import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Button from '../common/Button';
import WhatsAppButton from './WhatsAppButton';
import { formatPrice } from '../../utils/whatsapp';

const CartDrawer = () => {
  const { 
    cart, 
    isCartOpen, 
    closeCart, 
    incrementQuantity, 
    decrementQuantity, 
    removeFromCart,
    getTotalPrice 
  } = useCart();
  
  const totalPrice = getTotalPrice();
  
  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-secondary-200">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-secondary-900">
                  Carrito
                </h2>
                {cart.length > 0 && (
                  <span className="bg-primary-100 text-primary-700 text-sm font-semibold px-2.5 py-1 rounded-full">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-lg hover:bg-secondary-100 transition-colors"
                aria-label="Cerrar carrito"
              >
                <X className="w-6 h-6 text-secondary-600" />
              </button>
            </div>
            
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-12 h-12 text-secondary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-secondary-600 mb-6">
                    Agregá productos para empezar tu pedido
                  </p>
                  <Button onClick={closeCart} variant="primary">
                    Ver catálogo
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="bg-white border border-secondary-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex gap-4">
                        {/* Image */}
                        <div className="flex-shrink-0 w-20 h-20 bg-secondary-100 rounded-lg overflow-hidden">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-secondary-900 text-sm mb-1 line-clamp-2">
                            {item.name}
                          </h4>
                          <p className="text-xs text-secondary-600 mb-2">
                            {item.brand}
                          </p>
                          
                          {/* Price and Quantity */}
                          <div className="flex items-center justify-between">
                            <div className="text-lg font-bold text-primary-600">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => decrementQuantity(item.id)}
                                className="p-1.5 rounded-lg hover:bg-secondary-100 transition-colors"
                                aria-label="Disminuir cantidad"
                              >
                                <Minus className="w-4 h-4 text-secondary-700" />
                              </button>
                              <span className="w-8 text-center font-semibold text-secondary-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => incrementQuantity(item.id)}
                                className="p-1.5 rounded-lg hover:bg-secondary-100 transition-colors"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus className="w-4 h-4 text-secondary-700" />
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex-shrink-0 p-2 h-fit rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-secondary-200 p-6 bg-secondary-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-secondary-900">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-primary-600">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                
                <WhatsAppButton />
                
                <p className="text-xs text-secondary-600 text-center mt-3">
                  Al enviar el pedido, serás redirigido a WhatsApp para confirmar disponibilidad y forma de pago.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
