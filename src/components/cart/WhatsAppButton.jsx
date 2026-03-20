import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { sendWhatsAppOrder } from '../../utils/whatsapp';
import { trackBeginCheckout } from '../../utils/analytics';
import Button from '../common/Button';

const WhatsAppButton = () => {
  const { cart, getTotalPrice, closeCart } = useCart();
  
  const handleSendOrder = () => {
    if (cart.length === 0) return;
    
    const total = getTotalPrice();
    
    // Track evento de checkout
    trackBeginCheckout(cart, total);
    
    // Enviar a WhatsApp
    sendWhatsAppOrder(cart, total);
    
    // Cerrar carrito
    closeCart();
    
    // Opcional: Limpiar carrito después de enviar
    // clearCart();
  };
  
  return (
    <Button
      variant="accent"
      size="lg"
      fullWidth
      onClick={handleSendOrder}
      disabled={cart.length === 0}
      icon={<MessageCircle className="w-5 h-5" />}
    >
      Enviar pedido por WhatsApp
    </Button>
  );
};

export default WhatsAppButton;
