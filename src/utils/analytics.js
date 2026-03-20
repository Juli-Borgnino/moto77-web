/**
 * Google Analytics 4 & Google Tag Manager Integration
 * 
 * Eventos implementados:
 * - view_item: Vista de producto individual
 * - view_item_list: Vista de listado de productos
 * - add_to_cart: Agregar producto al carrito
 * - remove_from_cart: Remover producto del carrito (NUEVO)
 * - view_cart: Vista del carrito (NUEVO)
 * - begin_checkout: Inicio de checkout (envío a WhatsApp)
 * - search: Búsqueda de productos
 * - search_no_results: Búsqueda sin resultados (NUEVO)
 * - select_item: Click en producto desde listado
 */

// Inicializar Google Analytics 4
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') {
    console.warn('⚠️ Google Analytics ID no configurado');
    return;
  }

  // Cargar gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  // Inicializar gtag
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId, {
    send_page_view: true,
    cookie_flags: 'SameSite=None;Secure'
  });
};

// Inicializar Google Tag Manager
export const initGTM = () => {
  const gtmId = import.meta.env.VITE_GTM_ID;
  
  if (!gtmId || gtmId === 'GTM-XXXXXXX') {
    console.warn('⚠️ Google Tag Manager ID no configurado');
    return;
  }

  // GTM Script
  (function(w,d,s,l,i){
    w[l]=w[l]||[];
    w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),
        dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;
    j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer',gtmId);
};

// Función genérica de tracking
export const trackEvent = (eventName, eventParams = {}) => {
  // Google Analytics 4
  if (window.gtag) {
    window.gtag('event', eventName, eventParams);
  }

  // Google Tag Manager (dataLayer)
  if (window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventParams
    });
  }

  // Log en desarrollo
  if (import.meta.env.DEV) {
    console.log('📊 Analytics Event:', eventName, eventParams);
  }
};

// === EVENTOS ESPECÍFICOS ===

/**
 * Vista de producto individual
 */
export const trackViewItem = (product) => {
  trackEvent('view_item', {
    currency: 'ARS',
    value: product.price,
    items: [{
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      price: product.price,
      discount: product.originalPrice ? (product.originalPrice - product.price) : 0
    }]
  });
};

/**
 * Vista de listado de productos
 */
export const trackViewItemList = (products, listName = 'Catálogo') => {
  trackEvent('view_item_list', {
    item_list_name: listName,
    items: products.map((product, index) => ({
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      price: product.price,
      index: index
    }))
  });
};

/**
 * Click en producto desde listado
 */
export const trackSelectItem = (product, listName = 'Catálogo', position = 0) => {
  trackEvent('select_item', {
    item_list_name: listName,
    items: [{
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      price: product.price,
      index: position
    }]
  });
};

/**
 * Agregar al carrito
 */
export const trackAddToCart = (product, quantity = 1) => {
  trackEvent('add_to_cart', {
    currency: 'ARS',
    value: product.price * quantity,
    items: [{
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      price: product.price,
      quantity: quantity
    }]
  });
};

/**
 * Remover del carrito (NUEVO)
 */
export const trackRemoveFromCart = (product, quantity = 1) => {
  trackEvent('remove_from_cart', {
    currency: 'ARS',
    value: product.price * quantity,
    items: [{
      item_id: product.id,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.category,
      price: product.price,
      quantity: quantity
    }]
  });
};

/**
 * Vista del carrito (NUEVO)
 */
export const trackViewCart = (cartItems, totalValue) => {
  trackEvent('view_cart', {
    currency: 'ARS',
    value: totalValue,
    items: cartItems.map(item => ({
      item_id: item.id,
      item_name: item.name,
      item_brand: item.brand,
      item_category: item.category,
      price: item.price,
      quantity: item.quantity
    }))
  });
};

/**
 * Inicio de checkout (envío a WhatsApp)
 */
export const trackBeginCheckout = (cartItems, totalValue) => {
  trackEvent('begin_checkout', {
    currency: 'ARS',
    value: totalValue,
    items: cartItems.map(item => ({
      item_id: item.id,
      item_name: item.name,
      item_brand: item.brand,
      item_category: item.category,
      price: item.price,
      quantity: item.quantity
    }))
  });
};

/**
 * Búsqueda de productos
 */
export const trackSearch = (searchTerm, resultsCount) => {
  trackEvent('search', {
    search_term: searchTerm,
    results_count: resultsCount
  });
};

/**
 * Búsqueda sin resultados (NUEVO)
 */
export const trackSearchNoResults = (searchTerm) => {
  trackEvent('search_no_results', {
    search_term: searchTerm,
    timestamp: new Date().toISOString()
  });
};

/**
 * Envío de formulario de contacto
 */
export const trackFormSubmit = (formName) => {
  trackEvent('form_submit', {
    form_name: formName,
    timestamp: new Date().toISOString()
  });
};

/**
 * Click en filtros
 */
export const trackFilterUse = (filterType, filterValue) => {
  trackEvent('filter_use', {
    filter_type: filterType,
    filter_value: filterValue
  });
};

/**
 * Page view personalizado (para SPA)
 */
export const trackPageView = (pagePath, pageTitle) => {
  if (window.gtag) {
    window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID, {
      page_path: pagePath,
      page_title: pageTitle
    });
  }

  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'page_view',
      page_path: pagePath,
      page_title: pageTitle
    });
  }
};

/**
 * Error tracking
 */
export const trackError = (errorMessage, errorContext = '') => {
  trackEvent('exception', {
    description: errorMessage,
    context: errorContext,
    fatal: false
  });
};

// Exportar función de inicialización completa
export const initAnalytics = () => {
  initGA();
  initGTM();
  
  if (import.meta.env.DEV) {
    console.log('✅ Analytics inicializado en modo desarrollo');
  }
};
