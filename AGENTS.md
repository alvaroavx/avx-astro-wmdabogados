# AGENTS.md

## Propósito

Sitio institucional Astro de WMD Consultores con cinco rutas públicas y presentación de tarjetas. Lee `README.md`, `docs/README.md`, `docs/02-architecture.md` y `docs/09-security.md` antes de modificarlo.

## Mapa

- `wmdabogados-site/src/pages/`: contenido por ruta.
- `src/layouts/CardShell.astro`: shell desktop/móvil y scripts de tabs/autoajuste.
- `src/components/CardNavigation.astro`: navegación, teclado y swipe.
- `src/utils/cards.ts`: orden de rutas y brochure.
- `public/`: imágenes, fuentes y PDFs servidos públicamente.

## Invariantes

- Toda tarjeta nueva debe tener página y entrada correspondiente en `CARD_ROUTES`.
- El formulario actual valida y simula éxito en cliente; no afirmes ni implementes envío real sin contrato de backend.
- No introduzcas secretos ni datos de contacto adicionales en scripts cliente.
- Ejecuta `npm run build` desde `wmdabogados-site/` y actualiza la documentación afectada.
