# Edición del sitio WMD

La aplicación y los comandos npm se encuentran en la raíz. Consulte el [README](README.md) para ejecutar el proyecto.

| Página | Fuente |
| --- | --- |
| Inicio | `src/pages/index.astro` |
| La firma | `src/pages/nosotros.astro` |
| Equipo | `src/pages/equipo/index.astro` y perfiles en `src/utils/team.ts` |
| Áreas | `src/pages/areas/index.astro` |
| Contacto | `src/pages/contacto.astro` y correos desde los perfiles |

Para añadir una página use `CardShell` y registre el enlace en `CARD_ROUTES` de `src/utils/cards.ts`. El mismo archivo define `BROCHURE_URL`. La cabecera está en `CardNavigation.astro` y el pie en `CardShell.astro`.

Los estilos y las fuentes locales Museo Sans se configuran en `src/styles/base.css`. El logo transparente es `public/images/logo-verde.png`. El favicon vectorial de `public/favicon.svg` cambia de color según el tema del navegador. Las imágenes WebP se sirven directamente. Conserve los originales cuando las actualice.

Tras el build, revise las cinco rutas en escritorio y móvil, la navegación con teclado, las seis áreas y las tres trayectorias. Compruebe que la demostración de contacto valida sin transmitir datos y que el folleto se descarga.

El crédito «Desarrollado por AVX» en `CardShell.astro` identifica las visitas a avx.cl con fuente `wmd_consultores`, medio `referral`, campaña `sitio_institucional` y contenido `footer`.
