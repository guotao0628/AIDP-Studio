import type { Localized } from './book';

export type ReleaseRecord = {
  version: string;
  date: string;
  title: Localized;
  summary: Localized;
  highlights: Localized[];
};

export const releases: ReleaseRecord[] = [
  {
    version: '0.2.0',
    date: '2026-12-25',
    title: { zh: '门户化升级', en: 'Portal foundation' },
    summary: {
      zh: '建立图书、设计模式、前沿研究、实践路线和公开信息之间的统一入口。',
      en: 'Create a unified entry across the book, patterns, frontier research, practice and public information.',
    },
    highlights: [
      { zh: '新增设计模式独立入口', en: 'Added a dedicated design-patterns entry' },
      { zh: '新增公开路线、FAQ 与许可边界页面', en: 'Added roadmap, FAQ and public-boundary pages' },
      { zh: '补充站点地图、RSS、结构化数据和公开状态接口', en: 'Added sitemap, RSS, structured data and public status endpoints' },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-24',
    title: { zh: '官网初版', en: 'Initial website' },
    summary: {
      zh: '上线图书目录、前沿研究、AIDP Studio 路线、站内搜索和配套资料。',
      en: 'Introduced the book contents, frontier research, AIDP Studio path, site search and companion material.',
    },
    highlights: [
      { zh: '支持中英文入口', en: 'Added Chinese and English entries' },
      { zh: '支持深色与浅色主题', en: 'Added dark and light themes' },
      { zh: '建立六类设计模式索引', en: 'Established the six-family design-pattern index' },
    ],
  },
];
