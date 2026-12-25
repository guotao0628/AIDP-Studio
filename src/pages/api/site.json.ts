import { siteMeta, siteStatuses } from '../../data/site';

export const prerender = true;

export function GET() {
  return new Response(JSON.stringify({
    name: siteMeta.name,
    version: siteMeta.version,
    updatedAt: siteMeta.updatedAt,
    language: ['zh-CN', 'en'],
    stage: siteMeta.stage,
    statuses: siteStatuses,
    maintainer: siteMeta.maintainer,
    contact: siteMeta.contact,
    publisher: siteMeta.publisher,
    repositoryUrl: siteMeta.repositoryUrl,
    issuesUrl: siteMeta.issuesUrl,
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
