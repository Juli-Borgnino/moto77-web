import { useCart as useCartContext } from '../context/CartContext';

/**
 * Custom Hook para acceder al carrito
 * Re-exportación del hook del contexto para mantener consistencia
 */
export const useCart = () => {
  return useCartContext();
};

export default useCart;
