# AGENTS.md

> Reglas comunes de la torre de control: `~/Code/AVX/AGENTS.md` (se aplican además de este archivo; ante conflicto manda la regla específica de este repo).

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

- Toda ruta comercial nueva debe tener página y entrada correspondiente en `CARD_ROUTES`.
- Respetar el contrato de worker/index.mjs. Nunca afirmar entrega sin evidencia del buzón.
- No introduzcas secretos ni datos de contacto adicionales en scripts cliente.
- Ejecuta `npm run build` desde la raíz y actualiza la documentación afectada.

## AVX Astro Standard 1.0

Leer [operación vigente](docs/ESTANDAR.md) antes de editar. Preservar el diseño y los cambios locales. Ejecutar npm run verify y revisar el diff. No desplegar sin autorización.
