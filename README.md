# 🏍️ MotoShop - Sitio Web E-Commerce para Repuestos de Motos

## 📋 Descripción

Sitio web comercial moderno y profesional para un local de repuestos y accesorios de motos que actualmente no vende online, pero recibe pedidos a través de WhatsApp. 

**Características principales:**
- ✅ Catálogo de productos con filtros avanzados
- ✅ Carrito de compras que envía pedidos por WhatsApp
- ✅ Diseño responsive mobile-first
- ✅ Analítica completa con Google Analytics 4 + GTM
- ✅ SEO optimizado
- ✅ Seguridad (HTTPS, XSS prevention, CSRF protection)
- ✅ Cumplimiento RGPD (cookies, privacidad)

---

## 🚀 Inicio Rápido

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn

### Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env

# 3. Editar .env con tus datos
# - VITE_WHATSAPP_NUMBER=5491123456789
# - VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
# - VITE_GTM_ID=GTM-XXXXXXX

# 4. Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

---

## 📦 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo con hot reload
npm run build    # Build de producción
npm run preview  # Preview del build de producción
npm run lint     # Linter de código
```

---

## 🏗️ Estructura del Proyecto

```
motorcycle-parts-shop/
├── public/
│   └── images/              # Imágenes de productos y assets
├── src/
│   ├── components/          # Componentes React reutilizables
│   │   ├── layout/         # Header, Footer, CookieBanner
│   │   ├── catalog/        # ProductCard, ProductFilters
│   │   ├── cart/           # CartDrawer, WhatsAppButton
│   │   └── common/         # Button, Input, Modal
│   ├── context/            # React Context (CartContext)
│   ├── pages/              # Páginas principales
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Contact.jsx
│   │   └── Legal.jsx
│   ├── utils/              # Utilidades
│   │   ├── analytics.js   # Google Analytics + GTM
│   │   ├── whatsapp.js    # Integración WhatsApp
│   │   └── validation.js  # Validaciones de formularios
│   ├── data/
│   │   └── products.json  # Base de datos de productos
│   ├── hooks/
│   │   └── useCart.js     # Hook del carrito
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🔧 Configuración

### Variables de Entorno

Editar `.env` con tus datos reales:

```env
# Google Analytics & Tag Manager
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX     # ID de Google Analytics 4
VITE_GTM_ID=GTM-XXXXXXX                  # ID de Google Tag Manager

# WhatsApp
VITE_WHATSAPP_NUMBER=5491123456789       # Número con código de país

# Información del Sitio
VITE_SITE_NAME=MotoShop Repuestos
VITE_SITE_URL=https://motoshop-repuestos.com
VITE_CONTACT_EMAIL=info@motoshop-repuestos.com

# Información de la Tienda
VITE_STORE_ADDRESS=Av. Ejemplo 1234, CABA, Argentina
VITE_STORE_PHONE=+54 11 2345-6789
VITE_STORE_HOURS=Lun-Vie 9-19hs | Sáb 9-13hs
```

### Google Analytics 4

1. Crear cuenta en [Google Analytics](https://analytics.google.com/)
2. Crear propiedad GA4
3. Copiar el `Measurement ID` (formato: G-XXXXXXXXXX)
4. Actualizar `VITE_GA_MEASUREMENT_ID` en `.env`

### Google Tag Manager

1. Crear cuenta en [Google Tag Manager](https://tagmanager.google.com/)
2. Crear contenedor
3. Copiar el `Container ID` (formato: GTM-XXXXXXX)
4. Actualizar `VITE_GTM_ID` en `.env`

**Eventos disponibles para GTM:**
- `view_item` - Vista de producto
- `add_to_cart` - Agregar al carrito
- `remove_from_cart` - Remover del carrito
- `view_cart` - Vista del carrito
- `begin_checkout` - Envío a WhatsApp
- `search` - Búsqueda de productos
- `search_no_results` - Búsqueda sin resultados

---

## 📊 Analítica de Datos

### Eventos Trackeados Automáticamente

El sitio trackea automáticamente:

1. **Vistas de productos**
   - Qué productos se ven más
   - Tiempo en página de producto

2. **Acciones del carrito**
   - Productos agregados
   - Productos removidos
   - Abandono del carrito

3. **Búsquedas**
   - Términos más buscados
   - Búsquedas sin resultados (oportunidades de agregar stock)

4. **Filtros**
   - Categorías más filtradas
   - Marcas más populares

5. **Conversión**
   - Pedidos enviados por WhatsApp
   - Tasa de conversión de carrito

### Cómo Analizar los Datos

**En Google Analytics 4:**
1. Ir a `Reports` → `Engagement` → `Events`
2. Ver eventos personalizados: `add_to_cart`, `begin_checkout`, etc.
3. Crear audiencias basadas en comportamiento

**Métricas clave a monitorear:**
- Productos más agregados al carrito
- Tasa de abandono del carrito
- Búsquedas sin resultados (indica productos faltantes)
- Tiempo promedio en página de producto
- Conversión de vistas → carrito → WhatsApp

---

## 🛒 Gestión de Productos

### Agregar Nuevos Productos

Editar `src/data/products.json`:

```json
{
  "id": "prod-013",
  "name": "Nombre del Producto",
  "slug": "nombre-del-producto",
  "category": "transmision",
  "brand": "Honda",
  "price": 25000,
  "originalPrice": 30000,
  "stock": 10,
  "featured": true,
  "images": [
    "https://example.com/image1.jpg"
  ],
  "description": "Descripción del producto...",
  "specifications": {
    "Modelo compatible": "Honda XR 150",
    "Garantía": "6 meses"
  },
  "tags": ["transmisión", "honda"]
}
```

### Campos del Producto

- **id**: Identificador único (formato: prod-XXX)
- **name**: Nombre del producto
- **slug**: URL amigable (sin espacios, minúsculas)
- **category**: ID de categoría (transmision, frenos, etc.)
- **brand**: Marca del producto
- **price**: Precio actual
- **originalPrice**: Precio anterior (opcional, para descuentos)
- **stock**: Cantidad disponible
- **featured**: Destacado en home (true/false)
- **images**: Array de URLs de imágenes
- **description**: Descripción del producto
- **specifications**: Objeto con especificaciones técnicas
- **tags**: Array de palabras clave para búsqueda

---

## 🚀 Deployment (Despliegue)

### Opción 1: Vercel (Recomendada)

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Configurar variables de entorno en Vercel Dashboard
```

### Opción 2: Netlify

```bash
# 1. Build del proyecto
npm run build

# 2. Arrastrar carpeta 'dist' a Netlify Drop
# O usar Netlify CLI:
npm i -g netlify-cli
netlify deploy --prod
```

### Configuración Post-Deploy

1. **Configurar dominio personalizado**
2. **Agregar variables de entorno** en el panel del hosting
3. **Configurar HTTPS** (automático en Vercel/Netlify)
4. **Verificar Google Analytics** está funcionando

---

## 🔐 Seguridad

### Implementaciones de Seguridad

✅ **HTTPS**: Obligatorio para producción  
✅ **XSS Prevention**: Sanitización de inputs con DOMPurify  
✅ **CSRF Protection**: Headers de seguridad configurados  
✅ **Content Security Policy**: Meta tags configurados  
✅ **Validación de formularios**: Server-side y client-side  
✅ **No almacenamiento de datos sensibles**: Todo vía WhatsApp

### Recomendaciones

- Mantener dependencias actualizadas: `npm audit`
- Revisar logs de GTM regularmente
- No compartir archivo `.env` (está en `.gitignore`)

---

## 📱 WhatsApp Integration

### Cómo Funciona

1. Usuario agrega productos al carrito
2. Click en "Enviar pedido por WhatsApp"
3. Se genera mensaje estructurado con:
   - ID único de pedido (MS-timestamp)
   - Listado de productos con cantidades
   - Total del pedido
   - Timestamp del pedido
4. Abre WhatsApp con el mensaje pre-cargado
5. Usuario confirma y envía a la tienda

### Formato del Mensaje

```
🏍️ NUEVO PEDIDO - MOTOSHOP
━━━━━━━━━━━━━━━━━━━━━━

🧾 Pedido: MS-1707945123456
📅 Fecha: 15/02/2026 - 14:30

📦 DETALLE DEL PEDIDO
━━━━━━━━━━━━━━━━━━━━━━

1. Kit de Transmisión Honda XR 150
   • Marca: Honda
   • Cantidad: 2 unidades
   • Precio unit.: $45.000
   • Subtotal: $90.000

💰 TOTAL: $90.000
━━━━━━━━━━━━━━━━━━━━━━

❓ Consultas:
• ¿Tienen stock disponible?
• ¿Cuál es el tiempo de entrega?
• ¿Forma de pago?

¡Gracias! 🙌
```

---

## 🎨 Personalización del Diseño

### Colores (Tailwind Config)

Editar `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#ef4444',  // Color principal
  },
  accent: {
    500: '#fbbf24',  // Color de acento
  }
}
```

### Fuentes

Cambiar en `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
```

---

## 🐛 Troubleshooting

### El carrito no persiste entre sesiones
- Verificar que localStorage esté habilitado en el navegador
- Revisar permisos de cookies

### Analytics no aparece en Google Analytics
- Verificar `VITE_GA_MEASUREMENT_ID` en `.env`
- Esperar 24-48hs para ver datos en GA4
- Usar modo Debug en Chrome DevTools

### WhatsApp no abre
- Verificar formato del número: `54911XXXXXXXX` (sin + ni espacios)
- Probar en dispositivo móvil (mejor experiencia)

---

## 📈 Próximos Pasos (Escalabilidad)

El sitio está preparado para:

1. **Integración con Backend**
   - API REST para productos
   - Base de datos (PostgreSQL/MongoDB)
   - Panel de administración

2. **Pagos Online**
   - MercadoPago
   - Stripe
   - Checkout integrado

3. **Funcionalidades Adicionales**
   - Sistema de usuarios/registro
   - Historial de pedidos
   - Reviews de productos
   - Sistema de descuentos/cupones

---

## 📄 Licencia

Este proyecto fue desarrollado para uso comercial privado.

---

## 🤝 Soporte

Para consultas técnicas:
- Email: dev@motoshop.com
- Documentación completa en `/docs`

---

## ✨ Créditos

- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Analytics**: Google Analytics 4 + GTM
