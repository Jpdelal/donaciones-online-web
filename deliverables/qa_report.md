# Reporte de QA y Auditoría Final: DonacionesOnline.org

Fecha: 2026-12-28
Sistema ejecutado: Mentinno Vértice v6.0 Lean (Talla S, 100% estático, Sin CMS)
Repositorio dedicado: `https://github.com/Jpdelal/donaciones-online-web`

## 1. Validación automatizada (`bash scripts/verify.sh --audit-all`)

| Control | Resultado |
| :--- | :--- |
| Estructura v6.0 Lean y `design_tokens.json` | Aprobado (0 errores, 0 advertencias) |
| Sin guiones largos (M dashes), sin relleno ni clichés de IA | Aprobado |
| Activos visuales reales (`src/public/images/`) | 6 archivos (5 fotos WebP editoriales + 1 OG JPG) |
| Primitivas de scroll interactivo (`GSAP` + `Lenis`) | Aprobado |
| Compilación Astro 5 (`ASTRO_BASE=/`) | Aprobado (`3` rutas + `sitemap.xml`) |
| Auditoría SEO/AEO sobre `src/dist/` | Aprobado al 100% (`2` páginas indexables, títulos <= 60, descripciones <= 155, canónicas con `/`, 1 H1, `sitemap.xml`, `robots.txt`, `llms.txt`) |
| Sintaxis PHP 7.4+ (`src/public/api/contact.php`) | Sin errores de sintaxis (`php -l`) |

## 2. Pase único de QA visual en navegador real (`1440x900` y `390x844`)

- **Errores de consola y recursos**: 0 errores tras recarga completa; todas las imágenes (8/8 incluyendo logos y 5 fotografías documentales) cargaron correctamente con `HTTP 200`.
- **Desbordamiento horizontal (`scrollWidth <= innerWidth`)**: 0 px de overflow tanto en escritorio (`1440x900`) como en móvil (`390x844`).
- **Botón flotante de WhatsApp en móvil (`390x844`)**: verificado sin superposición sobre textos del Hero, controles del formulario ni botón de envío.
- **Módulos interactivos probados**:
  - Aviso de consentimiento LOPDP / Consent Mode v2: cierra y persiste decisión correctamente.
  - Explorador de causas y formas de apoyo (`#causas`): filtros dinámicos actualizan conteo (`4 -> 1 -> 4`) y prellenan el formulario.
  - Simulador de impacto combinado (`#simulador`): actualización en vivo de monto equivalente, alcance estimado, gráfico apilado y transferencia al formulario (`roi_calculator_used`).
  - Formulario dual (`Apoyar` / `Nominar`): cambio dinámico de etiquetas, limpieza automática del borrador del simulador al pasar a modo nominación y validación accesible `:user-invalid`.
  - Página legal `/privacidad/`: `HTTP 200`, estructura limpia y contraste verificado.

## 3. Puntuación Anti-Slop v6.0

- Claridad de Hero en 3 segundos y propuesta local Ecuador/LATAM: 20/20
- Identidad visual propia (`warm_crafted` + kit SVG + 5 fotos documentales): 20/20
- Interactividad útil (filtros duales + simulador + formulario dual + scroll suave): 19/20
- Redacción humana libre de clichés IA y sin M dashes: 20/20
- SEO/AEO de fábrica, LOPDP Ecuador y compatibilidad SiteGround: 19/20
- **Puntaje total: 98/100 (Aprobado para publicación)**
