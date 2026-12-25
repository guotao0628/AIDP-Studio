import type { Locale } from './book';
import { frontierArticles } from './frontier';
import { siteMeta } from './site';

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function buildRss(locale: Locale, origin: string, base: string) {
  const prefix = locale === 'en' ? 'en/' : '';
  const title = locale === 'en' ? 'AIDP Studio · Agentic AI Design Patterns' : 'AIDP Studio · Agentic AI 设计模式';
  const description = locale === 'en' ? 'Frontier notes on Agentic AI design patterns, evidence, boundaries and engineering judgment.' : '围绕 Agentic AI 设计模式、证据、边界与工程判断持续更新的前沿研究栏目。';
  const items = frontierArticles.map((article) => {
    const articleTitle = article.title[locale];
    const articleSummary = article.summary[locale];
    const link = `${origin}${base}/${prefix}frontier/#article-${article.slug}`;
    return `<item><title>${escapeXml(articleTitle)}</title><description>${escapeXml(articleSummary)}</description><link>${escapeXml(link)}</link><guid isPermaLink="true">${escapeXml(link)}</guid><pubDate>${new Date(`${siteMeta.updatedAt}T00:00:00Z`).toUTCString()}</pubDate></item>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(title)}</title><link>${escapeXml(`${origin}${base}/${prefix}`)}</link><description>${escapeXml(description)}</description><language>${locale === 'en' ? 'en' : 'zh-CN'}</language>${items}</channel></rss>`;
}
