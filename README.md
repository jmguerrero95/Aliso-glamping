# ALISO — Refugio de Bosque & Hotel Boutique (Marca Blanca)

Sitio web estático de portafolio para glamping y hotel boutique de lujo, construido en **HTML5 semántico, CSS3 modular y JavaScript nativo (ES6)** sin pasos de compilación ni dependencias de servidor. Listo para subir directamente a cualquier hosting compartido (Hostinger, cPanel, Apache, Nginx, Netlify o GitHub Pages).

## Estructura del proyecto

- `index.html` — Estructura semántica, SEO, Open Graph y JSON-LD (`Resort`).
- `assets/favicon.svg` — Favicon vectorial con el monograma de la marca.
- `assets/logo-aliso.svg` — Logotipo principal en formato SVG.
- `css/tokens.css` — Paleta editorial, tipografías y variables de diseño.
- `css/base.css` — Reset, botones, header adaptativo y menú móvil.
- `css/sections.css` — Estilos de todas las secciones y diseño responsive.
- `css/modals.css` — Motor de reservas, calendario, drawer de refugios, lightbox, clima e impresión.
- `js/brand-config.js` — **Archivo único de marca blanca** (nombre, contacto, coordenadas, tasas de cambio, IVA, anticipo y códigos promocionales).
- `js/data.js` — Refugios, experiencias, mapa topográfico, timeline de 24 h, carta gastronómica, galería, reseñas, preguntas frecuentes y guía de clima.
- `js/i18n.js` — Diccionario completo en español e inglés (`ES / EN`).
- `js/booking.js` — Motor de reservas interactivo multi-paso.
- `js/app.js` — Controlador general de interfaz.
- `.htaccess` — Compresión GZIP, caché y cabeceras de seguridad para Apache.

## Personalización rápida (Marca Blanca)

1. Edite `js/brand-config.js` para cambiar nombre de marca, ubicación, teléfono, correo, número de WhatsApp, moneda por defecto, porcentaje de IVA y porcentaje de anticipo.
2. Reemplace los textos, precios y URLs fotográficas dentro de `js/data.js`.
3. Si desea cambiar el monograma, sustituya `assets/favicon.svg`, `assets/logo-aliso.svg` y el icono SVG en línea del header/footer en `index.html`.
4. Todas las rutas son relativas, por lo que funciona tanto en el dominio raíz (`midominio.com/`) como en un subdirectorio (`portafolio.com/aliso/`).

## Códigos promocionales de demostración

Dentro del motor de reservas puede probar:
- `ALISO10` — 10% de descuento por reserva directa.
- `PORTAFOLIO15` — 15% de descuento de demostración.

## Despliegue en hosting normal

Suba todo el contenido de la carpeta (incluyendo `.htaccess`) al directorio `public_html` de su servidor mediante FTP o el Administrador de Archivos de cPanel/Hostinger. No requiere Node.js, PHP ni base de datos.

## Licencias de fotografía

Las imágenes cargan desde [Unsplash](https://unsplash.com/license) (uso comercial y de portafolio libre de derechos, sin imágenes de pago `plus.unsplash.com`).
