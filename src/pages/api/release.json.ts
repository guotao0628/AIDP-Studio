import { releases } from '../../data/releases';
import { siteMeta, siteStatuses } from '../../data/site';

export const prerender = true;

export function GET() {
  return new Response(JSON.stringify({
    websiteVersion: siteMeta.version,
    updatedAt: siteMeta.updatedAt,
    software: {
      status: siteStatuses.find((item) => item.key === 'release')?.status,
      packages: [],
      note: 'AIDP Studio has no official installer, portable package or CLI release yet.',
    },
    releases,
  }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
