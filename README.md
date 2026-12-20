# Hostal El Río

Landing en español (`/`) e inglés (`/en/`). El botón principal abre la cuenta comercial del hostal en WhatsApp. El formulario prepara una consulta con habitación, fechas y huéspedes. No registra datos en un servidor, cobra ni confirma el apartado por su cuenta.

## Desarrollo

Con Node.js 20.19+ o 22.12+, ejecuta `npm ci` y `npm run dev`. Usa `npm run typecheck` para comprobar los tipos.

Antes de integrar cambios, ejecuta `npm run typecheck`, `npm test`, `npm run build` y `npm run verify:build`. La compilación escribe rutas estáticas `/` y `/en/`; `verify:build` comprueba sus metadatos, enlaces, sitemap cuando hay dominio, página 404 y exclusión de originales F09.

## Publicación

1. Define `SITE_URL` en el entorno de compilación con el origen HTTPS definitivo, sin subcarpetas. En Netlify se admite `URL`; Vercel proporciona `VERCEL_PROJECT_PRODUCTION_URL`. El resultado queda indexable solo en Vercel Production o si `INDEXABLE_BUILD=true` se usa en una compilación de producción autorizada.
2. Usa `npm run build` como comando de compilación. Este genera las páginas HTML en español e inglés, con sus propios metadatos y datos estructurados.
3. Publica el directorio `dist` en la raíz del dominio. `npm run preview` permite revisar el resultado localmente.
4. Comprueba las dos rutas y comparte `sitemap.xml` en Google Search Console. Sin un dominio configurado, la compilación local resuelve los enlaces contra el origen del navegador y no genera el mapa del sitio.

## Datos y fotos

- `src/hotel.ts` contiene el contacto y las tres categorías de habitación. Las tarifas, capacidades y atributos no confirmados se han quitado de la interfaz. Revisa [content-sources.md](docs/content-sources.md) antes de volver a publicar información pendiente.
- Las fotos recibidas del cliente se inventarían en [photo-inventory.md](docs/photo-inventory.md). Confirma autorización de publicación para estas imágenes y cualquier recurso de V1 antes de producción.
- Los archivos originales del banco F09 se excluyen de `dist/`; sus derivados WebP usados por el sitio se conservan en `public/images/`. Revisa `docs/photo-inventory.md` y confirma permisos antes de producción.
- `src/Seo.tsx` genera los metadatos y JSON-LD. Cuando cambies imágenes o texto, vuelve a generar los dos HTML. Las fuentes se alojan en `public/fonts/` con sus licencias OFL.

## Revisión de entrega

La suite de pruebas cubre el formulario de consulta y los casos de límite del carrusel. Para inspección visual, revisa `/` y `/en/` en anchos de 320, 390 y 1366 px, prueba la navegación con teclado, el diálogo de galería, el selector de fechas y las preferencias de movimiento reducido. La publicación sigue pendiente de confirmar derechos de las imágenes y datos pendientes indicados en `docs/`.

Consulta [verification.md](docs/verification.md) para los comandos ejecutados y los límites de verificación de esta entrega.
