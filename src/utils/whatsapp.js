/**
 * WhatsApp Integration Utilities
 * Generación de mensajes estructurados para pedidos
 */

/**
 * Genera un ID único de pedido
 * Formato: MS-TIMESTAMP
 * Ejemplo: MS-1707945123456
 */
export const generateOrderId = () => {
  const timestamp = Date.now();
  return `MS-${timestamp}`;
};

/**
 * Formatea un número de precio a formato ARS
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

/**
 * Genera el mensaje de WhatsApp para el pedido
 * @param {Array} cartItems - Items en el carrito
 * @param {number} total - Total del pedido
 * @param {string} customerName - Nombre del cliente (opcional)
 * @returns {string} Mensaje formateado para WhatsApp
 */
export const generateWhatsAppMessage = (cartItems, total, customerName = '') => {
  const orderId = generateOrderId();
  const now = new Date();
  const dateStr = now.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  const timeStr = now.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  let message = '🏍️ *NUEVO PEDIDO - MOTOSHOP*\n';
  message += '━━━━━━━━━━━━━━━━━━━━━━\n\n';
  
  // ID de pedido (NUEVO)
  message += `🧾 *Pedido:* ${orderId}\n`;
  message += `📅 *Fecha:* ${dateStr} - ${timeStr}\n`;
  
  if (customerName) {
    message += `👤 *Cliente:* ${customerName}\n`;
  }
  
  message += '\n*📦 DETALLE DEL PEDIDO*\n';
  message += '━━━━━━━━━━━━━━━━━━━━━━\n\n';

  // Listar productos
  cartItems.forEach((item, index) => {
    message += `${index + 1}. *${item.name}*\n`;
    message += `   • Marca: ${item.brand}\n`;
    message += `   • Cantidad: ${item.quantity} ${item.quantity === 1 ? 'unidad' : 'unidades'}\n`;
    message += `   • Precio unit.: ${formatPrice(item.price)}\n`;
    message += `   • Subtotal: ${formatPrice(item.price * item.quantity)}\n\n`;
  });

  message += '━━━━━━━━━━━━━━━━━━━━━━\n';
  message += `💰 *TOTAL: ${formatPrice(total)}*\n`;
  message += '━━━━━━━━━━━━━━━━━━━━━━\n\n';

  // Preguntas estándar
  message += '❓ *Consultas:*\n';
  message += '• ¿Tienen stock disponible?\n';
  message += '• ¿Cuál es el tiempo de entrega?\n';
  message += '• ¿Forma de pago?\n\n';

  message += '¡Gracias! 🙌';

  return message;
};

/**
 * Genera la URL completa de WhatsApp con el mensaje
 * @param {Array} cartItems - Items en el carrito
 * @param {number} total - Total del pedido
 * @param {string} customerName - Nombre del cliente (opcional)
 * @returns {string} URL de WhatsApp lista para usar
 */
export const generateWhatsAppURL = (cartItems, total, customerName = '') => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '5491123456789';
  const message = generateWhatsAppMessage(cartItems, total, customerName);
  const encodedMessage = encodeURIComponent(message);
  
  // wa.me es más compatible cross-platform que api.whatsapp.com
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Abre WhatsApp con el pedido
 * @param {Array} cartItems - Items en el carrito
 * @param {number} total - Total del pedido
 * @param {string} customerName - Nombre del cliente (opcional)
 */
export const sendWhatsAppOrder = (cartItems, total, customerName = '') => {
  const url = generateWhatsAppURL(cartItems, total, customerName);
  window.open(url, '_blank');
};

/**
 * Valida que el número de WhatsApp esté configurado
 * @returns {boolean}
 */
export const isWhatsAppConfigured = () => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  return phoneNumber && phoneNumber !== '5491123456789';
};

/**
 * Genera mensaje simple para consulta de producto
 * @param {Object} product - Producto a consultar
 * @returns {string} URL de WhatsApp
 */
export const generateProductInquiryURL = (product) => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '5491123456789';
  
  let message = `🏍️ *Consulta sobre producto*\n\n`;
  message += `*Producto:* ${product.name}\n`;
  message += `*Código:* ${product.id}\n`;
  message += `*Precio:* ${formatPrice(product.price)}\n\n`;
  message += `Hola, quisiera consultar sobre este producto. ¿Tienen stock disponible?`;
  
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Genera mensaje de contacto genérico
 * @returns {string} URL de WhatsApp
 */
export const generateContactURL = () => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '5491123456789';
  const message = encodeURIComponent('Hola, quisiera hacer una consulta.');
  return `https://wa.me/${phoneNumber}?text=${message}`;
};

export default {
  generateOrderId,
  generateWhatsAppMessage,
  generateWhatsAppURL,
  sendWhatsAppOrder,
  isWhatsAppConfigured,
  generateProductInquiryURL,
  generateContactURL,
  formatPrice
};
