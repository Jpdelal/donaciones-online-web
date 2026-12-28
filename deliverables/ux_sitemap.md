# Arquitectura UX y Mapa del Sitio: DonacionesOnline.org

Talla: S (100% estático en Astro 5, Sin CMS)
Dominio de producción: `https://www.donacionesonline.org/`

## 1. Mapa de URLs (100% con barra final `/`)

| Ruta | Propósito | Indexación | Título SEO (<= 60) |
| :--- | :--- | :--- | :--- |
| `/` | Portada principal: propuesta, transparencia, explorador de causas, simulador de impacto, proceso, FAQ y formulario dual | `index, follow` | `DonacionesOnline.org | Causas verificadas en Ecuador` (54 chars) |
| `/privacidad/` | Política de privacidad y protección de datos (LOPDP Ecuador) | `index, follow` | `Política de privacidad y LOPDP | DonacionesOnline.org` (53 chars) |
| `/gracias/` | Confirmación de envío de solicitud o nominación | `noindex, follow` | `Solicitud recibida | DonacionesOnline.org` (41 chars) |
| `/sitemap.xml` | Mapa XML generado automáticamente desde Astro | Automático | 2 URLs indexables con barra final `/` |
| `/robots.txt` | Reglas de rastreo y enlace al sitemap | Público | Sitemap oficial de producción |
| `/llms.txt` | Guía estructurada en UTF-8 para asistentes de IA y buscadores (AEO) | Público | Resumen verificado de misión, áreas y contacto |

## 2. Arquitectura de secciones en portada (`/`)

1. **Barra de navegación fija limpia**: isotipo + marca `DonacionesOnline.org`, 4 anclas (`Causas`, `Cómo verificamos`, `Simulador`, `Preguntas`) y botón `Quiero apoyar`.
2. **Hero editorial + recorrido de verificación ligado al scroll**: titular claro en 3 segundos, fotografía documental principal con `fetchpriority="high"`, CTAs duales (`Quiero apoyar una causa` y `Nominar una causa`) y panel lateral de verificación transparente con márgenes seguros en móvil.
3. **Banda editorial de compromisos (`#1B1917`)**: los 3 pilares obligatorios antes de publicar cualquier campaña (`Revisamos la necesidad`, `Identificamos al receptor`, `Documentamos el cierre`) y respaldo institucional de Mentinno.
4. **Explorador interactivo de causas y formas de apoyo**: filtros por área de causa y por tipo de contribución (dinero, servicios, comunicación, insumos), mostrando fotografía documental, qué se verifica y botón de acción que prellena el formulario.
5. **Simulador de impacto combinado**: sliders de aporte económico, horas de servicios/comunicación y recursos en especie con gráfico de barras en vivo que calcula alcance estimado y valor movilizado, conectado al formulario y al `dataLayer` (`roi_calculator_used`).
6. **Proceso transparente y alianza con empresas (`aliados-transparencia.webp`)**: selector interactivo de pasos antes, durante y al cierre de una campaña, pensado tanto para donantes individuales como para empresas aliadas.
7. **Preguntas frecuentes (acordeón nativo `<details>`)**: respuestas claras sobre transparencia, cómo ayudar sin dinero, nominación de causas y protección de datos.
8. **Formulario dual unificado (`Quiero apoyar` / `Nominar una causa`) + WhatsApp**: conmutador de modo, validación accesible tras interacción (`:user-invalid`), envío PHP 7.4+ a `meimporta@donacionesonline.com`, antispam honeypot, consentimiento LOPDP y opción directa de WhatsApp (`+593 98 754 5519`).
9. **Footer editorial + banner de Consent Mode v2 + botón flotante compacto de WhatsApp**.
