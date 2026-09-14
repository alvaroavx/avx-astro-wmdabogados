# WMD Consultores — sitio Astro

## Guía humana

### Qué es, para qué sirve y quiénes lo usan

Este es el repositorio del sitio institucional de **WMD Consultores**. Sirve para presentar la organización, su equipo, áreas de práctica y canales de contacto desde una experiencia web estática. Está pensado para visitantes que buscan información institucional y para el equipo que mantiene los contenidos; no hay cuentas, panel administrativo ni gestión de casos en el repositorio.

### Qué contiene y cómo trabaja

El sitio real vive en `wmdabogados-site/` e incluye Astro, componentes de tarjetas y navegación, estilos Tailwind, páginas institucionales y activos públicos como el folleto. Astro genera páginas estáticas para inicio, nosotros, equipo, áreas y contacto. El formulario de contacto actualmente valida en el navegador y muestra una respuesta simulada: no hay backend, API, persistencia, autenticación ni envío real de datos.

### Funcionalidades y tareas que resuelve

- Presentar el mensaje institucional y la navegación de WMD Consultores.
- Mostrar información de nosotros, equipo y áreas de práctica.
- Entregar materiales públicos disponibles, incluido el folleto.
- Guiar al visitante hacia contacto con una interfaz de formulario demostrativa.
- Generar un artefacto estático listo para alojarse tras ejecutar el build.

### Trazabilidad humana

- **Solicitante:** el repositorio identifica a WMD Consultores como destinatario, pero no guarda una solicitud ni una persona solicitante verificable.
- **Desarrollo:** el sitio atribuye su desarrollo a **AVX** en su contenido público; el primer commit disponible fue creado por **Alvaro Vargas Quezada**. Ninguna de esas evidencias permite adjudicar todos los aportes a una sola persona.
- **Cuándo:** el primer registro Git disponible es del **6 de septiembre de 2025**. Es el inicio observable del repositorio, no una confirmación de la fecha de diseño o publicación del sitio.

### Qué puede mejorar y oportunidades

La oportunidad más importante es convertir el contacto en un flujo real y seguro: definir receptor, tratamiento de datos personales, validación servidor, antispam, confirmación y monitoreo. También faltan pruebas, CI, especificación de hosting/TLS/CSP, analítica y criterios de accesibilidad/contenido editorial. La documentación técnica y los límites de riesgo están en [docs/README.md](docs/README.md), especialmente [seguridad](docs/09-security.md), [riesgos](docs/18-risks.md) y [desarrollo](docs/11-development.md).

## Comandos

Ejecute los comandos desde `wmdabogados-site/`:

| Comando | Acción |
| --- | --- |
| `npm install` | Instala dependencias del sitio. |
| `npm run dev` | Inicia el entorno local de Astro. |
| `npm run build` | Genera el sitio estático en `dist/`. |
| `npm run preview` | Previsualiza el build generado. |

## Documentación IA First

La guía técnica para agentes está en [docs/README.md](docs/README.md). Úsela para arquitectura, rutas, límites del formulario y cambios seguros; el README operativo específico está en [wmdabogados-site/README.md](wmdabogados-site/README.md).
