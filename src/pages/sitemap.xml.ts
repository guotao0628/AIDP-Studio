import {frontierArticles} from '../data/frontier';
import { siteMeta } from '../data/site';

export const prerender = true;

const routes = ['foreword/', ...frontierArticles.map(a=>'frontier/'+a.slug+'/'), '', 'book/', 'patterns/', 'frontier/', 'studio/', 'updates/', 'faq/', 'license/', 'search/', 'materials/agentic-ai-design-patterns/'];
const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function GET() {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');
  const origin = import.meta.env.SITE_URL || siteMeta.siteUrl;
  const localizedRoutes = routes.flatMap((route) => {
    const chinese = `/${route}`;
    const english = route === 'materials/agentic-ai-design-patterns/' ? null : `/en/${route}`;
    return [chinese, english].filter((value): value is string => Boolean(value));
  });
  const urls = localizedRoutes.map((route) => `<url><loc>${escapeXml(`${origin}${base}${route}`)}</loc></url>`).join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
