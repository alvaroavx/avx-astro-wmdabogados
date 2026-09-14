# Convenciones

Última revisión documental: 2026-09-14.

- Las rutas Astro viven en `src/pages/`; navegación en `CARD_ROUTES` debe mantenerse sincronizada.
- Todas las páginas usan `CardShell` y proporcionan título/descripción contextual.
- Fonts, PDFs e imágenes publicados viven en `public/` y quedan expuestos por URL.
- El proyecto combina utilidades Tailwind con Bootstrap de móvil; mantenga el comportamiento de ambos shells al cambiar estilos.

Antes de añadir una ruta, actualice página, `CARD_ROUTES`, navegación y documentación.
