# Guía para agentes IA

Última revisión documental: 2026-12-30.

Antes de modificar: lee `README.md`, `AGENTS.md`, [arquitectura](02-architecture.md), [seguridad](09-security.md) y [convenciones](16-conventions.md). Verifica código afectado antes de confiar en estos documentos.

| Necesidad | Ubicación |
|---|---|
| Añadir/reordenar página | `src/pages/` + `src/utils/cards.ts` |
| Layout global | `src/layouts/CardShell.astro` |
| Navegación accesible | `src/components/CardNavigation.astro` |
| SEO | `src/components/SEO.astro` |
| Contacto | `src/pages/contacto.astro` |
| Assets públicos | `public/` |

Invariantes: no declarar envío de correo si no hay endpoint; actualizar `CARD_ROUTES` junto con cada ruta; probar escritorio y móvil. No expongas secretos ni archivos no destinados a publicación.
