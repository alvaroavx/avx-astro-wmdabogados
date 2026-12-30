> Documento anterior a la modernización. Para versión, contenido, contacto, seguridad y pruebas consultar [la guía vigente](ESTANDAR.md).

# Seguridad

Última revisión documental: 2026-12-30. Alcance: revisión estática.

| ID | Nivel | Evidencia | Recomendación |
|---|---|---|---|
| SEC-01 | Informativo | La demostración local advierte que no envía mensajes. | Mantener el aviso mientras no exista backend. |
| SEC-02 | Bajo | Fuentes y estilos locales. CSP y hosting sin versionar. | Verificar cabeceras en despliegue. |
| SEC-03 | Informativo | PDFs, imágenes y fuentes bajo `public/` son accesibles públicamente. | Revisar que solo contengan material destinado a publicación. |

No se encontraron secretos, auth, almacenamiento ni manejo de datos personales en servidor. TLS, cabeceras, logs, hosting y retención no son verificables desde este repositorio.
