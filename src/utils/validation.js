/**
 * Form Validation Utilities
 * Validaciones con sanitización para prevenir XSS
 */

import DOMPurify from 'dompurify';

/**
 * Sanitiza input del usuario
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return DOMPurify.sanitize(input, { 
    ALLOWED_TAGS: [], 
    ALLOWED_ATTR: [] 
  }).trim();
};

/**
 * Valida email
 */
export const validateEmail = (email) => {
  const sanitized = sanitizeInput(email);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  return {
    isValid: emailRegex.test(sanitized),
    value: sanitized,
    error: emailRegex.test(sanitized) ? null : 'Email inválido'
  };
};

/**
 * Valida teléfono argentino
 */
export const validatePhone = (phone) => {
  const sanitized = sanitizeInput(phone).replace(/\D/g, '');
  
  // Acepta formatos: 1123456789, 91123456789, 5491123456789
  const isValid = sanitized.length >= 10 && sanitized.length <= 13;
  
  return {
    isValid,
    value: sanitized,
    error: isValid ? null : 'Teléfono inválido (10 dígitos mínimo)'
  };
};

/**
 * Valida nombre (solo letras y espacios)
 */
export const validateName = (name) => {
  const sanitized = sanitizeInput(name);
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/;
  
  return {
    isValid: nameRegex.test(sanitized),
    value: sanitized,
    error: nameRegex.test(sanitized) ? null : 'Nombre inválido (2-50 caracteres)'
  };
};

/**
 * Valida mensaje de contacto
 */
export const validateMessage = (message) => {
  const sanitized = sanitizeInput(message);
  const isValid = sanitized.length >= 10 && sanitized.length <= 1000;
  
  return {
    isValid,
    value: sanitized,
    error: isValid ? null : 'Mensaje debe tener entre 10 y 1000 caracteres'
  };
};

/**
 * Valida campo requerido genérico
 */
export const validateRequired = (value, fieldName = 'Campo') => {
  const sanitized = typeof value === 'string' ? sanitizeInput(value) : value;
  const isValid = sanitized && sanitized.toString().length > 0;
  
  return {
    isValid,
    value: sanitized,
    error: isValid ? null : `${fieldName} es requerido`
  };
};

/**
 * Valida formulario de contacto completo
 */
export const validateContactForm = (formData) => {
  const errors = {};
  let isValid = true;

  const nameValidation = validateName(formData.name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.error;
    isValid = false;
  }

  const emailValidation = validateEmail(formData.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
    isValid = false;
  }

  const phoneValidation = validatePhone(formData.phone);
  if (!phoneValidation.isValid) {
    errors.phone = phoneValidation.error;
    isValid = false;
  }

  const messageValidation = validateMessage(formData.message);
  if (!messageValidation.isValid) {
    errors.message = messageValidation.error;
    isValid = false;
  }

  return {
    isValid,
    errors,
    sanitizedData: {
      name: nameValidation.value,
      email: emailValidation.value,
      phone: phoneValidation.value,
      message: messageValidation.value
    }
  };
};

/**
 * Valida cantidad de producto
 */
export const validateQuantity = (quantity, maxStock = 999) => {
  const num = parseInt(quantity, 10);
  const isValid = !isNaN(num) && num > 0 && num <= maxStock;
  
  return {
    isValid,
    value: isValid ? num : 1,
    error: isValid ? null : `Cantidad debe ser entre 1 y ${maxStock}`
  };
};

/**
 * Valida búsqueda (previene búsquedas muy cortas o muy largas)
 */
export const validateSearch = (searchTerm) => {
  const sanitized = sanitizeInput(searchTerm);
  const isValid = sanitized.length >= 2 && sanitized.length <= 100;
  
  return {
    isValid,
    value: sanitized,
    error: isValid ? null : 'Búsqueda debe tener entre 2 y 100 caracteres'
  };
};

/**
 * Formatea número de teléfono argentino
 */
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  
  // Formato: (011) 2345-6789 o (011) 15-2345-6789
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 7)}-${cleaned.slice(7)}`;
  }
  
  if (cleaned.length === 11) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 5)}-${cleaned.slice(5, 9)}-${cleaned.slice(9)}`;
  }
  
  return phone;
};

export default {
  sanitizeInput,
  validateEmail,
  validatePhone,
  validateName,
  validateMessage,
  validateRequired,
  validateContactForm,
  validateQuantity,
  validateSearch,
  formatPhoneNumber
};
