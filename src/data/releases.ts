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
    version: '0.4.1',
    date: '2026-12-27',
    title: { zh: 'UI 3.1 Minimal · 极简阅读界面', en: 'UI 3.1 Minimal · A quieter reading experience' },
    summary: { zh: '统一三套主题的蓝色与中性色，精简首页、专家推荐和阅读中心的排版。', en: 'One blue accent across three themes, with refined typography on the homepage, endorsements and reading room.' },
    highlights: [
      { zh: '知识图谱聚焦当前分支，导出沿用所选主题', en: 'The graph highlights the selected branch and exports in the active theme' },
      { zh: '精简装饰与动效，优化双语导航和小屏阅读', en: 'Fewer decorative effects and improved bilingual navigation and mobile reading' }
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-27',
    title: {zh:'UI 3.0 · 知识图谱与我的阅读',en:'UI 3.0 · Knowledge graph and reading room'},
    summary: {zh:'新增纸张主题、独立专题文章与阅读中心，支持本地笔记和进度管理。',en:'Explore the paper theme, standalone articles and local progress and notes.'},
    highlights: [
      {zh:'支持图谱全屏展示、目录树及 SVG 和 PNG 导出',en:'Explore the contents tree, present the graph and export SVG or PNG'},
      {zh:'改进双语检索、推荐序阅读和产品概念演示',en:'Improved bilingual search, foreword reader and concept demo'}
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-27',
    title: { zh: '新版首页与交互式阅读目录', en: 'New homepage and interactive reading desk' },
    summary: { zh: '重排图书、专家推荐与技术前沿，统一中英文深浅主题。', en: 'A new layout for the book, endorsements and research in both languages and themes.' },
    highlights: [
      { zh: '从六类模式直达出版目录，支持站内快捷检索', en: 'Explore six pattern families and search with a keyboard shortcut' },
      { zh: '章节收藏与最近访问记录保存在本浏览器', en: 'Save chapters and resume reading in this browser' },
    ],
  },
  {
    version: '0.2.3',
    date: '2026-12-25',
    title: { zh: '补充图书购买入口', en: 'Add book purchase links' },
    summary: {
      zh: '在首页和图书目录页补充京东搜索购买与淘宝购买入口，方便读者购买正式出版物。',
      en: 'Add JD search and Taobao purchase links to the home page and book contents page for readers buying the published edition.',
    },
    highlights: [
      { zh: '新增京东按书名搜索购买入口', en: 'Added a JD title-search purchase entry' },
      { zh: '新增淘宝购买短链并保留出版社详情入口', en: 'Added the Taobao short link while retaining publisher details' },
    ],
  },
  {
    version: '0.2.2',
    date: '2026-12-25',
    title: { zh: 'Pages 发布链路修复', en: 'Pages deployment pipeline fix' },
    summary: {
      zh: '改用显式的 GitHub Pages 构建、artifact 上传和部署步骤，避免封装 action 的 post 步骤阻断发布。',
      en: 'Use explicit GitHub Pages build, artifact upload and deployment steps so an action post step cannot block release.',
    },
    highlights: [
      { zh: '使用 upload-pages-artifact 与 deploy-pages', en: 'Use upload-pages-artifact and deploy-pages' },
      { zh: '保留完整历史以执行版本规约', en: 'Keep full history for version-policy checks' },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-12-25',
    title: { zh: '发布流程修复', en: 'Release workflow fix' },
    summary: {
      zh: '补充 GitHub Actions 的完整历史检查，使版本规约能够读取上一提交并继续完成 Pages 发布。',
      en: 'Fetch the complete Git history in GitHub Actions so the version policy can read the previous commit and complete Pages deployment.',
    },
    highlights: [
      { zh: '修复版本规约在浅克隆中的失败', en: 'Fixed version-policy failure in shallow checkouts' },
      { zh: '网站版本升级至 0.2.1', en: 'Bumped the website version to 0.2.1' },
    ],
  },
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
