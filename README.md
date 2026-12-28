# DonacionesOnline.org

Sitio web oficial de **DonacionesOnline.org**, iniciativa solidaria de Mentinno para conectar empresas, profesionales y donantes con causas verificadas en Ecuador y Latinoamérica mediante aportes económicos, servicios, comunicación y recursos con cierre documentado.

Construido con **Mentinno Vértice v6.0 Lean** (Talla S, 100% estático en Astro 5 + Tailwind CSS 4 + GSAP + Lenis, Sin CMS).

## Canales y despliegue

- **Formulario directo**: `src/public/api/contact.php` (PHP 7.4+ compatible, envía a `meimporta@donacionesonline.com` con respaldo por WhatsApp `+593 98 754 5519`).
- **Despliegue automático SiteGround (FTPS)**: `.github/workflows/deploy-siteground.yml`.
  - Secretos requeridos en GitHub: `SITEGROUND_FTP_SERVER`, `SITEGROUND_FTP_USERNAME`, `SITEGROUND_FTP_PASSWORD`.
  - Variables recomendadas en GitHub: `ENABLE_SITEGROUND_AUTO_DEPLOY=true`, `SITEGROUND_FTP_SERVER_DIR=./`, `PUBLIC_GTM_ID=GTM-XXXXXXX`.
- **Verificación integral local**: `bash scripts/verify.sh --audit-all`.
