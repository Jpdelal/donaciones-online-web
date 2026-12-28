# Brief Maestro · Mentinno Vértice v6.0 Lean

## 1. Perfil del proyecto
- Marca / Proyecto: Donaciones On Line
- Dominio oficial: https://www.donacionesonline.org/
- Repositorio cliente: Jpdelal/cliente-web
- Talla de ejecución: Talla S
- Vía de entrada: redesign
- Mercado: Ecuador y Latinoamérica
- KPI principal (#1): Captar interés de Stakeholders y de donantes para causas seleccionadas.

## 2. Gate 0 · Checklist de requerimientos previos
  - [x] Logotipo oficial del cliente (PNG transparente o SVG)
  - [x] Lista definitiva de servicios y oferta real
  - [x] Correo receptor verificado y número oficial de WhatsApp
  - [x] Acceso a hosting actual (SiteGround/Cloudflare) y confirmación de PHP
  - [x] IDs de medición (Google Tag Manager / GA4 / Pixel)
  - [x] Acceso a Google Search Console del dominio
  - [x] Datos legales y dirección física para política LOPDP Ecuador

## 3. Audiencia, servicios y diferenciación
- Audiencia y problema real: Es la iniciativa de apoyo a causas de Mentinno, impulsando transparencia y valor para iniciativas que requieren impacto inmediato. Apoyamos tanto con dinero como con servicios, comunicación y recursos según necesidades.
- Servicios exactos y prueba social:
[Lista definitiva de servicios]
- Competidores a superar: https://unicef.org.ec/conflictos_mundiales
- Referencias / sitio actual:
Sitio actual: https://www.donacionesonline.org/
Referencia gráfica deseada: 

https://www.radiatinghope.org/

## 4. Diseño, voz humana, páginas de servicio y CMS
- Sistema visual base: warm_crafted
- Páginas individuales SEO/AEO de servicios (/servicios/[slug]/): No
- Reglas de voz: human_3s
- CMS: Sin CMS (100% estático)
- Módulos interactivos:
  - Hero claro en 3 segundos con narrativa visual ligada al scroll (sin etiquetas 'Acto 1')
  - Calculadora o simulador interactivo de valor con gráfico en vivo
  - Explorador interactivo de servicios con filtros y enlaces a /servicios/
  - Fotografía editorial propia en Hero y secciones intermedias (cero stock cliché)

## 5. Analítica, canales y despliegue
- Google Tag Manager (PUBLIC_GTM_ID): [Pendiente: agregar como variable PUBLIC_GTM_ID]
- Google Analytics 4: Gestionado dentro de GTM
- Meta Pixel / Ads: No aplica
- Google Search Console: Enviar /sitemap.xml en Search Console al publicar
- Eventos dataLayer: diagnostic_form_submit, whatsapp_cta_click, roi_calculator_used, consent_preferences_updated
- Formularios y contacto: php_email | Correo: meimporta@donacionesonline.com | WhatsApp: +593 98 754 5519
- Stack técnico: Astro 5 + Tailwind CSS 4 + GSAP + Lenis
- Hosting y despliegue: SiteGround con GitHub Actions FTPS automático (server-dir './' + exclude seguros)
- Colaboración: Antigravity (código/GitHub) + Claude Computer Use (paneles externos)
- Automatizaciones SEO/AEO y QA:
  - sitemap.xml automático + robots.txt + redirecciones 301 de sitemaps antiguos
  - Normalizador seo.ts: 100% canónicas con '/', títulos <= 60 y descripciones <= 155
  - llms.txt UTF-8 versionado en GitHub + Schema JSON-LD (Service, BlogPosting, BreadcrumbList, FAQ)
  - LOPDP Ecuador + Consent Mode v2 + QA único en navegador real (1440px y 390px) >= 85/100
