> Antecedente histórico. Para editar, probar o publicar seguir [la guía vigente](ESTANDAR.md).

# Overview

Última revisión documental: 2026-12-30. Estado: reconstruido desde implementación.

| Campo | Estado observable |
|---|---|
| Tipo | Sitio institucional estático Astro |
| Propósito | Presentar firma, equipo, áreas y contacto de WMD Consultores |
| Usuarios | Visitantes públicos; no existen cuentas |
| Stack | Astro 5, Tailwind y CSS local |
| Datos | Contenido hardcodeado en páginas y assets públicos |
| Rutas | `/`, `/nosotros`, `/equipo`, `/areas`, `/contacto` |

## En 5 minutos

Cada ruta usa `CardShell.astro`, que compone SEO, navegación y una estructura adaptable. `CARD_ROUTES` define orden y enlaces. Los perfiles residen en `src/utils/team.ts`. El formulario de demostración solo valida localmente.
