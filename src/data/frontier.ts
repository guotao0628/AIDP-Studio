import type { Localized } from './book';

export type FrontierArticle = {
  slug: string;
  kind: Localized;
  status: Localized;
  title: Localized;
  summary: Localized;
  updated: Localized;
  readTime: Localized;
  sections: Array<{ title: Localized; paragraphs: Localized[] }>;
};

export const frontierArticles: FrontierArticle[] = [
  {
    slug: 'agentic-patterns-as-a-living-language',
    kind: { zh: '栏目说明', en: 'Editorial note' },
    status: { zh: '首期专题', en: 'First issue' },
    title: { zh: 'Agentic AI 设计模式：一种持续演进的设计语言', en: 'Agentic AI design patterns as a living design language' },
    summary: {
      zh: '官网为什么要持续更新，以及如何把快速变化的技术放回模式、证据、边界与责任中讨论。',
      en: 'Why the site keeps evolving, and how changing technology can be discussed through patterns, evidence, boundaries and responsibility.',
    },
    updated: { zh: '首期', en: 'First issue' },
    readTime: { zh: '约 6 分钟', en: '6 min read' },
    sections: [
      {
        title: { zh: '模式不是静态清单', en: 'Patterns are not a static list' },
        paragraphs: [
          { zh: '设计模式的价值不在于把技术名词排列整齐，而在于帮助我们识别反复出现的问题、参与者、约束和权衡。Agentic AI 仍在快速演进，因此模式库也应该保留被修订、比较和补充的空间。', en: 'The value of a design pattern is not a neat list of technical terms. It is a way to recognize recurring problems, participants, constraints and trade-offs. Agentic AI is still evolving quickly, so a pattern library needs room for revision, comparison and extension.' },
          { zh: '本栏目会以书中的方法为起点，持续记录新的系统结构和实践经验，但会把“新”与“有效”分开讨论：前者需要观察，后者需要证据。', en: 'This column starts from the book’s method and records emerging system structures and practice. It will keep novelty separate from effectiveness: the first needs observation, while the second needs evidence.' },
        ],
      },
      {
        title: { zh: '从技术变化回到工程判断', en: 'Turn technical change back into engineering judgment' },
        paragraphs: [
          { zh: '每次更新都应回答几个问题：它解决了什么问题？改变了哪些边界？增加了哪些成本？应该如何评估？如果不能回答这些问题，内容就只停留在工具介绍，而没有形成可复用的设计语言。', en: 'Each update should answer a few questions: what problem does it solve, which boundaries does it change, what cost does it add and how should it be evaluated? Without those answers, a post remains a tool introduction rather than reusable design language.' },
        ],
      },
    ],
  },
  {
    slug: 'from-book-to-aidp-studio',
    kind: { zh: '产品路线', en: 'Product path' },
    status: { zh: '路线文章', en: 'Roadmap note' },
    title: { zh: '从译著到 AIDP Studio：把理解变成实验', en: 'From the book to AIDP Studio: turning understanding into experiments' },
    summary: {
      zh: '说明桌面端、CLI 与第三方库如何围绕阅读、实验、评估和集成逐步展开。',
      en: 'How the desktop app, CLI and libraries can grow around reading, experimentation, evaluation and integration.',
    },
    updated: { zh: '路线说明', en: 'Roadmap note' },
    readTime: { zh: '约 5 分钟', en: '5 min read' },
    sections: [
      {
        title: { zh: '工具服务于理解', en: 'Tools serve understanding' },
        paragraphs: [
          { zh: 'AIDP Studio 的目标不是再做一个黑盒应用，而是让读者能够看到模式如何组织上下文、状态、工具和反馈。桌面端负责建立直觉，CLI 负责复现实验，第三方库负责把模式带进真实项目。', en: 'AIDP Studio is not intended to become another black-box application. It should help readers see how patterns organize context, state, tools and feedback. The desktop app builds intuition, the CLI reproduces experiments and libraries bring patterns into real projects.' },
        ],
      },
      {
        title: { zh: '从最小路径开始', en: 'Start with the smallest useful path' },
        paragraphs: [
          { zh: '路线图会优先围绕可观察、可复现、可比较三个基本要求展开。每一项能力都需要说明输入、输出、依赖、成本和边界，再决定是否进入更大范围的实现。', en: 'The roadmap will begin with three basic requirements: observable, reproducible and comparable. Each capability should describe its inputs, outputs, dependencies, cost and boundaries before it grows into a broader implementation.' },
        ],
      },
    ],
  },
  {
    slug: 'evidence-for-agentic-systems',
    kind: { zh: '方法观察', en: 'Method note' },
    status: { zh: '路线文章', en: 'Method note' },
    title: { zh: '评估 Agentic 系统：先定义证据，再讨论能力', en: 'Evaluating Agentic systems: define evidence before capability' },
    summary: {
      zh: '把可靠性、可观测性、安全性和成本重新放回 Agentic 系统的设计决策。',
      en: 'Put reliability, observability, safety and cost back into Agentic system design decisions.',
    },
    updated: { zh: '方法说明', en: 'Method note' },
    readTime: { zh: '约 5 分钟', en: '5 min read' },
    sections: [
      {
        title: { zh: '能力必须与证据绑定', en: 'Capability needs evidence' },
        paragraphs: [
          { zh: '一个能够调用工具的系统，并不自动等于一个可靠的系统。评估需要把任务完成、过程状态、错误恢复、资源消耗和安全边界放在同一张系统地图上。', en: 'A system that can call tools is not automatically a reliable system. Evaluation needs to place task completion, process state, error recovery, resource use and safety boundaries on the same system map.' },
        ],
      },
      {
        title: { zh: '评估也是设计的一部分', en: 'Evaluation is part of design' },
        paragraphs: [
          { zh: '官网后续会把评估指标、测试场景和错误分析与具体模式关联起来，让读者不仅知道模式怎样工作，也知道什么时候应该停止使用它。', en: 'Future site content will connect metrics, test scenarios and error analysis to specific patterns, so readers learn not only how a pattern works, but when to stop using it.' },
        ],
      },
    ],
  },
];
