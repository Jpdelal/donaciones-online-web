export const SITE_ORIGIN = 'https://www.donacionesonline.org';
export const SITE_NAME = 'DonacionesOnline.org';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/og-donacionesonline.jpg`;

export function buildCanonical(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}/${clean}/`;
}

export function normalizeTitle(title: string): string {
  const clean = title.trim();
  if (clean.length <= 60) {
    return clean;
  }
  return `${clean.slice(0, 57).trim()}...`;
}

export function normalizeDescription(description: string): string {
  const clean = description.trim();
  if (clean.length <= 155) {
    return clean;
  }
  return `${clean.slice(0, 152).trim()}...`;
}
