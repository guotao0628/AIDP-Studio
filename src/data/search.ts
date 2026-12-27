import type { Localized, Locale } from './book';
import { contents } from './contents';
import { frontierArticles } from './frontier';
import { studioModules } from './platform';

export type SearchDocument = {
  type: string;
  title: string;
  summary: string;
  meta: string;
  href: string;
  keywords: string;
};

const text = (value: Localized, locale: Locale) => value[locale];

export const patternCatalog = [
  { slug: 'data-cleaning', name: { zh: '数据清洗', en: 'Data cleaning' }, family: { zh: '数据准备', en: 'Data preparation' }, chapters: '02', summary: { zh: '建立可训练、可追溯的数据基础。', en: 'Build a trainable and traceable data foundation.' } },
  { slug: 'data-augmentation', name: { zh: '数据增强', en: 'Data augmentation' }, family: { zh: '数据准备', en: 'Data preparation' }, chapters: '03', summary: { zh: '扩大数据覆盖，同时保持语义与质量。', en: 'Expand coverage while preserving semantics and quality.' } },
  { slug: 'fine-tuning', name: { zh: '微调', en: 'Fine-tuning' }, family: { zh: '训练效率', en: 'Training efficiency' }, chapters: '11', summary: { zh: '让基础模型适应领域、任务和资源约束。', en: 'Adapt a foundation model to domains, tasks and resource constraints.' } },
  { slug: 'quantization', name: { zh: '量化', en: 'Quantization' }, family: { zh: '训练效率', en: 'Training efficiency' }, chapters: '13', summary: { zh: '在部署成本、速度和模型质量之间做出权衡。', en: 'Balance deployment cost, speed and model quality.' } },
  { slug: 'evaluation', name: { zh: '评估', en: 'Evaluation' }, family: { zh: '质量与对齐', en: 'Quality & alignment' }, chapters: '14—19', summary: { zh: '让质量、偏差、稳健性与对齐能够被讨论。', en: 'Make quality, bias, robustness and alignment discussable.' } },
  { slug: 'cot', name: { zh: 'CoT 提示', en: 'CoT prompting' }, family: { zh: '推理与问题求解', en: 'Reasoning & problem solving' }, chapters: '20', summary: { zh: '把复杂问题展开为可执行的推理步骤。', en: 'Turn complex problems into executable reasoning steps.' } },
  { slug: 'tot', name: { zh: 'ToT 提示', en: 'ToT prompting' }, family: { zh: '推理与问题求解', en: 'Reasoning & problem solving' }, chapters: '21', summary: { zh: '探索、评估并剪枝多条推理路径。', en: 'Explore, evaluate and prune multiple reasoning paths.' } },
  { slug: 'react', name: { zh: 'ReAct', en: 'ReAct' }, family: { zh: '推理与问题求解', en: 'Reasoning & problem solving' }, chapters: '22', summary: { zh: '连接推理、观察、工具和行动。', en: 'Connect reasoning, observation, tools and action.' } },
  { slug: 'reflection', name: { zh: '反思', en: 'Reflection' }, family: { zh: '推理与问题求解', en: 'Reasoning & problem solving' }, chapters: '24', summary: { zh: '让系统检查、修正和评估自身输出。', en: 'Let systems inspect, correct and evaluate their own output.' } },
  { slug: 'rag', name: { zh: 'RAG', en: 'RAG' }, family: { zh: '知识整合', en: 'Knowledge integration' }, chapters: '26—29', summary: { zh: '把外部知识引入上下文，并评估检索质量。', en: 'Bring external knowledge into context and evaluate retrieval quality.' } },
  { slug: 'graph-rag', name: { zh: '图 RAG', en: 'Graph RAG' }, family: { zh: '知识整合', en: 'Knowledge integration' }, chapters: '27', summary: { zh: '用图结构组织知识关系与查询扩展。', en: 'Use graph structure for knowledge relations and query expansion.' } },
  { slug: 'agentic', name: { zh: 'Agentic 模式', en: 'Agentic patterns' }, family: { zh: 'Agentic AI', en: 'Agentic AI' }, chapters: '30', summary: { zh: '围绕目标、状态、决策与行动组织智能体系统。', en: 'Organize agentic systems around goals, state, decisions and action.' } },
];

export function buildSearchDocuments(locale: Locale): SearchDocument[] {
  const docs: SearchDocument[] = [];

  contents.forEach((part) => {
    docs.push({
      type: locale === 'zh' ? '部分' : 'Part',
      title: text(part.title, locale),
      summary: locale === 'zh' ? '出版版完整目录' : 'Published edition contents',
      meta: `PART ${part.number}`,
      href: `book/#book-part-${part.number}`,
      keywords: text(part.title, locale),
    });

    part.chapters.forEach((chapter) => {
      const entryText = chapter.entries.map((entry) => text(entry.title, locale)).join(' ');
      docs.push({
        type: locale === 'zh' ? '章节' : 'Chapter',
        title: text(chapter.title, locale),
        summary: entryText,
        meta: `${locale === 'zh' ? '第' : 'Chapter '}${chapter.number} · ${chapter.page}`,
        href: `book/#book-chapter-${chapter.number}`,
        keywords: `${text(chapter.title, locale)} ${entryText}`,
      });
    });
  });

  patternCatalog.forEach((pattern) => {
    docs.push({
      type: locale === 'zh' ? '设计模式' : 'Pattern',
      title: text(pattern.name, locale),
      summary: text(pattern.summary, locale),
      meta: `${text(pattern.family, locale)} · ${pattern.chapters}`,
      href: 'book/#book-chapter-'+Number(pattern.chapters.split('—')[0]),
      keywords: `${text(pattern.name, locale)} ${text(pattern.family, locale)} ${text(pattern.summary, locale)}`,
    });
  });

  frontierArticles.forEach((article) => {
    docs.push({
      type: locale === 'zh' ? '前沿文章' : 'Frontier note',
      title: text(article.title, locale),
      summary: text(article.summary, locale),
      meta: `${text(article.kind, locale)} · ${text(article.readTime, locale)}`,
      href: `frontier/${article.slug}/`,
      keywords: `${text(article.title, locale)} ${text(article.summary, locale)}`,
    });
  });

  studioModules.forEach((module) => {
    docs.push({
      type: locale === 'zh' ? 'AIDP Studio' : 'AIDP Studio',
      title: text(module.title, locale),
      summary: text(module.summary, locale),
      meta: text(module.label, locale),
      href: 'studio/#studio-roadmap',
      keywords: `${text(module.title, locale)} ${text(module.label, locale)} ${text(module.summary, locale)}`,
    });
  });

  const publicPages = locale === 'zh'
    ? [
        ['设计模式', '六类设计模式', '按工程问题浏览数据准备、训练效率、质量与对齐、推理、知识整合和 Agentic AI。', 'patterns/'],
        ['公开路线', '版本与公开路线', '官网版本记录、图书状态、前沿更新和 AIDP Studio 软件发行边界。', 'updates/'],
        ['常见问题', 'AIDP Studio 常见问题', '关于图书、配套资料、Studio 规划和官网公开边界的说明。', 'faq/'],
        ['公开信息', '许可与公开边界', '网站、图书、配套资料、品牌和未来软件发行的权利边界。', 'license/'],
      ]
    : [
        ['Patterns', 'Six design pattern families', 'Browse data preparation, training, quality, reasoning, knowledge and Agentic AI patterns.', 'patterns/'],
        ['Roadmap', 'Updates and public roadmap', 'Website versions, book status, frontier updates and AIDP Studio release boundaries.', 'updates/'],
        ['FAQ', 'AIDP Studio FAQ', 'Answers about the book, companion material, Studio planning and public boundaries.', 'faq/'],
        ['Public information', 'License and public boundaries', 'Rights boundaries for the website, book, companion material, brand and future software.', 'license/'],
      ];

  publicPages.forEach(([type, title, summary, href]) => {
    docs.push({ type, title, summary, meta: type, href, keywords: `${title} ${summary}` });
  });

  docs.push({type:'AIDP',title:locale==='zh'?'我的阅读':'My reading',summary:locale==='zh'?'笔记、收藏与进度':'Notes, bookmarks and progress',meta:'AIDP',href:'reading/',keywords:'biji shoucang notes favorites'});
  docs.push({type:'AIDP',title:locale==='zh'?'推荐序':'Foreword',summary:locale==='zh'?'阅读推荐序':'Read the foreword',meta:'AIDP',href:'foreword/',keywords:'tuijianxu preface'});
  const aliases=[
    ['智能体','agentic','zhinengti','agent','代理'],
    ['rag','检索增强生成','jiansuozengqiang','retrieval augmented generation'],
    ['fine-tuning','微调','weitiao','finetuning','sft'],
    ['量化','quantization','lianghua'],['评估','evaluation','pinggu','eval'],
    ['数据清洗','data cleaning','shujuqingxi'],['数据增强','data augmentation','shujuzengqiang'],
    ['推理','reasoning','tuili'],['大模型','llm','damoxing'],['思维链','cot','siweilian'],
    ['对齐','alignment','duiqi'],['反思','reflection','fansi'],['知识','knowledge','zhishi']
  ];
  for(const doc of docs){
    const content=(doc.title+' '+doc.keywords).toLowerCase();
    doc.keywords+=' '+aliases.filter(group=>group.some(q=>content.includes(q))).flat().join(' ');
  }
  return docs;
}
