export type Locale = 'zh' | 'en';

export type Localized = {
  zh: string;
  en: string;
};

export type Chapter = {
  number: string;
  title: Localized;
  summary: Localized;
};

export type BookPart = {
  id: string;
  number: string;
  range: string;
  title: Localized;
  kicker: Localized;
  summary: Localized;
  chapters: Chapter[];
};

export const book = {
  title: '大模型设计模式',
  englishTitle: 'LLM Design Patterns',
  englishSubtitle: 'A Practical Guide to Building Robust and Efficient AI Systems',
  slogan: {
    zh: '从设计模式走向 Agentic AI',
    en: 'From design patterns to Agentic AI',
  },
  author: '[美] 黄连金（Ken Huang）',
  translator: '郭涛',
  publisher: '清华大学出版社',
  productCode: '114240-01',
  publicationUrl: 'https://www.tup.com.cn/booksCenter/book_11424001.html',
  purchaseLinks: {
    jd: 'https://search.jd.com/Search?keyword=%E5%A4%A7%E6%A8%A1%E5%9E%8B%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F&enc=utf-8',
    taobao: 'https://e.tb.cn/h.jzN5Dh7gH5kyCc2?tk=OJW96J6yjuV',
  },
  pageCount: 478,
  maintainer: '郭涛',
  email: 'guotao3s@163.com',
};

export type ExpertRecommendation = {
  name: string;
  role: Localized;
  quote: Localized;
};

export const expertRecommendations: ExpertRecommendation[] = [
  {
    name: '张栋',
    role: { zh: '腾讯专家工程师，AI Infra负责人', en: 'Principal Engineer at Tencent; AI infrastructure lead' },
    quote: {
      zh: '从提示词、上下文到Harness工程，LLM技术快速演进，工程实践却陷入“技巧泛滥、范式缺失”的困境，这与生产环境对稳定性的根本诉求背道而驰：稳定靠的不是零散技巧，而是体系。本书的独到之处，在于把软件工程积淀二十年的设计模式思想迁移到LLM全链路，从数据治理、训练优化到推理检索与智能体，凝练出29个可复用的架构模式。推荐给致力于将LLM推向生产的工程师与架构师：所有人都在追逐模型的上限，这本书教你守住系统的下限。',
      en: 'From prompts and context to harness engineering, LLM technology is evolving rapidly, yet engineering practice is falling into a trap of “too many tricks, too few paradigms.” That runs counter to production’s fundamental demand for stability: stability comes from a system, not scattered techniques. What makes this book distinctive is that it transfers two decades of software-engineering design-pattern thinking to the full LLM lifecycle—from data governance and training optimization to inference, retrieval and agents—and distills 29 reusable architecture patterns. I recommend it to engineers and architects committed to bringing LLMs into production: while everyone is chasing the model’s ceiling, this book teaches you to protect the system’s floor.',
    },
  },
  {
    name: '毛剑',
    role: { zh: '哔哩哔哩技术委员会主席；基础架构部、质量保障中心、游戏技术中台总经理', en: 'Chair of the Bilibili Technology Committee; General Manager of Infrastructure, Quality Assurance and the Game Technology Platform' },
    quote: {
      zh: '本书从LLM基础原理到训练推理，均有详尽阐述。只有吃透底层原理，才能从容应对复杂业务与应用场景，支撑万人级用户规模的智能体产品落地。Agent领域发展迅猛，读者需要从模型、Agent评测入手，掌握提示词、上下文、Agentic工程、Agent Loop以及RAG、记忆等相关技术；本书正是一条合适的入门路径。',
      en: 'This book provides detailed coverage from LLM fundamentals through training and inference. Only by understanding the underlying principles can we respond calmly to complex business and application scenarios and deliver intelligent-agent products for user bases of tens of thousands. As the agent field evolves rapidly, readers need to start with models and agent evaluation, then master prompts, context, Agentic engineering, Agent Loops, RAG, memory and related technologies. This book is a suitable entry path.',
    },
  },
  {
    name: '成生辉',
    role: { zh: '暨南大学新闻与传播学院教授，博士生导师', en: 'Professor and doctoral supervisor, School of Journalism and Communication, Jinan University' },
    quote: {
      zh: '本书以设计模式为骨架，将LLM开发的零散经验提炼为可复用的工程方法论，系统覆盖数据、训练、微调、提示、RAG、评估、公平性与RLHF等内容，并延伸至智能体系统。本书兼具学术严谨性与工程可操作性，适合作为高年级本科生、研究生的课程参考资料，也值得AI工程师与架构师常备翻阅。',
      en: 'With design patterns as its backbone, this book distills scattered LLM-development experience into reusable engineering methodology. It covers data, training, fine-tuning, prompting, RAG, evaluation, fairness and RLHF, and extends into agent systems. Combining academic rigor with engineering operability, it works as course reference material for senior undergraduates and graduate students—and is worth keeping close at hand for AI engineers and architects.',
    },
  },
  {
    name: '张亚东',
    role: { zh: '知乎科技博主（亚东），微纳核芯高级研发总监', en: 'Zhihu technology creator (Yadong); Senior R&D Director at Weina Core' },
    quote: {
      zh: '我们处于一个大模型技术快速演进的时代，没有人能够准确地预测未来的发展，但将AI模型能力转化为可靠、可评估、可持续迭代的系统，是现阶段所有AI实践者都需要面对并解决的课题。阅读《大模型设计模式》，可以帮你贯通开发与应用中的关键问题，帮助你理解各种技术方案的适用条件、相互关系及工程代价。本书始终聚焦评估、可靠性与资源效率，为技术选择提供了具备参考价值的思考框架。本书尤其适合具备机器学习与编程基础、希望提升系统设计能力的工程师、架构师和技术负责人。你可借此建立贯穿大模型开发与应用的全局认知，学习围绕具体问题遴选方案、验证效果，并在性能、成本与安全之间做出有依据的权衡。这正是本书超越单纯技术讲解、值得反复研读的价值所在。',
      en: 'We live in an era of rapid large-model evolution. No one can accurately predict what comes next, but turning AI-model capabilities into reliable, evaluable and continuously improving systems is a problem every AI practitioner must face today. Reading LLM Design Patterns can help you connect the key issues across development and application, and understand the conditions, relationships and engineering costs of different technical approaches. The book consistently focuses on evaluation, reliability and resource efficiency, offering a valuable framework for technical choices. It is especially suitable for engineers, architects and technical leaders with machine-learning and programming foundations who want to improve their systems-design skills. It helps you build a holistic understanding across large-model development and application, learn to select options around concrete problems, validate results, and make evidence-based trade-offs among performance, cost and security. That is why the book goes beyond a purely technical explanation and deserves repeated reading.',
    },
  },
];

export const recommendationPreface = {
  title: {
    zh: '从代码模式到智能模式——大模型工程的系统蓝图',
    en: 'From Code Patterns to Intelligent Patterns — A System Blueprint for LLM Engineering',
  },
  author: '高鹏',
  role: {
    zh: '浙大模象金融人工智能实验室主任，摸象科技创始人；中国计算机学会金融分会执委，浙江省人工智能学会理事',
    en: 'Director of the ZJU Moxiang Financial AI Lab and founder of Moxiang Technology; Executive Committee Member of the CCF Finance Branch and council member of the Zhejiang Association for Artificial Intelligence',
  },
  paragraphs: {
    zh: [
      '当“大模型”从实验室走向千行百业，从业者面临的已不再是“能不能用”，而是怎么“用得好、用得稳、用得明白”。然而现实是，许多团队仍在没有蓝图的情况下搭建自己的“摩天大楼”：数据来路不明、训练流程靠试错、评估缺乏标尺、知识检索东拼西凑，最终交付的系统脆弱、不可解释，更难以持续演进。',
      '黄连金先生的《大模型设计模式》正是这样一份及时而稀缺的蓝图。本书的价值不在于罗列技巧，而在于完成了一次重要的范式迁移：将 Christopher Alexander 与 GoF 开创的设计模式思想，从“代码的组织方式”拓展到“智能的组织结构”。传统设计模式应对的是程序逻辑的复杂性，而 LLM 设计模式面对的是智能行为的复杂性——这是从软件工程向智能工程的一次跃迁。',
      '全书基于六大维度，以29种模式构建了完整的体系：从数据基础层的数据清洗、数据增强、大规模处理、版本管理与标注，到训练与效率层的流程设计、超参数调优、正则化、检查点、微调、剪枝与量化；从质量与对齐层的评估、交叉验证、可解释性、公平性、对抗稳健性与RLHF，到推理与问题求解层的CoT、ToT、ReAct、反思机制与自动多步推理，再到知识整合层的RAG及其图增强与高级形态，最终收束于Agentic AI层，为具备自主决策与行动能力的系统提供实践框架。这一结构既覆盖了LLM全生命周期的工程关切，又始终贯穿着“可理解、可控制、可进化”的设计哲学。',
      '尤为可贵的是，本书兼具理论根基与实践特质。作者黄连金长期深耕AI安全与生成式AI治理，是OWASP大模型应用十大风险报告的重要贡献者，同时是NIST生成式AI工作组成员，其视野使本书在对齐、公平性与对抗稳健性等议题上的论述格外扎实；而书中大量代码片段与流程示例，则为工程师提供了可落地、可复现的实施路径。它不是一本读完即可束之高阁的理论著作，而是一本可以放在案头、随项目推进反复翻阅的工具书。',
      '在大模型技术日新月异的当下，具体模型会迭代，框架会更替，但关于如何组织数据、训练、评估、推理与行动的结构性知识，将长期沉淀为这一领域的共同财富。本书正是这样一份值得沉淀的财富。谨为之序，并乐见其成。',
    ],
    en: [
      'As large models move from the laboratory into every industry, practitioners are no longer asking only whether they can be used, but how to use them well, reliably and with clarity. Yet many teams are still erecting their own skyscrapers without a blueprint: data provenance is unclear, training pipelines depend on trial and error, evaluation lacks a yardstick, knowledge retrieval is pieced together, and the delivered system is fragile, opaque and difficult to evolve.',
      'Huang Lianjin’s LLM Design Patterns is precisely this kind of timely and scarce blueprint. Its value lies not in listing tricks, but in a significant paradigm transfer: extending the design-pattern thinking pioneered by Christopher Alexander and the Gang of Four from “how code is organized” to “how intelligence is organized.” Traditional design patterns address the complexity of program logic; LLM design patterns address the complexity of intelligent behavior—an intellectual leap from software engineering to intelligent engineering.',
      'The book builds a complete system around six dimensions and 29 patterns: data cleaning, augmentation, large-scale processing, versioning and labeling in the data foundation layer; workflow design, hyperparameter tuning, regularization, checkpoints, fine-tuning, pruning and quantization in the training and efficiency layer; evaluation, cross-validation, interpretability, fairness, adversarial robustness and RLHF in the quality and alignment layer; CoT, ToT, ReAct, reflection and automated multi-step reasoning in the reasoning and problem-solving layer; graph-enhanced and advanced RAG in the knowledge-integration layer; and finally the Agentic AI layer, which provides a practical framework for systems with autonomous decision-making and action. The structure covers the full LLM lifecycle while carrying a design philosophy of “understandable, controllable and evolvable.”',
      'Most valuable of all, the book combines theoretical foundations with practical character. Huang Lianjin has worked deeply in AI security and generative-AI governance, contributed significantly to OWASP’s Top 10 Risks for LLM Applications and served on the NIST Generative AI Working Group. His perspective makes the discussions of alignment, fairness and adversarial robustness especially grounded; the many code fragments and workflow examples give engineers an implementable and reproducible path. This is not a theoretical work to be shelved after one reading, but a practical handbook to keep on the desk and revisit as projects move forward.',
      'As large-model technology changes by the day, specific models will iterate and frameworks will be replaced. But structural knowledge about organizing data, training, evaluation, inference and action will remain a shared asset of this field. This book is precisely the kind of knowledge worth preserving. I am pleased to write this preface and look forward to seeing the book take its place.',
    ],
  },
};

export const parts: BookPart[] = [
  {
    id: 'foundations',
    number: '01',
    range: '01—06',
    title: { zh: '简介与数据准备', en: 'Foundations & data preparation' },
    kicker: { zh: '从原始数据开始', en: 'Start with the raw material' },
    summary: {
      zh: '把数据清洗、增强、版本控制和标注组织成可复用的训练基础。',
      en: 'Turn cleaning, augmentation, versioning and labeling into reusable training foundations.',
    },
    chapters: [
      { number: '01', title: { zh: 'LLM设计模式简介', en: 'Introduction to LLM design patterns' }, summary: { zh: '理解 LLM 的发展、核心特性与面向开发的设计模式。', en: 'Understand LLM evolution, core properties and developer-facing patterns.' } },
      { number: '02', title: { zh: 'LLM训练数据清洗', en: 'Cleaning LLM training data' }, summary: { zh: '识别数据质量问题，建立清洗流程与检查点。', en: 'Identify data quality issues and establish cleaning checkpoints.' } },
      { number: '03', title: { zh: '数据增强', en: 'Data augmentation' }, summary: { zh: '用文本变换、多语言策略和评估指标扩展数据的有效性。', en: 'Improve coverage with text transformations, multilingual strategies and metrics.' } },
      { number: '04', title: { zh: 'LLM训练的大规模数据集处理', en: 'Large-scale dataset processing for LLM training' }, summary: { zh: '处理分布式数据、并行策略和低内存占用问题。', en: 'Handle distributed data, parallel strategies and memory constraints.' } },
      { number: '05', title: { zh: '数据版本控制', en: 'Data version control' }, summary: { zh: '让数据变化可追溯，让训练结果有可比性。', en: 'Make data changes traceable and training results comparable.' } },
      { number: '06', title: { zh: '数据集标注与标签', en: 'Dataset annotation and labeling' }, summary: { zh: '建立高质量标注流程、工具选择和治理方法。', en: 'Design high-quality annotation workflows, tools and governance.' } },
    ],
  },
  {
    id: 'training',
    number: '02',
    range: '07—13',
    title: { zh: 'LLM 的训练与优化', en: 'LLM training & optimization' },
    kicker: { zh: '让训练过程可控', en: 'Make training controllable' },
    summary: {
      zh: '从训练流程、超参数到微调、剪枝和量化，系统讨论性能与成本的平衡。',
      en: 'Balance performance and cost through training, tuning, fine-tuning, pruning and quantization.',
    },
    chapters: [
      { number: '07', title: { zh: '训练流程', en: 'Training workflows' }, summary: { zh: '拆解从数据输入到模型训练的关键组件。', en: 'Break training down from data input to model execution.' } },
      { number: '08', title: { zh: '超参数调优', en: 'Hyperparameter tuning' }, summary: { zh: '比较手动调优、自动调优、网格搜索和群体方法。', en: 'Compare manual, automated, grid and population-based methods.' } },
      { number: '09', title: { zh: '正则化', en: 'Regularization' }, summary: { zh: '用正则化提升泛化能力，降低过拟合风险。', en: 'Improve generalization and reduce overfitting with regularization.' } },
      { number: '10', title: { zh: '检查点与恢复', en: 'Checkpoints & recovery' }, summary: { zh: '建立检查点频率、存储策略和故障恢复流程。', en: 'Plan checkpoint frequency, storage and failure recovery.' } },
      { number: '11', title: { zh: '微调', en: 'Fine-tuning' }, summary: { zh: '覆盖迁移学习、冻结层和学习率调度等实践。', en: 'Cover transfer learning, frozen layers and learning-rate schedules.' } },
      { number: '12', title: { zh: '模型剪枝', en: 'Model pruning' }, summary: { zh: '理解剪枝策略与性能、体积之间的取舍。', en: 'Understand trade-offs between pruning, quality and model size.' } },
      { number: '13', title: { zh: '量化', en: 'Quantization' }, summary: { zh: '从 PTQ、QAT 到硬件相关考量，降低部署成本。', en: 'Reduce deployment cost through PTQ, QAT and hardware-aware choices.' } },
    ],
  },
  {
    id: 'quality',
    number: '03',
    range: '14—19',
    title: { zh: 'LLM 的评估与解释', en: 'LLM evaluation & interpretation' },
    kicker: { zh: '把质量说清楚', en: 'Make quality legible' },
    summary: {
      zh: '用指标、交叉验证、可解释性、公平性、对抗稳健性和 RLHF 形成完整的质量视角。',
      en: 'Build a complete quality view with metrics, validation, interpretability, fairness, robustness and RLHF.',
    },
    chapters: [
      { number: '14', title: { zh: '评估指标', en: 'Evaluation metrics' }, summary: { zh: '从语言理解、推理、编码到对话能力选择合适的指标。', en: 'Choose metrics across language understanding, reasoning, coding and dialogue.' } },
      { number: '15', title: { zh: '交叉验证', en: 'Cross-validation' }, summary: { zh: '划分数据、采样与持续学习，让结论更稳健。', en: 'Use data splits, sampling and continual evaluation for robust conclusions.' } },
      { number: '16', title: { zh: '可解释性', en: 'Interpretability' }, summary: { zh: '通过可视化、探针与归因方法理解模型输出。', en: 'Understand outputs through visualization, probes and attribution.' } },
      { number: '17', title: { zh: '公平性与偏见检测', en: 'Fairness & bias detection' }, summary: { zh: '识别偏见类型，建立适用于文本生成的公平性指标。', en: 'Detect bias and construct fairness measures for text generation.' } },
      { number: '18', title: { zh: '对抗稳健性', en: 'Adversarial robustness' }, summary: { zh: '面对输入扰动时保持稳定，并讨论防御与权衡。', en: 'Stay stable under input perturbations while understanding defensive trade-offs.' } },
      { number: '19', title: { zh: 'RLHF', en: 'RLHF' }, summary: { zh: '理解奖励模型、策略优化和人类反馈的边界。', en: 'Understand reward models, policy optimization and human-feedback boundaries.' } },
    ],
  },
  {
    id: 'reasoning',
    number: '04',
    range: '20—25',
    title: { zh: '高级提示工程技术', en: 'Advanced prompting techniques' },
    kicker: { zh: '让模型展开思考与行动', en: 'Move from thought to action' },
    summary: {
      zh: '从 CoT、ToT 到 ReAct、ReWOO、反思和工具使用，逐步扩展复杂任务的求解能力。',
      en: 'Expand complex-task capability from CoT and ToT to ReAct, ReWOO, reflection and tools.',
    },
    chapters: [
      { number: '20', title: { zh: 'CoT提示', en: 'Chain-of-thought prompting' }, summary: { zh: '通过分步提示提升复杂推理任务的可执行性。', en: 'Make complex reasoning more executable through stepwise prompts.' } },
      { number: '21', title: { zh: 'ToT提示', en: 'Tree-of-thought prompting' }, summary: { zh: '用搜索策略、剪枝与评估探索多条思路。', en: 'Explore multiple reasoning paths with search, pruning and evaluation.' } },
      { number: '22', title: { zh: '推理与行动', en: 'Reasoning and action' }, summary: { zh: '在 LangChain 中实现 ReAct，连接思考、工具和任务。', en: 'Connect reasoning, tools and tasks through ReAct implementations.' } },
      { number: '23', title: { zh: '无观测推理', en: 'Reasoning without observation' }, summary: { zh: '用 ReWOO 组织不可直接观测环境中的推理过程。', en: 'Structure reasoning in environments without direct observation through ReWOO.' } },
      { number: '24', title: { zh: '反思技术', en: 'Reflection techniques' }, summary: { zh: '让模型检查、纠正并评估自身输出。', en: 'Enable models to inspect, correct and evaluate their own output.' } },
      { number: '25', title: { zh: '自动多步推理与工具使用', en: 'Automated multi-step reasoning and tool use' }, summary: { zh: '组合工具与分解提示，处理更长链路的真实任务。', en: 'Combine tools and decomposed prompts for longer real-world task chains.' } },
    ],
  },
  {
    id: 'knowledge',
    number: '05',
    range: '26—30',
    title: { zh: '检索与知识整合', en: 'Retrieval & knowledge integration' },
    kicker: { zh: '从回答走向系统', en: 'From answers to systems' },
    summary: {
      zh: '从 RAG、图 RAG、高级 RAG 到评估与 Agentic 模式，落到能自主决策和行动的系统。',
      en: 'Move from RAG and graph RAG to evaluation and Agentic patterns for systems that decide and act.',
    },
    chapters: [
      { number: '26', title: { zh: 'RAG', en: 'RAG' }, summary: { zh: '构建简单可靠的检索增强生成系统。', en: 'Build a simple and dependable retrieval-augmented generation system.' } },
      { number: '27', title: { zh: '基于图的RAG', en: 'Graph-based RAG' }, summary: { zh: '把图结构知识引入检索与问答。', en: 'Bring graph-structured knowledge into retrieval and question answering.' } },
      { number: '28', title: { zh: '高级RAG', en: 'Advanced RAG' }, summary: { zh: '处理多步检索、上下文自适应、模糊性和不确定性。', en: 'Handle multi-step retrieval, context adaptation, ambiguity and uncertainty.' } },
      { number: '29', title: { zh: '评估RAG系统', en: 'Evaluating RAG systems' }, summary: { zh: '用相关性、事实一致性、召回与成本衡量 RAG。', en: 'Measure RAG with relevance, faithfulness, recall and cost.' } },
      { number: '30', title: { zh: 'Agentic模式', en: 'Agentic patterns' }, summary: { zh: '让 LLM 系统具备自主运行、决策、行动与安全治理能力。', en: 'Design LLM systems that can run, decide, act and be governed safely.' } },
    ],
  },
];

export const patternFamilies: Array<Localized & { index: string; slug: string; tone: string }> = [
  { index: '01', slug: 'data-preparation', tone: 'cyan', zh: '数据准备', en: 'Data preparation' },
  { index: '02', slug: 'training-efficiency', tone: 'blue', zh: '训练效率', en: 'Training efficiency' },
  { index: '03', slug: 'quality-alignment', tone: 'violet', zh: '质量与对齐', en: 'Quality & alignment' },
  { index: '04', slug: 'reasoning-problem-solving', tone: 'amber', zh: '推理与问题求解', en: 'Reasoning & problem solving' },
  { index: '05', slug: 'knowledge-integration', tone: 'teal', zh: '知识整合', en: 'Knowledge integration' },
  { index: '06', slug: 'agentic-ai', tone: 'pink', zh: 'Agentic AI', en: 'Agentic AI' },
];

export const audiences: Localized[] = [
  { zh: 'AI 工程师与研究者', en: 'AI engineers and researchers' },
  { zh: '数据科学家与 ML 从业者', en: 'Data scientists and ML practitioners' },
  { zh: '软件架构师与项目经理', en: 'Software architects and project managers' },
];

export const pick = (value: Localized, locale: Locale) => value[locale];
