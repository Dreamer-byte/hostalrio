# Hostal y Restaurante El Río

Landing en español (`/`) e inglés (`/en/`). El botón principal abre la cuenta comercial del hostal en WhatsApp. El formulario prepara una consulta con habitación, fechas y huéspedes. No registra datos en un servidor, cobra ni confirma el apartado por su cuenta.

## Desarrollo

Con Node.js 20.19+ o 22.12+, ejecuta `npm ci` y `npm run dev`. Para comprobar los tipos, usa `npx tsc --noEmit`.

## Publicación

1. Define `SITE_URL` en el entorno de compilación con el origen HTTPS definitivo, sin subcarpetas. En Netlify se admite `URL` y en Vercel, `VERCEL_PROJECT_PRODUCTION_URL`.
2. Usa `npm run build && node scripts/prerender.mjs` como comando de compilación. El segundo paso convierte las dos versiones de React en páginas HTML indexables, con sus propios metadatos y datos estructurados.
3. Publica el directorio `dist` en la raíz del dominio. `npm run preview` permite revisar el resultado localmente.
4. Comprueba las dos rutas y comparte `sitemap.xml` en Google Search Console. Sin un dominio configurado, la compilación local resuelve los enlaces contra el origen del navegador y no genera el mapa del sitio.

## Datos y fotos

- `src/hotel.ts` contiene contacto, tipos de habitación, precios en NIO y USD, opiniones y preguntas. Las tarifas base son orientativas, antes de impuestos. Proceden de la consulta de Google Travel del 13 al 14 de diciembre de 2026. El dormitorio se expresa por cama. Confirma los precios directos y las condiciones con el hostal antes de publicar.
- La [ficha de Google Travel](https://www.google.com/travel/hotels/entity/CgoIwqT1koWG9vMhEAE) y el [perfil del hostal](https://www.facebook.com/hostalyrestauranteelrio/) son las fuentes de contacto y ubicación. El recuento y la valoración de Google son una captura, no una API en vivo. Los testimonios son extractos traducidos.
- Las fotos de habitaciones, piscina y galería son las publicadas en la ficha y sus opciones de alojamiento. Confirma la autorización para reutilizarlas. Las escenas de portada, desayuno y ciudad y el fondo vegetal son ilustraciones generadas. Las versiones optimizadas están en `public/images/`.
- `src/Seo.tsx` genera los metadatos y JSON-LD. Cuando cambies imágenes o texto, vuelve a generar los dos HTML. Las fuentes se alojan en `public/fonts/` con sus licencias OFL.