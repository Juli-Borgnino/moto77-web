import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const Legal = () => {
  const { page } = useParams();
  
  const pages = {
    privacidad: {
      title: 'Política de Privacidad',
      content: (
        <>
          <p className="mb-4">Última actualización: Febrero 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Información que Recopilamos</h2>
          <p className="mb-4">En MotoShop, recopilamos únicamente la información necesaria para procesar tus pedidos y mejorar nuestro servicio:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Datos de contacto proporcionados voluntariamente (nombre, email, teléfono)</li>
            <li>Información del carrito de compras almacenada localmente en tu navegador</li>
            <li>Datos analíticos anónimos de navegación (Google Analytics)</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">2. Uso de la Información</h2>
          <p className="mb-4">Utilizamos tu información para:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Procesar y gestionar tus pedidos</li>
            <li>Comunicarnos contigo sobre consultas y pedidos</li>
            <li>Mejorar nuestro sitio web y servicios</li>
            <li>Analizar tendencias y comportamiento de usuarios (de forma anónima)</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">3. Compartir Información</h2>
          <p className="mb-4">No vendemos, alquilamos ni compartimos tu información personal con terceros, excepto:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Cuando es necesario para procesar tu pedido (ej: WhatsApp para comunicación)</li>
            <li>Cuando lo requiera la ley</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">4. Seguridad</h2>
          <p className="mb-4">Implementamos medidas de seguridad para proteger tu información personal:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Conexión HTTPS segura</li>
            <li>No almacenamos datos de pago (todas las transacciones se realizan vía WhatsApp)</li>
            <li>Almacenamiento local encriptado en tu navegador</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">5. Tus Derechos</h2>
          <p className="mb-4">Tenés derecho a:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Acceder a tus datos personales</li>
            <li>Rectificar información incorrecta</li>
            <li>Solicitar la eliminación de tus datos</li>
            <li>Oponerte al procesamiento de tus datos</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">6. Contacto</h2>
          <p className="mb-4">Para ejercer tus derechos o consultas sobre privacidad, contactanos en:</p>
          <p className="mb-4">{import.meta.env.VITE_CONTACT_EMAIL || 'info@motoshop.com'}</p>
        </>
      )
    },
    cookies: {
      title: 'Política de Cookies',
      content: (
        <>
          <p className="mb-4">Última actualización: Febrero 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-4">1. ¿Qué son las cookies?</h2>
          <p className="mb-4">Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitás nuestro sitio web. Nos ayudan a mejorar tu experiencia de navegación.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">2. Cookies que Utilizamos</h2>
          
          <h3 className="text-xl font-semibold mt-6 mb-3">Cookies Esenciales</h3>
          <p className="mb-4">Necesarias para el funcionamiento del sitio:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>motoshop_cart</strong>: Almacena los productos de tu carrito</li>
            <li><strong>motoshop_cookie_consent</strong>: Registra tu preferencia de cookies</li>
          </ul>
          
          <h3 className="text-xl font-semibold mt-6 mb-3">Cookies Analíticas (Opcionales)</h3>
          <p className="mb-4">Nos ayudan a entender cómo usás nuestro sitio:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Google Analytics (_ga, _gid)</strong>: Análisis de tráfico y comportamiento</li>
            <li><strong>Google Tag Manager</strong>: Gestión de etiquetas de seguimiento</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">3. Gestión de Cookies</h2>
          <p className="mb-4">Podés gestionar o eliminar las cookies en cualquier momento:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>A través de las preferencias en el banner de cookies del sitio</li>
            <li>Configurando tu navegador para bloquear cookies</li>
            <li>Eliminando las cookies almacenadas en tu dispositivo</li>
          </ul>
          
          <p className="mb-4"><strong>Nota:</strong> Bloquear las cookies esenciales puede afectar la funcionalidad del sitio (ej: no se guardará tu carrito).</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">4. Cookies de Terceros</h2>
          <p className="mb-4">Utilizamos servicios de terceros que pueden establecer sus propias cookies:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Google Analytics</strong>: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Política de privacidad de Google</a></li>
            <li><strong>Google Tag Manager</strong>: Gestión de etiquetas analíticas</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">5. Duración de las Cookies</h2>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Cookies de sesión</strong>: Se eliminan al cerrar el navegador</li>
            <li><strong>Cookies persistentes</strong>: Permanecen hasta 2 años o hasta que las elimines</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">6. Cambios en esta Política</h2>
          <p className="mb-4">Podemos actualizar esta política ocasionalmente. Te notificaremos de cambios significativos mediante el banner de cookies.</p>
        </>
      )
    }
  };
  
  const currentPage = pages[page];
  
  if (!currentPage) {
    return <Navigate to="/" />;
  }
  
  return (
    <>
      <Helmet>
        <title>{currentPage.title} - MotoShop</title>
      </Helmet>
      
      <div className="bg-secondary-50 min-h-screen py-16">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-secondary-200">
            <h1 className="text-4xl font-bold text-secondary-900 mb-8">
              {currentPage.title}
            </h1>
            <div className="prose prose-lg max-w-none text-secondary-700">
              {currentPage.content}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Legal;
