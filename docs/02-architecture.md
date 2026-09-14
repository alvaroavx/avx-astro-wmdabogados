# Arquitectura

Última revisión documental: 2026-09-14. Estado: reconstruido desde código.

```mermaid
flowchart LR
  V[Visitante] --> P[Páginas Astro]
  P --> S[CardShell]
  S --> N[CardNavigation y SEO]
  P --> R[CARD_ROUTES]
  P --> A[Assets públicos, PDFs y fuentes]
```

Astro construye archivos estáticos. `CardShell` contiene el layout y JavaScript inline para tabs y autoajuste de texto. El componente de navegación calcula anterior/siguiente desde `CARD_ROUTES`. No hay servidor de aplicación, API ni estado compartido.
