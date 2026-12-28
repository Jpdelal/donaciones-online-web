# Prompt para Claude Computer Use: Publicación de DonacionesOnline.org en SiteGround

Usa este prompt cuando apruebes la vista previa y quieras conectar el despliegue automático a producción en `https://www.donacionesonline.org/`.

```text
Objetivo: Publicar el nuevo sitio estático de DonacionesOnline.org (repositorio GitHub Jpdelal/donaciones-online-web) en SiteGround, conservando respaldo previo, SSL, DNS, correo y archivos críticos del servidor.

Reglas estrictas de seguridad:
- NO modifiques DNS, registros MX, cuentas de correo, bases de datos ni configuración de PHP sin confirmación expresa.
- NO borres `.well-known/`, `cgi-bin/`, ni `.ftpquota` en `public_html/`.
- Trabaja solo en paneles externos (SiteGround, GitHub Settings y Google Search Console). No modifiques código en la rama `main`.

Fase 1 (Respaldo y auditoría previa: detente y repórtame antes de publicar):
1. Entra a SiteGround > Site Tools del sitio `donacionesonline.org`.
2. Crea un respaldo manual completo llamado `respaldo-donaciones-pre-lanzamiento-2026`.
3. Verifica SSL activo, HTTPS forzado, versión de PHP actual y archivos especiales en `public_html/`.
4. Repórtame una tabla resumen y espera mi confirmación "proceder".

Fase 2 (Conexión automática GitHub Actions -> SiteGround FTPS):
1. En SiteGround > Site > FTP Accounts, crea una cuenta FTP exclusiva para el despliegue restringida a `public_html/`.
2. En GitHub (`https://github.com/Jpdelal/donaciones-online-web/settings/secrets/actions`), guarda los 3 secretos:
   - `SITEGROUND_FTP_SERVER`
   - `SITEGROUND_FTP_USERNAME`
   - `SITEGROUND_FTP_PASSWORD`
3. En GitHub (`https://github.com/Jpdelal/donaciones-online-web/settings/variables/actions`), crea las variables:
   - `ENABLE_SITEGROUND_AUTO_DEPLOY` = `true`
   - `SITEGROUND_FTP_SERVER_DIR` = `./`
   - `PUBLIC_GTM_ID` = `[pega aquí el ID GTM-XXXXXXX si ya existe, o déjalo vacío por ahora]`
4. Ejecuta manualmente el workflow "Deploy DonacionesOnline.org to SiteGround (FTPS)" en GitHub Actions y confirma estado Success.
5. Purga caché dinámica y CDN en SiteGround.

Fase 3 (Verificación en producción + Search Console):
1. Verifica HTTP 200 en:
   - https://www.donacionesonline.org/
   - https://www.donacionesonline.org/privacidad/
   - https://www.donacionesonline.org/sitemap.xml
   - https://www.donacionesonline.org/robots.txt
   - https://www.donacionesonline.org/llms.txt
2. Envía `https://www.donacionesonline.org/sitemap.xml` en Google Search Console.
3. Confirma que no se duplicó `public_html/public_html/` y entrégame el reporte final.
```
