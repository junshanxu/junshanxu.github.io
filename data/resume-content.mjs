// Shared by the visible resume, metadata, and both search paths.
// Keep factual content here so a page edit cannot leave an older search copy.
export const profile = {
  updatedAt: '2026-10-27',
  siteTitle: 'Xu Junshan',
  descriptionZh: '许君山 (Xu Junshan)，杭州电子科技大学硕士研究生，华北水利水电大学人工智能工学学士。参与 Cindy 开源贡献，关注 AI Agent、模型与工具调用、协议兼容和后端工程。个人主页展示项目、开源贡献、教育经历与联系方式。',
  descriptionEn: "Master's student at Hangzhou Dianzi University, with a B.Eng. in Artificial Intelligence from North China University of Water Resources and Electric Power. Open-source contributor to Cindy, working on AI agents, model and tool calling, protocol compatibility, and backend engineering.",
  languagesZh: '工作语言：中文（母语）、英语（日常交流、技术交流）、日语（基础交流）',
  languagesEn: 'Working languages: Mandarin (native), English (daily and technical communication), Japanese (basic communication)',
};

export const education = {
  hdu: {
    schoolZh: '杭州电子科技大学',
    schoolEn: 'Hangzhou Dianzi University',
    periodZh: '2026.09—至今',
    periodEn: 'Sep 2026–Present',
    coursesZh: '人工智能与模式识别、人工智能工程实训（MIL Lab）',
    coursesEn: 'Artificial Intelligence and Pattern Recognition, AI Engineering Practicum (MIL Lab)',
    practicumZh: '课程安排涵盖大模型与多模态架构、预训练、监督微调与偏好对齐、推理与智能体，以及模型安全。',
    practicumEn: 'The syllabus covers large and multimodal model architectures, pretraining, supervised fine-tuning and preference alignment, reasoning and agents, and model safety.',
  },
  ncwu: {
    schoolZh: '华北水利水电大学',
    schoolEn: 'North China University of Water Resources and Electric Power',
    period: '2022.9—2026.6',
    degreeZh: '人工智能 · 工学学士',
    degreeEn: 'B.Eng. in Artificial Intelligence',
    rankZh: '专业前 30%',
    rankEn: 'Top 30% in major',
    rankValue: 30,
    awardZh: '学业优秀奖学金',
    awardEn: 'Academic Excellence Scholarship',
    coursesZh: '深度学习、机器学习、线性代数、自然语言处理',
    coursesEn: 'Deep Learning, Machine Learning, Linear Algebra, and Natural Language Processing',
  },
};

export const research = [
  {
    id: 'streaming-video',
    titleZh: '流式视频理解与评测',
    titleEn: 'Streaming Video Understanding and Evaluation',
    summaryZh: '多模态大模型 · 评测偏差 · 实验设计',
    summaryEn: 'Multimodal LLMs · Evaluation bias · Experimental design',
  },
  {
    id: 'looped-transformer',
    titleZh: 'Looped Transformer 机制研究',
    titleEn: 'Mechanisms of Looped Transformers',
    summaryZh: '模型内部机制 · 参数高效微调 · 消融实验',
    summaryEn: 'Model internals · Parameter-efficient fine-tuning · Ablation studies',
  },
];

export const projects = {
  gpu: {
    titleZh: '多实例 GPU 管理平台',
    titleEn: 'Multi-Instance GPU Management Platform',
    summaryZh: 'AI 基础设施 · 资源监控 · 远程调度',
    summaryEn: 'AI infrastructure · Resource monitoring · Remote scheduling',
    tech: 'GPU',
    pointsZh: [],
    pointsEn: [],
  },
  cindy: {
    titleZh: 'TapTap / Cindy',
    titleEn: 'TapTap / Cindy',
    href: 'https://github.com/makecindy/cindy',
    forkHref: 'https://github.com/junshanxu/cindy',
    tech: 'Agent Harness · Agent Runtime · Provider · Infra',
    summaryZh: 'Cindy 面向长任务协作，将多个 Agent Harness、模型与工具统一到同一任务工作流中，支持不同 Harness × Model 组合之间的协作、切换与上下文连续。',
    summaryEn: 'Cindy is built for long-running collaboration, bringing multiple Agent harnesses, models, and tools into one task workflow and supporting collaboration, switching, and context continuity across different Harness × Model combinations.',
    pointsZh: [
      '作为核心活跃贡献者，累计贡献 28 个已合并 PR，多次进入官方版本贡献者名单；重点参与 Agent Harness、模型与工具调用、协议桥接、Provider 兼容与客户端可靠性建设。',
      '完善跨 Harness 会话与协作历史兼容，通过协议转换与上下文归一化，使不同 Agent Runtime 产生的任务状态和协作消息能够在异构模型链路中继续消费。',
      '修复插件用量周窗口显示，补齐移动端印尼语翻译，并完善无头主机 systemd 用户服务开机自启文档。',
    ],
    pointsEn: [
      'As a core active contributor, contributed 28 merged PRs and was repeatedly listed in official release contributor credits; focused on Agent harnesses, model and tool calling, protocol bridges, provider compatibility, and client reliability.',
      'Improved cross-harness session and collaboration-history compatibility; through protocol translation and context normalization, enabled task states and collaboration messages produced by different Agent runtimes to remain consumable across heterogeneous model paths.',
      'Fixed weekly quota display for plugins, completed Indonesian mobile translations, and improved systemd user-service startup documentation for headless hosts.',
    ],
  },

};

export const news = [
  {
    date: '2026.12',
    zh: '杭州 · 计划参加 2026 云谷·AI源点嘉年华。',
    en: 'Hangzhou · Plans to attend the 2026 Yungu AI Origin Carnival.',
    href: 'https://www.modelscope.cn/events/456/summary',
  },
  {
    date: '2026.11',
    zh: '嘉兴 · 参加世界互联网大会乌镇峰会·人工智能@未来咖荟。',
    en: 'Jiaxing · Attended the World Internet Conference Wuzhen Summit · AI@Future Café.',
  },
  {
    date: '2026.09',
    zh: '上海 · 参加 INCLUSION·外滩大会。',
    en: 'Shanghai · Attended the INCLUSION Conference on the Bund.',
  },
  {
    date: '2026.09',
    zh: '杭州 · 参加魔搭社区 × 群核科技 Supercore 空间智能开发者集训营（第二期），团队获二等奖。',
    en: 'Hangzhou · Won second place as a team at the ModelScope × Kujiale Supercore Spatial Intelligence Developer Camp (Season 2).',
  },
  {
    date: '2026.07',
    zh: '上海 · 参加世界人工智能大会 WAIC 2026。',
    en: 'Shanghai · Attended the World Artificial Intelligence Conference (WAIC 2026).',
  },
];

export const coreLanguages = ['C', 'Python', 'Go', 'TypeScript', 'Java'];
