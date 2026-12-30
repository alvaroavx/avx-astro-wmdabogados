> Documento anterior a la modernización. Para versión, contenido, contacto, seguridad y pruebas consultar [la guía vigente](ESTANDAR.md).

# Arquitectura

Última revisión documental: 2026-12-30. Estado: reconstruido desde código.

```mermaid
flowchart LR
  V[Visitante] --> P[Páginas Astro]
  P --> S[CardShell]
  S --> N[CardNavigation y SEO]
  P --> R[CARD_ROUTES]
  P --> A[Assets públicos, PDFs y fuentes]
```

Astro genera cinco páginas estáticas con un único layout adaptable. CardNavigation recorre CARD_ROUTES y marca la ruta activa. Áreas y Equipo usan elementos nativos details y summary. Equipo y Contacto leen los perfiles desde src/utils/team.ts durante la generación. Solo la demostración de contacto necesita JavaScript. No hay servidor de aplicación ni API.
