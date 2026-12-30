# AGENTS.md

## Propósito

Sitio institucional Astro de WMD Consultores con cinco rutas públicas. Lee `README.md`, `docs/README.md`, `docs/02-architecture.md` y `docs/09-security.md` antes de modificarlo.

## Mapa

- `src/pages/`: contenido por ruta.
- `src/layouts/CardShell.astro`: estructura adaptable, SEO y pie de página.
- `src/components/CardNavigation.astro`: navegación principal.
- `src/utils/cards.ts`: orden de rutas y brochure.
- `src/utils/team.ts`: perfiles y correos del equipo.
- `public/`: imágenes, fuentes y PDFs servidos públicamente.

## Invariantes

- Toda ruta nueva debe tener página y entrada correspondiente en `CARD_ROUTES`.
- El formulario actual solo valida en cliente; no afirmes ni implementes envío real sin contrato de backend.
- No introduzcas secretos ni datos de contacto adicionales en scripts cliente.
- Ejecuta `npm run build` desde la raíz y actualiza la documentación afectada.
