import { siteMeta } from '../data/site';

export const prerender = true;

export function GET() {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const origin = import.meta.env.SITE_URL || siteMeta.siteUrl;
  const sitemap = `${origin}${base}/sitemap.xml`;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
