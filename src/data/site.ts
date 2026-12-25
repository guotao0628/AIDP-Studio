import type { Localized } from './book';

export type SiteStatus = 'published' | 'updated' | 'planned' | 'not-released';

export type StatusItem = {
  key: string;
  status: SiteStatus;
  label: Localized;
  detail: Localized;
};

export const siteMeta = {
  name: 'AIDP Studio',
  fullName: 'Agentic AI Design Patterns Studio',
  siteUrl: 'https://guotao0628.github.io',
  repositoryUrl: 'https://github.com/guotao0628/AIDP-Studio',
  issuesUrl: 'https://github.com/guotao0628/AIDP-Studio/issues',
  version: '0.2.0',
  updatedAt: '2026-12-25',
  maintainer: '郭涛',
  maintainerEn: 'Tao Guo',
  contact: 'guotao3s@163.com',
  publisher: '清华大学出版社',
  publisherEn: 'Tsinghua University Press',
  stage: 'public website',
  contentNotice: '页面内容以正式出版物、出版社信息和已批准的公开路线为准。',
  contentNoticeEn: 'Site content follows the published edition, publisher information and approved public roadmap.',
} as const;

export const siteStatuses: StatusItem[] = [
  {
    key: 'book',
    status: 'published',
    label: { zh: '图书', en: 'Book' },
    detail: { zh: '《大模型设计模式》已出版', en: 'LLM Design Patterns is published' },
  },
  {
    key: 'frontier',
    status: 'updated',
    label: { zh: '前沿研究', en: 'Frontier' },
    detail: { zh: '围绕模式、证据与治理持续更新', en: 'Ongoing notes on patterns, evidence and governance' },
  },
  {
    key: 'studio',
    status: 'planned',
    label: { zh: 'AIDP Studio', en: 'AIDP Studio' },
    detail: { zh: '桌面端、CLI 与第三方库处于规划阶段', en: 'Desktop, CLI and library surfaces are planned' },
  },
  {
    key: 'release',
    status: 'not-released',
    label: { zh: '软件发行', en: 'Software release' },
    detail: { zh: '当前没有正式软件安装包', en: 'No official software package is available yet' },
  },
];

export const learningPath: Array<{ index: string; title: Localized; summary: Localized; href: string }> = [
  {
    index: '01',
    title: { zh: '阅读图书', en: 'Read the book' },
    summary: { zh: '从出版版目录建立完整的系统地图。', en: 'Build a complete system map from the published contents.' },
    href: 'book/',
  },
  {
    index: '02',
    title: { zh: '理解模式', en: 'Understand patterns' },
    summary: { zh: '从工程问题进入六类设计模式与对应章节。', en: 'Enter six pattern families through engineering problems and chapters.' },
    href: 'patterns/',
  },
  {
    index: '03',
    title: { zh: '追踪前沿', en: 'Follow the frontier' },
    summary: { zh: '把技术变化放回证据、边界与责任中讨论。', en: 'Discuss technical change through evidence, boundaries and responsibility.' },
    href: 'frontier/',
  },
  {
    index: '04',
    title: { zh: '进入实践', en: 'Enter practice' },
    summary: { zh: '查看配套资料与 AIDP Studio 的公开路线。', en: 'Use the companion material and follow the public AIDP Studio path.' },
    href: 'studio/',
  },
];

export const publicNav = {
  zh: {
    patterns: '模式与前沿',
    practice: '实践',
    info: '公开信息',
    updates: '版本与路线',
    faq: '常见问题',
    license: '许可与边界',
  },
  en: {
    patterns: 'Patterns & frontier',
    practice: 'Practice',
    info: 'Public information',
    updates: 'Updates & roadmap',
    faq: 'FAQ',
    license: 'License & boundaries',
  },
} as const;
