import type { APIRoute } from 'astro';
import { SITE_ORIGIN } from '../utils/seo';

const INDEXABLE_ROUTES = ['/', '/privacidad/'];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const entries = INDEXABLE_ROUTES.map((route) => {
    const loc = `${SITE_ORIGIN}${route}`;
    const priority = route === '/' ? '1.0' : '0.6';
    const changefreq = route === '/' ? 'weekly' : 'yearly';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=UTF-8',
    },
  });
};
