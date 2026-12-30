# Componentes

Última revisión documental: 2026-12-30.

| Componente | Ubicación | Responsabilidad | Observación |
|---|---|---|---|
| CardShell | `src/layouts/CardShell.astro` | Layout, SEO, cabecera y pie | Alto impacto visual en todas las rutas. |
| CardNavigation | `src/components/CardNavigation.astro` | Enlaces y ruta activa | Depende del orden central. |
| SEO | `src/components/SEO.astro` | Metas y JSON-LD LegalService | URL por defecto debe revisarse antes de cambiar dominio. |
| Rutas | `src/pages/` | Contenido institucional | Perfiles en `src/utils/team.ts`. |
| Registro | `src/utils/cards.ts` | Orden y brochure | Fuente única de navegación. |
