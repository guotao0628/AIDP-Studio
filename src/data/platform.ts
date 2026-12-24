import type { Localized } from './book';

export type PlatformChannel = {
  index: string;
  tone: string;
  status: Localized;
  label: Localized;
  title: Localized;
  summary: Localized;
  action: Localized;
  href: string;
};

export type StudioModule = {
  index: string;
  label: Localized;
  title: Localized;
  summary: Localized;
};

export const platformChannels: PlatformChannel[] = [
  {
    index: '01',
    tone: 'cyan',
    status: { zh: '已出版', en: 'Published' },
    label: { zh: '译著与方法', en: 'Book & method' },
    title: { zh: '《大模型设计模式》', en: 'LLM Design Patterns' },
    summary: {
      zh: '以设计模式为线索，建立从数据、训练、评估、推理到 Agentic AI 的系统认知。',
      en: 'A systems view from data and training through evaluation, reasoning and Agentic AI.',
    },
    action: { zh: '浏览全书目录', en: 'Explore the book' },
    href: 'book/',
  },
  {
    index: '02',
    tone: 'blue',
    status: { zh: '持续更新', en: 'Continuously updated' },
    label: { zh: '技术前沿', en: 'Frontier notes' },
    title: { zh: 'Agentic AI 设计模式前沿', en: 'Agentic AI pattern frontier' },
    summary: {
      zh: '围绕模式演进、系统实践、评估与治理，持续补充书中没有写完的下一章。',
      en: 'A living stream on pattern evolution, system practice, evaluation and governance.',
    },
    action: { zh: '查看更新方向', en: 'See the update tracks' },
    href: 'frontier/',
  },
  {
    index: '03',
    tone: 'violet',
    status: { zh: '规划中', en: 'In planning' },
    label: { zh: '实践工作台', en: 'Practice workbench' },
    title: { zh: 'AIDP Studio', en: 'AIDP Studio' },
    summary: {
      zh: '面向读者的桌面端、CLI 与第三方库路线，让设计模式可以被观察、实验和复用。',
      en: 'A desktop app, CLI and third-party libraries for observing, experimenting with and reusing patterns.',
    },
    action: { zh: '了解产品路线', en: 'View the product path' },
    href: 'studio/',
  },
];

export const studioModules: StudioModule[] = [
  {
    index: 'A',
    label: { zh: '桌面端', en: 'Desktop' },
    title: { zh: '看见模式如何协作', en: 'See patterns working together' },
    summary: {
      zh: '通过可视化的流程、状态与上下文，帮助读者建立对 Agentic AI 系统的整体直觉。',
      en: 'Visualize flows, state and context to build an intuition for Agentic AI systems.',
    },
  },
  {
    index: 'B',
    label: { zh: 'CLI', en: 'CLI' },
    title: { zh: '把实验带到命令行', en: 'Bring experiments to the command line' },
    summary: {
      zh: '用可重复的命令与配置，连接阅读、实验、评估和工程验证。',
      en: 'Connect reading, experiments, evaluation and engineering checks with repeatable commands.',
    },
  },
  {
    index: 'C',
    label: { zh: '第三方库', en: 'Libraries' },
    title: { zh: '让模式进入真实项目', en: 'Bring patterns into real projects' },
    summary: {
      zh: '沉淀可复用的模式实现与集成边界，便于读者在自己的技术栈中继续构建。',
      en: 'Package reusable pattern implementations and integration boundaries for readers’ own stacks.',
    },
  },
];

export const frontierTracks: Array<{ index: string; title: Localized; summary: Localized }> = [
  {
    index: '01',
    title: { zh: '模式演进', en: 'Pattern evolution' },
    summary: { zh: '从提示、推理、反思到规划、协作与治理，记录 Agentic AI 的设计语言如何变化。', en: 'Track the design language from prompting and reasoning to planning, collaboration and governance.' },
  },
  {
    index: '02',
    title: { zh: '系统实践', en: 'System practice' },
    summary: { zh: '关注记忆、工具、RAG、工作流和多智能体系统之间的组合方式与工程边界。', en: 'Study composition and engineering boundaries across memory, tools, RAG, workflows and multi-agent systems.' },
  },
  {
    index: '03',
    title: { zh: '评估与治理', en: 'Evaluation & governance' },
    summary: { zh: '把可靠性、可观测性、安全性和成本放回设计决策，而不是交付之后再补救。', en: 'Put reliability, observability, safety and cost back into design decisions instead of treating them as afterthoughts.' },
  },
];
