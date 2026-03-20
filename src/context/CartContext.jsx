import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  trackAddToCart, 
  trackRemoveFromCart,
  trackViewCart 
} from '../utils/analytics';

const CartContext = createContext();

const CART_STORAGE_KEY = 'motoshop_cart';

export const CartProvider = ({ children }) => {
  // Inicializar carrito desde localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sincronizar con localStorage cada vez que cambia el carrito
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  /**
   * Agregar producto al carrito
   */
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        // Incrementar cantidad si ya existe
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Agregar nuevo item
        return [...prevCart, { ...product, quantity }];
      }
    });

    // Analytics
    trackAddToCart(product, quantity);
    
    // Abrir carrito automáticamente
    setIsCartOpen(true);
  };

  /**
   * Remover producto del carrito completamente
   */
  const removeFromCart = (productId) => {
    const itemToRemove = cart.find(item => item.id === productId);
    
    if (itemToRemove) {
      // Analytics ANTES de remover
      trackRemoveFromCart(itemToRemove, itemToRemove.quantity);
    }

    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  /**
   * Actualizar cantidad de un producto
   */
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cart.find(i => i.id === productId);
    const quantityDiff = newQuantity - (item?.quantity || 0);

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    // Analytics: si aumentó, es add_to_cart; si disminuyó, es remove_from_cart
    if (item && quantityDiff !== 0) {
      if (quantityDiff > 0) {
        trackAddToCart(item, quantityDiff);
      } else {
        trackRemoveFromCart(item, Math.abs(quantityDiff));
      }
    }
  };

  /**
   * Incrementar cantidad
   */
  const incrementQuantity = (productId) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
      updateQuantity(productId, item.quantity + 1);
    }
  };

  /**
   * Decrementar cantidad
   */
  const decrementQuantity = (productId) => {
    const item = cart.find(i => i.id === productId);
    if (item && item.quantity > 1) {
      updateQuantity(productId, item.quantity - 1);
    } else {
      removeFromCart(productId);
    }
  };

  /**
   * Limpiar carrito
   */
  const clearCart = () => {
    setCart([]);
  };

  /**
   * Obtener cantidad total de items
   */
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  /**
   * Obtener precio total
   */
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  /**
   * Verificar si un producto está en el carrito
   */
  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  /**
   * Obtener cantidad de un producto específico
   */
  const getProductQuantity = (productId) => {
    const item = cart.find(i => i.id === productId);
    return item ? item.quantity : 0;
  };

  /**
   * Abrir carrito y trackear vista
   */
  const openCart = () => {
    setIsCartOpen(true);
    if (cart.length > 0) {
      trackViewCart(cart, getTotalPrice());
    }
  };

  /**
   * Cerrar carrito
   */
  const closeCart = () => {
    setIsCartOpen(false);
  };

  /**
   * Toggle carrito
   */
  const toggleCart = () => {
    if (!isCartOpen && cart.length > 0) {
      trackViewCart(cart, getTotalPrice());
    }
    setIsCartOpen(!isCartOpen);
  };

  const value = {
    cart,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    isInCart,
    getProductQuantity,
    openCart,
    closeCart,
    toggleCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook personalizado para usar el carrito
export const useCart = () => {
  const context = useContext(CartContext);
  
  if (context === undefined) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  
  return context;
};

export default CartContext;
