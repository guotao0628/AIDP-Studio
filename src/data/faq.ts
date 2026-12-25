import type { Localized } from './book';

export type FaqItem = {
  category: Localized;
  question: Localized;
  answer: Localized;
};

export const faqItems: FaqItem[] = [
  {
    category: { zh: '官网定位', en: 'Website' },
    question: { zh: '这个官网主要提供什么？', en: 'What does this website provide?' },
    answer: { zh: '官网提供《大模型设计模式》的出版信息、完整目录、设计模式索引、Agentic AI 前沿研究、配套资料和 AIDP Studio 的公开路线。', en: 'The site provides publication information, complete contents, a design-pattern index, Agentic AI frontier notes, companion material and the public AIDP Studio roadmap.' },
  },
  {
    category: { zh: '图书', en: 'Book' },
    question: { zh: '《大模型设计模式》是否已经出版？', en: 'Has LLM Design Patterns been published?' },
    answer: { zh: '是。图书由清华大学出版社出版，版本、购买和库存信息请以出版社页面为准。', en: 'Yes. The book is published by Tsinghua University Press. Edition, purchase and availability details are maintained by the publisher.' },
  },
  {
    category: { zh: '配套资料', en: 'Companion material' },
    question: { zh: '配套资料与正式图书是什么关系？', en: 'How does the companion material relate to the book?' },
    answer: { zh: '配套资料用于延伸阅读和实践，不能替代正式出版物。书中的版本、排版和出版信息以出版社发行版本为准。', en: 'The companion material extends reading and practice but does not replace the published book. The publisher’s edition remains authoritative for book content and edition details.' },
  },
  {
    category: { zh: 'AIDP Studio', en: 'AIDP Studio' },
    question: { zh: 'AIDP Studio 现在可以下载吗？', en: 'Can I download AIDP Studio now?' },
    answer: { zh: '目前不能。AIDP Studio 仍处于公开规划阶段，官网不会把路线描述或概念界面呈现为已经发行的软件。', en: 'Not yet. AIDP Studio is still in the public planning stage. Roadmap descriptions and concept surfaces are not presented as released software.' },
  },
  {
    category: { zh: '公开边界', en: 'Public boundaries' },
    question: { zh: '官网会公开底层实现、接口或内部测试资料吗？', en: 'Will the site publish implementation, APIs or internal testing material?' },
    answer: { zh: '不会。官网只公开产品价值、阅读路径、经过批准的研究内容和发行状态；内部实现、接口、提示词、测试记录和未授权资料不属于公开内容。', en: 'No. The site publishes product value, reading paths, approved research content and release status. Internal implementation, APIs, prompts, test records and unauthorized material are outside the public scope.' },
  },
  {
    category: { zh: '反馈', en: 'Feedback' },
    question: { zh: '如何反馈问题或建议？', en: 'How can I report an issue or suggestion?' },
    answer: { zh: '可以通过 GitHub Issues 或维护者邮箱联系。反馈内容会根据公开边界和出版物状态进行处理。', en: 'Use GitHub Issues or the maintainer’s email. Feedback is handled according to the public-content boundary and publication status.' },
  },
];
