# 📚 Guía de Deployment - MotoShop

## 🎯 Pre-requisitos

Antes de desplegar, asegúrate de tener:

✅ Cuenta en Vercel o Netlify  
✅ Repositorio Git (GitHub, GitLab o Bitbucket)  
✅ Google Analytics 4 configurado  
✅ Google Tag Manager configurado  
✅ Número de WhatsApp Business listo  

---

## 🚀 Opción 1: Deployment en Vercel (Recomendado)

### Paso 1: Preparar el Proyecto

```bash
# 1. Crear repositorio Git
git init
git add .
git commit -m "Initial commit"

# 2. Subir a GitHub
git remote add origin https://github.com/tu-usuario/motoshop.git
git push -u origin main
```

### Paso 2: Conectar con Vercel

1. Ir a [vercel.com](https://vercel.com)
2. Crear cuenta o hacer login
3. Click en "New Project"
4. Importar repositorio de GitHub
5. Vercel detectará automáticamente que es un proyecto Vite

### Paso 3: Configurar Variables de Entorno

En Vercel Dashboard → Settings → Environment Variables, agregar:

```
VITE_GA_MEASUREMENT_ID = G-TU-MEASUREMENT-ID
VITE_GTM_ID = GTM-TU-GTM-ID
VITE_WHATSAPP_NUMBER = 5491123456789
VITE_SITE_NAME = MotoShop Repuestos
VITE_SITE_URL = https://tu-dominio.vercel.app
VITE_CONTACT_EMAIL = info@motoshop.com
VITE_STORE_ADDRESS = Av. Ejemplo 1234, CABA, Argentina
VITE_STORE_PHONE = +54 11 2345-6789
VITE_STORE_HOURS = Lun-Vie 9-19hs | Sáb 9-13hs
```

### Paso 4: Deploy

1. Click en "Deploy"
2. Esperar 1-2 minutos
3. ¡Listo! Tu sitio está en `https://tu-proyecto.vercel.app`

### Paso 5: Dominio Personalizado (Opcional)

1. En Vercel Dashboard → Settings → Domains
2. Agregar tu dominio (ej: `motoshop-repuestos.com`)
3. Configurar DNS según indicaciones de Vercel
4. Esperar propagación DNS (5-48hs)

---

## 🌐 Opción 2: Deployment en Netlify

### Método A: Drag & Drop (Más Fácil)

```bash
# 1. Build del proyecto
npm run build

# 2. Ir a Netlify.com
# 3. Arrastrar carpeta 'dist' a Netlify Drop
# 4. Configurar variables de entorno en Site Settings
```

### Método B: Git Integration

```bash
# 1. Conectar repositorio Git en Netlify
# 2. Build command: npm run build
# 3. Publish directory: dist
# 4. Agregar variables de entorno
```

### Configurar Variables de Entorno en Netlify

Site Settings → Build & Deploy → Environment → Edit variables

```
VITE_GA_MEASUREMENT_ID = G-TU-MEASUREMENT-ID
VITE_GTM_ID = GTM-TU-GTM-ID
VITE_WHATSAPP_NUMBER = 5491123456789
# ... resto de variables
```

---

## 📊 Configuración Post-Deployment

### 1. Verificar Google Analytics

```bash
# En Chrome DevTools:
# 1. Abrir el sitio desplegado
# 2. F12 → Console
# 3. Buscar: "Analytics inicializado"
# 4. Verificar en GA4 Dashboard (Real-time)
```

### 2. Verificar Google Tag Manager

1. Ir a [tagmanager.google.com](https://tagmanager.google.com)
2. Preview Mode
3. Conectar con tu sitio
4. Verificar eventos: `add_to_cart`, `begin_checkout`, etc.

### 3. Testear WhatsApp

1. Agregar producto al carrito
2. Click en "Enviar pedido por WhatsApp"
3. Verificar que abre WhatsApp con mensaje correcto

### 4. Testear en Móviles

**Herramientas recomendadas:**
- BrowserStack
- LambdaTest
- Dispositivos reales (iOS + Android)

---

## 🔒 Seguridad Post-Deploy

### Headers de Seguridad (Vercel)

Crear `vercel.json` en la raíz:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

### Headers de Seguridad (Netlify)

Crear `netlify.toml` en la raíz:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

## 📈 Monitoreo Post-Deploy

### Métricas a Monitorear (Primera Semana)

1. **Performance**
   - Google PageSpeed Insights
   - Core Web Vitals
   - Tiempo de carga

2. **Analytics**
   - Usuarios activos
   - Páginas más visitadas
   - Tasa de rebote

3. **Conversión**
   - Productos agregados al carrito
   - Pedidos enviados por WhatsApp
   - Tasa de conversión

### Herramientas Recomendadas

- [Google Search Console](https://search.google.com/search-console)
- [Google Analytics 4](https://analytics.google.com/)
- [Vercel Analytics](https://vercel.com/analytics) (si usas Vercel)

---

## 🐛 Solución de Problemas Comunes

### Build falla en Vercel/Netlify

```bash
# Error: Module not found
# Solución: Verificar que todas las dependencias estén en package.json

npm install
npm run build

# Si build funciona localmente, subir cambios:
git add .
git commit -m "Fix dependencies"
git push
```

### Variables de entorno no funcionan

```bash
# Verificar que comienzan con VITE_
# Incorrecto: GA_MEASUREMENT_ID
# Correcto: VITE_GA_MEASUREMENT_ID

# Re-deploy después de cambiar variables
```

### Analytics no muestra datos

```bash
# 1. Verificar ID en .env
# 2. Abrir Chrome DevTools → Network
# 3. Filtrar por "google-analytics"
# 4. Verificar requests a GA
# 5. Esperar 24-48hs para datos en dashboard
```

---

## 🔄 Actualización del Sitio

### Deploy de Cambios

```bash
# 1. Hacer cambios en el código
# 2. Commit
git add .
git commit -m "Descripción de cambios"

# 3. Push
git push

# Vercel/Netlify auto-deploy automáticamente
```

### Rollback (Volver a Versión Anterior)

**En Vercel:**
1. Deployments → Ver historial
2. Click en deployment anterior
3. Promote to Production

**En Netlify:**
1. Deploys → Ver historial
2. Click en deploy anterior
3. Publish deploy

---

## 📊 Optimización Continua

### SEO

```bash
# 1. Generar sitemap.xml
# 2. Subir a Google Search Console
# 3. Verificar indexación
# 4. Monitorear keywords
```

### Performance

```bash
# Herramientas de análisis:
# - PageSpeed Insights
# - Lighthouse (Chrome DevTools)
# - WebPageTest

# Optimizaciones recomendadas:
# - Comprimir imágenes
# - Lazy loading
# - Code splitting
```

---

## 🎉 Checklist Final Pre-Launch

- [ ] Build funciona sin errores
- [ ] Todas las variables de entorno configuradas
- [ ] Google Analytics trackeando correctamente
- [ ] Google Tag Manager configurado
- [ ] WhatsApp abre correctamente
- [ ] Carrito persiste entre sesiones
- [ ] Formulario de contacto funcional
- [ ] Diseño responsive en todos los dispositivos
- [ ] Headers de seguridad configurados
- [ ] Dominio personalizado configurado (si aplica)
- [ ] Favicon y meta tags configurados
- [ ] Política de privacidad y cookies publicadas
- [ ] Testeo en navegadores principales (Chrome, Firefox, Safari)
- [ ] Performance Lighthouse > 90

---

## 📞 Soporte Técnico

Si tenés problemas durante el deployment:

1. Revisar logs en Vercel/Netlify
2. Verificar variables de entorno
3. Probar build localmente
4. Contactar soporte del hosting

---

**¡Tu sitio está listo para el mundo! 🚀**
