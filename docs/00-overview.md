# Overview

Última revisión documental: 2026-09-14. Estado: reconstruido desde implementación.

| Campo | Estado observable |
|---|---|
| Tipo | Sitio institucional estático Astro |
| Propósito | Presentar firma, equipo, áreas y contacto de WMD Consultores |
| Usuarios | Visitantes públicos; no existen cuentas |
| Stack | Astro 5, Tailwind y Bootstrap CDN solo para vista móvil |
| Datos | Contenido hardcodeado en páginas y assets públicos |
| Rutas | `/`, `/nosotros`, `/equipo`, `/areas`, `/contacto` |

## En 5 minutos

Cada ruta usa `CardShell.astro`, que compone SEO, navegación y shells diferenciados de escritorio/móvil. `CARD_ROUTES` define orden y enlaces. Los textos se mantienen en las páginas. El formulario de contacto es una simulación local: valida campos, espera 500 ms y muestra éxito sin enviar correo ni persistir datos.
