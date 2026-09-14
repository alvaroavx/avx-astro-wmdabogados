# Seguridad

Última revisión documental: 2026-09-14. Alcance: revisión estática.

| ID | Nivel | Evidencia | Recomendación |
|---|---|---|---|
| SEC-01 | Medio | Contacto muestra éxito sin transmisión de datos en `contacto.astro`; puede inducir a error operativo. | Etiquetar claramente el canal o implementar backend seguro con consentimiento y antiabuso. |
| SEC-02 | Bajo | Bootstrap móvil se carga desde CDN; CSP y hosting no están versionados. | Definir CSP e integridad/política de terceros en despliegue. |
| SEC-03 | Informativo | PDFs, imágenes y fuentes bajo `public/` son accesibles públicamente. | Revisar que solo contengan material destinado a publicación. |

No se encontraron secretos, auth, almacenamiento ni manejo de datos personales en servidor. TLS, cabeceras, logs, hosting y retención no son verificables desde este repositorio.
