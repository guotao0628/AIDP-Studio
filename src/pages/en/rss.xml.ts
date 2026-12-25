import { buildRss } from '../../data/rss';

export const prerender = true;

export function GET() {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const origin = import.meta.env.SITE_URL || 'https://guotao0628.github.io';
  return new Response(buildRss('en', origin, base), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
