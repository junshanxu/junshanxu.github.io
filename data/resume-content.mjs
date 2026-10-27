// Shared by the visible resume, metadata, and both search paths.
// Keep factual content here so a page edit cannot leave an older search copy.
export const profile = {
  updatedAt: '2026-10-27',
  siteTitle: 'Xu Junshan',
  descriptionZh: '许君山 (Xu Junshan)，杭州电子科技大学卓越工程师学院硕士研究生，华北水利水电大学人工智能工学学士。参与 Cindy 开源贡献，关注 AI Agent、模型与工具调用、协议兼容和后端工程。个人主页展示项目、开源贡献、教育经历与联系方式。',
  descriptionEn: "Master's student at the School of Excellence Engineers, Hangzhou Dianzi University, with a B.Eng. in Artificial Intelligence from North China University of Water Resources and Electric Power. Open-source contributor to Cindy, working on AI agents, model and tool calling, protocol compatibility, and backend engineering.",
  languagesZh: '工作语言：中文（母语）、英语（日常交流、技术交流）、日语（基础交流）',
  languagesEn: 'Working languages: Mandarin (native), English (daily and technical communication), Japanese (basic communication)',
};

export const education = {
  hdu: {
    schoolZh: '杭州电子科技大学',
    schoolEn: 'Hangzhou Dianzi University',
    periodZh: '2026.09—至今',
    periodEn: 'Sep 2026–Present',
    detailsZh: '硕士 · 卓越工程师学院',
    detailsEn: "Master's · School of Excellence Engineers",
    coursesZh: '人工智能与模式识别、人工智能工程实训（大模型）、优化理论',
    coursesEn: 'Artificial Intelligence and Pattern Recognition, AI Engineering Practicum (Large Models), and Optimization Theory',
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

export const projects = {
  cindy: {
    titleZh: 'TapTap / Cindy',
    titleEn: 'TapTap / Cindy',
    href: 'https://github.com/makecindy/cindy',
    forkHref: 'https://github.com/junshanxu/cindy',
    tech: 'Agent Harness · Agent Runtime · Provider · Infra',
    summaryZh: 'Cindy 面向长任务协作，将多个 Agent Harness、模型与工具统一到同一任务工作流中，支持不同 Harness × Model 组合之间的协作、切换与上下文连续。',
    summaryEn: 'Cindy is built for long-running collaboration, bringing multiple Agent harnesses, models, and tools into one task workflow and supporting collaboration, switching, and context continuity across different Harness × Model combinations.',
    pointsZh: [
      '作为核心活跃贡献者，累计贡献 25+ merged PR，多次进入官方版本贡献者名单；重点参与 Agent Harness、模型与工具调用、协议桥接、Provider 兼容与客户端可靠性建设。',
      '完善跨 Harness 会话与协作历史兼容，通过协议转换与上下文归一化，使不同 Agent Runtime 产生的任务状态和协作消息能够在异构模型链路中继续消费。',
      '持续优化 Agent Runtime 与插件 Infra，解决异步状态同步、竞态条件、超时恢复、Session 生命周期及跨平台子进程管理等稳定性问题。',
    ],
    pointsEn: [
      'As a core active contributor, contributed 25+ merged PRs and was repeatedly listed in official release contributor credits; focused on Agent harnesses, model and tool calling, protocol bridges, provider compatibility, and client reliability.',
      'Improved cross-harness session and collaboration-history compatibility; through protocol translation and context normalization, enabled task states and collaboration messages produced by different Agent runtimes to remain consumable across heterogeneous model paths.',
      'Continuously optimized Agent Runtime and plugin infrastructure, addressing asynchronous state synchronization, race conditions, timeout recovery, session lifecycles, and cross-platform subprocess management.',
    ],
  },
  hdu: {
    titleZh: 'HDU安全答题助手-校园项目',
    titleEn: 'HDU Safety Education Answer Assistant — Campus Project',
    href: 'https://github.com/junshanxu/HDU-xiaoyuananquantong',
    tech: 'Python',
    summaryZh: '',
    summaryEn: '',
    pointsZh: [
      '将费时费力的安全教育答题流程整理成可直接运行的脚本；粘贴课程链接后自动续做未完成内容、跳过已完成部分，结束后直接展示证书，减少重复操作。',
      '提供 Windows、macOS、Linux 一键安装和本地运行方式；网页中展示处理进度、异常和结果，不要求使用者理解脚本细节，拿到链接即可开始。',
    ],
    pointsEn: [
      'Turned the time-consuming safety-education workflow into a runnable script; it resumes unfinished content, skips completed work, and shows the certificate after the link is pasted.',
      'Packaged one-step local setup for Windows, macOS, and Linux; the web UI shows progress, errors, and results so users can start from a link without understanding the script internals.',
    ],
  },
  sparse: {
    titleZh: 'Sparse',
    titleEn: 'Sparse',
    href: 'https://github.com/junshanxu/couple-space-miniprogram',
    tech: 'WeChat Mini Program · Tencent CloudBase · FFN/MoE-inspired routing',
    summaryZh: '',
    summaryEn: '',
    pointsZh: [
      '**情侣共享空间：**围绕两人日常互动提供虚拟请求、私密留言、共同清单、每周回顾、纪念日与倒计时、宠物互动，以及自选地点天气等功能。',
      '**配对与隐私：**使用 30 分钟有效的六位邀请码建立配对；空间数据由 CloudBase 云函数基于微信 `OPENID` 再验证双方身份，不提供陌生人搜索或普通客户端直读。',
      '**共享状态：**共同资料、纪念日等设置携带 `spaceVersion` 版本号，降低双方同时编辑时的覆盖风险；互动与清单按情侣空间归属组织。',
      '**实现方式：**原生微信小程序通过 `wx.cloud.callFunction` 直连 CloudBase 文档数据库与 `couple` 云函数，不依赖自建 HTTP 服务。',
    ],
    pointsEn: [
      '**Couple shared space:** A Mini Program for two people’s everyday interactions: virtual requests, private messages, shared lists, weekly recaps, anniversaries and countdowns, pet interactions, and weather for selected places.',
      '**Pairing & privacy:** A six-digit invite code, valid for 30 minutes, establishes a pair; CloudBase functions revalidate both members with WeChat `OPENID`, without stranger search or ordinary client-side direct reads.',
      '**Shared state:** Shared profiles and anniversaries carry a `spaceVersion` to reduce overwrite risk during concurrent editing; interactions and lists are organized by couple space.',
      '**Implementation:** A native WeChat Mini Program calls the CloudBase document database and the `couple` cloud function through `wx.cloud.callFunction`, without a self-hosted HTTP service.',
    ],
  },
};

export const news = [
  {
    date: '2026.11',
    zh: '嘉兴 · 计划参加世界互联网大会。',
    en: 'Jiaxing · Plan to attend the World Internet Conference.',
  },
  {
    date: '2026.09',
    zh: '上海 · 参加 INCLUSION·外滩大会。',
    en: 'Shanghai · Attended the INCLUSION Conference on the Bund.',
  },
  {
    date: '2026.09',
    zh: '参加魔搭社区 × 群核科技 Supercore 空间智能开发者集训营（第二期），团队获二等奖。',
    en: 'Won second place as a team at the ModelScope × Kujiale Supercore Spatial Intelligence Developer Camp (Season 2).',
  },
  {
    date: '2026.07',
    zh: '上海 · 参加世界人工智能大会 WAIC 2026。',
    en: 'Shanghai · Attended the World Artificial Intelligence Conference (WAIC 2026).',
  },
  {
    date: '2026',
    zh: '作为 Cindy 核心活跃贡献者，累计贡献 25+ merged PR，多次进入官方版本贡献者名单。',
    en: 'Contributed 25+ merged PRs to Cindy and appeared in official release contributor credits.',
  },
];

export const coreLanguages = ['C', 'Python', 'Go', 'TypeScript', 'Java'];
