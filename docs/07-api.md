# Interfaces

Última revisión documental: 2026-09-14. Estado: no hay API propia.

Las rutas públicas son páginas estáticas: `GET /`, `/nosotros`, `/equipo`, `/areas` y `/contacto`. No existen endpoints de formulario, autenticación, webhook ni OpenAPI. El formulario intercepta el submit en JavaScript y no hace `fetch` ni POST.
