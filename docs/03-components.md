# Componentes

Última revisión documental: 2026-09-14.

| Componente | Ubicación | Responsabilidad | Observación |
|---|---|---|---|
| CardShell | `src/layouts/CardShell.astro` | Layout, SEO, header, footer y scripts | Alto impacto visual en todas las rutas. |
| CardNavigation | `src/components/CardNavigation.astro` | Flechas, dots, teclado y swipe | Depende del orden central. |
| SEO | `src/components/SEO.astro` | Metas y JSON-LD LegalService | URL por defecto debe revisarse antes de cambiar dominio. |
| Rutas | `src/pages/` | Contenido institucional | Textos hardcodeados. |
| Registro | `src/utils/cards.ts` | Orden y brochure | Fuente única de navegación. |
